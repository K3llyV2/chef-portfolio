/**
 * Single source of truth for ALL site content.
 *
 * The persona below ("Adrian Vale", New York) is a fictional placeholder
 * modelled on the reference structure of lenagoldinny.com. Replace every
 * value here — name, story, menus, photos, press claims, testimonials —
 * with the real chef's material before launch. Press/testimonial claims in
 * particular must be true and permissioned (see PLAN.md §5).
 */

export const chef = {
  name: "Adrian Vale",
  monogram: "AV",
  title: "Private Chef · New York",
  heroLine: "Dinner parties, celebrations and quiet weeknights — cooked in your home, served like a restaurant.",
  philosophy:
    "A meal is never just a meal. It is how a house remembers that it gathered.",
  availability: "Now booking — tastings & events, Tri-State · Hamptons · New Jersey",
  email: "hello@adrianvale.example",
  phone: "+1 (212) 555-0100",
  instagram: "https://www.instagram.com/",
  instagramHandle: "@adrianvale.chef",
  locationLine: "New York, NY",
  stats: [
    { value: "12+", label: "Years in professional kitchens" },
    { value: "2–50", label: "Guests, from intimate to full-service" },
    { value: "300+", label: "Private events cooked" },
    { value: "48h", label: "Menu proposal turnaround" },
  ],
};

export const about = {
  heading: "About me",
  intro:
    "For more than a decade I have dedicated myself to creating something more than just a meal — an experience that brings people together and builds memories around a table.",
  paragraphs: [
    "My journey started in Paris, where I trained at Le Cordon Bleu and École Grégoire-Ferrandi, then worked alongside Michelin-starred chefs who taught me that great food is never just about flavour — it is precision, seasonality and care, repeated hundreds of times a week until it becomes instinct.",
    "Now based in New York, I bring that same standard into your home: restaurant cooking without the restaurant — your kitchen, your guests, your table, and a host who gets to actually be present at it.",
    "Everything is custom-built around the occasion: the people, the place, the season, the way you like to gather. I plan, shop, cook, serve and leave your kitchen exactly as I found it — spotless.",
  ],
  credentials: [
    "Le Cordon Bleu & École Grégoire-Ferrandi, Paris",
    "Michelin-starred kitchens — Paris & New York",
    "NY Food Protection Certificate · ServSafe-aligned hygiene practice",
    "Sommelier-collaborator network for wine pairing",
  ],
  portrait:
    "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=1200&auto=format&fit=crop",
  inset:
    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200&auto=format&fit=crop",
  portraitAlt: "The chef plating a dish at a private dinner in New York",
  insetAlt: "Cooking seasonal vegetables in a home kitchen",
};

export const servicesIntro =
  "Every event is an individual dining experience — refined, yet unexpected. My cuisine is shaped by constant travel, French training and the best seasonal produce New York offers, cooked with proper technique and leftovers-free planning. The full-service experience includes preparing, serving, explaining each course, and cleaning your kitchen until it looks exactly as it did before we arrived.";

export const serviceFacts = [
  "2 guests to a 50-person celebration",
  "Your home, rental or venue kitchen",
  "NY Tri-State · New Jersey · the Hamptons",
  "Full clean-down included, always",
];

export type Service = { title: string; body: string };
export const services: Service[] = [
  {
    title: "Tasting Menu",
    body: "A multi-course culinary journey built around technique, product and presentation — surprising yet approachable, paced to your table, and narrated course by course if you'd like.",
  },
  {
    title: "Cocktail Party",
    body: "Exquisite savoury and sweet canapés that complement any cocktail or wine party — passed fresh from the kitchen, replenished without interrupting conversation.",
  },
  {
    title: "Corporate & Family",
    body: "Intimate working lunches, family celebrations and milestone dinners at the location most convenient for you — restaurant quality without leaving home or the office.",
  },
];

export const finalTouch = {
  title: "Final touch",
  body: "For your convenience, additional services can be arranged through trusted partners:",
  items: ["Staffing & servers", "Sommelier wine pairing", "Dinnerware & glassware rental", "Floral arrangements", "Gift cards"],
};

/* ------------------------------------------------------------------ */
/* Sample menus — the portfolio centerpiece. Each category holds one
   or two complete, previously-served style menus, presented like
   printed restaurant menu cards.                                    */
