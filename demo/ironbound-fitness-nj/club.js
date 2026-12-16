/* Ironbound Fitness Newark, 115 Ferry Street, Newark NJ 07105.
   Facts come from ironboundfitnessnewark.com (/ and /faq) and its own
   membership portal ironboundfitness.cshape.net, checked 2026-12-16.
   Home page has one online-membership button, labeled "Renew Membership",
   that links to the portal's NewMemberPurchaseMembership.aspx (the new-member
   purchase flow). Home page blurb: "Renew your membership hassle-free with
   our online payment system." Only that one link is published, so JOIN uses
   it; there is no separate published renewal URL, so RENEW is routed to the
   club's phone/email rather than inventing a link.
   FAQ prices: Monthly EFT $39.99, Single Month $60, 3 Month $150, 6 Month
   $260, 1 Year $399 paid in full, $30 sign-up fee. The portal currently lists
   slightly different numbers (e.g. 12-month EFT $37.45 tax incl., 3 month
   $135, 6 month $230 plus taxes and fees), so the demo says to confirm at
   checkout. No group classes ("At this time we do not have group fitness
   classes"). Locker rooms and showers. Photos are the club's own (home page
   images); the cardio-floor shot has a promo overlay cropped off. */
window.CLUB = {
  slug: "ironbound-fitness-nj",
  name: "Ironbound Fitness Newark",
  shortName: "Ironbound",
  monogram: "IF",
  logo: "img/logo.png",
  logoName: false,
  contactPerson: "the Ironbound team",
  website: "ironboundfitnessnewark.com",

  colors: {
    ink: "#16161a",
    "ink-2": "#4b4b53",
    "ink-3": "#8b8b93",
    paper: "#f6f5f3",
    soft: "#ebe9e6",
    line: "#dcdad6",
    accent: "#c8102e",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Renew", "#book"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Newark, NJ · Ironbound · Open 7 days",
    title: "Your gym in the Ironbound.",
    sub: "Rows of cardio, racks, benches and turf to train on, locker rooms and showers, and certified trainers when you want one.",
    image: "img/hero.jpg",
    alt: "The cardio floor at Ironbound Fitness Newark",
    position: "50% 50%",
    cta: "Join online",
    ctaUrl: "https://ironboundfitness.cshape.net/Gym/NewMemberPurchaseMembership.aspx",
    secondary: ["Already a member? Renew", "#book"],
    meta: "115 Ferry Street, Newark · 973-732-5088"
  },

  offer: {
    label: "Already a member?",
    title: "Renewing is a separate step.",
    sub: "New members join online above. If you're renewing, contact the front desk and we'll sort it out with you.",
    cta: "Ask about renewing",
    url: "#book"
  },

  services: {
    eyebrow: "Ironbound Fitness Newark",
    title: "Real equipment. Real floor.",
    sub: "Modern gym spaces and cutting-edge equipment for every fitness level, from first-timers to seasoned athletes.",
    items: [
      { title: "Cardio floor", text: "Rows of ellipticals and treadmills on a bright, open floor.", meta: "Open 7 days" },
      { title: "Strength", text: "Racks, benches, plate-loaded gear and a turf strip with power equipment for heavy work.", meta: "Free weights and machines" },
      { title: "Personal training", text: "Certified, experienced trainers who build personalized programs and give advice.", meta: "Ask us" },
      { title: "Locker rooms", text: "Locker rooms and shower facilities for members.", meta: "Included" }
    ],
    gallery: [
      ["img/hero.jpg", "Cardio floor at Ironbound Fitness Newark"],
      ["img/floor.jpg", "Racks and strength equipment on the gym floor"],
      ["img/turf.jpg", "Power equipment on the turf strip"],
      ["img/bench.jpg", "Strength station on the rubber floor"]
    ]
  },

  schedule: null,
  about: null,

  pricing: {
    eyebrow: "Join online",
    title: "New member? Pick a plan.",
    sub: "Choose your plan and pay on the club's membership page. Plans are listed as the club publishes them; the checkout page shows exact totals.",
    groups: [
      { name: "Pay as you go", note: "$30 sign-up fee on all memberships", rows: [["Monthly EFT", "$39.99 / month"], ["Single month", "$60"]] },
      { name: "Pay in full", note: "$30 sign-up fee on all memberships", rows: [["3 months", "$150"], ["6 months", "$260"], ["1 year", "$399"]] }
    ],
    fine: "No group fitness classes at this time. Join button opens the club's online membership page."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "What's inside.",
    items: ["Cardio", "Free weights", "Strength equipment", "Turf area", "Personal training", "Locker rooms", "Showers", "Open 7 days"]
  },

  quotes: null,

  book: {
    eyebrow: "Visit us",
    title: "Come see it for yourself.",
    sub: "Ask about a membership, renewing, or training, and we'll get right back to you.",
    formTitle: "Plan your visit",
    interests: ["Joining as a new member", "Renewing my membership", "Personal training", "A visit"],
    submit: "Send"
  },

  contact: {
    address: "115 Ferry Street, Newark, NJ 07105",
    phone: "973-732-5088",
    email: "coliviafitness@gmail.com",
    hours: ["Mon–Thu 5am–11pm", "Fri 5am–10pm", "Sat 7am–8pm", "Sun 8am–6pm"]
  },

  chat: {
    tip: "Hi! Joining or renewing? Ask me anything about Ironbound.",
    greeting: "Hi! I'm the Ironbound Fitness assistant. Ask me about joining, renewing, prices, hours or training.",
    suggestions: ["How do I join?", "How do I renew?", "What are your hours?", "Do you have classes?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Ironbound team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Ironbound team, and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Joining", weight: 3, keys: ["join", "sign up", "signup", "new member", "become a member", "enroll", "get started"],
        a: "New members can join online on the club's membership page (the \"Join online\" button), where you pick a plan and pay. There's a $30 sign-up fee on all memberships.",
        follow: "How do I renew?" },
      { topic: "Renewing", weight: 3, keys: ["renew", "renewal", "already a member", "current member", "expire"],
        a: "Renewals are separate from joining. I'll have the Ironbound team reach out so you get the right option for your membership. What's your name?",
        capture: true },
      { topic: "Membership pricing", keys: ["price", "cost", "how much", "membership", "monthly", "per month", "rates", "fee"],
        a: "Plans:\n• Monthly EFT: $39.99 per month\n• Single month: $60\n• 3 months: $150\n• 6 months: $260\n• 1 year: $399 paid in full\n\nThere's a $30 sign-up fee on all memberships. The online checkout shows your exact total.",
        follow: "How do I join?" },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "sunday", "saturday", "weekend"],
        a: "Hours:\n• Mon–Thu: 5am–11pm\n• Fri: 5am–10pm\n• Sat: 7am–8pm\n• Sun: 8am–6pm\n\nFollow the club on Instagram for holiday hours and closings." },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "group fitness", "yoga", "zumba", "spin"],
        a: "We don't have group fitness classes at this time. The gym floor is open to members during all hours." },
      { topic: "Locker rooms", weight: 3, keys: ["locker", "shower", "changing", "towel"],
        a: "Yes, we have a locker room and shower facilities available for members." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "coach", "program"],
        a: "Our trainers are certified and experienced across a range of fitness disciplines, and can provide personalized training programs and advice.\n\nI'll have the team reach out. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "directions", "ferry", "newark"],
        a: "We're at 115 Ferry Street, Newark, NJ 07105. Call 973-732-5088 or email coliviafitness@gmail.com." }
    ]
  },

  bts: {
    sampleTopic: "Renewing my membership",
    recentLeads: [["Marco Tavares", "Website chat · New membership", "Joined"], ["Lena Ortiz", "Website form · Renewing", "Renewed"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Ironbound Fitness Newark! {asked}\n\nWe're at 115 Ferry Street, open 7 days a week. Reply here or call 973-732-5088 and we'll help you get set up.\n\nSee you soon,\nIronbound Fitness Newark\n973-732-5088"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's how to join online.”"],
      ["Day 3", "“Want to look around first? Stop by 115 Ferry Street.”"],
      ["Day 7", "“We'd love to see you. Want us to help you get started?”"]
    ],
    report: [["30", "new enquiries"], ["12", "came in for a visit"], ["7", "new members"], ["$280", "in new monthly dues (7 × $39.99)"]],
    cta: {
      title: "Want this running at Ironbound?",
      text: "Right now the home page says “Renew your membership hassle-free with our online payment system,” and its one “Renew Membership” button opens the portal's new-member purchase page, so someone trying to join is told they're renewing. Switchboard separates the two, answers every question in seconds, and captures every lead.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
