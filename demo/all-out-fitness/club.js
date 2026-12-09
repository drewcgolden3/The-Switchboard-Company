/* All Out Fitness, Penacook NH. 24/7 no-classes gym.
   Facts come from alloutfitness.com (/, /about, /membership-rates,
   /take-a-tour, /contact), checked 2026-12-09. The site names no owner or
   manager and shows no street address (only "Penacook, NH"), so the demo
   uses "the All Out team". Phone 888-570-8666, customerservice@alloutfitness.com.
   Photos and logo are the club's own, from its site. Don't add claims
   that aren't in those pages. */
window.CLUB = {
  slug: "all-out-fitness",
  name: "All Out Fitness",
  shortName: "All Out",
  monogram: "AO",
  logo: "img/logo.png",
  contactPerson: "the All Out team",
  website: "alloutfitness.com",

  colors: {
    ink: "#0f1b3d",
    "ink-2": "#434b66",
    "ink-3": "#868ca0",
    paper: "#f6f7fb",
    soft: "#eaecf4",
    line: "#d9dce8",
    accent: "#c8372d",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Penacook, NH · Open 24/7",
    title: "Train on your schedule.",
    sub: "Open 24/7. No classes. No distractions. Just results. A serious training environment for people who are ready to go all out.",
    image: "img/hero.jpg",
    alt: "A rack of dumbbells at All Out Fitness",
    position: "50% 40%",
    cta: "Take a tour",
    secondary: ["See memberships", "#pricing"],
    meta: "Penacook, NH · 888-570-8666"
  },

  offer: {
    label: "Try it first",
    title: "Day passes are $10.",
    sub: "Great for guests, and a great way to try the facility. Day passes must be used the day of purchase.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "All Out Fitness",
    title: "Space, equipment and access.",
    sub: "We provide the space, equipment, access and atmosphere for members who are ready to put in the work, without crowds and without classes.",
    items: [
      { title: "Open 24/7", text: "Train early morning, late night, or anywhere in between. We are always open.", meta: "Every day" },
      { title: "No classes", text: "You are in control. No schedules, no waiting for a class to start.", meta: "Train your way" },
      { title: "No distractions", text: "A serious training environment built for results, with no waiting for equipment.", meta: "Full gym access" },
      { title: "Accountability", text: "A serious fitness culture for people who want real accountability and a gym focused on results.", meta: "Penacook, NH" }
    ],
    gallery: [
      ["img/hero.jpg", "Dumbbell racks at All Out Fitness"],
      ["img/cardio.jpg", "A row of Cybex treadmills"],
      ["img/apparel.jpg", "All Out Fitness apparel on the wall"],
      ["img/cap.jpg", "An All Out Fitness cap"]
    ]
  },

  schedule: null,

  about: null,

  pricing: {
    eyebrow: "Memberships",
    title: "Simple memberships. Open 24/7.",
    sub: "Choose the option that works for your schedule. Train 24/7 with no classes, no distractions, and just results.",
    groups: [
      { name: "Individual, monthly", note: "24/7 access", rows: [["Per month", "$24.99"], ["Full gym access", "Included"], ["Classes required", "None"]] },
      { name: "Individual, one year", note: "Get 6 months free", rows: [["For one year", "$299"], ["24/7 access", "Included"], ["Full gym access", "Included"]] },
      { name: "Day pass", note: "Must be used day of purchase", rows: [["Day pass", "$10"], ["Great for guests", "Yes"]] }
    ],
    fine: "Day passes must be used the day of purchase. Ask the team about Silver Sneakers."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "What you get.",
    items: ["Open 24/7", "Full gym access", "Free weights and dumbbells", "Cardio equipment", "No classes", "No crowds", "Day passes", "All Out apparel"]
  },

  quotes: {
    eyebrow: "Member feedback",
    title: "What members say.",
    items: [["Always clean, always open, and no waiting for equipment. All Out Fitness is the real deal.", "Member"]]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll set up a tour or your first visit.",
    formTitle: "Take a tour",
    interests: ["A tour", "Monthly membership", "One-year membership", "Day pass", "Silver Sneakers"],
    submit: "Send"
  },

  contact: {
    address: "Penacook, NH",
    phone: "888-570-8666",
    email: "customerservice@alloutfitness.com",
    hours: ["Open 24/7"]
  },

  chat: {
    tip: "Hi! Ask me anything about All Out: prices, hours, tours…",
    greeting: "Hi! I'm the All Out Fitness assistant. Ask me about memberships, day passes, hours or booking a tour.",
    suggestions: ["How much is a membership?", "Are you open 24/7?", "Can I get a day pass?", "Do you offer classes?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the All Out team get back to you directly.",
    done: "Got it, {first}! I've passed this to the All Out team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "fee"],
        a: "Individual membership is $24.99 per month with 24/7 access and full gym access. Prefer to pay once? It's $299 for one year, and you get 6 months free. Want to try it first? A day pass is $10.",
        follow: "Can I get a day pass?" },
      { topic: "Annual membership", weight: 3, keys: ["annual", "yearly", "one year", "per year", "6 months free", "six months free", "year membership", "299"],
        a: "The one-year Individual membership is $299 and includes 6 months free, with 24/7 access and full gym access." },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "visiting", "guest", "try it", "try out"],
        a: "A day pass is $10 and must be used the day of purchase. It's great for guests and a good way to try the facility." },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "yoga", "zumba", "spin", "bootcamp", "group fitness", "schedule"],
        a: "We don't run classes. All Out is open 24/7 with no classes and no distractions, so you train on your own schedule." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "see the facility", "show me around"],
        a: "We'd love to show you the facility. Tell us when works and we'll set up a tour. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "late night", "early morning", "what time"],
        a: "We're open 24/7. Train early morning, late night, or anywhere in between." },
      { topic: "Silver Sneakers", weight: 3, keys: ["silver sneakers", "silversneakers", "senior", "medicare"],
        a: "Our memberships page mentions Silver Sneakers. I'll have the team confirm the details for you. What's your name?",
        capture: true },
      { topic: "Apparel", weight: 3, keys: ["apparel", "merch", "shirt", "hoodie", "hat", "gear", "clothing", "t-shirt"],
        a: "Yes, we have an apparel page on our site with All Out gear. I can have the team send you details. What's your name?",
        capture: true },
      { topic: "Contact", weight: 2, keys: ["phone", "call", "email", "contact", "reach", "talk to", "speak to"],
        a: "You can call 888-570-8666 or email customerservice@alloutfitness.com." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "penacook", "concord", "town"],
        a: "We're in Penacook, NH. Call 888-570-8666 or email customerservice@alloutfitness.com for details." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Melissa Grant", "Website chat · One-year membership", "Joined"], ["Jordan Pierce", "Website form · Day pass", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in All Out Fitness! {asked}\n\nWe're open 24/7, memberships are $24.99 per month, and a day pass is $10 if you'd like to try us first. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nAll Out Fitness\n888-570-8666"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? We're open 24/7, so you can start whenever it suits you.”"],
      ["Day 3", "“Want a look around first? We'll set up a tour whenever works for you.”"],
      ["Day 7", "“Memberships are $24.99 per month. Want us to get you set up?”"]
    ],
    report: [["34", "new enquiries"], ["14", "toured or bought a day pass"], ["7", "new members"], ["$175", "in new monthly dues (7 members × $24.99)"]],
    cta: {
      title: "Want this running at All Out?",
      text: "Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in, which suits a gym that's open 24/7.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
