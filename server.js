/* =====================================================================
   AreTheyVegan — zero-dependency Node server.
   • Serves the static site.
   • Handles Stripe card checkout via two JSON endpoints:
       POST /api/create-checkout-session   -> { url }   (redirect target)
       GET  /api/checkout-status?session_id -> { paid, amount_total, ... }
   Talks to Stripe's REST API with the built-in fetch (Node 18+), so there
   is NO npm dependency to install.

   REQUIRED for card payments: set the STRIPE_SECRET_KEY environment
   variable (sk_test_… for testing, sk_live_… for real charges). It is
   read only from the environment and never stored in this repo.
   ===================================================================== */
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "0.0.0.0";
const STRIPE_KEY = process.env.STRIPE_SECRET_KEY || "";

/* --- Authoritative price list (cents). MUST mirror data.js MENU.
   The server NEVER trusts prices sent by the browser — it looks each
   item up here by slug (slugify of the dish name in app.js). --------- */
const PRICES = {
  "the-green-goddess-harvest-bowl": { name: "The Green Goddess Harvest Bowl", cents: 1800 },
  "the-island-harvest-bowl":        { name: "The Island Harvest Bowl",        cents: 2000 },
  "creamy-jerk-rasta-pasta":        { name: "Creamy Jerk Rasta Pasta",         cents: 2000 },
  "nyc-chopped-cheeze-empanadas":   { name: "NYC Chopped Cheeze Empanadas",    cents: 1500 }
};
const TAX_RATE = 0.08875;             // NYC / Staten Island sales tax
const CURRENCY = "usd";

const TYPES = {
  ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8",
  ".js":"text/javascript; charset=utf-8", ".json":"application/json; charset=utf-8",
  ".svg":"image/svg+xml", ".png":"image/png", ".jpg":"image/jpeg", ".jpeg":"image/jpeg",
  ".webp":"image/webp", ".gif":"image/gif", ".ico":"image/x-icon",
  ".woff":"font/woff", ".woff2":"font/woff2", ".ttf":"font/ttf",
  ".txt":"text/plain; charset=utf-8", ".map":"application/json; charset=utf-8", ".mov":"video/quicktime"
};

function sendJSON(res, status, obj){
  const body = JSON.stringify(obj);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(body);
}

/* Flatten a nested object/array into Stripe's form-encoded params. */
function formEncode(obj, prefix, out){
  out = out || [];
  for(const k of Object.keys(obj)){
    const key = prefix ? `${prefix}[${k}]` : k;
    const v = obj[k];
    if(v !== null && typeof v === "object") formEncode(v, key, out);
    else out.push(encodeURIComponent(key) + "=" + encodeURIComponent(v));
  }
  return out;
}

function readBody(req){
  return new Promise((resolve) => {
    let data = "";
    req.on("data", c => { data += c; if(data.length > 1e6) req.destroy(); });
    req.on("end", () => { try { resolve(JSON.parse(data || "{}")); } catch(e){ resolve(null); } });
    req.on("error", () => resolve(null));
  });
}

/* ---- POST /api/create-checkout-session ---- */
async function createCheckoutSession(req, res, origin){
  if(!STRIPE_KEY) return sendJSON(res, 503, { error: "stripe_not_configured" });
  const body = await readBody(req);
  if(!body || !Array.isArray(body.items) || !body.items.length)
    return sendJSON(res, 400, { error: "empty_cart" });

  // Build line items from the AUTHORITATIVE price list.
  let subtotal = 0;
  const line_items = [];
  for(const it of body.items){
    const p = PRICES[String(it.slug)];
    const qty = Math.max(1, Math.min(50, parseInt(it.qty, 10) || 0));
    if(!p) return sendJSON(res, 400, { error: "unknown_item", slug: it.slug });
    subtotal += p.cents * qty;
    line_items.push({
      quantity: qty,
      price_data: { currency: CURRENCY, unit_amount: p.cents, product_data: { name: p.name } }
    });
  }
  const taxCents = Math.round(subtotal * TAX_RATE);
  if(taxCents > 0){
    line_items.push({
      quantity: 1,
      price_data: { currency: CURRENCY, unit_amount: taxCents, product_data: { name: "Sales Tax (NY 8.875%)" } }
    });
  }

  const params = {
    mode: "payment",
    success_url: `${origin}/?paid={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/?checkout=cancel`,
    "payment_method_types": ["card"],
    "phone_number_collection": { enabled: true },
    line_items
  };

  try {
    const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { "Authorization": "Bearer " + STRIPE_KEY, "Content-Type": "application/x-www-form-urlencoded" },
      body: formEncode(params).join("&")
    });
    const json = await r.json();
    if(!r.ok) return sendJSON(res, 502, { error: "stripe_error", detail: (json.error && json.error.message) || "unknown" });
    return sendJSON(res, 200, { url: json.url, id: json.id });
  } catch(e){
    return sendJSON(res, 502, { error: "stripe_unreachable" });
  }
}

/* ---- GET /api/checkout-status?session_id=… ---- */
async function checkoutStatus(res, sessionId){
  if(!STRIPE_KEY) return sendJSON(res, 503, { error: "stripe_not_configured" });
  if(!sessionId || !/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return sendJSON(res, 400, { error: "bad_session" });
  try {
    const r = await fetch("https://api.stripe.com/v1/checkout/sessions/" + encodeURIComponent(sessionId), {
      headers: { "Authorization": "Bearer " + STRIPE_KEY }
    });
    const json = await r.json();
    if(!r.ok) return sendJSON(res, 502, { error: "stripe_error" });
    return sendJSON(res, 200, {
      paid: json.payment_status === "paid",
      status: json.payment_status,
      amount_total: json.amount_total,
      email: json.customer_details && json.customer_details.email
    });
  } catch(e){
    return sendJSON(res, 502, { error: "stripe_unreachable" });
  }
}

const server = http.createServer((req, res) => {
  try {
    const urlObj = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const pathname = urlObj.pathname;
    const origin = (req.headers["x-forwarded-proto"] ? req.headers["x-forwarded-proto"] : "http") +
                   "://" + (req.headers.host || `${HOST}:${PORT}`);

    // ---- API routes ----
    if(pathname === "/api/create-checkout-session" && req.method === "POST")
      return createCheckoutSession(req, res, origin);
    if(pathname === "/api/checkout-status" && req.method === "GET")
      return checkoutStatus(res, urlObj.searchParams.get("session_id"));
    if(pathname.startsWith("/api/"))
      return sendJSON(res, 404, { error: "not_found" });

    // ---- static files ----
    let urlPath = decodeURIComponent(pathname);
    if(urlPath === "/") urlPath = "/index.html";
    let filePath = path.normalize(path.join(ROOT, urlPath));
    if(!filePath.startsWith(ROOT)){ res.writeHead(403); return res.end("Forbidden"); }

    fs.stat(filePath, (err, stat) => {
      if(err || stat.isDirectory()) filePath = path.join(ROOT, "index.html");
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { "Content-Type": TYPES[ext] || "application/octet-stream" });
      fs.createReadStream(filePath).on("error", () => { res.writeHead(404); res.end("Not found"); }).pipe(res);
    });
  } catch(e){
    try { res.writeHead(500); res.end("Server error"); } catch(_){}
  }
});

server.listen(PORT, HOST, () => {
  console.log(`AreTheyVegan running at http://${HOST}:${PORT}  (Stripe ${STRIPE_KEY ? "ENABLED" : "not configured"})`);
});
