/**
 * Single source of truth for site content.
 * Replace the placeholder persona ("Adrian Vale") and copy with the real
 * chef's details — every section on the page reads from this file.
 */

export const chef = {
  name: "Adrian Vale",
  monogram: "AV",
  title: "Private Chef for UHNW Households",
  tagline: "Michelin-trained cooking, quietly run inside your home.",
  availability: "Available for a full-time placement — Europe · US · Gulf",
  bases: ["London", "South of France", "Dubai"],
  email: "consultation@example.com",
  whatsapp: "+44 7000 000000",
  languages: ["English", "French"],
  stats: [
    { value: "14 yrs", label: "in professional kitchens" },
    { value: "3", label: "Michelin-starred kitchens trained in" },
    { value: "40+", label: "households & estates served" },
    { value: "6", label: "countries cooked in, land & sea" },
  ],
};

export const marqueeItems = [
  "Michelin-trained",
  "Full-time household chef",
  "Multi-property & travel",
  "Longevity & dietary programmes",
  "NDA signed before introduction",
  "Trial days arranged in your home",
  "English · Français",
];

export type Course = {
  course: string;
  dish: string;
  story: string;
  pairing: string;
  dietary: string[];
};

export const tastingMenu: Course[] = [
  {
    course: "To begin",
    dish: "Hand-dived scallop, oscietra caviar, green apple & dill oil",
    story:
      "The kind of first course that tells a table what kind of chef is in the kitchen — restraint, seasonality, and produce treated with respect.",
    pairing: "Chablis Premier Cru, or a zero-proof verjus spritz",
    dietary: ["Gluten-free", "Pescatarian"],
  },
  {
    course: "Family table",
    dish: "Slow-roast lamb shoulder, salsa verde, smoked aubergine",
    story:
      "Weeknight food at the same standard as a celebration menu: one-pan ease for the family, plated properly when guests arrive.",
    pairing: "Aged Rioja Gran Reserva",
    dietary: ["Dairy-free option", "Batch-cook friendly"],
  },
  {
    course: "Longevity",
    dish: "Miso-glazed black cod, charred greens, sesame & citrus beurre blanc",
    story:
      "Built with nutritionists for households on longevity protocols — high protein, low glycaemic load, no compromise on flavour.",
    pairing: "Junmai daiginjo sake, served chilled",
    dietary: ["High-protein", "Low-GI", "Omega-3 rich"],
  },
  {
    course: "To finish",
    dish: "Valrhona chocolate, olive oil, sea salt & espresso soil",
    story:
      "Dessert that closes a menu the way discretion closes a visit: memorable, precise, and never overstated.",
    pairing: "Pedro Ximénez sherry, by the glass",
    dietary: ["Vegetarian", "Can be made vegan"],
  },
];

export type Dish = {
  title: string;
  category: "Fine dining" | "Family dining" | "Longevity" | "Entertaining";
  note: string;
  place: string;
  image: string;
};

export const gallery: Dish[] = [
  {
    title: "Cured sea trout, fennel & rye",
    category: "Fine dining",
    note: "A palate wakes up: citrus-cured, delicately spiced.",
    place: "Private residence, London",
    image:
      "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1400&auto=format&fit=crop",
  },
  {
    title: "Ember-cooked short rib, bone-marrow crumb",
    category: "Fine dining",
    note: "Twelve hours at low heat, finished over open flame.",
    place: "Estate kitchen, Provence",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1400&auto=format&fit=crop",
  },
  {
    title: "Everyday grain bowl, tahini & soft herbs",
    category: "Family dining",
    note: "The weekday rotation children actually ask for again.",
    place: "Family home, New York",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1400&auto=format&fit=crop",
  },
  {
    title: "Harvest table for sixteen",
    category: "Entertaining",
    note: "Family-style courses, service kept invisible.",
    place: "Villa weekend, Mallorca",
    image:
      "https://images.unsplash.com/photo-1466978913421-501180b1ec36?q=80&w=1400&auto=format&fit=crop",
  },
  {
    title: "Longevity lunch, built to a protocol",
    category: "Longevity",
    note: "Designed with the household's nutritionist, cooked to be craved.",
    place: "Residence, Dubai",
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c629fe0?q=80&w=1400&auto=format&fit=crop",
  },
  {
    title: "The quiet theatre of service",
    category: "Entertaining",
    note: "Plated courses timed to conversation, never interrupting it.",
    place: "Penthouse dinner, Mayfair",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1400&auto=format&fit=crop",
  },
];

export const services = [
  {
    title: "Full-time household chef",
    body: "A permanent chef embedded in one household: daily family cooking, staff meals, larder management and a kitchen that runs itself.",
  },
  {
    title: "Multi-property & travel chef",
    body: "One chef across residences and seasons — menus, provisioning and handover notes travel with the family, not buried in one kitchen.",
  },
  {
    title: "Health & nutrition chef",
    body: "Longevity, medical and performance dietary programmes cooked alongside your nutritionist or physician — flavour first, protocol intact.",
  },
  {
    title: "Trial days & short engagements",
    body: "Cook in your kitchen before committing. A paid trial lets both sides judge fit the only honest way: at your table.",
  },
];

export const process = [
  { n: "01", title: "Confidential consultation", body: "A short call about household rhythm, tastes, dietary needs and how the kitchen is actually used." },
  { n: "02", title: "Trial cooking day", body: "One menu, cooked in your home, for your table. You judge the food; discretion is judged all day." },
  { n: "03", title: "Second trial & introductions", body: "A return visit — different menu, meet the wider household, agree the working rhythm." },
  { n: "04", title: "Agreement & start date", body: "Terms, salary structure and notice agreed directly. Start date set around the household's calendar." },
  { n: "05", title: "Settling in, quietly", body: "Pantry systems, favourite dishes recorded, staff meals woven in — support continues beyond day one." },
];

export const testimonials = [
  {
    quote:
      "Great selection of candidates is rare; rarer still is a chef the whole house trusts within a week. Ours did.",
    role: "Director of Residences · NYC & Florida, US",
  },
  {
    quote:
      "Cooking at Michelin level, and the children ask for seconds. That combination is the entire job.",
    role: "Private household · London, UK",
  },
  {
    quote:
      "Discreet, calm, invisible when service matters — and unforgettable when it should be noticed.",
    role: "Estate manager · South of France",
  },
];

export const faqs = [
  {
    q: "Are you open to an NDA before any introduction?",
    a: "Yes — always. Confidentiality is agreed in writing before household details, schedules or locations are shared.",
  },
  {
    q: "How does a trial day work?",
    a: "You choose the menu direction (or commission one), I cook in your kitchen for your household, and the day rate is agreed in advance. Most families book a second trial with a different menu.",
  },
  {
    q: "Which dietary programmes can you cook to?",
    a: "Longevity and performance protocols, medical diets (coeliac, renal, diabetic-friendly), allergies and intolerances — always in coordination with your nutritionist or physician, never instead of them.",
  },
  {
    q: "Do you travel between properties?",
    a: "Yes. Multi-residence households get consistent menus, provisioning lists and kitchen handover notes so every home runs the same way, whichever one you are in.",
  },
  {
    q: "What does a full-time private chef cost?",
    a: "It depends on market, hours and live-in/out arrangements. Indicative ranges are discussed openly on the first call, specific to your city — no surprises after the trial.",
  },
];
