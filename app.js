/* =====================================================================
   AreTheyVegan — Chef Debb  |  App logic
   Renders content from data.js + powers all interactive features.
   ===================================================================== */

/* Gradient fallback if a remote food photo fails to load */
const FALLBACKS = [
  "linear-gradient(135deg,#1f3d29,#2a4d35)",
  "linear-gradient(135deg,#2a4d35,#3a5a3f)",
  "linear-gradient(135deg,#1f3d29,#4a4a2f)"
];
function bgImage(url, i = 0){
  return `${url ? `url('${url}'),` : ""} ${FALLBACKS[i % FALLBACKS.length]}`;
}
/* Preload check -> swap to gradient on error */
function safeBg(el, url, i){
  if(!url){ el.style.background = FALLBACKS[i % FALLBACKS.length]; el.style.backgroundSize="cover"; return; }
  const probe = new Image();
  probe.onload  = () => { el.style.backgroundImage = `url('${url}')`; };
  probe.onerror = () => { el.style.background = FALLBACKS[i % FALLBACKS.length]; };
  el.style.background = FALLBACKS[i % FALLBACKS.length];
  el.style.backgroundSize = "cover";
  el.style.backgroundPosition = "center";
  probe.src = url;
}

/* ===================== RENDER: MENU (Summer Launch) ===================== */
function renderMenu(){
  document.getElementById("menuTitle").textContent = MENU.title;
  document.getElementById("menuNote").textContent = MENU.note;
  const wrap = document.getElementById("menuCats");
  wrap.innerHTML = "";
  let i = 0;
  MENU.categories.forEach(cat => {
    const block = document.createElement("div");
    block.className = "menu-cat";
    const grid = document.createElement("div");
    grid.className = "menu-grid";

    cat.items.forEach(d => {
      const idx = i++;
      const slug = slugify(d.name);
      MENU_INDEX[slug] = { name: d.name, price: priceNum(d.price) };
      const n = d.nutrition;
      const opts = d.options
        ? `<div class="dish-opts"><span class="opts-label">${d.options.label}:</span>${d.options.choices.map(c => `<span class="opt-chip">${c}</span>`).join("")}</div>`
        : "";
      const nut = n
        ? `<div class="nutri" title="Approximate nutrition">
             <span><b>${n.cal}</b>Cal</span>
             <span><b>${n.protein}g</b>Protein</span>
             <span><b>${n.carbs}g</b>Carbs</span>
             <span><b>${n.fat}g</b>Fat</span>
             <span><b>${n.fiber}g</b>Fiber</span>
           </div>` : "";
      const card = document.createElement("article");
      card.className = "dish";
      card.innerHTML = `
        <span class="tag">${d.tag || "Featured"}</span>
        <div class="ph"></div>
        <div class="body">
          <h3>${d.name}<span class="price">${d.price || ""}</span></h3>
          <p class="desc">${d.desc || ""}</p>
          ${opts}
          ${d.prep ? `<p class="prep">${d.prep}</p>` : ""}
          ${nut}
          <button class="btn add-cart" onclick="addToCart('${slug}')">🛒 Add to Order · ${d.price}</button>
        </div>`;
      grid.appendChild(card);
      safeBg(card.querySelector(".ph"), d.img, idx);
    });

    block.innerHTML = `<div class="cat-head"><span class="cat-ic">${cat.icon||""}</span><span class="script">${cat.name}</span><span class="ln"></span></div>`;
    block.appendChild(grid);
    wrap.appendChild(block);
  });

  // signature sauces strip
  const sg = document.getElementById("sauceStrip");
  if(sg){
    sg.innerHTML = SAUCES.map(s => `<span class="sauce"><span class="se">${s.emoji}</span>${s.name}</span>`).join("");
  }
}

/* ===================== RENDER: ABOUT + PROMISE ===================== */
function renderAbout(){
  document.getElementById("aboutKicker").textContent = ABOUT.kicker;
  document.getElementById("aboutHeading").textContent = ABOUT.heading;
  document.getElementById("aboutText").innerHTML = ABOUT.paragraphs.map(p => `<p class="desc">${p}</p>`).join("");
  safeBg(document.getElementById("aboutPhoto"), ABOUT.img, 0);

  document.getElementById("promiseKicker").textContent = PROMISE.kicker;
  document.getElementById("promiseHeading").textContent = PROMISE.heading;
  document.getElementById("promiseBody").textContent = PROMISE.body;
  document.getElementById("promiseSignoff").textContent = PROMISE.signoff;
}

/* ===================== RENDER: RECIPES ===================== */
function renderRecipes(){
  const grid = document.getElementById("recipeGrid");
  grid.innerHTML = "";
  RECIPES.forEach((r, i) => {
    const feature = i === 0;               // first recipe = full-width feature
    const card = document.createElement("article");
    card.className = "rcard" + (feature ? " feature" : "");
    card.onclick = () => openRecipe(r.id);
    card.innerHTML = feature
      ? `<div class="ph"></div>
         <div class="body">
           <span class="rcard-flag">Featured Recipe</span>
           <h3>${r.title}</h3>
           <p class="desc">${r.short}</p>
           <div class="meta"><span>⏱ ${r.time}</span><span>🍽 Serves ${r.serves}</span><span>◆ ${r.level}</span></div>
           <span class="btn ghost rcard-cta">View Full Recipe →</span>
         </div>`
      : `<div class="ph"></div>
         <div class="body">
           <h3>${r.title}</h3>
           <p class="desc">${r.short}</p>
           <div class="meta"><span>⏱ ${r.time}</span><span>🍽 Serves ${r.serves}</span><span>◆ ${r.level}</span></div>
           <div class="open">View Full Recipe →</div>
         </div>`;
    grid.appendChild(card);
    safeBg(card.querySelector(".ph"), r.img, i);
  });
}

