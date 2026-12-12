/* Outlift Athletics, 17 Technology Drive (Stony Brook Technology Center), East Setauket NY 11733.
   Locally owned 24/7 strength gym, founded 2017 by Mike Smith and Alisa Tarsa.
   Facts come from outliftathletics.com (Wix): /, /memberships, /frequently-asked-questions,
   /personal-training, and the post /single-post/last-chance-for-new-years-promo, checked 2026-12-11.
   Address is the business location in the site's own metadata. Joining runs through the club's
   GymMaster portal (outliftathletics.gymmasteronline.com). Text line 631-678-3352,
   OutliftAthletics@gmail.com. Photos are the club's own, from its site. No logo file was usable
   (only partner/social icons), so the name is set as a wordmark. Don't add claims beyond those pages. */
window.CLUB = {
  slug: "outlift-athletics",
  name: "Outlift Athletics",
  shortName: "Outlift",
  monogram: "OA",
  logo: null,
  logoName: true,
  contactPerson: "Mike and Alisa",
  contactPlural: true,
  website: "outliftathletics.com",

  colors: {
    ink: "#0b0e16",
    "ink-2": "#434a5c",
    "ink-3": "#8a90a0",
    paper: "#f5f6f9",
    soft: "#e9ecf3",
    line: "#d8dce6",
    accent: "#1e5ce6",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 700, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Training", "#about"], ["Contact", "#book"]],

  hero: {
    eyebrow: "East Setauket, NY · Open 24/7, 365 days",
    title: "Long Island's serious strength gym.",
    sub: "20,400 sq ft of bodybuilding, powerlifting, weightlifting and strongman equipment. Sign up online, unlock the door with your phone, and train any hour.",
    image: "img/hero.jpg",
    alt: "The blue-carpeted strength floor at Outlift Athletics",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "17 Technology Drive, East Setauket · Text 631-678-3352"
  },

  offer: {
    label: "Try it first",
    title: "Day pass $35. Week pass $70.",
    sub: "Pay online, get instant access. A day pass runs 24 hours from purchase and a week pass runs 7 days.",
    cta: "Ask about a pass"
  },

  services: {
    eyebrow: "Outlift Athletics",
    title: "Built for people who train.",
    sub: "A locally owned, no-contract gym inside the Stony Brook Technology Center, reinvesting every year in better equipment.",
    items: [
      { title: "24/7 phone access", text: "Your smartphone is the key. Sign up online, log into the GymMaster Member App, and tap to unlock the door any time, including holidays.", meta: "365 days a year" },
      { title: "Elite strength equipment", text: "Equipment for bodybuilding, powerlifting, weightlifting, strongman and high-level strength training, including competition-approved machines.", meta: "20,400 sq ft" },
      { title: "Personal training", text: "Work one-on-one with the owners or one of the trainers on staff. Members get discounts on personal training, classes, workshops and seminars.", meta: "Call or text a trainer" },
      { title: "Recovery & extras", text: "Unlimited infrared sauna, lockers, private showers, free Wi-Fi and unlimited access to outdoor equipment come with every membership.", meta: "Included" }
    ],
    gallery: [
      ["img/hero.jpg", "The strength floor at Outlift Athletics"],
      ["img/floor.jpg", "Dumbbell racks lined up on the gym floor"],
      ["img/racks.jpg", "Power racks and plates at Outlift"],
      ["img/plates.jpg", "Eleiko competition plates on a rack"],
      ["img/wall.jpg", "The Outlift graffiti mural above the training floor"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Locally owned",
    title: "Built by lifters, run by trainers.",
    paragraphs: [
      "Outlift Athletics was founded in 2017 by Mike Smith and Alisa Tarsa, who set out to build a better gym experience than the commercial chains. They both still train clients.",
      "Alongside them, the team includes personal trainers Rob Ali, Joseph Ohrablo, Michael Naples and Jeff Towle, covering everything from powerlifting and contest prep to weight loss, seniors and nutrition coaching."
    ],
    chips: ["Founded 2017", "No contracts", "Owner-operated", "Nutrition consulting"],
    image: "img/front.jpg",
    alt: "The Outlift Athletics entrance at the Stony Brook Technology Center"
  },

  pricing: {
    eyebrow: "Memberships & passes",
    title: "No contracts. No hidden fees.",
    sub: "Pay as you go, or pay in full and pay less. Every membership includes 24/7 access.",
    groups: [
      { name: "Pay as you go", note: "Cancel anytime with 24 hours' notice before your billing date", rows: [["Monthly", "$140"], ["Quarterly", "$360"], ["Day pass", "$35"], ["Week pass", "$70"]] },
      { name: "Paid in full", note: "One payment, no auto-renew, can be frozen for up to 8 to 20 weeks", rows: [["6 months · $110/mo", "$660"], ["12 months · $100/mo", "$1,200"], ["18 months · $90/mo", "$1,620"], ["24 months · $80/mo", "$1,920"]] },
      { name: "Included with every plan", note: "Monthly and quarterly rates are locked while you stay active", rows: [["Infrared sauna", "Unlimited"], ["Lockers & private showers", "Free"], ["Wi-Fi", "Free"], ["Outdoor equipment", "Unlimited"]] }
    ],
    fine: "Monthly and quarterly memberships bill automatically; cancel at least 24 hours before your billing date by text, email or in the GymMaster app. Outlift does not offer free trials, guest passes or walk-ins: everyone registers and pays online before entering."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything under one roof.",
    items: [
      "Open 24/7, 365 days", "Phone door access", "20,400 sq ft", "Powerlifting equipment", "Strongman equipment", "Olympic weightlifting",
      "Cardio", "Infrared sauna", "Lockers & showers", "Free Wi-Fi", "Outdoor equipment", "Drinks & prepared meals (extra cost)"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll text you back to set up a tour or get you started.",
    formTitle: "Ask about a tour",
    interests: ["A tour", "Monthly membership", "Paid in full", "Day or week pass", "Personal training", "Cancel or freeze"],
    submit: "Send"
  },

  contact: {
    address: "17 Technology Drive, East Setauket, NY 11733",
    phone: "631-678-3352 (text)",
    email: "OutliftAthletics@gmail.com",
    hours: ["Open 24/7, 365 days a year", "Instagram: @outliftathletics"]
  },

  chat: {
    tip: "Hi! Ask me about passes, memberships, tours, training…",
    greeting: "Hi! I'm the Outlift Athletics assistant. Ask me about memberships, day passes, 24/7 access, personal training or booking a tour.",
    suggestions: ["How much is a membership?", "Can I get a day pass?", "How do I get in at night?", "Can I tour first?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Mike or Alisa get back to you directly.",
    done: "Got it, {first}! I've passed this to Mike and Alisa, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "quarterly"],
        a: "Pay-as-you-go memberships are $140 a month or $360 a quarter, with no contract and no hidden fees. Paid-in-full options bring the monthly equivalent down: 6 months $660, 12 months $1,200, 18 months $1,620, 24 months $1,920. All include 24/7 access.",
        follow: "Can I get a day pass?" },
      { topic: "Paid in full", weight: 3, keys: ["paid in full", "pay in full", "6 month", "12 month", "18 month", "24 month", "six month", "annual", "year membership", "prepay"],
        a: "Paid-in-full memberships are one payment with no auto-renew:\n• 6 months: $660 ($110/mo equivalent)\n• 12 months: $1,200 ($100/mo)\n• 18 months: $1,620 ($90/mo)\n• 24 months: $1,920 ($80/mo)\n\nYou can freeze them for up to 8, 12, 15 or 20 weeks respectively, for any reason." },
      { topic: "Day and week passes", weight: 3, keys: ["day pass", "daypass", "week pass", "drop in", "drop-in", "one day", "visiting", "guest", "try it", "trial", "free trial", "free pass"],
        a: "A day pass is $35 (24 hours of access from purchase) and a week pass is $70 (7 days). Everyone registers and pays online first: there are no free trials, guest passes or walk-ins." },
      { topic: "24/7 access", weight: 3, keys: ["24/7", "24 7", "24 hour", "hours", "open", "close", "late night", "early morning", "what time", "get in", "door", "unlock", "gymmaster", "holiday", "holidays"],
        a: "Outlift is open 24/7, 365 days a year, holidays included. Sign up online, download the free GymMaster Member App, log in with the same email, and tap \"Check In / Door Unlock\" at the rear entrance." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "walk in", "walk-in", "walk ins"],
        a: "Free tours are available, but they have to be scheduled ahead of time, and walk-ins aren't allowed. I can pass your details to Mike and Alisa so they can set one up. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "coach", "powerlifting coach", "contest prep"],
        a: "Outlift has six personal trainers, including owners Mike Smith and Alisa Tarsa, covering strength training, powerlifting, weight loss, seniors, contest prep and nutrition. Training rates aren't posted, so I'll have someone reach out. What's your name?",
        capture: true },
      { topic: "Cancel or freeze", weight: 3, keys: ["cancel", "cancellation", "freeze", "pause", "contract", "commitment", "quit"],
        a: "There are no contracts. Monthly and quarterly members cancel by text (631-678-3352), email or the Cancel Membership button in the GymMaster app, at least 24 hours before the billing date. Paid-in-full memberships can be frozen for up to 8 to 20 weeks depending on the length." },
      { topic: "What's included", weight: 2, keys: ["sauna", "infrared", "shower", "locker", "wifi", "wi-fi", "included", "amenities", "perks", "outdoor"],
        a: "Every membership includes unlimited infrared sauna use, free lockers and private showers, free high-speed Wi-Fi and unlimited access to the outdoor equipment. Refreshments, energy drinks and prepared meals are available at additional cost." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machines", "racks", "powerlifting", "strongman", "weightlifting", "bodybuilding", "cardio", "squat", "deadlift", "how big", "square feet", "sq ft"],
        a: "The gym is 20,400 sq ft of bodybuilding, powerlifting, Olympic weightlifting, strongman and cardio equipment sourced from around the world, including competition-approved machines." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "technology drive", "setauket", "stony brook", "route 347", "parking"],
        a: "We're at 17 Technology Drive in East Setauket, NY 11733, in the Stony Brook Technology Center off Route 347. You can text us at 631-678-3352." },
      { topic: "Discounts", weight: 2, keys: ["discount", "promo", "student", "military", "coupon", "new year"],
        a: "The New Year lock-in promo on our site was a limited, first-50 offer, so I don't want to promise it's still available. Our current rates are $140 monthly, $360 quarterly, or paid in full from $660 for 6 months. I can have Mike or Alisa confirm any current discounts. What's your name?",
        capture: true }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Dana Whitfield", "Website chat · Tour", "Joined"], ["Marcus Reyes", "Website form · Paid in full", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Outlift Athletics! {asked}\n\nWe're open 24/7, no contracts, and a day pass is $35 if you'd like to try us first. Just reply with a time that works and we'll set up your tour.\n\nSee you soon,\nOutlift Athletics\n631-678-3352"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's how 24/7 phone access works.”"],
      ["Day 3", "“Want a look around first? Reply with a time and we'll set up a tour.”"],
      ["Day 7", "“No contracts and cancel anytime. Want us to get you set up?”"]
    ],
    report: [["38", "new enquiries"], ["16", "toured or bought a pass"], ["10", "new members"], ["$1,400", "in new monthly dues (10 monthly at $140)"]],
    cta: {
      title: "Want this running at Outlift?",
      text: "Right now, the top post on your home page reads “LAST CHANCE FOR NEW YEARS PROMO”, and tours need “You MUST schedule tours ahead of time by texting 631 678 3352”, so tour requests wait for a text reply. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
