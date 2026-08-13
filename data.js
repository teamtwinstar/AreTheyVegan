/* =====================================================================
   AreTheyVegan — Site Content
   ---------------------------------------------------------------------
   This is the ONE file Chef Debb edits to update the site.
   Everything below renders automatically on the page.
   - BRAND         : slogans / taglines used across the site
   - MENU          : the launch menu — categories, dishes, nutrition, sauces
   - RECIPES       : add new recipes (each shows a card + full detail page)
   - PRICING       : private + event packages and prices
   - PRIVATE_CLIENTS / EVENT_CLIENTS : portfolio showcases
   - SOCIALS       : links
   - FAQS          : common questions (catering, allergens, etc.)
   ===================================================================== */

/* Reusable food photo (with graceful gradient fallback handled in app.js)
   NOTE: every image below was visually audited — plant-based food only. */
const IMG = {
  tofu:   "https://images.unsplash.com/photo-1547496502-affa22d38842?auto=format&fit=crop&w=900&q=80",
  bowl:   "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
  pasta:  "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",
  curry:  "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
  salad:  "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
  dessert:"https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=900&q=80",
  soup:   "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
  mush:   "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?auto=format&fit=crop&w=900&q=80",
  toast:  "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80",
  grain:  "https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=900&q=80",
  island: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
  rasta:  "https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=900&q=80",
  empanada:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
  chef:   "assets/web/IMG_7137.jpeg",
  tacos:  "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=900&q=80"
};

/* Chef Debb's real photos (resized web copies live in assets/web/) */
const PH = f => `assets/web/IMG_${f}.jpeg`;
/* July birthday event photos (shot on-site) live in assets/web/july/ */
const EVT = f => `assets/web/july/DSC${f}.jpg`;

/* --------------------------------------------------------------------
   0a) PAYMENT — cashtag, tax, and checkout settings
   NYC (Staten Island) combined sales tax: 8.875%
-------------------------------------------------------------------- */
const PAYMENT = {
  cashtag: "$debb88",
  cashappUrl: "https://cash.app/$debb88",
  taxRate: 0.08875,
  taxLabel: "NYC Sales Tax (8.875%)",
  /* Real card payments run through server.js -> Stripe hosted Checkout.
     Card checkout is LIVE once the site runs on Node hosting with the
     STRIPE_SECRET_KEY environment variable set (see README). When those
     endpoints aren't reachable the card option falls back gracefully. */
  checkoutEndpoint: "/api/create-checkout-session",
  statusEndpoint: "/api/checkout-status"
};

/* --------------------------------------------------------------------
   0) BRAND — slogans & taglines (used across the site)
-------------------------------------------------------------------- */
const BRAND = {
  slogan:  "Every Culture. Every Flavor. Plant-Based.",
  tagline: "Chef-crafted plant-based cuisine inspired by flavors from around the world.",
  yes:     "The answer is always YES."
};

