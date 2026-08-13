/* =====================================================================
   Cloudflare Pages Function  ->  GET /api/checkout-status?session_id=…
   Reports whether a Stripe Checkout Session was paid (used on return).
   Mirrors server.js. Needs STRIPE_SECRET_KEY in the Pages env.
   ===================================================================== */
const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });

export async function onRequestGet(context) {
  const { request, env } = context;
  const STRIPE_KEY = env.STRIPE_SECRET_KEY;
  if (!STRIPE_KEY) return json({ error: "stripe_not_configured" }, 503);

  const sid = new URL(request.url).searchParams.get("session_id");
  if (!sid || !/^cs_[A-Za-z0-9_]+$/.test(sid)) return json({ error: "bad_session" }, 400);

  try {
    const r = await fetch("https://api.stripe.com/v1/checkout/sessions/" + encodeURIComponent(sid), {
      headers: { "Authorization": "Bearer " + STRIPE_KEY }
    });
    const d = await r.json();
    if (!r.ok) return json({ error: "stripe_error" }, 502);
    return json({
      paid: d.payment_status === "paid",
      status: d.payment_status,
      amount_total: d.amount_total,
      email: d.customer_details && d.customer_details.email
    });
  } catch (e) {
    return json({ error: "stripe_unreachable" }, 502);
  }
}