/* ------------------------------------------------------------------ */
export type MenuCourse = { name: string; desc: string };
export type SampleMenu = { id: string; title: string; occasion: string; courses: MenuCourse[] };
export type MenuCategory = { label: string; blurb: string; menus: SampleMenu[] };

export const menuCategories: MenuCategory[] = [
  {
    label: "Tasting",
    blurb: "Multi-course menus, paced to your evening.",
    menus: [
      {
        id: "tasting-1",
        title: "Tasting Menu I",
        occasion: "A spring dinner for eight · Manhattan",
        courses: [
          { name: "Chilled corn velouté", desc: "Butter-poached lobster · chive oil · smoked salt" },
          { name: "Yellowfin tuna crudo", desc: "Avocado mousse · yuzu · finger lime · shiso" },
          { name: "Handmade ricotta cappelletti", desc: "Sweet peas · parma crisp · aged parmesan emulsion" },
          { name: "Herb-crusted rack of lamb", desc: "Saffron carrot purée · market vegetables · lamb jus" },
          { name: "Vanilla bourbon cream puff", desc: "Salted caramel · espresso soil" },
        ],
      },
      {
        id: "tasting-2",
        title: "Tasting Menu II",
        occasion: "An autumn table for ten · Brooklyn",
        courses: [
          { name: "Cured sea trout", desc: "Beetroot cure · fennel · rye crumb · dill crème" },
          { name: "Parmesan explosion raviolo", desc: "Porcini consommé · winter truffle · chive blossom" },
          { name: "Duck à la figue", desc: "Glazed endive · duck-fat potatoes · fig jus" },
          { name: "Aged comté & quince", desc: "Walnut bread · honeycomb" },
          { name: "Dark chocolate nemesis", desc: "Olive oil · sea salt · crème fraîche ice cream" },
        ],
      },
    ],
  },
  {
    label: "Canapés",
    blurb: "Passed bites for cocktail hours and parties.",
    menus: [
      {
        id: "cocktail-1",
        title: "Cocktail Hour",
        occasion: "A golden-hour reception for thirty · Hamptons",
        courses: [
          { name: "From the sea", desc: "Oyster with champagne mignonette · tuna tartare on wonton crisp · chilled corn bisque shooters" },
          { name: "From the garden", desc: "Whipped ricotta & confit tomato crostini · pea & mint purée cups · crudités, romesco" },
          { name: "Warm bites", desc: "Beef & bone-marrow sliders · parmesan gougères · wild mushroom arancini" },
          { name: "Sweet finishers", desc: "Miniature crème brûlée · chocolate-dipped strawberries · lemon-olive oil madeleines" },
        ],
      },
    ],
  },
  {
    label: "Buffet",
    blurb: "Abundant, family-style service for larger gatherings.",
    menus: [
      {
        id: "buffet-1",
        title: "Harvest Buffet",
        occasion: "A family celebration for forty · New Jersey",
        courses: [
          { name: "To start", desc: "Little gem caesar · burrata with heirloom tomatoes · grilled bread & whipped feta" },
          { name: "Mains", desc: "Slow-roast lamb shoulder, salsa verde · cedar-plank salmon, miso glaze · wild mushroom risotto" },
          { name: "Sides", desc: "Charred greens with sesame · duck-fat potatoes · shaved fennel & apple salad" },
          { name: "Dessert table", desc: "Olive-oil cake · macerated plums · vanilla panna cotta" },
        ],
      },
    ],
  },
  {
    label: "Brunch",
    blurb: "Slow weekend mornings, properly cooked.",
    menus: [
      {
        id: "brunch-1",
        title: "Weekend Brunch",
        occasion: "A birthday brunch for twelve · Upper West Side",
        courses: [
          { name: "To begin", desc: "Fresh pastries & breads · whipped ricotta, honey & thyme · seasonal fruit" },
          { name: "Eggs & more", desc: "Soft-scrambled eggs with chives · smoked salmon & all the garnishes · potato & gruyère hash" },
          { name: "From the griddle", desc: "Buttermilk pancakes · maple butter · candied bacon" },
          { name: "Sweet & sips", desc: "Vanilla bean yogurt & berries · blood-orange mimosas · excellent coffee, constantly" },
        ],
      },
    ],
  },
];

