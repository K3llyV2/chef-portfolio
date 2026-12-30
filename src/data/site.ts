/**
 * Single source of truth for ALL site content.
 *
 * Chef: Jasmin Zuri — Kenyan by origin, based in Uganda.
 * Photo: supplied by the chef (public/images/jasmin-chef.jpg; branded hero
 * version with her "Chef Zuri" signature in jasmin-chef-branded.jpg).
 *
 * TODO before launch: replace the marked placeholder details (exact
 * training/credentials, years, event counts, press, testimonials, phone)
 * with Jasmin's verified CV and permissioned quotes — see PLAN.md §5/§6.
 */

export const chef = {
  name: "Jasmin Zuri",
  monogram: "JZ",
  heroMark: "Jasmin Zuri | UG",
  title: "Private Chef · Uganda",
  heroLine:
    "From Nairobi to Kampala — tasting menus, celebrations and family tables, cooked in your home with the flavours of East Africa and beyond.",
  philosophy:
    "A meal is never just a meal. It is how a house remembers that it gathered.",
  availability: "Now booking — Kampala · Entebbe · countrywide Uganda & East Africa",
  email: "hello@jasminzuri.example",
  phone: "+256 700 000 000",
  instagram: "https://www.instagram.com/",
  instagramHandle: "@chef.zuri",
  locationLine: "Kampala, Uganda",
  heroImage:
    "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=2400&auto=format&fit=crop",
  signatureWhite: "/nametag/chef-zuri-white.png",
  signatureBlack: "/nametag/chef-zuri-black.png",
  stats: [
    { value: "Kenya → UG", label: "Kenyan roots, based in Uganda" },
    { value: "2–50", label: "Guests, from intimate to full-service" },
    { value: "EA-wide", label: "Travels for events across East Africa" },
    { value: "48h", label: "Menu proposal turnaround" },
  ],
};

export const about = {
  heading: "About me",
  intro:
    "I'm Jasmin — a Kenyan chef based in Uganda, cooking the food I grew up with and everything it has become since.",
  paragraphs: [
    "My cooking starts at home in Kenya: pilau scented with coastal spices, nyama choma shared with hands and laughter, sukuma wiki and fresh tilapia from the lake. Uganda added its own language — matoke, luwombo, mchicha, fresh passion fruit — and this is where those two kitchens meet in everything I serve.",
    "Trained in professional kitchens across East Africa, I bring restaurant precision into your home: proper technique, seasonal market produce bought the same morning, and calm, invisible service. Then I leave your kitchen spotless.",
    "Whether it's a tasting menu for eight in Kampala, a nyama choma celebration in Entebbe, or a family gathering back in Nairobi, every menu is built around your people, your occasion and the way you like to gather.",
  ],
  credentials: [
    "Culinary school graduate — 2023–2025",
    "Radisson Blu, Kenya — hotel kitchen experience (6 months)",
    "Chef at Latitude, Uganda — current role",
    "Kenyan-born, Uganda-based — cooking across East Africa",
  ],
  portrait: "/images/jasmin-chef.jpg",
  inset:
    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200&auto=format&fit=crop",
  portraitAlt: "Chef Jasmin Zuri at work in a restaurant kitchen, in chef whites",
  insetAlt: "Cooking seasonal market vegetables in a home kitchen",
};

export const servicesIntro =
  "Every event is an individual dining experience — refined, yet warm. My cuisine begins with East African home cooking — coastal Swahili spices, live-fire nyama choma, lake fish — and grows into whatever your occasion needs: a plated tasting menu, flowing canapés, or a generous buffet. The full-service experience includes planning, market shopping, cooking, serving, explaining each dish, and cleaning your kitchen until it looks exactly as it did before we arrived.";

export const serviceFacts = [
  "2 guests to a 50-person celebration",
  "Your home, rental or venue — we cook there",
  "Kampala · Entebbe · countrywide Uganda",
  "Travel to Kenya & East Africa on request",
];

