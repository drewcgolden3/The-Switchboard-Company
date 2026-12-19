/* Rush Fitness, 1155 S Black Horse Pike, Williamstown NJ 08094.
   Facts from rushfitnessnj.com (Wix), checked 2026-12-19: home, /about-us,
   /membership, /classes, /day-care, /performance, /facility, /contact-us.
   The only published email is info@rushfitnessnj.com. No owner is named on the site.
   Member hours differ from business (office) hours. Full class times, age limits
   and personal training rates are not published. Don't add claims beyond those pages.
   Hero photo and logo are the club's own. */
window.CLUB = {
  slug: "rush-fitness-williamstown-nj",
  name: "Rush Fitness",
  shortName: "Rush Fitness",
  monogram: "RF",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Rush Fitness team",
  website: "rushfitnessnj.com",

  colors: {
    ink: "#161a17",
    "ink-2": "#48504a",
    "ink-3": "#88918a",
    paper: "#f8faf7",
    soft: "#edf1ea",
    line: "#dde3d9",
    accent: "#2f7d1c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Williamstown, NJ · 30,000 sq ft · No contract",
    title: "Inspire. Perform. Achieve.",
    sub: "A 30,000 square-foot gym with a functional training room, classes, child care and memberships with no contract.",
    image: "img/hero.jpg",
    alt: "Adjustable bench and dumbbell rack on the floor at Rush Fitness",
    position: "50% 50%",
    cta: "Book a free tour",
    secondary: ["See memberships", "#pricing"],
    meta: "1155 S Black Horse Pike, Williamstown · Members Mon–Thu 4am–10pm · (856) 318-1222"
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
    formTitle: "Book a free tour"
  },

  book: {
    eyebrow: "Book a free tour",
    title: "Come see it for yourself.",
    sub: "Request a tour and tell us what you're interested in. Not ready to join? Pick \"Just keeping in touch\" and we'll send you the details.",
    formTitle: "Book a free tour",
    interests: ["A free tour", "Monthly membership", "Paid-in-full membership", "Day pass", "Classes", "Athletic performance training", "Just keeping in touch"],
    submit: "Request my free tour"
  },

  contact: {
    address: "1155 S Black Horse Pike, Williamstown, NJ 08094",
    phone: "(856) 318-1222",
    email: "info@rushfitnessnj.com",
    hours: ["Members Mon–Thu 4am–10pm", "Members Fri 4am–9pm", "Members Sat–Sun 6am–6pm"]
  },

  chat: {
    tip: "Hi! Ask me about Rush Fitness: rates, hours, classes, child care…",
    greeting: "Hi! I'm the Rush Fitness assistant. Ask me about memberships, hours, classes, child care, or booking a tour.",
    suggestions: ["How much is a membership?", "Do you have child care?", "Is there a contract?", "Can I book a tour?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Rush Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Rush Fitness team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "can i visit", "first visit"],
        a: "We'd love to show you around. Tell us a bit about you and we'll set up your tour. What's your name?",
        capture: true },
      { topic: "Not ready to join", weight: 3, keys: ["not ready", "just looking", "thinking about it", "keep in touch", "stay in touch", "send me info", "send info", "more info", "maybe later", "not sure yet", "browsing"],
        a: "No pressure at all. I can send you our rates and hours so you have them when you're ready. What's your name?",
        capture: true },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans", "fee", "paid in full"],
        a: "Monthly is $19.95 with no contract, plus a $29.99 registration fee ($49.94 to start, plus sales tax) and a $50 annual club enhancement fee.\n\nPaid in full, plus tax: 1 month $50, 3 months $125. One year is $320 plus tax, all fees included.",
        follow: "Can I book a tour?" },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "guest pass", "visitor"],
        a: "A day pass is $15. If you join the same day, that $15 goes toward your registration fee." },
      { topic: "Enhancement fee", weight: 4, keys: ["enhancement", "annual fee", "yearly fee", "maintenance fee"],
        a: "The club enhancement fee is $50 once a year, for facility upgrades and maintenance. Join October 1 to April 30 and it's billed June 20. Join May 1 to September 30 and it's billed January 20." },
      { topic: "Contracts & cancelling", weight: 3, keys: ["contract", "commitment", "cancel", "cancellation", "lock in", "locked in", "month to month", "month-to-month", "auto billing"],
        a: "There's no contract. Cancelling has a $30 processing fee and must be done in person at the gym or by certified mail." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "front desk", "weekend"],
        a: "Member hours:\n• Mon–Thu: 4am–10pm\n• Friday: 4am–9pm\n• Sat–Sun: 6am–6pm\n\nBusiness hours are Mon–Fri 6am–9pm and Sat–Sun 8am–5pm." },
      { topic: "Child care", weight: 4, keys: ["child care", "childcare", "day care", "daycare", "kids", "child", "children", "babysit"],
        a: "Child care is $3 a day per child, or $30 a month for 1 child, $40 for 2 and $50 for 3. It runs Mon–Fri 9am–12pm and Mon–Thu 5pm–8pm." },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "yoga", "spin", "barre", "kickboxing", "interval", "youth fit", "schedule"],
        a: "Classes include Interval Training, Stretch Barre, Yoga, Spin, Kickboxing and Youth Fit. For the current times, I can have the team send them to you. What's your name?",
        capture: true },
      { topic: "Athletic performance training", weight: 4, keys: ["athletic", "performance", "sports training", "athlete", "football", "baseball", "lacrosse", "soccer", "hockey", "golf", "tennis", "track"],
        a: "Athletes get a program built for their sport. One on one is $40, 2–4 players is $30 per player, and 5–10 players is $150 per group, plus $10 for each additional player." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach"],
        a: "I'll have the team follow up about training one on one. What's your name?",
        capture: true },
      { topic: "Equipment & amenities", weight: 2, keys: ["equipment", "amenities", "weights", "dumbbell", "cardio", "treadmill", "locker", "shower", "basketball", "functional", "turf", "outdoor"],
        a: "You get 50+ cardio machines, dumbbells up to 125 lb, Hammer Strength and Hoist machines, a functional training room with Rogue gear and turf (included with every membership), locker rooms with showers, and a seasonal outdoor fitness and basketball area." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "black horse", "williamstown", "phone", "number"],
        a: "We're at 1155 S Black Horse Pike, Williamstown, NJ 08094. Call the front desk at (856) 318-1222." }
    ]
  },

  bts: {
    sampleTopic: "Free tour",
    recentLeads: [["Dana Whitfield", "Website form · Free tour", "Booked"], ["Marcus Lowell", "Website chat · Monthly membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Rush Fitness! {asked}\n\nWe're at 1155 S Black Horse Pike in Williamstown. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nRush Fitness\n(856) 318-1222"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our no-contract membership works.”"],
      ["Day 3", "“Want to see the gym first, {first}? Pick a time for a tour.”"],
      ["Day 7", "“Try us for a day, {first}. Your $15 day pass goes toward registration if you join the same day.”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured or took a pass"], ["9", "new members"], ["$180", "in new monthly dues (9 × $19.95)"]],
    cta: {
      title: "Want this running at Rush Fitness?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