/* --------------------------------------------------------------------
   1) MENU — the launch menu, grouped by category.
   Each item: name, price, desc, prep, options (sauce choices, optional),
   and nutrition {cal, protein, carbs, fat, fiber}.
-------------------------------------------------------------------- */
const MENU = {
  title: "Summer Launch Menu",
  note: "Bold, globally-inspired plant-based plates — chef-crafted and prepared with clean, whole ingredients.",
  categories: [
    {
      name: "Signature Bowls",
      icon: "🥗",
      items: [
        {
          name: "The Green Goddess Harvest Bowl",
          price: "$18",
          tag: "Signature",
          img: IMG.bowl,
          desc: "Organic tri-color quinoa, roasted sweet potatoes, peppery arugula, Latin-inspired king trumpet mushrooms, crisp cucumber, sweet bell peppers, fresh cilantro, and our signature Green Goddess sauce.",
          prep: "Prepared with avocado oil.",
          nutrition: { cal: 730, protein: 20, carbs: 82, fat: 34, fiber: 15 }
        },
        {
          name: "The Island Harvest Bowl",
          price: "$20",
          tag: "Tropical",
          img: IMG.island,
          desc: "Coconut jasmine rice with sweet ripe plantains, pan-fried Brussels sprouts (jerk-marinated or lemon-zest seasoned), and crispy battered oyster mushrooms tossed in your choice of sauce.",
          prep: "Prepared with avocado oil.",
          options: { label: "Choice of sauce", choices: ["Jerk Sauce", "Sweet Chili", "Smoky BBQ"] },
          nutrition: { cal: 840, protein: 17, carbs: 112, fat: 33, fiber: 11 }
        }
      ]
    },
    {
      name: "Signature Plates",
      icon: "🌶️",
      items: [
        {
          name: "Creamy Jerk Rasta Pasta",
          price: "$20",
          tag: "Fan Favorite",
          img: IMG.rasta,
          desc: "Al dente penne tossed in our creamy dairy-free Rasta sauce with sautéed rainbow bell peppers and pan-fried jerk oyster mushrooms, finished with bold herbs and spices.",
          prep: "Cooked in avocado oil.",
          nutrition: { cal: 730, protein: 21, carbs: 90, fat: 34, fiber: 10 }
        }
      ]
    },
    {
      name: "Handheld Favorites",
      icon: "🥟",
      items: [
        {
          name: "NYC Chopped Cheeze Empanadas",
          price: "$15",
          tag: "2 Empanadas",
          img: PH("3461"),
          desc: "Golden, crispy empanadas filled with seasoned Beyond Meat®, sautéed onions and peppers, and melty Violife® cheese. Served with Chef Debb's signature Pink Sauce.",
          prep: "Served with signature Pink Sauce.",
          nutrition: { cal: 680, protein: 24, carbs: 56, fat: 38, fiber: 8 }
        }
      ]
    }
  ]
};

/* Signature sauces — shown as a strip beneath the menu */
const SAUCES = [
  { emoji: "🥑", name: "Green Goddess" },
  { emoji: "🌶️", name: "Jerk" },
  { emoji: "🍯", name: "Sweet Chili" },
  { emoji: "🔥", name: "Smoky BBQ" },
  { emoji: "🌸", name: "Pink Sauce" }
];

/* --------------------------------------------------------------------
   ABOUT / STORY + OUR PROMISE  (rendered in their own sections)
-------------------------------------------------------------------- */
const ABOUT = {
  kicker: "Meet the Chef",
  heading: "The Story Behind AreTheyVegan",
  img: IMG.chef,
  paragraphs: [
    "Born and raised in New York City, Chef Debb's passion for food was shaped by the incredible diversity of cultures and cuisines that make the city one of the greatest food capitals in the world.",
    "A graduate of the Institute of Culinary Education, Chef Debb completed the Health-Supportive Culinary Arts program — combining professional culinary training with nutrition to create meals that are as nourishing as they are flavorful.",
    "Are They Vegan? was created to celebrate the flavors of cultures around the world through creative, chef-crafted plant-based cuisine. Every dish is made with fresh ingredients, bold flavor, and the belief that great food has the power to bring people together.",
    "Whether you're vegan, vegetarian, flexitarian, or simply someone who loves incredible food, you're always welcome at our table."
  ]
};

const PROMISE = {
  kicker: "Our Promise",
  heading: "Every Culture. Every Flavor. Plant-Based.",
  body: "At Are They Vegan? by Chef Debb, every dish is inspired by flavors from around the world and thoughtfully reimagined through a plant-based lens. Born and raised in New York City, I've always believed that food has the power to bring people together across cultures. My goal is to create meals that are bold, nourishing, and memorable — food that sparks curiosity and reminds people that incredible flavor doesn't depend on animal products.",
  signoff: "The answer is always YES. 🌱"
};

