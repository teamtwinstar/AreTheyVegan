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

/* ---------- Local storage helpers (so edits persist for the demo) ---------- */
const LS_MENU = "atv_menu_v1";
function getMenu(){
  try{ const s = localStorage.getItem(LS_MENU); if(s) return JSON.parse(s); }catch(e){}
  return MONTHLY_MENU;
}
function saveMenu(m){ try{ localStorage.setItem(LS_MENU, JSON.stringify(m)); }catch(e){} }

/* ===================== RENDER: MONTHLY MENU ===================== */
function renderMenu(){
  const menu = getMenu();
  document.getElementById("menuMonth").textContent = menu.month;
  document.getElementById("menuNote").textContent = menu.note;
  const grid = document.getElementById("menuGrid");
  grid.innerHTML = "";
  menu.dishes.forEach((d, i) => {
    const card = document.createElement("article");
    card.className = "dish";
    card.innerHTML = `
      <span class="tag">${d.tag || "Featured"}</span>
      <div class="ph" data-i="${i}"></div>
      <div class="body">
        <h3>${d.name}<span class="price">${d.price || ""}</span></h3>
        <p class="desc">${d.desc || ""}</p>
        ${editMode ? `<div style="margin-top:14px;display:flex;gap:8px">
          <button class="btn ghost" style="padding:8px 16px;font-size:.6rem" onclick="editDish(${i})">Edit</button>
          <button class="btn ghost" style="padding:8px 16px;font-size:.6rem" onclick="removeDish(${i})">Remove</button>
        </div>` : ""}
      </div>`;
    grid.appendChild(card);
    safeBg(card.querySelector(".ph"), d.img, i);
  });
  document.getElementById("adminBar").style.display = editMode ? "flex" : "none";
  document.getElementById("editToggle").textContent = editMode ? "Done Editing" : "Edit This Month";
}

/* ----- Menu edit mode (Chef Debb updates the month's curated list) ----- */
let editMode = false;
function toggleEdit(){ editMode = !editMode; renderMenu(); }
function removeDish(i){ const m = getMenu(); m.dishes.splice(i,1); saveMenu(m); renderMenu(); toast("Dish removed"); }
function editDish(i){
  const m = getMenu(); const d = i==null ? {name:"",desc:"",price:"",tag:"New",img:""} : m.dishes[i];
  document.getElementById("ed_index").value = i==null ? "" : i;
  document.getElementById("ed_name").value = d.name;
  document.getElementById("ed_desc").value = d.desc;
  document.getElementById("ed_price").value = d.price;
  document.getElementById("ed_tag").value = d.tag;
  document.getElementById("ed_img").value = d.img;
  document.getElementById("ed_title").textContent = i==null ? "Add Dish" : "Edit Dish";
  openModal();
}
function saveDish(e){
  e.preventDefault();
  const m = getMenu();
  const idx = document.getElementById("ed_index").value;
  const dish = {
    name: document.getElementById("ed_name").value,
    desc: document.getElementById("ed_desc").value,
    price: document.getElementById("ed_price").value,
    tag: document.getElementById("ed_tag").value,
    img: document.getElementById("ed_img").value
  };
  if(idx === "") m.dishes.push(dish); else m.dishes[idx] = dish;
  saveMenu(m); closeModal(); renderMenu(); toast("Menu updated");
}
function changeMonth(){
  const m = getMenu();
  const v = prompt("Set the menu month (e.g. 'July 2026'):", m.month);
  if(v){ m.month = v; saveMenu(m); renderMenu(); toast("Month updated"); }
}
function resetMenu(){ localStorage.removeItem(LS_MENU); editMode=false; renderMenu(); toast("Menu reset to default"); }
function openModal(){ document.getElementById("editModal").classList.add("open"); }
function closeModal(){ document.getElementById("editModal").classList.remove("open"); }

/* ===================== RENDER: RECIPES ===================== */
function renderRecipes(){
  const grid = document.getElementById("recipeGrid");
  grid.innerHTML = "";
  RECIPES.forEach((r, i) => {
    const card = document.createElement("article");
    card.className = "rcard";
    card.onclick = () => openRecipe(r.id);
    card.innerHTML = `
      <div class="ph"></div>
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

/* ===================== RENDER: PORTFOLIO ===================== */
function renderPortfolio(){
  const fill = (elId, list) => {
    const g = document.getElementById(elId);
    g.innerHTML = "";
    list.forEach((c, i) => {
      const el = document.createElement("div");
      el.className = "pf";
      el.innerHTML = `<div class="ph"></div><div class="ov"><h4>${c.name}</h4><p>${c.note}</p></div>`;
      g.appendChild(el);
      safeBg(el.querySelector(".ph"), c.img, i);
    });
  };
  fill("pfPrivate", PRIVATE_CLIENTS);
  fill("pfEvent", EVENT_CLIENTS);
}

/* ===================== RENDER: SOCIAL + FAQ ===================== */
const SICON = { instagram:"📸", tiktok:"🎵", youtube:"▶️", mail:"✉️" };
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
function switchBookTab(type){
  document.querySelectorAll(".book-tabs button").forEach(b => b.classList.toggle("active", b.dataset.b === type));
  document.getElementById("bookType").value = type;
  const ev = type === "event";
  document.getElementById("guestLabel").textContent = ev ? "Estimated Guests" : "Number of Guests";
  document.getElementById("occasionLabel").textContent = ev ? "Event Type" : "Occasion";
  // swap package options
  const sel = document.getElementById("bk_package");
  sel.innerHTML = `<option value="">Select a package…</option>` +
    PRICING[ev ? "event" : "private"].map(p => `<option>${p.name} — ${p.price} ${p.per}</option>`).join("");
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
}

/* ===================== ASK CHEF DEBB ===================== */
function submitAsk(e){
  e.preventDefault();
  const f = e.target;
  f.reset();
  toast("Message sent! Chef Debb will reply soon 💚");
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
window.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  renderRecipes();
  renderPricing("private");
  renderPortfolio();
  renderSocial();
  renderFaq();
  switchBookTab("private");
  initNav();

  // deep-link to a recipe (#recipe/<id>)
  if(location.hash.startsWith("#recipe/")){
    const id = location.hash.split("/")[1];
    if(RECIPES.find(r => r.id === id)) setTimeout(() => openRecipe(id), 200);
  }
  // close recipe with Escape
  document.addEventListener("keydown", e => {
    if(e.key === "Escape"){ closeRecipe(); closeModal(); }
  });
});