function openRecipe(id){
  const r = RECIPES.find(x => x.id === id);
  if(!r) return;
  const v = document.getElementById("recipeView");
  safeBg(document.getElementById("rvHero"), r.img, 0);
  document.getElementById("rvScript").textContent = "Recipe";
  document.getElementById("rvTitle").textContent = r.title;
  document.getElementById("rvStory").textContent = r.story;
  document.getElementById("rvMeta").innerHTML = `
    <div><div class="k">Time</div><div class="v">${r.time}</div></div>
    <div><div class="k">Serves</div><div class="v">${r.serves}</div></div>
    <div><div class="k">Level</div><div class="v">${r.level}</div></div>`;
  const al = document.getElementById("rvAllergens");
  al.innerHTML = r.allergens.length
    ? r.allergens.map(a => `<span class="chip">Contains ${a}</span>`).join("")
    : `<span class="chip none">Allergen-Friendly</span>`;
  document.getElementById("rvIng").innerHTML = r.ingredients.map(x => `<li>${x}</li>`).join("");
  document.getElementById("rvSteps").innerHTML = r.steps.map(x => `<li>${x}</li>`).join("");
  v.classList.add("open");
  v.scrollTop = 0;
  document.body.style.overflow = "hidden";
  history.replaceState(null,"",`#recipe/${id}`);
}
function closeRecipe(){
  document.getElementById("recipeView").classList.remove("open");
  document.body.style.overflow = "";
  history.replaceState(null,"","#recipes");
}

/* ===================== RENDER: PRICING ===================== */
function renderPricing(type){
  const noteEl = document.getElementById("priceNote");
  if(noteEl) noteEl.textContent = PRICING.note || "";
  const grid = document.getElementById("priceGrid");
  grid.innerHTML = "";
  PRICING[type].forEach(p => {
    const c = document.createElement("article");
    c.className = "pcard" + (p.featured ? " featured" : "");
    c.innerHTML = `
      ${p.featured ? `<span class="badge">Most Loved</span>` : ""}
      <h3>${p.name}</h3>
      <div class="guests">${p.guests}</div>
      <div class="amt">${p.price}</div>
      <div class="per">${p.per}</div>
      <ul>${p.features.map(f => `<li>${f}</li>`).join("")}</ul>
      <a class="btn ${p.featured ? "" : "ghost"}" href="#booking" onclick="presetBooking('${type}','${p.name.replace(/'/g,"")}')">Book This</a>`;
    grid.appendChild(c);
  });
  document.querySelectorAll(".price-tabs button").forEach(b => b.classList.toggle("active", b.dataset.t === type));
}

/* ===================== RENDER: PORTFOLIO (real clients) ===================== */
function renderPortfolio(){
  const p = PORTFOLIO;
  document.getElementById("pfKicker").textContent = p.kicker;
  document.getElementById("pfHeading").textContent = p.heading;
  document.getElementById("pfIntro").textContent = p.intro;
  const grid = document.getElementById("pfGrid");
  grid.innerHTML = "";
  p.clients.forEach(c => {
    const initials = c.name.split(" ")
      .filter(w => !/^(the|of|and|&|a|an)$/i.test(w))
      .map(w => w[0]).slice(0,2).join("");
    const card = document.createElement("article");
    card.onclick = () => openShow(c, "Portfolio");
    if(c.cardImg){
      // Full-width feature card (photo left, story right)
      card.className = "pf-client feature";
      card.innerHTML = `
        <div class="pf-photo"><span class="pf-photo-chip">Event</span></div>
        <div class="pf-feature-body">
          <h3>${c.name}</h3>
          <span class="pf-tag">${c.tag}</span>
          <div class="pf-type">${c.type}</div>
          <p class="desc">${c.short}</p>
          <span class="btn ghost pf-feature-cta">View Experience →</span>
        </div>`;
      grid.appendChild(card);
      safeBg(card.querySelector(".pf-photo"), c.cardImg, 0);
    } else {
      card.className = "pf-client";
      card.innerHTML = `
        <div class="monogram">${initials}</div>
        <h3>${c.name}</h3>
        <span class="pf-tag">${c.tag}</span>
        <div class="pf-type">${c.type}</div>
        <p class="desc">${c.short}</p>
        <span class="np-open">View Experience →</span>`;
      grid.appendChild(card);
    }
  });
}