/* --------------------------------------------------------------------
   2) RECIPES  — card (image + short desc) -> full detail page
-------------------------------------------------------------------- */
const RECIPES = [
  {
    id: "jackfruit-street-tacos",
    title: "Jackfruit Street Tacos",
    short: "Smoky pulled jackfruit, quick lime slaw and avocado crema on warm corn tortillas.",
    img: IMG.tacos,
    time: "35 min", serves: "4", level: "Easy",
    allergens: [],
    story: "The taco that turns skeptics into believers. Young jackfruit shreds just like pulled meat and soaks up smoky spice — proof that plant-based street food can go head-to-head with any taquería.",
    ingredients: [
      "2 cans (20oz) young green jackfruit in brine, drained",
      "1 tbsp avocado oil",
      "2 tsp smoked paprika",
      "1 tsp ground cumin",
      "1 tsp chili powder",
      "½ tsp garlic powder",
      "2 tbsp tomato paste + ½ cup water",
      "8 small corn tortillas, warmed",
      "For the slaw: 2 cups shredded cabbage, juice of 1 lime, pinch of salt",
      "For the crema: 1 ripe avocado, 2 tbsp lime juice, splash of water, salt",
      "Fresh cilantro + radish to finish"
    ],
    steps: [
      "Drain and rinse the jackfruit, then shred it with your hands or two forks.",
      "Sauté jackfruit in avocado oil for 5 minutes, then stir in the paprika, cumin, chili powder and garlic powder.",
      "Add tomato paste and water; simmer 15–20 minutes until saucy and caramelized, breaking it down as it cooks.",
      "Toss cabbage with lime juice and salt for a quick slaw; blend avocado, lime, water and salt into a smooth crema.",
      "Pile jackfruit onto warm tortillas, top with slaw, avocado crema, cilantro and radish."
    ]
  },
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
    story: "Nutrient-dense, satisfying and endlessly adaptable — the healthy bowl clients ask for on repeat.",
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
    id: "creamy-wild-mushroom-pasta",
    title: "Creamy Wild Mushroom Pasta",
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
  terms: "Every experience is custom-quoted to your vision, guest count & venue. A 50% deposit reserves your date.",
  note: "Every experience is one-of-a-kind. Private dining, catering, luxury set-up & professional staff are tailored to you — request a personalized quote.",
  private: [
    { name: "Private Dinner Experience", guests: "intimate gatherings", price: "Custom Quote", per: "per experience", features: ["Custom multi-course vegan menu", "Full shopping & sourcing", "In-home service & cleanup"], featured: true },
    { name: "Luxury Catering + Staff",   guests: "custom",             price: "Custom Quote", per: "fully bespoke", features: ["Full luxury set-up & styling", "Professional serving staff", "Bespoke menu design"] },
    { name: "Weekly Vegan Meal Prep",    guests: "household",          price: "Custom Quote", per: "per week",      features: ["Fresh, healthy plant-based meals", "Tailored to your goals", "Delivered & labeled"] },
    { name: "Private Retreat Chef",      guests: "groups",             price: "Custom Quote", per: "per day",       features: ["Full-day on-site cheffing", "Custom plant-based menus", "Nutrition guidance"] }
  ],
  event: [
    { name: "Private Events & Celebrations", guests: "custom",       price: "Custom Quote", per: "per event",     features: ["Bespoke multi-course vegan menu", "On-site culinary team", "Beautiful presentation"], featured: true },
    { name: "Weddings",                      guests: "custom",       price: "Custom Quote", per: "per wedding",   features: ["Tastings included", "Full event coordination", "Luxury set-up & staff"] },
    { name: "Brand Activation / Pop-Up",     guests: "experiential", price: "Custom Quote", per: "per activation",features: ["Concept & menu design", "Live chef experience", "Press-ready styling"] },
    { name: "Corporate Catering",            guests: "20+ guests",   price: "Custom Quote", per: "per event",     features: ["Seasonal grazing & plates", "On-site team", "Branded presentation"] }
  ]
};