export type GalleryItem = { title: string; caption: string; image: string };
export const gallery: GalleryItem[] = [
  { title: "First courses, plated", caption: "Tasting menu for eight · Manhattan", image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1400&auto=format&fit=crop" },
  { title: "The harvest table", caption: "Buffet service for forty · New Jersey", image: "https://images.unsplash.com/photo-1466978913421-501180b1ec36?q=80&w=1400&auto=format&fit=crop" },
  { title: "Ember & smoke", caption: "Short rib, twelve hours low · Hamptons", image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1400&auto=format&fit=crop" },
  { title: "Garden lunch", caption: "Longevity menu, family style · Brooklyn", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1400&auto=format&fit=crop" },
  { title: "Before the guests arrive", caption: "Canapé hour, mise en place · Upper East Side", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1400&auto=format&fit=crop" },
  { title: "Late summer plate", caption: "Market vegetables, herb oil · private residence", image: "https://images.unsplash.com/photo-1540189549336-e6e99c629fe0?q=80&w=1400&auto=format&fit=crop" },
  { title: "A proper Sunday plate", caption: "Slow-cooked, family style · Queens", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1400&auto=format&fit=crop" },
  { title: "From the pass", caption: "Tasting courses, served in sequence · SoHo", image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1400&auto=format&fit=crop" },
];

export const press = [
  { name: "Gotham Magazine", note: "Named one of the best private chefs in NYC" },
  { name: "TastingTable", note: "Featured profile — the traveling private chef" },
];

export const testimonials = [
  {
    quote:
      "I had Adrian cook for my mother's 75th birthday dinner in New York and we were all very impressed. He showed up on time, worked in an unknown kitchen with practically no direction, cooked a delicious five-course meal with flavours that surprised and delighted — and cleaned up completely, as promised.",
    role: "Nicole M. · Manhattan, NY",
  },
  {
    quote:
      "Amazing food. I left everything to Adrian and he listened carefully to what we wanted. It was perfect, special, and I would book him again tomorrow without hesitation. Thank you!",
    role: "Mark H. · Brooklyn, NY",
  },
  {
    quote:
      "The canapés disappeared as fast as they were passed, and the kitchen was spotless when he left. Our guests are still talking about the corn bisque shooters.",
    role: "A birthday reception host · Hamptons, NY",
  },
];

export const process = [
  { n: "01", title: "Tell me about the event", body: "Date, guests, occasion, tastes and dietary needs — five minutes on the form below or a short call." },
  { n: "02", title: "Menu proposal", body: "Within 48 hours you'll receive a custom menu and a clear, all-in quote. Tweaks welcome." },
  { n: "03", title: "Event day", body: "I arrive early, cook, serve and narrate if you'd like — and leave your kitchen exactly as I found it." },
  { n: "04", title: "Afterglow", body: "Leftovers packed, recipes shared on request, and priority rebooking for your next occasion." },
];

export const faqs = [
  {
    q: "How far in advance should I book?",
    a: "Two to three weeks is comfortable for most events; weekends in peak season fill faster. Short-notice dates are sometimes possible — ask, and I'll be honest about what's feasible.",
  },
  {
    q: "Do you cook in my kitchen, with my equipment?",
    a: "Yes — that's the point. I work in unknown kitchens daily and bring specialty tools, serving ware coordination and a calm, self-sufficient setup. If something specific is essential, we'll plan for it together.",
  },
  {
    q: "Can you handle dietary requirements?",
    a: "Happily — vegetarian and vegan menus, gluten-free, halal-conscious preparation, allergies and medical diets, coordinated with your household's needs. Tell me on the form and every course is built accordingly.",
  },
  {
    q: "What does it cost?",
    a: "Every menu is quoted all-in (shopping, cooking, service and clean-down) based on guests, courses and season. As a guide, tasting menus for eight typically start where a fine-dining dinner for eight would — you'll never be surprised by add-ons.",
  },
  {
    q: "How far do you travel?",
    a: "The NY Tri-State area, New Jersey and the Hamptons are home turf. Further travel is happily arranged for the right occasion — mention it in your message.",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Sample Menus", href: "#menus" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];