/* ===================== RENDER: SOCIAL + FAQ ===================== */
/* Brand-accurate inline SVG logos (link to the real accounts) */
const SICON = {
  instagram: `<svg viewBox="0 0 48 48" aria-hidden="true"><defs><radialGradient id="igg" cx="30%" cy="107%" r="140%"><stop offset="0%" stop-color="#fdf497"/><stop offset="8%" stop-color="#fdf497"/><stop offset="45%" stop-color="#fd5949"/><stop offset="60%" stop-color="#d6249f"/><stop offset="90%" stop-color="#285AEB"/></radialGradient></defs><rect x="2" y="2" width="44" height="44" rx="13" fill="url(#igg)"/><rect x="12" y="12" width="24" height="24" rx="7.5" fill="none" stroke="#fff" stroke-width="3"/><circle cx="24" cy="24" r="6.4" fill="none" stroke="#fff" stroke-width="3"/><circle cx="33.2" cy="14.8" r="2.2" fill="#fff"/></svg>`,
  tiktok: `<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="#000"/><g transform="translate(11.6 9.6) scale(0.0555)"><path fill="#25F4EE" transform="translate(-34 -14)" d="M448 209.91a210.06 210.06 0 0 1-122.77-39.25V349.38A162.55 162.55 0 1 1 185 188.31V278.2a74.62 74.62 0 1 0 52.23 71.18V0l88 0a121.18 121.18 0 0 0 1.86 22.17h0A122.18 122.18 0 0 0 381 102.39a121.43 121.43 0 0 0 67 20.14z"/><path fill="#FE2C55" transform="translate(34 14)" d="M448 209.91a210.06 210.06 0 0 1-122.77-39.25V349.38A162.55 162.55 0 1 1 185 188.31V278.2a74.62 74.62 0 1 0 52.23 71.18V0l88 0a121.18 121.18 0 0 0 1.86 22.17h0A122.18 122.18 0 0 0 381 102.39a121.43 121.43 0 0 0 67 20.14z"/><path fill="#fff" d="M448 209.91a210.06 210.06 0 0 1-122.77-39.25V349.38A162.55 162.55 0 1 1 185 188.31V278.2a74.62 74.62 0 1 0 52.23 71.18V0l88 0a121.18 121.18 0 0 0 1.86 22.17h0A122.18 122.18 0 0 0 381 102.39a121.43 121.43 0 0 0 67 20.14z"/></g></svg>`,
  youtube: `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FF0000" d="M46 24s0-7.4-.94-10.9a5.6 5.6 0 00-3.94-3.96C37.6 8.2 24 8.2 24 8.2s-13.6 0-17.12.94A5.6 5.6 0 002.94 13.1C2 16.6 2 24 2 24s0 7.4.94 10.9a5.6 5.6 0 003.94 3.96C10.4 39.8 24 39.8 24 39.8s13.6 0 17.12-.94a5.6 5.6 0 003.94-3.96C46 31.4 46 24 46 24z"/><path fill="#fff" d="M19.5 31l12-7-12-7z"/></svg>`,
  mail: `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4caf50" d="M45 16.2l-5 2.75-5 4.75L35 40h7c1.657 0 3-1.343 3-3V16.2z"/><path fill="#1e88e5" d="M3 16.2l3.614 1.71L13 23.7V40H6c-1.657 0-3-1.343-3-3V16.2z"/><polygon fill="#e53935" points="35,11.2 24,19.45 13,11.2 12,17 13,23.7 24,31.95 35,23.7 36,17"/><path fill="#c62828" d="M3 12.298V16.2l10 7.5V11.2L9.876 8.859C9.132 8.301 8.228 8 7.298 8 4.924 8 3 9.924 3 12.298z"/><path fill="#fbc02d" d="M45 12.298V16.2l-10 7.5V11.2l3.124-2.341C38.868 8.301 39.772 8 40.702 8 43.076 8 45 9.924 45 12.298z"/></svg>`
};
function renderSocial(){
  const g = document.getElementById("socialGrid");
  g.innerHTML = "";
  SOCIALS.forEach(s => {
    const a = document.createElement("a");
    a.className = "scard"; a.href = s.url; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = `<div class="ic">${SICON[s.icon]||"🔗"}</div><div class="lbl">${s.label}</div><div class="hd">${s.handle}</div>`;
    g.appendChild(a);
  });
}
function renderFaq(){
  const g = document.getElementById("faqList");
  g.innerHTML = "";
  FAQS.forEach(f => {
    const item = document.createElement("div");
    item.className = "faq-item";
    item.innerHTML = `
      <button class="faq-q">${f.q}<span class="pm">+</span></button>
      <div class="faq-a"><p>${f.a}</p></div>`;
    const a = item.querySelector(".faq-a");
    item.querySelector(".faq-q").onclick = () => {
      const open = item.classList.toggle("open");
      a.style.maxHeight = open ? a.scrollHeight + "px" : 0;
    };
    g.appendChild(item);
  });
}

/* ===================== BOOKING ===================== */
/* ===================== BRANDED DATE PICKER ===================== */
const CAL = { view: null, selected: null };
const CAL_MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
function calToday(){ const d = new Date(); d.setHours(0,0,0,0); return d; }
function toggleCalendar(e){
  if(e) e.stopPropagation();
  document.getElementById("calendar").hasAttribute("hidden") ? openCalendar() : closeCalendar();
}
function openCalendar(){
  if(!CAL.view){ const b = CAL.selected || calToday(); CAL.view = new Date(b.getFullYear(), b.getMonth(), 1); }
  document.getElementById("calendar").removeAttribute("hidden");
  document.getElementById("datePick").classList.add("open");
  renderCalendar();
}
function closeCalendar(){
  const cal = document.getElementById("calendar");
  if(cal) cal.setAttribute("hidden", "");
  const dp = document.getElementById("datePick");
  if(dp) dp.classList.remove("open");
}
function calShift(delta){ CAL.view = new Date(CAL.view.getFullYear(), CAL.view.getMonth() + delta, 1); renderCalendar(); }
function calShiftYear(delta){ CAL.view = new Date(CAL.view.getFullYear() + delta, CAL.view.getMonth(), 1); renderCalendar(); }
function renderCalendar(){
  const y = CAL.view.getFullYear(), m = CAL.view.getMonth();
  document.getElementById("calTitle").textContent = `${CAL_MONTHS[m]} ${y}`;
  const first = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  const today = calToday(), sel = CAL.selected;
  let html = "";
  for(let i = 0; i < first; i++) html += `<span class="cal-blank"></span>`;
  for(let d = 1; d <= days; d++){
    const date = new Date(y, m, d);
    const past = date < today;
    const isToday = date.getTime() === today.getTime();
    const isSel = sel && date.getTime() === sel.getTime();
    html += `<button type="button" class="cal-day${isSel ? " sel" : ""}${isToday ? " today" : ""}" ${past ? "disabled" : ""} onclick="pickDate(${y},${m},${d})">${d}</button>`;
  }
  document.getElementById("calGrid").innerHTML = html;
}
function pickDate(y, m, d){
  CAL.selected = new Date(y, m, d);
  document.getElementById("dateInput").value = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  const disp = document.getElementById("dateDisplay");
  disp.textContent = CAL.selected.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  disp.classList.remove("date-placeholder");
  renderCalendar();
  closeCalendar();
}
function resetDatePicker(){
  CAL.selected = null; CAL.view = null;
  const inp = document.getElementById("dateInput"); if(inp) inp.value = "";
  const disp = document.getElementById("dateDisplay");
  if(disp){ disp.textContent = "Select a date…"; disp.classList.add("date-placeholder"); }
}