/* --------------------------------------------------------------------
   4) PORTFOLIO — real clients. Each card expands into a detail view.
   Add photos/videos to `gallery`/`videos` (e.g. "assets/photos/IMG_1054.jpeg")
   and they render automatically inside the client's story page.
-------------------------------------------------------------------- */
const PORTFOLIO = {
  kicker: "Who I've Cooked For",
  heading: "Client Portfolio",
  intro: "From private events to championship athletes, chart-topping artists, and the legendary Nonnas of Staten Island — tap any card for the story behind the experience.",
  clients: [
    {
      id: "birthday-event-2026",
      name: "A Milestone Birthday Celebration",
      tag: "Private Event",
      type: "Event Catering · Summer 2026",
      short: "A fully plant-based grazing experience for a milestone birthday — florals, live stations & chef-crafted canapés.",
      cardImg: EVT("08462"),
      img: EVT("08462"),
      story: [
        "Chef Debb was invited to cater a milestone birthday celebration — and turned the room into a fully plant-based experience guests couldn't stop talking about.",
        "A floral grazing station anchored the space: crudité towers, sesame-crusted canapés, avocado toast points with microgreens, hand-rolled vegan sushi on a lantern-lit bridge, and berry parfait cups — every bite plant-based, every plate a centerpiece.",
        "When the live station opened, the energy shifted. Chef Debb plated hot, globally-inspired dishes to a line of guests all night — proof that vegan food can be the life of the party."
      ],
      highlights: [
        "Floral grazing table & live plating station",
        "Hand-rolled vegan sushi, canapés & crudité towers",
        "Berry parfaits & fresh garden salads",
        "100% plant-based — served all night"
      ],
      gallery: [
        EVT("08651"), EVT("08545"), EVT("08462"), EVT("08534"),
        EVT("08671"), EVT("08658"), EVT("08467"), EVT("08519"),
        EVT("09226"), EVT("09234"), EVT("08592"), EVT("08849"),
        EVT("08875"), EVT("09079")
      ],
      videos: []
    },
    {
      id: "kyrie-irving",
      name: "Kyrie Irving",
      tag: "NBA Superstar",
      type: "Private Client",
      short: "Plant-based dining for one of basketball's most electrifying talents.",
      story: [
        "Chef Debb has cooked for NBA champion Kyrie Irving — bringing performance-minded, plant-based meals to one of the game's most dedicated athletes.",
        "Fueling elite performance with plants: nutrient-dense, flavor-forward dining built around a professional athlete's demands."
      ],
      highlights: ["Private plant-based chef experience", "Performance-focused nutrition", "Discreet, personalized service"],
      gallery: [], videos: []
    },
    {
      id: "kountry-wayne",
      name: "Kountry Wayne",
      tag: "Comedian & Actor",
      type: "Private Client",
      short: "Vegan comfort food for comedy's hardest-working funnyman.",
      story: [
        "Comedian Kountry Wayne — one of the loudest voices for the vegan lifestyle in entertainment — has enjoyed Chef Debb's plant-based cooking.",
        "Bold Southern-inspired flavor, fully plant-based: exactly the kind of food that proves you give up nothing going vegan."
      ],
      highlights: ["Vegan comfort-food menus", "Cooking for a fully plant-based lifestyle", "Flavor-first, culture-first plates"],
      gallery: [], videos: []
    },
    {
      id: "g-herbo",
      name: "G Herbo",
      tag: "Recording Artist",
      type: "Private Client",
      short: "Hands-on backstage plant-based dining for the Chicago rap star.",
      story: [
        "Chef Debb has cooked for Chicago rapper G Herbo — bringing her globally-inspired vegan cooking straight to the green room.",
        "Backstage and hands-on: an intimate, chef-crafted plant-based spread built to keep an artist fueled on the road and in the studio, proving vegan food belongs everywhere the culture goes."
      ],
      highlights: ["Backstage & green-room dining", "Hands-on, chef-crafted spread", "Globally-inspired vegan menus"],
      img: PH("1054"),
      gallery: [PH("1054"), PH("1055")], videos: []
    },
    {
      id: "styles-p",
      name: "Styles P",
      tag: "Rapper & Wellness Pioneer",
      type: "Private Client · Non-Profit Partner",
      short: "Cooking alongside The LOX legend and Farma Cares founder.",
      story: [
        "Few artists have done more for plant-based living in hip-hop than Styles P — rapper, juice-bar pioneer, and founder of Farma Cares.",
        "Chef Debb has worked with Styles P both at the private table and in the community: through Farma Cares she's cooked for 300+ people at local church community events across New York."
      ],
      highlights: ["Private plant-based dining", "Farma Cares community partnership", "300+ fed at church community events"],
      img: PH("5482"),
      gallery: [PH("5482"), PH("5483")], videos: []
    },
    {
      id: "mims",
      name: "MIMS",
      tag: "Recording Artist",
      type: "Private Client",
      short: "Plant-based dining for the NYC hip-hop hitmaker.",
      story: [
        "New York's own MIMS has tasted Chef Debb's vision of plant-based cooking — hometown flavor, reimagined through a vegan lens."
      ],
      highlights: ["NYC artist dining", "Custom vegan menus"],
      gallery: [], videos: []
    },
    {
      id: "french-montana",
      name: "French Montana",
      tag: "Recording Artist",
      type: "Private Client",
      short: "Globally-inspired vegan cuisine for the multi-platinum artist.",
      story: [
        "Chef Debb has cooked for multi-platinum recording artist French Montana — global flavors for a global star, every plate plant-based."
      ],
      highlights: ["Multi-platinum artist dining", "Global flavors, plant-based execution"],
      gallery: [], videos: []
    },
    {
      id: "power-105",
      name: "Power 105.1",
      tag: "Radio · Station DJ",
      type: "Event & Brand",
      short: "Bringing plant-based catering to New York radio.",
      story: [
        "Chef Debb has cooked for talent at Power 105.1 — New York's home of hip-hop radio — including the station's DJ lineup.",
        "Proof that plant-based catering belongs everywhere culture is made."
      ],
      highlights: ["Radio & media catering", "NYC culture, plant-based plates"],
      gallery: [], videos: []
    },
    {
      id: "enoteca-maria",
      name: "The Nonnas of Enoteca Maria",
      tag: "Nonnas of the World",
      type: "Collaboration · Staten Island",
      short: "Cooking alongside the world-famous grandmothers of Enoteca Maria.",
      story: [
        "At Enoteca Maria — the beloved Staten Island restaurant where real grandmothers from around the world take turns running the kitchen — Chef Debb has worked alongside the famous Nonnas of the World.",
        "It's the same spirit that drives AreTheyVegan: every culture has a seat at the table, and food is how generations speak to each other. Cooking shoulder-to-shoulder with the Nonnas is Staten Island heritage Chef Debb carries into every plant-based plate."
      ],
      highlights: ["Worked alongside the famous Nonnas", "Cross-cultural cooking heritage", "Staten Island roots, global table"],
      img: PH("5439"),
      gallery: [PH("5439"), PH("5440"), PH("6582")], videos: []
    }
  ]
};

