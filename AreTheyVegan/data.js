/* =====================================================================
   AreTheyVegan — Site Content
   ---------------------------------------------------------------------
   This is the ONE file Chef Debb edits to update the site.
   Everything below renders automatically on the page.
   - MONTHLY_MENU  : change every month (set the `month` + swap dishes)
   - RECIPES       : add new recipes (each shows a card + full detail page)
   - PRICING       : private + event packages and prices
   - PRIVATE_CLIENTS / EVENT_CLIENTS : portfolio showcases
   - SOCIALS       : links
   - FAQS          : common questions (catering, allergens, etc.)
   ===================================================================== */

/* Reusable food photo (with graceful gradient fallback handled in app.js) */
const IMG = {
  tofu:   "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
  bowl:   "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
  pasta:  "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",
  curry:  "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=900&q=80",
  salad:  "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
  dessert:"https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
  soup:   "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
  mush:   "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
  toast:  "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
  grain:  "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=900&q=80"
};

/* --------------------------------------------------------------------
   1) MONTHLY EXCLUSIVE MENU  — change the `month` + dishes each month
-------------------------------------------------------------------- */
const MONTHLY_MENU = {
  month: "June 2026",
  note: "A curated tasting of this month's most-requested plates. Available for private dinners & events while the season lasts.",
  dishes: [
    { name: "Charred Miso Tofu",        tag: "Signature",    desc: "Maple-miso glazed tofu, pea purée, edible blossoms.", img: IMG.tofu,  price: "$32" },
    { name: "Golden Harvest Bowl",      tag: "Best Seller",  desc: "Turmeric rice, roasted roots, tahini-citrus drizzle.", img: IMG.bowl,  price: "$26" },
    { name: "Wild Mushroom Cacio",      tag: "New",          desc: "Hand-rolled pasta, cashew cream, smoked porcini.",     img: IMG.pasta, price: "$30" },
    { name: "Coconut Garden Curry",     tag: "Comfort",      desc: "Heirloom vegetables, lemongrass, young coconut.",      img: IMG.curry, price: "$28" },
    { name: "Heirloom Citrus Salad",    tag: "Light",        desc: "Blood orange, fennel, pistachio, herb oil.",          img: IMG.salad, price: "$22" },
    { name: "Lavender Cacao Mousse",    tag: "Dessert",      desc: "Avocado-cacao silk, lavender, toasted hazelnut.",      img: IMG.dessert, price: "$18" }
  ]
};

