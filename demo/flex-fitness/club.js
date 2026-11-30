/* Flex Fitness (Flex Fitness Center and Salon), 32 Railroad Ave, Plainfield
   CT 06374. Bodybuilding and fitness gym, "the longest running gym in the
   area", founded by Tom & Cathy Samokar (Instagram bio: "Building bodies since
   1984"; the home page says "over 30 years", the About page "over 38 years",
   so the demo says "over 30 years"). Now owned by Sheila + Mike Fowler (also
   owners of VIP on 6 Auto Sales and Service), per /about. 860-564-5556.
   No email published anywhere (site, Facebook About, Instagram bio).
   Facts come from flexgymandsalon.com (/, /membership, /programs,
   /salon-spa, /about), the Facebook page (profile.php?id=100057592002035:
   "98% recommend (217 reviews)") and the Instagram bio (@flexfitnessct),
   checked 2026-11-30 in a real browser (curl gets an empty reply).
   The salon/spa page lists two separate businesses in the building (Kutz by
   Rocky, Esthetics by Amanda LLC) and says they're "not associated with FLEX
   FITNESS", so the demo only mentions them in one chat answer.
   Joining is through Twin Oaks (flexfitness.thememberspot.com).
   Pitch angles: the site has no contact form and no email address on any
   page (checked rendered pages); tours, 24-hour memberships (in person, by
   appointment), SilverSneakers/Renew Active/Active & Fit appointments and
   GLP-1 questions all say "call", and the membership page notes the facility
   "is not staffed at all times". Photos are the site's own rotating
   facility photos (FLEX signage visible), captured at 800px from the browser.
   Logo is the site's SVG, recoloured from white to dark for the light nav.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "flex-fitness",
  name: "Flex Fitness",
  shortName: "Flex",
  monogram: "FLEX",
  logo: "img/logo.svg",
  logoWide: true,
  contactPerson: "Mike and Sheila",
  website: "flexgymandsalon.com",

  colors: {
    ink: "#16121a",
    "ink-2": "#4c4552",
    "ink-3": "#8c8592",
    paper: "#f7f6f8",
    soft: "#efe8f2",
    line: "#e0d9e3",
    accent: "#5e1f72",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Roboto Condensed", body: "Inter", headingWeight: 700, headingTrack: "0.005em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Our story", "#about"], ["Memberships", "#pricing"], ["Amenities", "#amenities"]],

  hero: {
    eyebrow: "Plainfield, CT · The longest-running gym in the area",
    title: "Change your body. Change your life.",
    sub: "Over 100 machines, heavy free weights, and a shake bar with post-workout meals. A small town gym with a big city heart, family owned and operated for over 30 years.",
    image: "img/hero.jpg",
    alt: "The strength floor at Flex Fitness in Plainfield",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "32 Railroad Ave, Plainfield · Mon–Fri 5am–9pm · Sat 7am–4pm · Sun 7am–1pm"
  },

  offer: {
    label: "Try it first",
    title: "Day passes are $10.",
    sub: "Scan the QR code on the door to buy one online, or follow the directions on the door to reach staff. 18+ only, good during regular gym hours.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Flex Fitness",
    title: "Bodybuilding and fitness, under one roof.",
    sub: "You don't need to be a bodybuilder to join. Just be yourself and get results.",
    items: [
      { title: "Strength", text: "Hundreds of machines plus heavy weights and free weights, including many unique pieces of equipment.", meta: "100+ machines" },
      { title: "Cardio & core", text: "A full cardio floor with treadmills, stair steppers and ellipticals, plus core equipment and a stretching area.", meta: "Flex Cardio" },
      { title: "Fuel", text: "Supplements, a shake bar with customized shakes, and grab-and-go post-workout meals, including grass-fed prime beef.", meta: "Shake bar & meals" },
      { title: "Getting started", text: "New to the gym? Book an introduction to fitness training and learn the equipment, or ask about the Thursday evening intro class.", meta: "Additional fee" }
    ],
    gallery: [
      ["img/strength.jpg", "Plate-loaded machines and the leg press at Flex Fitness"],
      ["img/flex-cardio.jpg", "The Flex Cardio room and the Wall of Fame"],
      ["img/free-weights.jpg", "Cable stations and dumbbell racks"],
      ["img/cardio.jpg", "Rows of stair steppers on the cardio floor"],
      ["img/machines.jpg", "Selectorized machines on the main floor"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Our story",
    title: "A small town gym with a big city heart.",
    paragraphs: [
      "Flex Fitness was founded by Cathy and Tom Samokar of Plainfield, and it's been a life-changing place for locals and guests from afar ever since. Some members have been training here since the day it opened.",
      "Today the gym is owned by Sheila and Mike Fowler, another local family and former Flex members themselves, who are keeping it family owned and the legacy alive. Say hello when you arrive, check out the Wall of Fame, and look out for Benny the Bulldog."
    ],
    chips: ["Family owned", "Wall of Fame", "Hundreds of competitors", "You are not a number"],
    image: "img/flex-cardio.jpg",
    alt: "The Flex Fitness Wall of Fame and cardio room"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Start anytime.",
    sub: "Pick the option that fits. Every membership and day pass is 18+ only.",
    groups: [
      { name: "1-year membership", note: "Automatic monthly payments · month to month after 12 months", rows: [["Monthly", "$29.99/mo + tax"], ["One-time enrollment fee", "$29.99"], ["Annual fee", "$29.99"]] },
      { name: "No commitment", note: "Paid in full · rate + tax", rows: [["1 month", "$39.99"], ["3 months", "$99.00"], ["1 year", "$299.00"]] },
      { name: "Day pass & 24-hour access", note: "Day pass is good during gym hours only", rows: [["Day pass", "$10"], ["24-hour access", "Call for pricing"]] }
    ],
    fine: "The 1-year membership has a cancellation fee if cancelled before the year is up; monthly fees are prorated. 24-hour access memberships are signed up in person, by appointment. SilverSneakers, Renew Active and Active & Fit are accepted by appointment, Monday to Thursday."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything you need to get results.",
    items: [
      "100+ machines", "Heavy weights & free weights", "Cardio floor", "Stretching area",
      "Lockers & showers", "Supplements & shake bar", "Post-workout meals", "24-hour access option",
      "Personalized GLP-1 programs", "SilverSneakers", "Flex apparel", "Wall of Fame"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you, or set up a tour of the gym.",
    formTitle: "Plan your first visit",
    interests: ["Membership", "Day pass", "24-hour access", "A tour of the gym", "SilverSneakers / Renew Active / Active & Fit", "GLP-1 program", "Intro to fitness training"],
    submit: "Send"
  },

  contact: {
    address: "32 Railroad Ave, Plainfield, CT 06374",
    phone: "860-564-5556",
    email: "",
    hours: ["Mon–Fri 5am–9pm", "Saturday 7am–4pm", "Sunday 7am–1pm", "Closed on holidays"]
  },

  chat: {
    tip: "Hi! Ask me anything about Flex: prices, day passes, hours…",
    greeting: "Hi! I'm the Flex Fitness assistant. Ask me about memberships, day passes, 24-hour access, hours, or the equipment.",
    suggestions: ["How much is a membership?", "Can I get a day pass?", "Do you take SilverSneakers?", "Are you open 24 hours?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Mike and Sheila get back to you directly.",
    done: "Got it, {first}! I've passed this to Mike and Sheila, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "contract", "sign up", "rates"],
        a: "The 1-year membership is $29.99 a month + tax (automatic payments), with a one-time $29.99 enrollment fee and a $29.99 annual fee. It goes month to month after 12 months.\n\nPrefer no commitment? Pay in full: $39.99 for 1 month, $99 for 3 months or $299 for a year (+ tax). You can start anytime.",
        follow: "Can I get a day pass?" },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "guest", "one day", "try it", "passing through", "visiting"],
        a: "Day passes are $10. Scan the QR code on the door to buy one online, or follow the directions on the door to reach staff. You must be 18 or older (age is verified), and a day pass is good during regular gym hours, not 24-hour access." },
      { topic: "24-hour access", weight: 3, keys: ["24 hour", "24-hour", "24/7", "24 7", "after hours", "late night", "overnight"],
        a: "Yes, 24-hour access memberships are available if the regular hours don't work for you. They're signed up in person, by appointment, and 24-hour members can still get in on holiday closures. The gym isn't staffed at all times, so keep that in mind.\n\nI'll have Mike and Sheila set up a time for you to sign up. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "weekend", "saturday", "sunday", "holiday", "early"],
        a: "We're open Monday to Friday 5am–9pm, Saturday 7am–4pm and Sunday 7am–1pm. We're closed on holidays (New Year's Day, Easter, Memorial Day, the Fourth of July, Labor Day, Thanksgiving and Christmas).\n\nNeed more flexibility? Ask about a 24-hour access membership." },
      { topic: "Age requirement", weight: 3, keys: ["under 18", "18 and older", "18 or older", "teenager", "my son", "my daughter", "high school", "how old", "minimum age", "children", "year old", "years old", "age limit", "age requirement"],
        a: "Flex is an 18-and-older facility. You must be 18 or over to buy a membership or a day pass, and age is verified for day passes bought online." },
      { topic: "SilverSneakers & insurance", weight: 3, keys: ["silver sneakers", "silversneakers", "renew active", "active & fit", "active and fit", "insurance", "medicare"],
        a: "Yes! Flex participates in SilverSneakers, Renew Active and Active & Fit. Sign-ups are by appointment, Monday to Thursday.\n\nI'll have Mike and Sheila set up your appointment. What's your name?",
        capture: true },
      { topic: "GLP-1 programs", weight: 3, keys: ["glp", "semaglutide", "ozempic", "wegovy", "tirzepatide", "weight loss program"],
        a: "We offer personalized GLP-1 programs. The details depend on you, so the best next step is a quick conversation.\n\nI'll have Mike and Sheila reach out with more information. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "coach", "one on one", "1 on 1", "learn the equipment", "beginner", "new to the gym", "intro"],
        a: "New to the gym? An introduction to fitness training is available for an additional fee: learn the equipment and how to train chest and triceps, back, legs, arms and more. There's also an intro class on Thursday evenings.\n\nFlex doesn't have trainers on staff, but we can recommend one. I'll have Mike and Sheila follow up. What's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machine", "free weight", "dumbbell", "barbell", "squat", "bench", "cardio", "treadmill", "bodybuilding", "competition", "lockers", "shower", "shake", "protein", "supplement", "post workout", "meal"],
        a: "Flex has over 100 machines: cardio, core and strength equipment, plus heavy weights, free weights and a stretching area. There are locker rooms and showers, supplements, a shake bar with customized shakes, and grab-and-go post-workout meals (including grass-fed prime beef). Hundreds of competitors and major body transformations have come out of this gym." },
      { topic: "Tour", weight: 2, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "visit the gym"],
        a: "We'd love to show you around! Tell us when you'd like to come by and we'll set up a tour. No question is too big or too small. What's your name?",
        capture: true },
      { topic: "Salon & spa", weight: 2, keys: ["salon", "haircut", "hair cut", "barber", "spa service", "waxing", "lash lift", "skincare", "facial"],
        a: "Two independent businesses offer salon and spa services at Flex. They're not part of the gym, so contact them directly: Kutz by Rocky (walk-ins or appointments, 401-536-8040) and Esthetics by Amanda LLC (skincare, waxing and lash lifts, by appointment, booked online)." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "plainfield", "railroad"],
        a: "We're at 32 Railroad Ave in Plainfield, CT. Call us at 860-564-5556." }
    ]
  },

  bts: {
    sampleTopic: "Day pass",
    recentLeads: [["Tyler Brooks", "Website chat · 24-hour access", "Joined"], ["Dana Whitaker", "Website form · SilverSneakers", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Flex Fitness! {asked}\n\nMemberships start at $29.99 a month, and a $10 day pass is the easiest way to try us out. We're open Mon–Fri 5am–9pm, Sat 7am–4pm and Sun 7am–1pm.\n\nSee you at the gym,\nFlex Fitness\n860-564-5556"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Grab a $10 day pass and come train.”"],
      ["Day 3", "“Want to see the gym first? We'll set up a tour whenever works for you.”"],
      ["Day 7", "“$29.99 a month, start anytime. Want us to get you set up?”"]
    ],
    report: [["38", "new enquiries"], ["15", "came in for a day pass or tour"], ["8", "new members"], ["$240", "in new monthly dues"]],
    cta: {
      title: "Want this running at Flex?",
      text: "Right now, flexgymandsalon.com has no contact form or email address, so tours, 24-hour memberships, SilverSneakers appointments and GLP-1 questions all wait on a phone call, and the gym isn't staffed at all hours. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