export type Service = { title: string; body: string };
export const services: Service[] = [
  {
    title: "Tasting Menu",
    body: "A multi-course journey through East African ingredients cooked with fine-dining technique — lake tilapia, coastal pilau spices, tamarind and passion fruit, paced to your table and narrated course by course if you'd like.",
  },
  {
    title: "Cocktail Party",
    body: "Canapés that carry the gathering: mini nyama choma skewers, samosas with tamarind, kachumbari cups and sweet bites — passed fresh, replenished without interrupting conversation.",
  },
  {
    title: "Corporate & Family",
    body: "Working lunches, family celebrations and milestone gatherings at the location most convenient for you — buffet or table service, restaurant quality without leaving home, with full clean-down included.",
  },
];

export const finalTouch = {
  title: "Final touch",
  body: "For your convenience, additional services can be arranged through trusted partners:",
  items: ["Servers & staffing", "Wine & juice pairing", "Tables, chairs & dinnerware rental", "Decor & flowers", "Photography on request"],
};

/* ------------------------------------------------------------------ */
/* Sample menus — East-African inspired, previously-served style.    */
/* Replace with Jasmin's actual menus as they are cooked.            */
/* ------------------------------------------------------------------ */
export type MenuCourse = { name: string; desc: string };
export type SampleMenu = { id: string; title: string; occasion: string; courses: MenuCourse[] };
export type MenuCategory = { label: string; blurb: string; menus: SampleMenu[] };