/* --------------------------------------------------------------------
   2) RECIPES  — card (image + short desc) -> full detail page
-------------------------------------------------------------------- */
const RECIPES = [
  {
    id: "charred-miso-tofu",
    title: "Charred Miso Tofu",
    short: "Maple-miso glazed tofu with a silky pea purée and garden blossoms.",
    img: IMG.tofu,
    time: "40 min", serves: "2", level: "Intermediate",
    allergens: ["Soy", "Sesame"],
    story: "The plate that started it all. A balance of sweet, smoky and umami that proves plant-based food can feel deeply indulgent.",
    ingredients: [
      "1 block (400g) extra-firm tofu, pressed",
      "2 tbsp white miso paste",
      "1 tbsp maple syrup",
      "1 tbsp toasted sesame oil",
      "2 cups fresh or frozen peas",
      "1 clove garlic",
      "Juice of ½ lemon",
      "Edible flowers + micro herbs to finish"
    ],
    steps: [
      "Press tofu for 20 minutes, then slice into thick cubes.",
      "Whisk miso, maple and sesame oil into a glaze; coat the tofu.",
      "Sear in a hot pan until each side is deeply caramelized.",
      "Blanch peas, then blend with garlic, lemon and a splash of water until silky.",
      "Spoon the pea purée down, crown with tofu, finish with blossoms."
    ]
  },
  {
    id: "golden-harvest-bowl",
    title: "Golden Harvest Bowl",
    short: "Turmeric rice and roasted roots under a bright tahini-citrus drizzle.",
    img: IMG.bowl,
    time: "45 min", serves: "2", level: "Easy",
    allergens: ["Sesame"],
    story: "Nutrient-dense, grounding and endlessly adaptable — the wellness bowl clients ask for on repeat.",
    ingredients: [
      "1 cup basmati rice",
      "1 tsp ground turmeric",
      "2 carrots + 1 sweet potato, cubed",
      "1 cup chickpeas, drained",
      "2 tbsp tahini",
      "Juice of 1 orange",
      "Handful of greens",
      "Pumpkin seeds to finish"
    ],
    steps: [
      "Cook rice with turmeric and a pinch of salt.",
      "Roast carrots, sweet potato and chickpeas at 220°C for 25 min.",
      "Whisk tahini with orange juice and water to a pourable drizzle.",
      "Build the bowl: rice, roasted veg, fresh greens.",
      "Drizzle generously and shower with seeds."
    ]
  },
  {
    id: "wild-mushroom-cacio",
    title: "Wild Mushroom Cacio",
    short: "Hand-rolled pasta in a smoky cashew cream with wild porcini.",
    img: IMG.pasta,
    time: "50 min", serves: "2", level: "Intermediate",
    allergens: ["Gluten", "Tree Nuts"],
    story: "Proof that 'creamy' needs no dairy. Cashews do the heavy lifting; porcini bring the forest.",
    ingredients: [
      "250g pasta of choice",
      "1 cup raw cashews, soaked",
      "20g dried porcini, rehydrated",
      "200g mixed wild mushrooms",
      "2 cloves garlic",
      "2 tbsp nutritional yeast",
      "Black pepper + chives"
    ],
    steps: [
      "Soak cashews and rehydrate porcini in warm water.",
      "Blend cashews, half the porcini, nutritional yeast and water until smooth.",
      "Sear wild mushrooms with garlic until golden.",
      "Toss cooked pasta with the cashew cream and mushrooms.",
      "Finish with cracked pepper and chives."
    ]
  },
  {
    id: "coconut-garden-curry",
    title: "Coconut Garden Curry",
    short: "Heirloom vegetables simmered in lemongrass and young coconut.",
    img: IMG.curry,
    time: "35 min", serves: "4", level: "Easy",
    allergens: [],
    story: "Bright, fragrant and naturally allergen-friendly — a crowd favourite at events.",
    ingredients: [
      "1 can full-fat coconut milk",
      "1 stalk lemongrass, bruised",
      "1 tbsp red curry paste",
      "4 cups mixed seasonal vegetables",
      "1 tbsp tamari",
      "Fresh basil + lime"
    ],
    steps: [
      "Bloom curry paste in a little coconut milk.",
      "Add lemongrass and remaining coconut milk; simmer.",
      "Stir in vegetables and cook until just tender.",
      "Season with tamari, finish with basil and lime.",
      "Serve over jasmine rice."
    ]
  },
  {
    id: "heirloom-citrus-salad",
    title: "Heirloom Citrus Salad",
    short: "Blood orange, shaved fennel and pistachio in a fresh herb oil.",
    img: IMG.salad,
    time: "15 min", serves: "2", level: "Easy",
    allergens: ["Tree Nuts"],
    story: "A palate-cleanser that looks like a painting. Light, crunchy, alive.",
    ingredients: [
      "2 blood oranges, segmented",
      "1 bulb fennel, shaved thin",
      "2 tbsp pistachios, crushed",
      "Handful soft herbs (mint, dill)",
      "3 tbsp olive oil",
      "Flaky salt"
    ],
    steps: [
      "Arrange citrus and fennel on a platter.",
      "Blitz herbs with olive oil for a green herb oil.",
      "Drizzle over the salad.",
      "Scatter pistachios and flaky salt.",
      "Serve immediately."
    ]
  },
  {
    id: "lavender-cacao-mousse",
    title: "Lavender Cacao Mousse",
    short: "Avocado-cacao silk with lavender and toasted hazelnut.",
    img: IMG.dessert,
    time: "10 min + chill", serves: "4", level: "Easy",
    allergens: ["Tree Nuts"],
    story: "Decadent and secretly nourishing — the dessert guests never believe is vegan.",
    ingredients: [
      "2 ripe avocados",
      "4 tbsp raw cacao",
      "4 tbsp maple syrup",
      "¼ tsp culinary lavender",
      "Pinch sea salt",
      "Toasted hazelnuts to finish"
    ],
    steps: [
      "Blend avocado, cacao, maple, lavender and salt until glossy.",
      "Taste and adjust sweetness.",
      "Spoon into glasses and chill 1 hour.",
      "Top with crushed toasted hazelnuts.",
      "Serve cold."
    ]
  }
];

