/* Crossover Fitness 24/7, 208 College Hwy, Southwick MA 01077 (Southwick
   Crossing Office Suites). Single location. Open 24/7 with keycard access;
   staffed Mon-Sat 9am-12pm plus some evenings 4-7pm. Owner: Seth (first
   name only, "a proud owner since 2015", /about). (413) 998-3683,
   Crossoverfitness@yahoo.com. Facebook crossoverfitness247, Instagram
   @crossoverfitnessma.
   Facts come from crossover247.com (Zyro/Hostinger site: /, /about,
   /contact) and the Google Business Profile (4.5, 30 reviews; links to
   crossover247.com), checked 2026-12-05. Only published price: memberships
   "begin at $19.99 monthly", no extra fees, no rate hikes, no contract.
   Joining: fill in the Membership Signup form on /contact, then come in
   during staff hours to get a keycard.
   Evening staff hours conflict: the home page says 4-7pm Mondays AND
   Wednesdays; the contact page lists 4-7pm only on Wednesday. Demo only
   promises Wednesday evenings.
   NOTE: the Instagram bio (via Google snippet) says "We're Gary and Hether,
   Southwick residents" - likely older copy; the site names Seth as owner.
   Pitch angles: the hours conflict above; questions are sent to Instagram
   or Facebook DMs ("Have any questions? Message us on Instagram or
   Facebook!") and the only form is the membership signup. Photos are their
   own, from the site. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "crossover-247",
  name: "Crossover Fitness 24/7",
  shortName: "Crossover",
  monogram: "CF",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "Seth",
  website: "crossover247.com",

  colors: {
    ink: "#1f2124",
    "ink-2": "#4b4f55",
    "ink-3": "#8a8e93",
    paper: "#f7f6f3",
    soft: "#eeebe5",
    line: "#dfdbd3",
    accent: "#d9661f",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Montserrat", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["About", "#about"], ["Membership", "#pricing"], ["Reviews", "#reviews"]],

  hero: {
    eyebrow: "Southwick, MA · Open 24/7 · 4.5 on Google",
    title: "Fitness that fits your schedule.",
    sub: "A spotless, well-kept 24-hour gym with strength machines, free weights, cardio and a stretching area. Memberships from $19.99 a month, with no contract, no extra fees and no rate hikes.",
    image: "img/hero.jpg",
    alt: "Dumbbell racks and the strength floor at Crossover Fitness",
    position: "50% 55%",
    cta: "Start my membership",
    secondary: ["See membership", "#pricing"],
    meta: "208 College Hwy, Southwick · (413) 998-3683"
  },

  offer: null,

  services: {
    eyebrow: "The facility",
    title: "Everything you need. Nothing you don't.",
    sub: "High-quality equipment that covers most muscle groups, cleaned daily and repaired fast.",
    items: [
      { title: "Lower body", text: "Leg extension, hamstring extension and leg press machines, plus a squat rack and Smith machine.", meta: "Machines & racks" },
      { title: "Upper body", text: "Dumbbells in a wide range of weights, pull-up bars, a cable machine, a bicep/tricep curl machine and a shoulder press.", meta: "Free weights & cables" },
      { title: "Cardio", text: "Treadmills, ellipticals, recumbent and stationary bikes, and rowing machines.", meta: "Any hour" },
      { title: "Stretching & mobility", text: "A dedicated area with mats, medicine balls, kettlebells and a dip bar. Showers and a locker room when you're done.", meta: "Showers & lockers" }
    ],
    gallery: [
      ["img/racks.jpg", "Squat rack, Smith machine and benches"],
      ["img/cardio.jpg", "Strength machines and the cardio row"],
      ["img/bench.jpg", "Bench and free-weight area"],
      ["img/stretch.jpg", "The stretching and mobility room"],
      ["img/hallway.jpg", "Entrance hallway and locker rooms"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Meet the owner",
    title: "A dream gym, run the way a member would want it.",
    paragraphs: [
      "Seth has owned Crossover since 2015. Fitness has been part of his life since childhood, and after years as a member of other gyms, he knew exactly what he wanted to build: a spotless, well-maintained gym, fast and reliable equipment repairs, a comfortable atmosphere, and a welcoming space for every fitness level.",
      "He's also worked in construction since he was young and runs a remodeling business, which helps explain why things get fixed quickly here."
    ],
    chips: ["Owner since 2015", "Cleaned daily", "All fitness levels"],
    image: "img/storefront.jpg",
    alt: "The Crossover 24 HR Fitness sign over the entrance"
  },

  pricing: {
    eyebrow: "Membership",
    title: "Simple pricing. No surprises.",
    sub: "Full 24/7 access with your own keycard.",
    groups: [
      { name: "Membership", note: "Open 24/7", rows: [["Memberships from", "$19.99/mo"], ["Contract", "None"], ["Extra fees", "None"], ["Rate hikes", "None"]] }
    ],
    fine: "Fill in the membership signup online, then stop by during staff hours to pick up your keycard."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "What's inside.",
    items: [
      "24/7 keycard access", "Cleaned daily", "Squat rack", "Smith machine", "Leg press",
      "Cable machine", "Dumbbells", "Treadmills & ellipticals", "Rowing machines",
      "Stretching area", "Showers", "Locker room"
    ]
  },

  quotes: {
    eyebrow: "4.5 on Google · 30 reviews",
    title: "What members say.",
    items: [
      ["Absolutely love this gym. It is clean and all of the equipment is in working condition.", "Gretchen P."],
      ["Each day, the floors shine, the machines hum…", "Paul E."],
      ["Probably the most convenient gym in the area. You get 24 hour access, it's clean, never gets all that busy.", "Mike B."]
    ]
  },

  book: {
    eyebrow: "Get started",
    title: "Your keycard is waiting.",
    sub: "Tell us a little about yourself and we'll have everything ready when you stop in.",
    formTitle: "Start my membership",
    interests: ["Membership", "A look around first", "A question about equipment", "Something else"],
    submit: "Send"
  },

  contact: {
    address: "208 College Hwy, Southwick, MA 01077",
    phone: "(413) 998-3683",
    email: "Crossoverfitness@yahoo.com",
    hours: ["Open 24 hours, 7 days", "Staffed Mon–Sat 9am–12pm", "Plus Wednesday 4–7pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Crossover: prices, hours, equipment…",
    greeting: "Hi! I'm the Crossover Fitness assistant. Ask me about membership, staff hours, signing up, or the equipment.",
    suggestions: ["How much is a membership?", "When is staff there?", "How do I sign up?", "Do you have showers?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Seth get back to you directly.",
    done: "Got it, {first}! I've passed this to Seth, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "rates"],
        a: "Memberships start at $19.99 a month, with no contract, no extra fees and no rate hikes. You get 24/7 access with your own keycard.",
        follow: "How do I sign up?" },
      { topic: "Contract & fees", weight: 4, keys: ["contract", "fees", "enrollment", "sign-up fee", "sign up fee", "signup fee", "joining fee", "annual", "rate hike", "commitment", "hidden"],
        a: "No contract, no extra fees and no rate hikes. Just the monthly membership, starting at $19.99." },
      { topic: "Signing up", weight: 3, keys: ["sign up", "signup", "keycard", "key card", "get started", "register", "how do i start", "become a member"],
        a: "Fill in the membership signup on our site (or tell me your name here), then stop by during staff hours to pick up your keycard. Staff are in Monday to Saturday 9am–noon, plus Wednesday 4–7pm.\n\nWant me to let Seth know you're coming? What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24/7", "24 hour", "late night", "early morning", "weekend", "what time"],
        a: "We're open 24 hours a day, 7 days a week. Members get in any time with their keycard." },
      { topic: "Staff hours", weight: 3, keys: ["staff", "staffed", "front desk", "someone there", "talk to someone", "in person", "manned"],
        a: "Staff are at the gym Monday to Saturday from 9am to noon, plus Wednesday evenings 4–7pm. The gym itself is open to members 24/7." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machine", "squat rack", "smith", "leg press", "dumbbell", "free weight", "cable", "pull-up", "bench", "kettlebell"],
        a: "Lower body: leg extension, hamstring extension, leg press, a squat rack and a Smith machine. Upper body: dumbbells in a range of weights, pull-up bars, a cable machine, a bicep/tricep curl machine and a shoulder press. There's also a stretching area with mats, medicine balls, kettlebells and a dip bar." },
      { topic: "Cardio", weight: 2, keys: ["cardio", "treadmill", "elliptical", "bike", "rowing", "rower"],
        a: "For cardio we have treadmills, ellipticals, recumbent and stationary bikes, and rowing machines, all available 24/7." },
      { topic: "Showers & lockers", weight: 3, keys: ["shower", "locker", "bathroom", "changing", "restroom"],
        a: "Yes. We have bathrooms, showers and a locker room." },
      { topic: "Cleanliness", weight: 2, keys: ["clean", "dirty", "hygiene", "sanitize", "maintained", "broken"],
        a: "The gym is cleaned daily, and equipment repairs are handled fast. Keeping it spotless is one of Seth's top priorities." },
      { topic: "Tour", weight: 2, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "visit"],
        a: "Come see it! The easiest time is when staff are in: Monday to Saturday 9am–noon, or Wednesday 4–7pm. I'll let Seth know you're stopping by. What's your name?",
        capture: true },
      { topic: "About the owner", weight: 2, keys: ["owner", "seth", "who runs", "local", "independent"],
        a: "Crossover is owned by Seth, who bought the gym in 2015. He built it around a spotless, well-maintained space, fast equipment repairs and a welcoming feel for every fitness level." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "southwick", "college hwy", "college highway"],
        a: "We're at 208 College Hwy in Southwick, in the Southwick Crossing Office Suites. Call us at (413) 998-3683." }
    ]
  },

  bts: {
    sampleTopic: "Signing up",
    recentLeads: [["Dana Kowalski", "Website chat · Membership", "Joined"], ["Ryan Fortier", "Website form · A look around first", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Crossover Fitness 24/7! {asked}\n\nMemberships start at $19.99 a month with no contract, no extra fees and no rate hikes. Stop by Monday to Saturday 9am–noon (or Wednesday 4–7pm) and we'll get your keycard set up.\n\nSee you soon,\nCrossover Fitness 24/7\n(413) 998-3683"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Your keycard can be ready tomorrow morning.”"],
      ["Day 3", "“Open 24/7, cleaned daily. Want to come take a look while staff are in?”"],
      ["Day 7", "“$19.99 a month, no contract. Want us to get you set up?”"]
    ],
    report: [["32", "new enquiries"], ["14", "came in to look around"], ["9", "new members"], ["$180", "in new monthly dues"]],
    cta: {
      title: "Want this running at Crossover?",
      text: "Right now, questions on your contact page are sent to Instagram or Facebook messages, and the only form is the membership signup. Your evening staff hours also differ: the home page says 4–7pm on Mondays and Wednesdays, while the contact page lists Wednesday only. Switchboard answers every question in seconds, day or night, with one consistent answer, captures every lead, and follows up until they come in for their keycard.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
