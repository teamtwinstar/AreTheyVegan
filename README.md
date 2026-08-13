<h1 align="center">AreTheyVegan — by Chef Debb</h1>

<p align="center">
  <strong>Elevated, exclusively plant-based private dining, catering &amp; vegan culinary experiences.</strong><br>
  A fully responsive marketing &amp; booking website for a vegan private chef.
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black">
  <img alt="No build step" src="https://img.shields.io/badge/build-none-2a4d35">
</p>

---

## ✨ Overview

A self-contained, no-build static website. Just plain **HTML, CSS, and vanilla JavaScript** — open `index.html` and it runs. All site content is data-driven from a single file (`data.js`) so the chef can update menus, recipes, pricing, and portfolios without touching code.

## 🌿 Features

| Section | What it does |
| --- | --- |
| **Hero** | Bold, instantly-visible `AreTheyVegan` brand title |
| **Services** | Private experiences, catering, and culinary lessons |
| **Exclusive Monthly Menu** | Curated dishes with a built-in **Edit mode** to change the month / add / edit / remove dishes (persists via `localStorage`) |
| **Recipes** | Card grid → click any card for a full recipe page (ingredients, method, allergens, time) |
| **Pricing** | Tabbed **Private Client** and **Event** packages with starting rates |
| **Portfolio** | Separate showcases for private clients and event / brand clients |
| **Booking** | Tabbed **private** &amp; **event** booking forms (saved to `localStorage` for the demo) |
| **Ask Chef Debb** | Question form + FAQ accordion (catering, allergens, custom menus) |
| **Connect** | Social media links (Instagram, TikTok, YouTube, email) |

## 🎨 Design System

**Earthy palette** — forest greens, gold, lavender, and cream (inspired by the brand flyer).

**Four-font typographic system**, each with a single job:

| Font | Role |
| --- | --- |
| **Playfair Display** | Bold titles only |
| **Montserrat** | Medium, skinny, tracked sub-titles |
| **Great Vibes** | Cursive special titles &amp; naming |
| **Cormorant Garamond** (300) | Thin description / body text |

Fonts load from Google Fonts; colors are defined as CSS custom properties at the top of `styles.css`.

## 📁 Project Structure

```
AreTheyVegan/
├── index.html      # Page markup & section scaffolding
├── styles.css      # Full design system (palette + 4-font setup + layout)
├── app.js          # Rendering + all interactive behavior
├── data.js         # ← EDIT THIS: all site content lives here
├── assets/         # Drop owned images here (optional)
└── README.md
```

## 🚀 Getting Started

**Option A — open directly**

Just open `index.html` in any modern browser.

**Option B — local server** (recommended; avoids browser file-path restrictions)

```bash
# Python 3
python3 -m http.server 8077
# then visit http://localhost:8077

# …or Node
npx serve .
```

## ✏️ Editing Content

Everything the chef needs to change lives in **`data.js`**:

- `BRAND` — slogans &amp; taglines used across the site
- `MENU` — the launch menu: categories, dishes, descriptions, prices, sauce options &amp; nutrition
- `SAUCES` — the signature sauces strip
- `ABOUT` — the "Meet the Chef" story
- `PROMISE` — the "Our Promise" statement
- `RECIPES` — add a recipe (auto-creates a card + full detail page)
- `PRICING` — private &amp; event packages and rates
- `PRIVATE_CLIENTS` / `EVENT_CLIENTS` — portfolio showcases
- `SOCIALS` — social links
- `FAQS` — common questions

Add a new dish by dropping another object into the relevant `MENU.categories[].items` array — the card, nutrition row, and sauce chips render automatically.

## 🌐 Deploying

This is a static site, so it deploys almost anywhere.

### Hostinger

**Easiest — static hosting (recommended):** no `package.json` needed. In hPanel open **File Manager** (or use FTP) and upload the contents of this folder into **`public_html`**. The site loads from `index.html` immediately.

**Node.js app hosting:** if you're using Hostinger's Node.js / auto-deploy flow, it looks for a `package.json` — which is included here.
- **Build command:** `npm install` (or leave blank)
- **Start command:** `npm start`
- **Entry file:** `server.js`

`server.js` is a tiny zero-dependency Node server that binds to Hostinger's provided `PORT`, serves the static files, **and powers real card checkout** (see below).

## 💳 Card Payments (Stripe)

Customers can pay by debit/credit card through **Stripe's secure hosted checkout**. Card details are entered on Stripe — never on this site or its server.

**Requirements**
- The site must run on **Node hosting** (i.e. `npm start` / `server.js`), *not* plain static file hosting. On static hosting the card option shows a friendly "not switched on" note and Cash App / in-person still work.
- Set one environment variable: **`STRIPE_SECRET_KEY`**.

**Go live in 3 steps**
1. In the [Stripe Dashboard](https://dashboard.stripe.com) → **Developers → API keys**, copy the **Secret key**. Use the **test** key (`sk_test_…`) first, then the **live** key (`sk_live_…`) when ready.
2. Add it as an environment variable on your host (never in the code/repo):
   - **Hostinger Node app:** hPanel → your Node app → **Environment variables** → add `STRIPE_SECRET_KEY` = your key. Restart the app.
   - **Local test:** `STRIPE_SECRET_KEY=sk_test_... npm start`
3. Done. On startup the log prints `Stripe ENABLED`. Add a dish to the cart → **Debit / Credit Card** → you're redirected to Stripe.

**Test card:** `4242 4242 4242 4242`, any future expiry, any CVC, any ZIP.

**How it works / safety**
- The browser posts only item slugs + quantities. `server.js` looks up prices in its own authoritative list (`PRICES`) and adds NYC tax (8.875%) — the customer can never tamper with prices.
- The endpoints are `POST /api/create-checkout-session` and `GET /api/checkout-status`; they call Stripe's REST API with the built-in `fetch`, so **there's still nothing to `npm install`**.
- **Keep `PRICES` in `server.js` in sync with the menu prices in `data.js`.**
- For production-grade order tracking, add a Stripe **webhook** to record paid orders server-side (current confirmation verifies the session on return, which is fine for a small operation).

### GitHub Pages

1. Push this repo to GitHub.
2. **Settings → Pages → Build and deployment → Source: `Deploy from a branch`**.
3. Select branch `main` and folder `/ (root)`, then **Save**.
4. Your site goes live at `https://<username>.github.io/<repo-name>/`.

> Also works as-is on Netlify, Vercel, or Cloudflare Pages — no build command needed.

## 🔭 Roadmap / Next Steps

- Wire the booking &amp; question forms to a real inbox (Formspree / email backend)
- Replace stock Unsplash photos with the chef's own dish &amp; client imagery
- Optional CMS so non-technical edits happen outside `data.js`

## 📄 License

Released under the [MIT License](LICENSE).

<p align="center"><em>Good Food. High Vibes. Real Healing.</em></p>