/* --------------------------------------------------------------------
   3) PRICING  — private chef + event packages
-------------------------------------------------------------------- */
const PRICING = {
  private: [
    { name: "Intimate Dinner",     guests: "2 guests",       price: "$450",        per: "per experience", features: ["3-course plant-based menu", "Full shopping & sourcing", "In-home service & cleanup"] },
    { name: "Private Dinner Party", guests: "up to 6 guests", price: "$850",       per: "per experience", features: ["4-course curated menu", "Wine & mocktail pairing notes", "Plating & table styling"], featured: true },
    { name: "Weekly Meal Prep",     guests: "household",      price: "$600",        per: "per week",       features: ["5 days of nourishing meals", "Tailored to wellness goals", "Delivered & labeled"] },
    { name: "Wellness Retreat Chef",guests: "groups",         price: "$1,200",      per: "per day",        features: ["Full-day on-site cheffing", "Custom retreat menus", "Holistic guidance"] }
  ],
  event: [
    { name: "Corporate Catering",   guests: "20+ guests",     price: "$85",         per: "per guest",      features: ["Seasonal grazing & plates", "On-site team", "Branded presentation"] },
    { name: "Weddings & Celebrations",guests: "custom",       price: "from $120",   per: "per guest",      features: ["Bespoke multi-course menu", "Tastings included", "Full event coordination"], featured: true },
    { name: "Brand Activation / Pop-Up",guests: "experiential",price: "from $5,000", per: "per event",     features: ["Concept & menu design", "Live chef experience", "Press-ready styling"] },
    { name: "Cooking Class / Workshop",guests: "groups",      price: "$150",        per: "per person",     features: ["Hands-on plant-based class", "All ingredients provided", "Recipe cards to keep"] }
  ]
};

/* --------------------------------------------------------------------
   4) PORTFOLIO  — private clients + event/brand clients
-------------------------------------------------------------------- */
const PRIVATE_CLIENTS = [
  { name: "A Grammy-Winning Artist", note: "Tour-season meal prep & green-room dining.", img: IMG.bowl },
  { name: "Pro Athlete Household",   note: "Performance-focused plant-based weekly menus.", img: IMG.grain },
  { name: "Wellness Founder",        note: "Intimate retreat dinners in the Hamptons.", img: IMG.salad },
  { name: "Private Family Estate",   note: "Standing weekly chef & special occasions.", img: IMG.toast }
];

const EVENT_CLIENTS = [
  { name: "NYFW Brand Activation",   note: "Plant-based grazing for 200 guests.", img: IMG.dessert },
  { name: "Tech Summit Catering",    note: "Conscious corporate dining experience.", img: IMG.soup },
  { name: "Luxury Wedding",          note: "5-course vegan tasting menu.", img: IMG.curry },
  { name: "Wellness Pop-Up Series",  note: "Recurring NYC plant-based dinners.", img: IMG.mush }
];

/* --------------------------------------------------------------------
   5) SOCIALS + FAQ
-------------------------------------------------------------------- */
const SOCIALS = [
  { label: "Instagram", handle: "@chefdebbNYC", url: "https://instagram.com/chefdebbNYC", icon: "instagram" },
  { label: "TikTok",    handle: "@aretheyvegan", url: "https://tiktok.com/@aretheyvegan", icon: "tiktok" },
  { label: "YouTube",   handle: "Chef Debb",     url: "https://youtube.com",              icon: "youtube" },
  { label: "Email",     handle: "chefdebb33@gmail.com", url: "mailto:chefdebb33@gmail.com", icon: "mail" }
];

const FAQS = [
  { q: "Do you accommodate allergies & dietary restrictions?", a: "Always. Every menu is 100% plant-based and can be tailored for gluten, soy, nut, and other sensitivities. Each recipe on this site lists its allergens, and your booking form lets you flag anything specific." },
  { q: "What areas do you serve?", a: "NYC and the surrounding tri-state area as standard. Travel for retreats, weddings, and destination events is available on request — just mention your location when you book." },
  { q: "How far in advance should I book?", a: "Private dinners: 1–2 weeks notice is ideal. Events & weddings: 1–3 months to allow for tastings and planning. Limited dates open monthly, so earlier is always better." },
  { q: "Can you create a custom menu?", a: "Yes — every experience is bespoke. Share your occasion, guest count, and any cravings or themes, and Chef Debb designs a menu around you." },
  { q: "Is there a deposit?", a: "A 50% deposit secures your date, with the balance due before the event. You'll receive details after you submit a booking request." },
  { q: "Do you offer tastings?", a: "Tastings are included for weddings and large events, and available on request for other bookings." }
];