/* --------------------------------------------------------------------
   SHOP WITH ME — book a live shopping call; supported stores
   (store logos are simple brand representations — swap in official
    assets anytime by replacing the `svg` strings below)
-------------------------------------------------------------------- */
const SHOP = {
  kicker: "Shop With Me",
  heading: "Book a Personal Shopping Call",
  intro: "Heading to the store? Book a private video call and shop the aisles side-by-side with Chef Debb. She'll help you spot the healthiest, most flavorful vegan-friendly picks in real time — reading labels, catching hidden animal products, and building a cart you feel great about.",
  points: [
    { icon: "🎥", t: "Live video call while you walk the aisles" },
    { icon: "🥬", t: "Vegan-friendly, whole-food picks in real time" },
    { icon: "🏷️", t: "Label-reading & hidden-ingredient checks" },
    { icon: "💸", t: "Smart value swaps for your budget" }
  ],
  storesLabel: "I'll shop with you at your favorite stores",
  cta: "Book a Shopping Call"
};

const STORES = [
  { name: "Costco",             img: "assets/logos/costco.png" },
  { name: "Walmart",            img: "assets/logos/walmart.png" },
  { name: "Target",             img: "assets/logos/target.png" },
  { name: "BJ's Wholesale",     img: "assets/logos/bjs.png" },
  { name: "Whole Foods Market", img: "assets/logos/whole-foods.svg" },
  { name: "Trader Joe's",       img: "assets/logos/trader-joes.png" },
  { name: "Sam's Club",         img: "assets/logos/sams-club.png" },
  { name: "Kroger",             img: "assets/logos/kroger.png" }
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

/* --------------------------------------------------------------------
   NON-PROFIT WORK — each item opens an expandable detail view.
   Add photos/videos to `gallery`/`videos` (paths or URLs) and they
   render automatically in the detail view.
-------------------------------------------------------------------- */
const NONPROFITS = {
  kicker: "Giving Back",
  heading: "Community & Non-Profit Work",
  intro: "Food is how Chef Debb serves her city. From church halls to school kitchens, here's the community work closest to her heart — tap any story to see more.",
  items: [
    {
      id: "farma-cares",
      name: "Farma Cares",
      sub: "Founded by Styles P",
      emblem: "🤝",
      img: PH("1058"),
      short: "Plant-based community meals across New York — including cooking for 300+ people at local church community events.",
      story: [
        "Through Farma Cares — the wellness-driven non-profit founded by rapper and juice-bar pioneer Styles P — Chef Debb has helped bring nourishing plant-based food directly to the communities that need it most.",
        "At local church community events across New York, she has cooked for more than 300 people in a single gathering — proving that fresh, plant-based food can feed a whole neighborhood."
      ],
      highlights: [
        "Cooked for 300+ people at local church community events",
        "Plant-based meals designed for real communities",
        "Ongoing partnership rooted in wellness & access"
      ],
      gallery: [PH("1058"), PH("1270"), PH("2409"), PH("3478"), PH("5483")],
      videos: ["assets/photos/IMG_1888.mov"]
    },
    {
      id: "healthy-school-foods",
      name: "Healthy School Foods Project",
      sub: "Plant-forward school meals",
      emblem: "🍎",
      img: PH("3490"),
      short: "Supporting the movement to bring healthier, plant-based options to school cafeterias.",
      story: [
        "Chef Debb works alongside the Healthy School Foods Project in its mission to transform what kids eat at school — replacing processed cafeteria staples with meals that are genuinely nourishing and genuinely delicious.",
        "Her I.C.E. Health-Supportive training meets real-world school kitchens: building plant-based menus children actually want to eat."
      ],
      highlights: [
        "Plant-based menu development for school food",
        "Health-supportive nutrition brought to kids' plates",
        "Advocacy for better food in NYC schools"
      ],
      gallery: [PH("3490"), PH("3498")],
      videos: []
    },
    {
      id: "nyc-schools",
      name: "NYC Schools",
      sub: "Vegan cooking education",
      emblem: "🏫",
      img: PH("8410"),
      short: "Teaching vegan cooking classes and cooking for schools throughout New York City.",
      story: [
        "Beyond the private table, Chef Debb has taught vegan cooking classes and cooked for schools throughout New York City — giving students hands-on experience with plant-based food, many for the first time.",
        "These classes plant a seed: kids leave knowing that vegan food is exciting, flavorful, and something they can make themselves."
      ],
      highlights: [
        "Hands-on vegan cooking classes for students",
        "Cooked for schools across the five boroughs",
        "Making plant-based food approachable for the next generation"
      ],
      gallery: [PH("8410"), PH("8411")],
      videos: []
    }
  ]
};

/* --------------------------------------------------------------------
   CLASSES — hybrid vegan cooking classes (Staten Island + online)
   NOTE: prices below are editable placeholders — confirm with Chef Debb.
-------------------------------------------------------------------- */
const CLASSES = {
  kicker: "Learn With Me",
  heading: "Hybrid Vegan Cooking Classes",
  intro: "Easy, approachable vegan cooking for every generation — from young beginners to seasoned home cooks. Classes run every two weeks and every session is hybrid: join in person in Chef Debb's Staten Island kitchen, or cook along live from home.",
  location: "Staten Island, New York",
  cadence: "Biweekly — new class every 2 weeks",
  audience: "All ages & all skill levels welcome",
  image: PH("5482"),
  promoHeading: "Cook bold plant-based food — the fun, foolproof way.",
  promoBody: "New to vegan cooking or leveling up your kitchen game, Chef Debb makes it approachable. Every class is culturally-inspired, hands-on, and built so you walk away cooking with real confidence — not just following along.",
  promoCta: "Join the Next Class",
  learnKicker: "What You'll Learn",
  steps: [
    { n: "01", t: "Reserve your spot", d: "Subscribe online or book a seat in the Staten Island kitchen." },
    { n: "02", t: "Cook along live", d: "Follow Chef Debb step-by-step, in person or streamed to your kitchen." },
    { n: "03", t: "Eat & keep the recipes", d: "Taste what you made and take home recipe cards to cook again." }
  ],
  formats: [
    {
      name: "Virtual Subscription", icon: "💻", price: "$39", per: "per month",
      desc: "Cook along live from anywhere.",
      features: [
        "2 live online classes every month",
        "Class replays anytime",
        "Ingredient list sent before each class",
        "Printable recipe cards",
        "Live Q&A with Chef Debb"
      ],
      cta: "Start Subscription"
    },
    {
      name: "In-Person Hybrid Class", icon: "👩‍🍳", price: "$65", per: "per class",
      desc: "Hands-on in the Staten Island kitchen — limited seats.",
      features: [
        "Small group, hands-on instruction",
        "All ingredients & tools provided",
        "Taste everything you make",
        "Take-home recipe cards",
        "Streamed live for virtual students"
      ],
      featured: true,
      cta: "Reserve a Seat"
    }
  ],
  expect: [
    { icon: "🌎", t: "Culturally-inspired vegan recipes anyone can master" },
    { icon: "🔪", t: "Knife skills, flavor building & smart plant-based swaps" },
    { icon: "🥗", t: "Nutrition notes from I.C.E. Health-Supportive training" },
    { icon: "💬", t: "A welcoming community — cook, laugh & eat together" }
  ]
};

/* --------------------------------------------------------------------
   LIVESTREAM — when Chef Debb goes live, paste the embed URL here
   (YouTube: https://www.youtube.com/embed/VIDEO_ID) and it appears
   on the site automatically. Leave "" for the offline state.
-------------------------------------------------------------------- */
const LIVESTREAM = {
  embedUrl: "",
  offlineImg: PH("8400"),
  nextClass: "Thursday · 6:30 PM ET — Easy Island Flavors",
  offlineNote: "Chef Debb isn't live right now. Join the alert list and you'll get an email & text the moment the next class starts.",
  chatRoles: ["Chef", "Culinary Student", "Home Cook", "Food Enthusiast", "Nutrition Pro", "Curious Beginner"]
};

const FAQS = [
  { q: "Do you accommodate allergies & dietary restrictions?", a: "Always. Every menu is 100% plant-based and can be tailored for gluten, soy, nut, and other sensitivities. Each recipe on this site lists its allergens, and your booking form lets you flag anything specific." },
  { q: "What areas do you serve?", a: "NYC and the surrounding tri-state area as standard. Travel for retreats, weddings, and destination events is available on request — just mention your location when you book." },
  { q: "How far in advance should I book?", a: "Private dinners: 1–2 weeks notice is ideal. Events & weddings: 1–3 months to allow for tastings and planning. Limited dates open monthly, so earlier is always better." },
  { q: "Can you create a custom menu?", a: "Yes — every experience is bespoke. Share your occasion, guest count, and any cravings or themes, and Chef Debb designs a menu around you." },
  { q: "How does pricing & the deposit work?", a: "Every experience is custom-quoted to your vision, guest count and venue. A 50% deposit reserves your date, with the balance due before the event. Private catering, luxury set-ups and staffing are all tailored to your event — you'll receive full details after you submit a booking request." },
  { q: "Do you offer tastings?", a: "Tastings are included for weddings and large events, and available on request for other bookings." }
];
