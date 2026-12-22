/* Valencia Fitness Club, 1319 Hempstead Turnpike, Elmont, NY 11003. One location.
   Facts from valenciafitnessclub.com (home, services, articles, news, contact),
   checked 2026-12-22. No hours are published (the Hours page says "under
   construction"). The $19 join special and day pass are posted with a
   12/31/2026 expiry, so re-check them in the new year. Photos and logo are the
   club's own. Don't add claims that aren't on the site. */
window.CLUB = {
  slug: "valencia-fitness-club",
  name: "Valencia Fitness Club",
  shortName: "Valencia",
  monogram: "VFC",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Valencia team",
  website: "valenciafitnessclub.com",

  colors: {
    ink: "#111113",
    "ink-2": "#4b4b52",
    "ink-3": "#808088",
    paper: "#ffffff",
    soft: "#f4f3f1",
    line: "#e4e2de",
    accent: "#c4120c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Manrope", headingWeight: 600, headingTrack: "0", headingCase: "uppercase" },

  nav: [["Training", "#services"], ["The gym", "#about"], ["Memberships", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Hempstead Turnpike · Elmont, NY",
    title: "Real steel. Real results.",
    sub: "Two complete floors, over 150 pieces of equipment and an owner operated club where pretty much everyone knows everyone's name.",
    image: "img/hero.jpg",
    alt: "Long racks of steel dumbbells at Valencia Fitness Club",
    position: "60% 55%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "1319 Hempstead Turnpike · (516) 352-9646"
  },

  offer: {
    label: "Membership special",
    title: "Join for $19.",
    sub: "Then $45 a month on a 6 or 12 month membership. No hidden fees.",
    cta: "Ask about joining"
  },

  services: {
    eyebrow: "Training",
    title: "Everything you came to do.",
    sub: "Whether you are a beginner or a seasoned veteran, you will get a satisfying workout.",
    items: [
      { title: "Free weights", text: "Real steel plates and dumbbells, with the feel and the sound that rubber coated weights can't match.", meta: "Real steel, real feel" },
      { title: "Machines and cardio", text: "Over 150 pieces of equipment including cardio, hand-picked and meticulously maintained.", meta: "Two floors" },
      { title: "Personal training", text: "Experienced trainers who work with any age and any goal: strength, bodybuilding, weight loss, conditioning and functional fitness.", meta: "Ask for a trainer" },
      { title: "Weight management", text: "No fancy diets. A consultation that starts from your current food plan and helps you build a new one.", meta: "Consultation" },
      { title: "Juice bar and cooler", text: "Protein shakes, cookies and bars, plus a cooler of ready-made drinks for before and after you train.", meta: "At the club" },
      { title: "Pro shop", text: "Gloves, belts, straps, knee wraps and other training gear, including Harbinger products.", meta: "At the club" }
    ],
    gallery: [
      ["img/floor.jpg", "Benches, racks and plate-loaded machines across the free weight floor"],
      ["img/rack.jpg", "A power rack with plates loaded"],
      ["img/cables.jpg", "Cable and selectorized machines"],
      ["img/cardio.jpg", "Treadmills and cardio machines by the front windows"],
      ["img/team.jpg", "Four people smiling together on the gym floor"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Community fitness",
    title: "Here before the big box gyms.",
    paragraphs: [
      "Valencia is built around its community, and that is what has kept it in business for decades. It was around before any of the big box gyms and franchise clubs.",
      "The members have no attitudes and don't come dressed to impress. They come ready to train, meet their friends, make new ones and help others on their journey, whatever their level. The difference is that Valencia is owner operated."
    ],
    chips: ["Owner operated", "Trainer: Tony Danvers", "Trainer: Sarita Danvers", "Trainer: Henry"],
    image: "img/community.jpg",
    alt: "Members laughing together at the Valencia front desk"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Simple pricing. No hidden fees.",
    sub: "No maintenance fees and no upgrade fees. Pay as you go, or choose a 6 or 12 month contract.",
    groups: [
      { name: "12 month", note: "Join special", rows: [["Monthly", "$45"], ["To join", "$19"], ["Maintenance fee", "$0"]] },
      { name: "6 month", note: "Join special", rows: [["Monthly", "$45"], ["To join", "$19"], ["Maintenance fee", "$0"]] },
      { name: "Day pass", note: "Cash discount price", rows: [["One day", "$15"], ["Two days in a row", "$20"], ["Ages", "18 and up"]] }
    ],
    fine: "Day passes are for local residents 18 and over with ID. Two-day passes are paid up front. Join on the day your pass expires and the fee goes toward your membership. Ask the front desk about pay-as-you-go rates and to confirm current specials."
  },

  amenities: {
    eyebrow: "Inside the club",
    title: "Built for serious training.",
    items: ["Two complete floors of equipment", "Over 150 pieces, including cardio", "Real steel plates and dumbbells", "Personal trainers", "Weight management consultations", "Juice bar", "Drink cooler", "Pro shop"]
  },

  quotes: null,

  book: {
    eyebrow: "Membership inquiry",
    title: "Come in for a tour.",
    sub: "Tell us what you're after and the Valencia team will get back to you.",
    formTitle: "Ask about membership",
    interests: ["Membership", "$19 join special", "Day pass", "Personal training", "Weight management", "Tour of the gym"],
    submit: "Send inquiry"
  },

  contact: {
    address: "1319 Hempstead Turnpike, Elmont, NY 11003",
    phone: "(516) 352-9646",
    email: "customerservice@valenciafitnessclub.com"
  },

  chat: {
    tip: "Questions about joining or the day pass? Ask here.",
    greeting: "Hi! I'm the Valencia Fitness Club assistant. Ask me about memberships, the day pass, equipment or personal training.",
    suggestions: ["How much is a membership?", "Do you have a day pass?", "Are there contracts?", "What equipment do you have?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have someone at Valencia get back to you.",
    done: "Got it, {first}! I've passed this to the Valencia team and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "special"],
        a: "The current special is $19 to join, then $45 a month on a 6 month or 12 month membership, with no hidden fees. There's also a pay-as-you-go option; the front desk can give you that rate.",
        follow: "Are there contracts?" },
      { topic: "Contracts", weight: 3, keys: ["contract", "commitment", "month to month", "month-to-month", "pay as you go", "cancel"],
        a: "No contract is required. You can pay as you go, or choose a 6 or 12 month contract if you want one." },
      { topic: "Fees", weight: 3, keys: ["hidden fee", "maintenance fee", "upgrade fee", "annual fee", "extra fee"],
        a: "No hidden fees, no maintenance fees and no upgrade fees." },
      { topic: "Day pass", weight: 3, keys: ["day pass", "one day", "1 day", "drop in", "drop-in", "guest", "two day", "visiting"],
        a: "A one day pass is $15 (cash discount price). Pay $5 more, $20 up front, for a second day in a row. You need to live locally, have ID and be at least 18. Join on the day your pass expires and the fee goes toward your membership." },
      { topic: "Age", weight: 3, keys: ["how old", "age limit", "minimum age", "teen", "under 18", "years old"],
        a: "Day passes require you to be at least 18. For membership age rules, I'd rather have the front desk answer. What's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machines", "floors", "squat", "rack", "free weights", "what do you have"],
        a: "Two complete floors with over 150 pieces of equipment, including cardio, for everyone from beginners to seasoned lifters.",
        follow: "What is Real Steel?" },
      { topic: "Real Steel", weight: 3, keys: ["real steel", "dumbbell", "plates", "steel", "rubber"],
        a: "Our weight plates and dumbbells are all steel, not rubber coated. Steel dumbbells are shorter for the same weight, so they're easier to balance. Real steel, real feel." },
      { topic: "Cardio", weight: 3, keys: ["cardio", "treadmill", "elliptical", "bikes"],
        a: "Yes, cardio equipment is part of the 150+ pieces on our two floors." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "coach", "one on one", "bodybuild", "powerlift"],
        a: "Yes. Our trainers include Tony Danvers (certified WNBF pro bodybuilder), Sarita Danvers (certified pro WNBF bodybuilder) and Henry, a powerlifting-minded personal trainer.\n\nWant someone to set you up? What's your name?",
        capture: true },
      { topic: "Weight management", weight: 3, keys: ["weight management", "weight loss", "lose weight", "diet", "nutrition", "meal"],
        a: "We offer weight management consultations. No fancy diets: we start with your current food plan and help you build a new one.\n\nWant to set one up? What's your name?",
        capture: true },
      { topic: "Juice bar", weight: 3, keys: ["juice", "shake", "smoothie", "protein", "drink"],
        a: "Yes, there's a juice bar with protein shakes, cookies and bars, plus a cooler of ready-made drinks." },
      { topic: "Pro shop", weight: 3, keys: ["pro shop", "gloves", "belts", "straps", "knee wraps", "merch"],
        a: "The pro shop carries gloves, belts, straps, knee wraps and other training gear, including Harbinger products." },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "directions", "hempstead", "elmont", "phone", "call"],
        a: "We're at 1319 Hempstead Turnpike, Elmont, NY 11003. Phone (516) 352-9646." },
      { topic: "Hours", weight: 3, keys: ["hours", "open", "close", "what time", "weekend", "holiday"],
        a: "I don't want to give you the wrong hours. You can call (516) 352-9646, or I can have someone get back to you. What's your name?",
        capture: true },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "see the gym", "visit"],
        a: "Please do stop in for a tour. Tell us when works and someone will confirm. What's your name?",
        capture: true }
    ]
  },

  bts: {
    sampleTopic: "$19 join special",
    recentLeads: [["Marisol Quintero", "Website chat · Day pass", "Booked"], ["Devon Pryce", "Website form · Membership", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Valencia Fitness Club! {asked}\n\nStop in for a tour at 1319 Hempstead Turnpike, or reply with a day that works for you.\n\nSee you soon,\nValencia Fitness Club\n(516) 352-9646"
    },
    followups: [
      ["Day 1", "“Still thinking it over, {first}? Come see both floors for yourself.”"],
      ["Day 3", "“Want to try a workout first? A one day pass is $15.”"],
      ["Day 7", "“No contract required and no hidden fees. Want us to get you set up?”"]
    ],
    report: [["40", "new enquiries"], ["17", "came in for a visit"], ["7", "new members"], ["$315", "in new monthly dues (7 members at $45)"]],
    cta: {
      title: "Want this running at Valencia?",
      text: "Switchboard answers questions in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
