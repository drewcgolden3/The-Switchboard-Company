/* Maxx365 Fitness & Recovery, 730 Main Street South, Southbury CT 06488.
   Single Connecticut location (the site lists Trumbull, Fairfield, Westport,
   Darien, New Canaan, Greenwich and Newtown Square PA as "coming soon").
   Sister brand of Maxx Fitness Clubzz (PA): the site links to
   facebook.com/MaxxFitnessClubzz, joining runs through
   maxxfitnessclubzzsouthbury.thememberspot.com, and a hiring post on the
   home page Instagram feed uses mcoe@maxxfitnessclubzz.com (Southbury CT +
   Maumee OH). Phone 203.424.0074. No owner or manager named publicly.
   Facts come from maxx365fitness.com (WordPress/Avada): /, /membership,
   /schedule-of-classes, /our-locations, /free-pass, /contact and the five
   recovery pages; prices from the online join page (thememberspot), all
   checked 2026-12-06. Staffed hours are published two ways on
   /our-locations (desktop: Mon-Fri 6am-8pm, Sat-Sun 8am-1pm; phone: Mon-Fri
   9am-8pm, Sat-Sun 7am-12pm), so the demo only says "24/7 for members" and
   "call for staffed hours". Classes page says "CALL FOR CURRENT SCHEDULE",
   so schedule is null. Pitch angles: desktop /contact tells people to email
   "info @ maxxfitness.com" (maxxfitness.com is an unrelated equipment dealer
   in Myrtle Beach); the phone version of /contact says "filling out the form
   below" with no form. Photos are their own, from /gallery and the recovery
   pages. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "maxx-365-fitness",
  name: "Maxx365 Fitness & Recovery",
  shortName: "Maxx365",
  monogram: "M365",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Maxx365 team",
  website: "maxx365fitness.com",

  colors: {
    ink: "#141414",
    "ink-2": "#474747",
    "ink-3": "#8a8a8a",
    paper: "#f6f6f5",
    soft: "#ebebea",
    line: "#dcdcda",
    accent: "#d0202e",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 700, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Recovery", "#about"], ["Memberships", "#pricing"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Southbury, CT · Open 24/7 · 365",
    title: "The next level of fitness.",
    sub: "A cutting-edge strength training facility with 24/7 access and a full Recovery Zone: cold plunge, cryo lounges, infrared salt saunas, HydroMassage and red light therapy, all included with membership.",
    image: "img/hero.jpg",
    alt: "The cycling studio at Maxx365 under red lights",
    position: "50% 50%",
    cta: "Get a free pass",
    secondary: ["See memberships", "#pricing"],
    meta: "730 Main Street South, Southbury · 203.424.0074"
  },

  offer: {
    label: "First visit",
    title: "Try Maxx365 for free.",
    sub: "Our free pass is for first-time visitors to the club. Tell us a little about yourself and one of our staff will reach out to set it up.",
    cta: "Claim my free pass"
  },

  services: {
    eyebrow: "Train · Recover · Repeat",
    title: "Lift, sweat, recover, repeat.",
    sub: "Plenty of room to train, premium equipment, recovery amenities and 24/7 access, all under one roof in Southbury.",
    items: [
      { title: "Strength & core", text: "Cutting-edge strength and core training on premium equipment, with plenty of room to train at any hour.", meta: "24/7 access" },
      { title: "Group X classes", text: "Vinyasa and power yoga, indoor cycling, Barre, Pilates, abs & core, total body, myofascial release and slow-flow yoga.", meta: "Included" },
      { title: "Boxing", text: "A dedicated boxing room, included with every membership, open whenever you are.", meta: "Included" },
      { title: "Personal training", text: "Next-level personal training and small group training with Maxx365 coaches.", meta: "Ask us" }
    ],
    gallery: [
      ["img/strength.jpg", "Racks and the red turf training area"],
      ["img/boxing.jpg", "The boxing room at Maxx365"],
      ["img/coldplunge.jpg", "Cold plunge tub in the Recovery Zone"],
      ["img/classes.jpg", "A recovery class in the group studio"],
      ["img/sauna.jpg", "Infrared salt sauna"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "The Maxx Recovery Zone",
    title: "Your workout doesn't end when you rack the weights.",
    paragraphs: [
      "Every membership includes the Maxx Recovery Zone. The cold plunge tub is set between 42 and 43 degrees, the cryo lounge gets down to 22 degrees, and the infrared salt saunas cycle between 130 and 150 degrees with Himalayan salt.",
      "Finish with a HydroMassage session or red light therapy, and leave feeling better than when you walked in."
    ],
    chips: ["Cold plunge", "Cryo lounge", "Infrared salt sauna", "HydroMassage", "Red light"],
    image: "img/recovery.jpg",
    alt: "A recovery lounger in the Maxx Recovery Zone"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Starting at $69 a month.",
    sub: "Every membership includes 24/7–365 access, the Maxx Recovery Zone, classes and boxing. Join online in a few minutes.",
    groups: [
      { name: "The Membership", note: "Best value", rows: [["Monthly dues", "$69/mo"], ["Enrollment fee", "$1"], ["Annual club enhancement", "$99"]] },
      { name: "No Contract", note: "No commitment", rows: [["Monthly dues", "$89/mo"], ["Enrollment fee", "$49"], ["Annual club enhancement", "$99"]] },
      { name: "Try it first", note: "First-time visitors", rows: [["Free pass", "Free"], ["Tour of the club", "Ask us"]] }
    ],
    fine: "Prices from the Maxx365 online join page, plus Connecticut sales tax. The free pass is for first-time visitors to the club only."
  },

  amenities: {
    eyebrow: "Included with membership",
    title: "Everything you need, any hour.",
    items: [
      "24/7–365 access", "Cold plunge tubs", "Cryo lounges", "Infrared salt saunas", "HydroMassage", "Red light therapy",
      "Strength & core training", "Premium equipment", "Cycling studio", "Yoga, Barre & Pilates", "Boxing room", "Personal training"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come train with us.",
    sub: "Tell us what you're interested in and we'll set up your free pass or a tour of the gym.",
    formTitle: "Get your free pass",
    interests: ["Free pass", "Tour the gym", "$69 membership", "No-contract membership", "Recovery Zone", "Personal training", "Group classes"],
    submit: "Send"
  },

  contact: {
    address: "730 Main Street South, Southbury, CT 06488",
    phone: "203.424.0074",
    email: "",
    hours: ["Open 24/7 · 365 for members", "Call 203.424.0074 for staffed hours"]
  },

  chat: {
    tip: "Hi! Ask me anything about Maxx365: prices, recovery, classes…",
    greeting: "Hi! I'm the Maxx365 Fitness & Recovery assistant. Ask me about memberships, the free pass, the Recovery Zone, classes or personal training.",
    suggestions: ["How much is a membership?", "Is the cold plunge included?", "Can I try it for free?", "Are you really open 24/7?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Maxx365 team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Maxx365 team, and you'll have an email from us in a minute. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "how much", "price", "cost", "monthly", "per month", "join now", "sign up", "rates", "enrollment"],
        a: "Memberships start at $69 a month, with a $1 enrollment fee and a $99 annual club enhancement fee. Prefer no commitment? The No Contract membership is $89 a month with a $49 enrollment fee.\n\nBoth include 24/7–365 access, the Maxx Recovery Zone (cold plunge, cryo lounges, infrared salt saunas), yoga, cycling, boxing and strength and core training. Prices are plus CT sales tax.",
        follow: "Can I try it for free?" },
      { topic: "No-contract membership", weight: 3, keys: ["no contract", "contract", "commitment", "month to month", "month-to-month", "cancel"],
        a: "Yes, there's a No Contract membership: $89 a month with a $49 enrollment fee and a $99 annual club enhancement fee, no commitment. If you're happy to commit, The Membership is $69 a month with just a $1 enrollment fee." },
      { topic: "Free pass", weight: 3, keys: ["free pass", "for free", "trial", "try it", "try you", "guest pass", "first visit", "a tour", "tour the"],
        a: "Yes! Our free pass is for first-time visitors to the club. I'll have one of our staff reach out to set it up. What's your name?",
        capture: true },
      { topic: "24/7 access", weight: 3, keys: ["24/7", "24 7", "24 hour", "late night", "anytime", "any time", "overnight", "early morning", "really open"],
        a: "Yes. Members get 24/7–365 access, so you can train before sunrise, after the kids are in bed, or on a holiday. Staff aren't on site every hour, so call 203.424.0074 for current staffed hours." },
      { topic: "Hours", weight: 2, keys: ["hours", "open at", "opening", "closing", "what time", "staffed", "front desk"],
        a: "Members can get in 24/7, 365 days a year. Staffed hours vary, so give us a call at 203.424.0074 and we'll tell you the best time to stop in for a tour." },
      { topic: "Cold plunge", weight: 3, keys: ["cold plunge", "plunge", "ice bath", "cold tub", "cold water"],
        a: "Our cold plunge tubs are set between 42 and 43 degrees, with dimmed lights for a calmer plunge. They're part of the Maxx Recovery Zone, included with every membership." },
      { topic: "Recovery Zone", weight: 3, keys: ["recovery", "cryo", "sauna", "infrared", "salt sauna", "hydro", "massage", "red light"],
        a: "The Maxx Recovery Zone is included with membership:\n• Cold plunge tubs, 42–43 degrees\n• Cryo lounges, down to 22 degrees\n• Infrared salt saunas, 130–150 degrees with Himalayan salt\n• HydroMassage\n• Red light therapy" },
      { topic: "Group classes", weight: 2, keys: ["class", "yoga", "cycling", "spin class", "barre", "pilates", "group x", "schedule"],
        a: "Group X classes include vinyasa and power yoga, slow-flow and restorative yoga, indoor cycling, Barre, Pilates, abs & core, total body and a myofascial release class. The schedule changes, so call 203.424.0074 for this week's classes, or I can have the team send it to you. What's your name?",
        capture: true },
      { topic: "Boxing", weight: 3, keys: ["boxing", "punch", "heavy bag", "kickbox"],
        a: "Yes, we have a dedicated boxing room, and boxing is included with every membership along with 24/7 access and the Recovery Zone." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "coach", "one on one", "1 on 1", "small group"],
        a: "We offer next-level personal training and small group training. I'll have the team reach out to match you with a coach and go over options. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "southbury", "main street"],
        a: "We're at 730 Main Street South in Southbury, CT 06488. Call us at 203.424.0074." }
    ]
  },

  bts: {
    sampleTopic: "Free pass",
    recentLeads: [["Jason Petrillo", "Website chat · Recovery Zone", "Booked"], ["Kristen Daley", "Website form · No-contract membership", "Joined"]],
    reply: {
      subject: "Your free pass to Maxx365, {first}",
      body: "Hi {first},\n\nThanks for your interest in Maxx365 Fitness & Recovery! {asked}\n\nYour free pass gets you a look at the whole club: the strength floor, cycling studio, boxing room and the Maxx Recovery Zone with cold plunge, cryo and infrared salt sauna. Reply with a day that works and we'll have it ready.\n\nSee you soon,\nMaxx365 Fitness & Recovery\n203.424.0074"
    },
    followups: [
      ["Day 1", "“Ready to use your free pass, {first}? Don't skip the cold plunge.”"],
      ["Day 3", "“24/7 access means you can come in whenever it suits you. When works?”"],
      ["Day 7", "“$69 a month, Recovery Zone included. Want us to get you set up?”"]
    ],
    report: [["42", "new enquiries"], ["21", "used a free pass"], ["10", "new members"], ["$690", "in new monthly dues"]],
    cta: {
      title: "Want this running at Maxx365?",
      text: "Right now, the contact page on a computer asks people to email “info @ maxxfitness.com”, which is a different company's domain (a fitness equipment dealer), and on a phone it says to fill out “the form below”, but there's no form. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