function switchBookTab(type){
  document.querySelectorAll(".book-tabs button").forEach(b => b.classList.toggle("active", b.dataset.b === type));
  document.getElementById("bookType").value = type;
  const ev = type === "event", shop = type === "shopping";
  document.getElementById("guestLabel").textContent = shop ? "Household Size" : ev ? "Estimated Guests" : "Number of Guests";
  document.getElementById("occasionLabel").textContent = shop ? "What are you shopping for?" : ev ? "Event Type" : "Occasion";
  document.getElementById("dateLabel").textContent = shop ? "Preferred Call Date" : ev ? "Preferred Event Date" : "Preferred Date";
  document.getElementById("packageLabel").textContent = shop ? "Which Store?" : "Package";
  document.getElementById("locationLabel").textContent = shop ? "Store Location / City" : "Location";
  const occ = document.querySelector("[name='occasion']");
  if(occ) occ.placeholder = shop ? "Weekly haul, pantry restock…" : "Birthday, retreat, wedding…";
  // swap the second dropdown: stores for shopping, packages otherwise
  const sel = document.getElementById("bk_package");
  sel.innerHTML = shop
    ? `<option value="">Select a store…</option>` + STORES.map(s => `<option>${s.name}</option>`).join("") + `<option>Another store</option>`
    : `<option value="">Select a package…</option>` + PRICING[ev ? "event" : "private"].map(p => `<option>${p.name} · ${p.per}</option>`).join("");
}
function presetBooking(type, name){
  switchBookTab(type);
  const sel = document.getElementById("bk_package");
  [...sel.options].forEach(o => { if(o.text.startsWith(name)) sel.value = o.value; });
  toast("Package selected — finish your request below");
}
function submitBooking(e){
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form).entries());
  // store request locally (demo) so nothing is lost
  try{
    const all = JSON.parse(localStorage.getItem("atv_bookings")||"[]");
    all.push({ ...data, at: new Date().toISOString() });
    localStorage.setItem("atv_bookings", JSON.stringify(all));
  }catch(err){}
  form.style.display = "none";
  const ok = document.getElementById("bookSuccess");
  ok.classList.add("show");
  document.getElementById("bookName").textContent = (data.name||"").split(" ")[0] || "there";
}
function newBooking(){
  document.getElementById("bookSuccess").classList.remove("show");
  const f = document.getElementById("bookForm");
  f.reset(); f.style.display = "block";
  resetDatePicker();
}

/* ===================== ASK CHEF DEBB ===================== */
function submitAsk(e){
  e.preventDefault();
  const f = e.target;
  f.reset();
  toast("Message sent! Chef Debb will reply soon 💚");
}

/* ===================== CART + CHECKOUT ===================== */
/* Items -> cart -> NYC tax -> total -> pay via Cash App / card / in person */
const LS_CART = "atv_cart_v1";
const MENU_INDEX = {};              // slug -> {name, price} (built in renderMenu)
let CART = loadCart();              // slug -> {name, price, qty}
let CK = { step: "cart", method: null, order: null };

function slugify(s){ return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,""); }
function priceNum(p){ const n = parseFloat(String(p).replace(/[^0-9.]/g,"")); return isNaN(n) ? 0 : n; }
function money(n){ return "$" + n.toFixed(2); }

function loadCart(){ try{ return JSON.parse(localStorage.getItem(LS_CART)) || {}; }catch(e){ return {}; } }
function saveCart(){ try{ localStorage.setItem(LS_CART, JSON.stringify(CART)); }catch(e){} }

function cartCount(){ return Object.values(CART).reduce((a,x)=>a+x.qty,0); }
function cartSubtotal(){ return Object.values(CART).reduce((a,x)=>a+x.qty*x.price,0); }
function cartTax(){ return cartSubtotal() * PAYMENT.taxRate; }
function cartTotal(){ return cartSubtotal() + cartTax(); }

function addToCart(slug){
  const m = MENU_INDEX[slug]; if(!m) return;
  if(CART[slug]) CART[slug].qty++;
  else CART[slug] = { name: m.name, price: m.price, qty: 1 };
  saveCart(); updateCartUI();
  toast(`${m.name} added to your order 🌱`);
}
function changeQty(slug, d){
  if(!CART[slug]) return;
  CART[slug].qty += d;
  if(CART[slug].qty <= 0) delete CART[slug];
  saveCart(); updateCartUI();
}
function removeFromCart(slug){ delete CART[slug]; saveCart(); updateCartUI(); }

function openCart(){ CK.step = "cart"; CK.method = null; document.body.classList.add("cart-open"); renderCartDrawer(); }
function closeCart(){ document.body.classList.remove("cart-open"); }
function updateCartUI(){
  const c = cartCount();
  document.getElementById("cartCount").textContent = c;
  const fab = document.getElementById("cartFab");
  fab.classList.toggle("has-items", c > 0);
  const label = document.getElementById("cartFabLabel");
  if(label) label.textContent = c > 0 ? `View Order · ${money(cartTotal())}` : "Order Online";
  if(document.body.classList.contains("cart-open")) renderCartDrawer();
}

function totalsHTML(){
  return `<div class="totals">
    <div><span>Subtotal</span><span>${money(cartSubtotal())}</span></div>
    <div><span>${PAYMENT.taxLabel}</span><span>${money(cartTax())}</span></div>
    <div class="grand"><span>Total</span><span>${money(cartTotal())}</span></div>
  </div>`;
}