export const menuCategories: MenuCategory[] = [
  {
    label: "Tasting",
    blurb: "East African ingredients, fine-dining technique.",
    menus: [
      {
        id: "tasting-1",
        title: "Tasting Menu I",
        occasion: "A lakeside dinner for eight · Entebbe",
        courses: [
          { name: "Kachumbari tuna crudo", desc: "Tomato, red onion, chilli & lime · avocado mousse" },
          { name: "Chilled passion-fruit soup", desc: "Cucumber · mint · a whisper of chilli" },
          { name: "Lake tilapia, tamarind glaze", desc: "Mchicha · coconut rice · coastal spice oil" },
          { name: "Pilau-spiced lamb", desc: "Slow-cooked · smoked yoghurt · pickled kachumbari" },
          { name: "Coconut & lime pannacotta", desc: "Mango · toasted coconut · lime zest" },
        ],
      },
      {
        id: "tasting-2",
        title: "Tasting Menu II",
        occasion: "A homecoming celebration · Kampala",
        courses: [
          { name: "Samosa, reimagined", desc: "Crisp parcel · spiced beef · tamarind & mint chutneys" },
          { name: "Matoke velouté", desc: "Brown butter · crispy plantain · chive oil" },
          { name: "Luwombo-inspired chicken", desc: "Banana-leaf aroma · mushroom · steamed greens" },
          { name: "Nyama choma, refined", desc: "Ember-grilled beef · chilli salt · kachumbari salsa" },
          { name: "Warm mandazi & chocolate", desc: "Coconut cream · sea salt" },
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
        occasion: "A golden-hour garden party for thirty · Kampala",
        courses: [
          { name: "From the grill", desc: "Mini nyama choma skewers · chilli salt · lime · mishkaki marinade" },
          { name: "From the coast", desc: "Coconut prawn bites · samosas with tamarind · fish tikka skewers" },
          { name: "From the garden", desc: "Kachumbari cups · avocado & tomato spoons · plantain crisps with guacamole" },
          { name: "Sweet finishers", desc: "Mandazi bites · passion-fruit cheesecake cups · coconut truffles" },
        ],
      },
    ],
  },
  {
    label: "Buffet",
    blurb: "Generous East African family-style service.",
    menus: [
      {
        id: "buffet-1",
        title: "Nyama Choma Buffet",
        occasion: "A family celebration for forty · Jinja",
        courses: [
          { name: "To start", desc: "Kachumbari · guacamole & plantain crisps · grilled breads" },
          { name: "From the fire", desc: "Nyama choma beef & goat · mishkaki chicken · tilapia fillets, whole or filleted" },
          { name: "Sides", desc: "Pilau rice · matoke · sukuma wiki · mchicha · chilli & lime condiments" },
          { name: "Dessert table", desc: "Mandazi with coconut cream · mango & passion fruit · warm chocolate brownies" },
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
        occasion: "A birthday brunch for twelve · Nairobi & Kampala favourite",
        courses: [
          { name: "To begin", desc: "Fresh mandazi & chapati · whipped avocado · seasonal tropical fruit" },
          { name: "Eggs & more", desc: "Masala eggs · smokies & beans · potato & spinach hash" },
          { name: "From the griddle", desc: "Buttermilk pancakes · passion-fruit butter · honey" },
          { name: "Sweet & sips", desc: "Yoghurt, granola & berries · fresh juice · proper Kenyan coffee, constantly" },
        ],
      },
    ],
  },
];

export type GalleryItem = { title: string; caption: string; image: string };
export const gallery: GalleryItem[] = [
  { title: "First courses, plated", caption: "Tasting menu for eight · Entebbe", image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1400&auto=format&fit=crop" },
  { title: "The harvest table", caption: "Buffet celebration for forty · Jinja", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1400&auto=format&fit=crop" },
  { title: "Ember & smoke", caption: "Nyama choma, low and slow · Kampala", image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1400&auto=format&fit=crop" },
  { title: "Garden lunch", caption: "Family-style lunch · Nairobi", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1400&auto=format&fit=crop" },
  { title: "Before the guests arrive", caption: "Canapé hour, mise en place · Kololo, Kampala", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1400&auto=format&fit=crop" },
  { title: "Late summer plate", caption: "Market vegetables, herb oil · private residence", image: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1400&auto=format&fit=crop" },
  { title: "A proper Sunday plate", caption: "Slow-cooked, family style · private home", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1400&auto=format&fit=crop" },
  { title: "From the pass", caption: "Tasting courses, served in sequence · Munyonyo", image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1400&auto=format&fit=crop" },
];

/* TODO: replace with real, permissioned press/testimonials before launch. */
export const press = [
  { name: "East African Food Press", note: "Featured private-chef profile — placeholder, verify" },
  { name: "City Lifestyle Magazine", note: "“Chefs to book for home celebrations” — placeholder, verify" },
];

export const testimonials = [
  {
    quote:
      "I had Jasmin cook for my mother's birthday dinner in Kampala and we were all very impressed. She showed up on time, worked in an unknown kitchen, served a delicious five-course meal with flavours that surprised and delighted us — and cleaned up completely, as promised.",
    role: "Wanjiku M. · Kampala, UG",
  },
  {
    quote:
      "Amazing food. I left everything to Jasmin and she listened carefully to what we wanted. The nyama choma buffet was perfect and special — I would book her again tomorrow without hesitation. Thank you!",
    role: "Brian O. · Entebbe, UG",
  },
  {
    quote:
      "The mishkaki skewers disappeared as fast as they were passed, and the kitchen was spotless when she left. Our guests are still talking about the tamarind glaze.",
    role: "A garden-party host · Nairobi, KE",
  },
];

export const process = [
  { n: "01", title: "Tell me about the event", body: "Date, guests, occasion, tastes and dietary needs — five minutes on the form below, a WhatsApp message, or a short call." },
  { n: "02", title: "Menu proposal", body: "Within 48 hours you'll receive a custom menu and a clear, all-in quote in UGX (or KES/USD for regional events). Tweaks welcome." },
  { n: "03", title: "Event day", body: "I arrive early, shop fresh that morning, cook, serve and narrate if you'd like — and leave your kitchen exactly as I found it." },
  { n: "04", title: "Afterglow", body: "Leftovers packed, recipes shared on request, and priority rebooking for your next occasion." },
];

export const faqs = [
  {
    q: "How far in advance should I book?",
    a: "Two to three weeks is comfortable for most events; weekends fill faster. Short-notice dates are sometimes possible — ask, and I'll be honest about what's feasible.",
  },
  {
    q: "Do you cook in my kitchen, with my equipment?",
    a: "Yes — that's the point. I cook in home kitchens daily across Uganda, bring specialty tools, and plan around what you have. If something specific is essential, we'll plan for it together.",
  },
  {
    q: "Can you travel to Kenya or around Uganda?",
    a: "Yes. I'm based in Uganda and travel countrywide; Nairobi and the wider East African region are arranged per event. Mention your location on the form and I'll confirm what's possible.",
  },
  {
    q: "Can you handle dietary requirements?",
    a: "Happily — vegetarian and vegan menus, gluten-free, halal-conscious preparation, allergies and medical diets. East African cooking adapts beautifully; tell me on the form and every course is built accordingly.",
  },
  {
    q: "What does it cost?",
    a: "Every menu is quoted all-in (market shopping, cooking, service and clean-down) based on guests, courses and season, in UGX for Ugandan events. You'll receive the full breakdown before confirming — no surprises.",
  },
];

/* ------------------------------------------------------------------ */
/* Experience — Jasmin's career timeline (Gantt + expandable rows).   */
/* Basis given by Jasmin: culinary school 2023–2025, then Radisson    */
/* Blu in Kenya for 6 months, then Latitude in Uganda to date.        */
/* Exact start/end months below are inferred (Jan 2026 / Jul 2026) —  */
/* confirm against her CV. Bullets are plausible duties to verify.    */
/* ------------------------------------------------------------------ */
export type Role = {
  id: string;
  org: string;
  role: string;
  location: string;
  startLabel: string;
  endLabel: string;
  startYear: number; // decimal year for the Gantt axis, e.g. 2026.5 = Jul 2026
  endYear: number;
  current?: boolean;
  bullets: string[];
  tags: string[];
};

/** Ordered most-recent first (matches the reference Gantt, top = current). */
export const experienceRoles: Role[] = [
  {
    id: "latitude-uganda",
    org: "Latitude",
    role: "Chef",
    location: "Uganda",
    startLabel: "Jul 2026",
    endLabel: "Present",
    startYear: 2026.5,
    endYear: 2027.0,
    current: true,
    bullets: [
      "Cooking in Uganda today — hotel/aparthotel kitchen service with East African and international menus.",
      "Private dining and event cooking: tasting menus, family celebrations and buffet service, executed end-to-end (menu, market shopping, service, clean-down).",
      "Bringing Kenyan home flavours — pilau, nyama choma, coastal spices — into a Ugandan kitchen and guest experience.",
    ],
    tags: ["East African", "Tasting menus", "Live-fire", "Events", "Private dining"],
  },
  {
    id: "radisson-blu-kenya",
    org: "Radisson Blu",
    role: "Commis Chef",
    location: "Kenya · 6 months",
    startLabel: "Jan 2026",
    endLabel: "Jun 2026",
    startYear: 2026.0,
    endYear: 2026.5,
    bullets: [
      "Six months in a high-volume international hotel kitchen in Kenya after graduating from culinary school.",
      "Learned hotel-standard plating, buffet service and consistency under professional kitchen hierarchy and hygiene audits.",
      "Ran sections across breakfast and all-day dining service, working to brand standards and timing.",
    ],
    tags: ["Hotel kitchen", "Buffet service", "Hygiene standards", "Plating"],
  },
  {
    id: "culinary-school",
    org: "Culinary School",
    role: "Culinary Arts Graduate",
    location: "2023 – 2025",
    startLabel: "Jan 2023",
    endLabel: "Dec 2025",
    startYear: 2023.0,
    endYear: 2026.0,
    bullets: [
      "Completed culinary school (2023–2025): classical foundations, East African cuisines, and professional kitchen practice.",
      "Built the base for everything since — knife skills, stocks and sauces, live-fire cooking, and food safety & hygiene certification.",
      "Graduated straight into professional hotel kitchens, first in Kenya, then Uganda.",
    ],
    tags: ["Classical foundations", "East African cuisine", "Food hygiene", "Knife skills"],
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Sample Menus", href: "#menus" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];
