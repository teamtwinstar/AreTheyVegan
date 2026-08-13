/* =====================================================================
   Cloudflare Pages Function  ->  POST /api/create-checkout-session
   Creates a Stripe Checkout Session and returns { url } to redirect to.

   Runs on the Cloudflare Workers runtime (Web APIs, not Node) — mirrors
   the logic in server.js so the SAME site works on either host.

   REQUIRED: set STRIPE_SECRET_KEY in Cloudflare Pages →
   Settings → Environment variables (Production + Preview).
   The key is read only from env — never stored in the repo.
   ===================================================================== */

/* Authoritative price list (cents). MUST mirror data.js MENU.
   The server never trusts prices from the browser — it looks each item
   up here by slug (the slugify of the dish name used in app.js). */
const PRICES = {
  "the-green-goddess-harvest-bowl": { name: "The Green Goddess Harvest Bowl", cents: 1800 },
  "the-island-harvest-bowl":        { name: "The Island Harvest Bowl",        cents: 2000 },
  "creamy-jerk-rasta-pasta":        { name: "Creamy Jerk Rasta Pasta",         cents: 2000 },
  "nyc-chopped-cheeze-empanadas":   { name: "NYC Chopped Cheeze Empanadas",    cents: 1500 }
};
const TAX_RATE = 0.08875;   // NYC / Staten Island sales tax
const CURRENCY = "usd";

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });

/* Flatten a nested object/array into Stripe's form-encoded params. */
function formEncode(obj, prefix, out) {
  out = out || [];
  for (const k of Object.keys(obj)) {
    const key = prefix ? `${prefix}[${k}]` : k;
    const v = obj[k];
    if (v !== null && typeof v === "object") formEncode(v, key, out);
    else out.push(encodeURIComponent(key) + "=" + encodeURIComponent(v));
  }
  return out;
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const STRIPE_KEY = env.STRIPE_SECRET_KEY;
  if (!STRIPE_KEY) return json({ error: "stripe_not_configured" }, 503);

  let body;
  try { body = await request.json(); } catch (e) { body = null; }
  if (!body || !Array.isArray(body.items) || !body.items.length)
    return json({ error: "empty_cart" }, 400);

  let subtotal = 0;
  const line_items = [];
  for (const it of body.items) {
    const p = PRICES[String(it.slug)];
    const qty = Math.max(1, Math.min(50, parseInt(it.qty, 10) || 0));
    if (!p) return json({ error: "unknown_item", slug: it.slug }, 400);
    subtotal += p.cents * qty;
    line_items.push({
      quantity: qty,
      price_data: { currency: CURRENCY, unit_amount: p.cents, product_data: { name: p.name } }
    });
  }
  const taxCents = Math.round(subtotal * TAX_RATE);
  if (taxCents > 0) {
    line_items.push({
      quantity: 1,
      price_data: { currency: CURRENCY, unit_amount: taxCents, product_data: { name: "Sales Tax (NY 8.875%)" } }
    });
  }

  const origin = new URL(request.url).origin;
  const params = {
    mode: "payment",
    success_url: `${origin}/?paid={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/?checkout=cancel`,
    payment_method_types: ["card"],
    phone_number_collection: { enabled: true },
    line_items
  };

  try {
    const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { "Authorization": "Bearer " + STRIPE_KEY, "Content-Type": "application/x-www-form-urlencoded" },
      body: formEncode(params).join("&")
    });
    const data = await r.json();
    if (!r.ok) return json({ error: "stripe_error", detail: (data.error && data.error.message) || "unknown" }, 502);
    return json({ url: data.url, id: data.id });
  } catch (e) {
    return json({ error: "stripe_unreachable" }, 502);
  }
}