function renderCartDrawer(){
  const body = document.getElementById("cartBody");
  const foot = document.getElementById("cartFoot");
  const title = document.getElementById("cartTitle");

  /* ---- STEP: order review ---- */
  if(CK.step === "cart"){
    title.textContent = "Your Order";
    const slugs = Object.keys(CART);
    body.innerHTML = slugs.length
      ? slugs.map(s => { const x = CART[s]; return `
        <div class="ci">
          <div style="flex:1">
            <div class="ci-name">${x.name}</div>
            <div class="ci-price">${money(x.price)} each</div>
          </div>
          <div class="qty">
            <button onclick="changeQty('${s}',-1)" aria-label="Less">−</button>
            <span>${x.qty}</span>
            <button onclick="changeQty('${s}',1)" aria-label="More">+</button>
          </div>
          <button class="ci-remove" onclick="removeFromCart('${s}')" aria-label="Remove">✕</button>
        </div>`; }).join("")
      : `<div class="cart-empty">
           <div style="font-size:2.4rem">🛒</div>
           <p class="desc">Your order is empty.<br>Add a dish from the Summer Launch Menu!</p>
           <a class="btn ghost" href="#menu" onclick="closeCart()" style="margin-top:16px">Browse the Menu</a>
         </div>`;
    foot.innerHTML = slugs.length
      ? totalsHTML() + `<button class="btn" style="width:100%;margin-top:14px" onclick="CK.step='pay';renderCartDrawer()">Continue to Payment</button>`
      : "";
    return;
  }

  /* ---- STEP: choose payment ---- */
  if(CK.step === "pay"){
    title.textContent = "Payment";
    const sel = m => CK.method === m ? " sel" : "";
    let panel = "";
    if(CK.method === "cashapp"){
      const amt = cartTotal().toFixed(2);
      panel = `<div class="pay-panel">
        <p class="desc" style="text-align:center">Send your total to Chef Debb on Cash App:</p>
        <div class="cashtag">${PAYMENT.cashtag}</div>
        <a class="btn" style="width:100%;text-align:center" target="_blank" rel="noopener"
           href="${PAYMENT.cashappUrl}/${amt}">Open Cash App — Pay ${money(cartTotal())}</a>
        <button class="btn ghost" style="width:100%;margin-top:10px" onclick="completeOrder('Cash App')">I've Sent the Payment</button>
      </div>`;
    } else if(CK.method === "card"){
      panel = `<div class="pay-panel">
        <p class="desc">You'll be taken to Stripe's secure checkout to pay with any debit or credit card. Your card details are entered on Stripe — never stored on this site.</p>
        <button class="btn" style="width:100%;margin-top:14px" id="stripeBtn" onclick="startStripeCheckout()">Pay ${money(cartTotal())} by Card</button>
        <p class="demo-note" id="stripeNote">🔒 Secure checkout powered by Stripe</p>
      </div>`;
    } else if(CK.method === "person"){
      panel = `<div class="pay-panel">
        <p class="desc">Reserve your order now and pay when you pick up or when Chef Debb arrives — physical cash and tap-to-pay (Apple&nbsp;Pay / contactless card) accepted in person.</p>
        <button class="btn" style="width:100%;margin-top:12px" onclick="completeOrder('In Person — Cash or Tap-to-Pay')">Place Order — Pay In Person</button>
      </div>`;
    }
    body.innerHTML = `
      ${totalsHTML()}
      <div class="pay-methods">
        <div class="pm${sel("cashapp")}" onclick="CK.method='cashapp';renderCartDrawer()">
          <span class="ic">💵</span><div><h4>Cash App</h4><p>Pay ${PAYMENT.cashtag} instantly</p></div>
        </div>
        <div class="pm${sel("card")}" onclick="CK.method='card';renderCartDrawer()">
          <span class="ic">💳</span><div><h4>Debit / Credit Card</h4><p>Secure card payment via Stripe</p></div>
        </div>
        <div class="pm${sel("person")}" onclick="CK.method='person';renderCartDrawer()">
          <span class="ic">🤝</span><div><h4>In Person</h4><p>Cash or tap-to-pay at handoff</p></div>
        </div>
      </div>
      ${panel}`;
    foot.innerHTML = `<button class="btn ghost" style="width:100%" onclick="CK.step='cart';renderCartDrawer()">← Back to Order</button>`;
    return;
  }

  /* ---- STEP: confirmation ---- */
  if(CK.step === "done"){
    title.textContent = "Order Confirmed";
    const o = CK.order;
    body.innerHTML = `
      <div class="done-check">✓</div>
      <h3 style="font-family:var(--f-title);font-weight:800;text-align:center;font-size:1.4rem">Thank you!</h3>
      <p class="desc" style="text-align:center;margin:10px 0 18px">Order <b style="color:var(--gold)">${o.id}</b> is in.<br>Chef Debb will confirm details by email shortly.</p>
      <div class="ci-list">
        ${o.items.map(x => `<div class="ci"><div class="ci-name" style="flex:1">${x.qty}× ${x.name}</div><div class="ci-price">${money(x.qty*x.price)}</div></div>`).join("")}
      </div>
      <div class="totals" style="margin-top:12px">
        <div><span>Subtotal</span><span>${money(o.subtotal)}</span></div>
        <div><span>${PAYMENT.taxLabel}</span><span>${money(o.tax)}</span></div>
        <div class="grand"><span>Total</span><span>${money(o.total)}</span></div>
      </div>
      <p class="desc" style="text-align:center;margin-top:14px">Payment method: <b>${o.method}</b></p>`;
    foot.innerHTML = `<button class="btn" style="width:100%" onclick="closeCart()">Done</button>`;
    return;
  }
}

