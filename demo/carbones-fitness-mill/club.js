/* Carbone's at The Fitness Mill, 1707 Oriskany St., Utica NY 13502.
   Facts from carbonesfitnessmill.com (/, /memberships, /amenities, /classes, /about),
   checked 2026-12-22. Photo and logo are from the same site. No email is published.
   Personal training prices are not published. Holiday pop-ups are deliberately left out.
   Don't add claims beyond those sources. */
window.CLUB = {
  slug: "carbones-fitness-mill",
  name: "Carbone's at The Fitness Mill",
  shortName: "The Fitness Mill",
  monogram: "FM",
  logo: "img/logo.jpg",
  contactPerson: "the Fitness Mill team",
  website: "carbonesfitnessmill.com",

  colors: {
    ink: "#1a1a1a",
    "ink-2": "#4b5263",
    "ink-3": "#8a8f9c",
    paper: "#f8f9fb",
    soft: "#eef2f7",
    line: "#dde2ea",
    accent: "#d62f3d",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Anton", body: "Inter", headingWeight: 400, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Utica · Family owned · Open 24 hours weekdays",
    title: "33,000 square feet. Live it.",
    sub: "20+ group classes a week, an indoor track, sauna and steam room in the LIVEIT Downtown center.",
    image: "img/hero.jpg",
    alt: "The team at Carbone's at The Fitness Mill in Utica",
    position: "50% 35%",
    cta: "Schedule a tour",
    secondary: ["See memberships", "#pricing"],
    meta: "1707 Oriskany St., Utica · Mon–Fri 24 hours, Sat–Sun 4am–11pm · (315) 768-1155"
  },

  offer: null,
  services: null,
  schedule: null,
  about: null,
  pricing: null,
  amenities: null,
  quotes: null,

  lite: {
    title: "Answer every enquiry. Capture every lead. Follow up automatically.",
    sub: "Try the assistant, fill in the form, and watch step 3 fill in with your name.",
    formTitle: "Schedule a tour"
  },

  book: {
    eyebrow: "Schedule a tour",
    title: "Walk the space, meet the team.",
    sub: "No commitment required. Not ready to join? Pick \"Just keeping in touch\" and we'll send you the details.",
    formTitle: "Schedule a tour",
    interests: ["A tour", "12-Month membership", "12-Month MAX", "A shorter membership or pass", "Group classes", "Personal training", "Just keeping in touch"],
    submit: "Request my tour"
  },

  contact: {
    address: "1707 Oriskany St., Utica, NY 13502",
    phone: "(315) 768-1155",
    email: "",
    hours: ["Mon–Fri open 24 hours", "Sat–Sun 4:00am–11:00pm"]
  },

  chat: {
    tip: "Hi! Ask me about hours, memberships, classes, or a tour…",
    greeting: "Hi! I'm the Fitness Mill assistant. Ask me about memberships, day passes, classes, hours or scheduling a tour.",
    suggestions: ["How much is a membership?", "Are you open 24 hours?", "Is there a day pass?", "Can I schedule a tour?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Fitness Mill team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Fitness Mill team, and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "see the gym", "show me around", "visit", "check it out"],
        a: "We'd love to show you around. Walk the space and meet the team, no commitment required. What's your name?",
        capture: true },
      { topic: "Hours", weight: 3, keys: ["hours", "24 hour", "24-hour", "24/7", "open", "close", "closing", "what time", "weekend", "late night", "early morning"],
        a: "Monday to Friday we're open 24 hours. Saturday and Sunday we're open 4:00am to 11:00pm." },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans"],
        a: "Memberships:\n• 12-Month: $29.99/month (or $360 paid in full)\n• 12-Month MAX: $34.95/month (or $420 paid in full)\n• 6 months: $149\n• 3 months: $99\n• 1 month: $45\n• 1 week: $30\n• Day pass: $10\n\nWant to see the gym first? I can set up a tour." },
      { topic: "MAX membership", weight: 3, keys: ["max", "hydromassage", "hydro massage", "red light"],
        a: "12-Month MAX is $34.95 a month, or $420 paid in full. It includes all group classes, access to all amenities, and unlimited use of the hydromassage bed and red light therapy." },
      { topic: "Passes", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "week pass", "1 week", "month pass", "short term", "visitor"],
        a: "Day pass $10, 1 week $30, 1 month $45, 3 months $99. Each includes all group classes, sauna and steam room, tanning, and the Hyrox and posing rooms." },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "spin", "zumba", "bootcamp", "boot camp", "pilates", "boxing", "hiit", "trx", "schedule"],
        a: "There are 20+ group classes a week, including Bootcamp, Spin, Zumba, Pilates, HIIT, TRX and strength classes, for all fitness levels. All group classes are included with membership. The full weekly schedule is on the Classes page." },
      { topic: "Amenities", weight: 3, keys: ["sauna", "steam", "tanning", "amenities", "shake", "recovery", "indoor track", "track", "equipment"],
        a: "You get 33,000 sq ft and 200+ pieces of equipment, an indoor track, sauna, steam room, tanning, a hydromassage bed and protein shakes." },
      { topic: "Hyrox & posing rooms", weight: 3, keys: ["hyrox", "posing", "bodybuilding", "competition prep"],
        a: "We have a dedicated HYROX room for functional, competition-style training and a posing room for physique work and form checks. Both are included with the memberships and passes." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach", "weight loss"],
        a: "We have certified personal trainers, including weight loss and special and adaptive needs specialists. I'll have the team follow up with details and pricing. What's your name?",
        capture: true },
      { topic: "Location & parking", weight: 2, keys: ["where", "address", "location", "direction", "parking", "oriskany"],
        a: "We're in the LIVEIT Downtown Utica Business Center, 1707 Oriskany St., Utica, NY 13502, with plenty of parking. Phone: (315) 768-1155." },
      { topic: "Not ready to join", weight: 3, keys: ["not ready", "just looking", "thinking about it", "keep in touch", "send me info", "send info", "more info", "maybe later", "not sure"],
        a: "No pressure at all. I can send you the membership options so you have them when you're ready. What's your name?",
        capture: true }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Dana Whitfield", "Website form · Tour", "Booked"], ["Marcus Lowell", "Website chat · 12-Month membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Carbone's at The Fitness Mill! {asked}\n\nWe're at 1707 Oriskany St. in Utica, open 24 hours Monday to Friday and 4am to 11pm on weekends. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nCarbone's at The Fitness Mill\n(315) 768-1155"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here are our membership options.”"],
      ["Day 3", "“Want to see the gym first, {first}? Pick a time for a tour.”"],
      ["Day 7", "“Still thinking it over? A $10 day pass is an easy way to try us.”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured or took a pass"], ["9", "new members"], ["$270", "in new monthly dues (9 × 12-Month)"]],
    cta: {
      title: "Want this running at The Fitness Mill?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