/* Real Stripe checkout: post the cart to the server, which creates a
   hosted Checkout Session and returns its URL; we redirect there. */
async function startStripeCheckout(){
  const btn = document.getElementById("stripeBtn");
  const note = document.getElementById("stripeNote");
  if(!btn) return;
  btn.disabled = true; btn.textContent = "Opening secure checkout…";
  try{
    const items = Object.entries(CART).map(([slug, x]) => ({ slug, qty: x.qty }));
    const res = await fetch(PAYMENT.checkoutEndpoint, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items })
    });
    const ct = res.headers.get("content-type") || "";
    if(!ct.includes("application/json")) throw new Error("not_connected");
    const j = await res.json();
    if(res.ok && j.url){ window.location.href = j.url; return; }   // -> Stripe
    throw new Error(j.error || ("http_" + res.status));
  }catch(err){
    btn.disabled = false; btn.textContent = "Pay " + money(cartTotal()) + " by Card";
    const m = String(err.message || "");
    if(note){
      note.style.color = "var(--coral)";
      note.textContent = (m.includes("not_connected") || m.includes("not_configured"))
        ? "Card checkout isn't switched on yet — the Stripe key needs to be added on the server. Please use Cash App or in-person for now."
        : "Couldn't reach checkout. Please try again, or use Cash App / in-person.";
    }
  }
}

/* On returning from Stripe (?paid=<session_id> or ?checkout=cancel),
   verify the session, then confirm & clear the cart. */
async function handlePaymentReturn(){
  const params = new URLSearchParams(location.search);
  const sid = params.get("paid");
  const canceled = params.get("checkout") === "cancel";
  if(sid){
    let paid = false;
    try{
      const r = await fetch(PAYMENT.statusEndpoint + "?session_id=" + encodeURIComponent(sid));
      if((r.headers.get("content-type") || "").includes("application/json")){
        const j = await r.json();
        paid = !!j.paid;
      }
    }catch(e){ /* couldn't verify */ }
    if(paid && cartCount() > 0){
      completeOrder("Card (Stripe)");
      document.body.classList.add("cart-open");
      renderCartDrawer();
    } else if(paid){
      toast("Payment received — thank you! 🌱");
    } else {
      toast("We couldn't confirm that payment. Your order is still saved.");
    }
    history.replaceState(null, "", location.pathname);
  } else if(canceled){
    toast("Checkout canceled — your order is still in your cart.");
    history.replaceState(null, "", location.pathname);
  }
}

function completeOrder(method){
  const order = {
    id: "ATV-" + Date.now().toString().slice(-6),
    items: Object.values(CART),
    subtotal: cartSubtotal(), tax: cartTax(), total: cartTotal(),
    method, at: new Date().toISOString()
  };
  try{
    const all = JSON.parse(localStorage.getItem("atv_orders") || "[]");
    all.push(order);
    localStorage.setItem("atv_orders", JSON.stringify(all));
  }catch(e){}
  CART = {}; saveCart();
  CK = { step: "done", method: null, order };
  updateCartUI(); renderCartDrawer();
}

/* ===================== NON-PROFIT WORK ===================== */
function renderNonprofits(){
  const n = NONPROFITS;
  document.getElementById("npKicker").textContent = n.kicker;
  document.getElementById("npHeading").textContent = n.heading;
  document.getElementById("npIntro").textContent = n.intro;
  const grid = document.getElementById("npGrid");
  grid.innerHTML = "";
  n.items.forEach((it, i) => {
    const card = document.createElement("article");
    card.className = "np-card";
    card.onclick = () => openShow(it, n.kicker);
    card.innerHTML = `
      <div class="np-emblem">${it.emblem}</div>
      <h3>${it.name}</h3>
      <div class="np-sub">${it.sub}</div>
      <p class="desc">${it.short}</p>
      <span class="np-open">Read the Story →</span>`;
    grid.appendChild(card);
  });
}

/* ===================== SHOP WITH ME ===================== */
function renderShop(){
  const s = SHOP;
  document.getElementById("shopKicker").textContent = s.kicker;
  document.getElementById("shopHeading").textContent = s.heading;
  document.getElementById("shopIntro").textContent = s.intro;
  document.getElementById("storesLabel").textContent = s.storesLabel;
  document.getElementById("shopCta").textContent = s.cta;
  document.getElementById("shopPoints").innerHTML = s.points.map(p =>
    `<div class="shop-point"><span class="sp-ic">${p.icon}</span><p>${p.t}</p></div>`).join("");
  document.getElementById("storeGrid").innerHTML = STORES.map(st =>
    `<div class="store" title="${st.name}">${st.img
      ? `<img src="${st.img}" alt="${st.name}" loading="lazy">`
      : (st.svg || "")}</div>`).join("");
}

/* ===================== SHOWCASE DETAIL VIEW (generic) =====================
   Shared expandable overlay — used by non-profits and client portfolio.
   Renders story paragraphs, highlights, photo gallery & videos. */
function openShow(item, kicker){
  const v = document.getElementById("showView");
  safeBg(document.getElementById("svHero"), item.img, 0);
  document.getElementById("svKicker").textContent = kicker || "Showcase";
  document.getElementById("svTitle").textContent = item.name;
  document.getElementById("svSub").textContent = item.sub || "";

  let html = "";
  if(item.story && item.story.length)
    html += item.story.map(p => `<p class="desc sv-p">${p}</p>`).join("");
  if(item.highlights && item.highlights.length)
    html += `<div class="sv-highlights"><h3>Highlights</h3><ul>${item.highlights.map(h => `<li>${h}</li>`).join("")}</ul></div>`;
  if(item.videos && item.videos.length)
    html += `<div class="sv-gallery">${item.videos.map(src => `
      <video class="sv-media" controls playsinline preload="metadata" src="${src}"></video>`).join("")}</div>`;
  if(item.gallery && item.gallery.length)
    html += `<div class="sv-gallery">${item.gallery.map(src => `
      <div class="sv-media sv-photo" style="background-image:url('${src}')"></div>`).join("")}</div>`;
  if((!item.gallery || !item.gallery.length) && (!item.videos || !item.videos.length))
    html += `<p class="sv-coming">📸 Photos & videos from Chef Debb's kitchen are on the way.</p>`;

  document.getElementById("svBody").innerHTML = html;
  v.classList.add("open");
  v.scrollTop = 0;
  document.body.style.overflow = "hidden";
}
function closeShow(){
  document.getElementById("showView").classList.remove("open");
  document.body.style.overflow = "";
}

/* ===================== CLASSES ===================== */
function renderClasses(){
  const c = CLASSES;
  document.getElementById("classKicker").textContent = c.kicker;
  document.getElementById("classHeading").textContent = c.heading;
  document.getElementById("classIntro").textContent = c.intro;

  // Promo feature band (image + copy + value pills)
  safeBg(document.getElementById("classHeroImg"), c.image, 0);
  document.getElementById("classPromoHeading").textContent = c.promoHeading;
  document.getElementById("classPromoBody").textContent = c.promoBody;
  document.getElementById("classPromoCta").textContent = c.promoCta;
  document.getElementById("classMeta").innerHTML = `
    <span class="cmeta">📍 ${c.location}</span>
    <span class="cmeta">🔁 ${c.cadence}</span>
    <span class="cmeta">👥 ${c.audience}</span>`;

  // What you'll learn — icon cards
  document.getElementById("classLearnKicker").textContent = c.learnKicker;
  document.getElementById("classExpect").innerHTML = c.expect.map(x => `
    <div class="learn-card"><span class="learn-ic">${x.icon}</span><p>${x.t}</p></div>`).join("");

  // How it works — 3 steps
  document.getElementById("classSteps").innerHTML = c.steps.map(s => `
    <div class="step"><span class="step-n">${s.n}</span><h4>${s.t}</h4><p>${s.d}</p></div>`).join("");

  // Plans
  document.getElementById("classFormats").innerHTML = c.formats.map(f => `
    <div class="plan${f.featured ? " featured" : ""}">
      ${f.featured ? `<span class="plan-badge">Most Popular</span>` : ""}
      <div class="plan-ic">${f.icon}</div>
      <h3>${f.name}</h3>
      <p class="plan-desc">${f.desc}</p>
      <div class="plan-price"><span class="plan-amt">${f.price}</span><span class="plan-per">${f.per}</span></div>
      <ul>${f.features.map(x => `<li>${x}</li>`).join("")}</ul>
      <a class="btn ${f.featured ? "" : "ghost"} plan-cta" href="#live">${f.cta}</a>
    </div>`).join("");
}

/* ===================== LIVESTREAM + LABELED CHAT ===================== */
let LIVE_USER = null;
const ROLE_COLORS = {
  "Chef": "#d4af61",
  "Culinary Student": "#b6a4d6",
  "Home Cook": "#9bae8f",
  "Food Enthusiast": "#e7cd8f",
  "Nutrition Pro": "#8c79b8",
  "Curious Beginner": "#cdc6b4"
};
/* Demo attendees so Chef Debb can see how labeled chat looks */
const CHAT_SEED = [
  { n: "Maria L.",  r: "Culinary Student", m: "Excited for knife skills today!" },
  { n: "James C.",  r: "Chef",             m: "That jerk marinade ratio was 🔥 last class" },
  { n: "Ayesha K.", r: "Home Cook",        m: "Making this for my family tonight" },
  { n: "Devon P.",  r: "Curious Beginner", m: "First time here — hi everyone! 👋" }
];

function renderLive(){
  const player = document.getElementById("livePlayer");
  if(LIVESTREAM.embedUrl){
    player.innerHTML = `<iframe class="live-frame" src="${LIVESTREAM.embedUrl}" title="Chef Debb LIVE"
      allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  } else {
    if(LIVESTREAM.offlineImg){
      player.style.background = `linear-gradient(rgba(13,26,18,.82),rgba(13,26,18,.92)), url('${LIVESTREAM.offlineImg}') center/cover`;
    }
    player.innerHTML = `
      <div class="live-off">
        <span class="live-badge"><span class="dot"></span>OFFLINE</span>
        <div class="script" style="font-size:2rem;color:var(--gold)">See you in the kitchen</div>
        <p class="desc" style="max-width:420px;margin:10px auto 6px">${LIVESTREAM.offlineNote}</p>
        <p class="next-class">Next class: <b>${LIVESTREAM.nextClass}</b></p>
        <button class="btn" onclick="openNotify()" style="margin-top:14px">🔔 Get Live Alerts</button>
      </div>`;
  }
  renderChat();
}

function renderChat(){
  const box = document.getElementById("liveChat");
  if(!LIVE_USER){
    box.innerHTML = `
      <div class="chat-join">
        <h3>Join the Live Chat</h3>
        <p class="desc" style="margin-bottom:16px">Add your real name and pick a label so Chef Debb knows exactly who's in the room.</p>
        <form onsubmit="joinLive(event)">
          <div class="frow" style="margin-bottom:12px">
            <div class="field"><label>First Name</label><input id="lc_first" required placeholder="First name"></div>
            <div class="field"><label>Last Name</label><input id="lc_last" required placeholder="Last name"></div>
          </div>
          <div class="field" style="margin-bottom:16px"><label>I am a…</label>
            <select id="lc_role">${LIVESTREAM.chatRoles.map(r => `<option>${r}</option>`).join("")}</select>
          </div>
          <button class="btn lav" style="width:100%" type="submit">Join Live Chat</button>
        </form>
      </div>`;
    return;
  }
  box.innerHTML = `
    <div class="chat-head">
      <div>
        <div class="chat-title">Live Chat</div>
        <div class="chat-you">You're in as <b>${LIVE_USER.first} ${LIVE_USER.last}</b>
          <span class="crole" style="border-color:${ROLE_COLORS[LIVE_USER.role]};color:${ROLE_COLORS[LIVE_USER.role]}">${LIVE_USER.role}</span>
        </div>
      </div>
    </div>
    <div class="chat-msgs" id="chatMsgs"></div>
    <form class="chat-send" onsubmit="sendChat(event)">
      <input id="chatInput" placeholder="Say hi to Chef Debb…" autocomplete="off">
      <button class="btn" type="submit" style="padding:12px 20px">Send</button>
    </form>
    <p class="demo-note">Demo chat preview — connects to the real stream chat at launch</p>`;
  const msgs = document.getElementById("chatMsgs");
  CHAT_SEED.forEach(s => addChatMsg(s.n, s.r, s.m));
  addChatMsg(`${LIVE_USER.first} ${LIVE_USER.last}`, LIVE_USER.role, "joined the chat 🌱", true);
  msgs.scrollTop = msgs.scrollHeight;
}

function addChatMsg(name, role, text, you){
  const msgs = document.getElementById("chatMsgs");
  if(!msgs) return;
  const color = ROLE_COLORS[role] || "#cdc6b4";
  const el = document.createElement("div");
  el.className = "cmsg" + (you ? " you" : "");
  el.innerHTML = `<span class="cname">${name}</span>
    <span class="crole" style="border-color:${color};color:${color}">${role}</span>
    <div class="ctext">${text}</div>`;
  msgs.appendChild(el);
  msgs.scrollTop = msgs.scrollHeight;
}

function joinLive(e){
  e.preventDefault();
  LIVE_USER = {
    first: document.getElementById("lc_first").value.trim(),
    last:  document.getElementById("lc_last").value.trim(),
    role:  document.getElementById("lc_role").value
  };
  renderChat();
  toast(`Welcome, ${LIVE_USER.first}! You're in the chat 💚`);
}

function sendChat(e){
  e.preventDefault();
  const input = document.getElementById("chatInput");
  const t = input.value.trim();
  if(!t) return;
  addChatMsg(`${LIVE_USER.first} ${LIVE_USER.last}`, LIVE_USER.role, t, true);
  input.value = "";
}

/* ===================== LIVE-ALERT NOTIFICATIONS ===================== */
const LS_NOTIFY = "atv_notify_v1";
const LS_NOTIFY_SEEN = "atv_notify_seen_v1";
function initNotify(){
  // auto-show only once per visitor; the "Get Live Alerts" buttons can always reopen it
  try{ if(localStorage.getItem(LS_NOTIFY) || localStorage.getItem(LS_NOTIFY_SEEN)) return; }catch(e){}
  setTimeout(() => {
    try{
      if(localStorage.getItem(LS_NOTIFY) || localStorage.getItem(LS_NOTIFY_SEEN)) return;
      localStorage.setItem(LS_NOTIFY_SEEN, "1");
      openNotify();
    }catch(e){ openNotify(); }
  }, 7000);
}
function openNotify(){ document.getElementById("notifyPop").classList.add("show"); }
function closeNotify(dismissed){
  document.getElementById("notifyPop").classList.remove("show");
  if(dismissed){ try{ localStorage.setItem(LS_NOTIFY, JSON.stringify({dismissed:true})); }catch(e){} }
}
function submitNotify(e){
  e.preventDefault();
  const data = {
    email: document.getElementById("nt_email").value,
    phone: document.getElementById("nt_phone").value,
    at: new Date().toISOString()
  };
  try{ localStorage.setItem(LS_NOTIFY, JSON.stringify(data)); }catch(err){}
  closeNotify(false);
  toast("You're on the list! We'll alert you when Chef Debb goes live 🔔");
}

/* ===================== UI plumbing ===================== */
function toast(msg){
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(window.__t); window.__t = setTimeout(() => t.classList.remove("show"), 2600);
}
function initNav(){
  const nav = document.getElementById("nav");
  window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 40));
  document.getElementById("menuToggle").onclick = () =>
    document.getElementById("navLinks").classList.toggle("open");
  document.querySelectorAll("#navLinks a").forEach(a =>
    a.addEventListener("click", () => document.getElementById("navLinks").classList.remove("open")));
}

/* ===================== INIT ===================== */
function applyBrand(){
  document.querySelectorAll("[data-brand-slogan]").forEach(el => el.textContent = BRAND.slogan);
  document.querySelectorAll("[data-brand-tagline]").forEach(el => el.textContent = BRAND.tagline);
}
window.addEventListener("DOMContentLoaded", () => {
  applyBrand();
  renderMenu();
  renderAbout();
  renderRecipes();
  renderPricing("private");
  renderPortfolio();
  renderSocial();
  renderFaq();
  switchBookTab("private");
  initNav();
  updateCartUI();
  renderClasses();
  renderLive();
  renderNonprofits();
  renderShop();
  initNotify();
  handlePaymentReturn();

  // deep-link to a recipe (#recipe/<id>)
  if(location.hash.startsWith("#recipe/")){
    const id = location.hash.split("/")[1];
    if(RECIPES.find(r => r.id === id)) setTimeout(() => openRecipe(id), 200);
  }
  // close overlays with Escape
  document.addEventListener("keydown", e => {
    if(e.key === "Escape"){ closeRecipe(); closeCart(); closeNotify(false); closeShow(); closeCalendar(); }
  });
  // close the date calendar when clicking outside it
  document.addEventListener("click", e => {
    const dp = document.getElementById("datePick");
    if(dp && dp.classList.contains("open") && !dp.contains(e.target)) closeCalendar();
  });
});
