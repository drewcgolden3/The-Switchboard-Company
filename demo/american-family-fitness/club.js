/* American Family Fitness Center, 1808 Vestal Parkway East, Vestal NY 13850.
   Facts come from americanfamilyfitness.org only (/, /membership-rates/,
   /location-and-business-hours/, /contact/), checked 2026-12-22.
   Plan differences between Classic and Plus, class times, day passes, tours and
   age limits are not published, so the chat hands those to a person.
   Photo and logo are from the club's own site. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "american-family-fitness",
  name: "American Family Fitness Center",
  shortName: "American Family Fitness",
  monogram: "AF",
  logo: "img/logo.jpg",
  contactPerson: "the American Family Fitness team",
  website: "americanfamilyfitness.org",

  colors: {
    ink: "#14254a",
    "ink-2": "#47546f",
    "ink-3": "#8a93a8",
    paper: "#faf9f9",
    soft: "#f0ecec",
    line: "#e2dcdd",
    accent: "#cb0f33",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Nunito", body: "Nunito Sans", headingWeight: 800, headingTrack: "0em", headingCase: "none" },

  nav: [],

  hero: {
    eyebrow: "Vestal, NY · Open 7 days",
    title: "No lines or time limits.",
    sub: "A comfortable place to train for all ages and fitness levels, with memberships from $20 a month plus taxes and fees.",
    image: "img/hero.jpg",
    alt: "Red walkway between strength machines at American Family Fitness in Vestal",
    position: "50% 55%",
    cta: "Ask about membership",
    secondary: ["See memberships", "#pricing"],
    meta: "1808 Vestal Parkway East, Vestal · 1-607-786-0800"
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
    formTitle: "Ask about membership"
  },

  book: {
    eyebrow: "Ask about membership",
    title: "Come see the gym.",
    sub: "Tell us what you're curious about. Not ready to join? Pick \"Just keeping in touch\" and we'll send you the details so you have them when you are.",
    formTitle: "Ask about membership",
    interests: ["Classic membership ($20/month)", "Plus membership ($30/month)", "Paid in full membership", "Insurance fitness program", "A visit to the gym", "Just keeping in touch"],
    submit: "Send my request"
  },

  contact: {
    address: "1808 Vestal Parkway East, Vestal, NY 13850",
    phone: "1-607-786-0800",
    email: "Americanfamilyfitnessinc@gmail.com",
    hours: ["Mon–Thu 6am–10pm", "Friday 6am–9pm", "Sat–Sun 7am–7pm"]
  },

  chat: {
    tip: "Hi! Ask me about memberships, insurance programs or hours…",
    greeting: "Hi! I'm the American Family Fitness assistant. Ask me about membership rates, Silver Sneakers and other insurance programs, or our hours.",
    suggestions: ["How much is a membership?", "Do you take Silver Sneakers?", "What are your hours?", "Can I come see the gym?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the American Family Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the American Family Fitness team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Insurance programs", weight: 3, keys: ["silver sneakers", "silversneakers", "silver and fit", "silver & fit", "silver&fit", "renew active", "insurance", "medicare", "blue cross", "bc/bs", "bcbs", "senior"],
        a: "We currently accept Silver&Fit (BC/BS), Silver Sneakers and Renew Active. Want the team to help you check your eligibility and get set up? What's your name?",
        capture: true },
      { topic: "Visit", weight: 3, keys: ["tour", "look around", "come see", "come by", "stop by", "see the gym", "show me around", "visit", "try it"],
        a: "We'd be glad to have you come see the gym. Tell us your name and the team will set up a good time.",
        capture: true },
      { topic: "Not ready to join", weight: 3, keys: ["not ready", "just looking", "thinking about it", "keep in touch", "stay in touch", "send me info", "send info", "more info", "maybe later", "not sure yet"],
        a: "No pressure at all. I can have the team send you the details so you have them when you're ready. What's your name?",
        capture: true },
      { topic: "Classic vs Plus", weight: 3, keys: ["plus membership", "classic", "difference", "plus plan", "which plan"],
        a: "Classic is $20 a month and Plus is $30 a month, both plus taxes and fees. I'll have the team walk you through what Plus adds. What's your name?",
        capture: true },
      { topic: "Paid in full", weight: 3, keys: ["paid in full", "pay in full", "upfront", "up front", "annual", "yearly", "prepay"],
        a: "Yes, paid in full memberships are available. I'll have the team send you the price. What's your name?",
        capture: true },
      { topic: "Membership pricing", keys: ["membership", "join", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans", "fee"],
        a: "Two monthly options:\n• Classic: $20/month\n• Plus: $30/month\n\nBoth are plus taxes and fees. Paid in full memberships are also available.",
        follow: "Can I come see the gym?" },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "weekend", "saturday", "sunday"],
        a: "Our hours:\n• Monday to Thursday: 6am–10pm\n• Friday: 6am–9pm\n• Saturday and Sunday: 7am–7pm" },
      { topic: "Equipment", weight: 2, keys: ["equipment", "weights", "machines", "cardio", "treadmill", "squat", "dumbbell", "busy", "crowded", "time limit"],
        a: "We offer the largest selection of workout equipment in the area, with no lines or time limits." },
      { topic: "All levels", weight: 3, keys: ["beginner", "first time", "new to", "out of shape", "intimidat", "never worked out", "all levels"],
        a: "You'll fit right in. We've created an environment where all ages and levels of fitness can feel comfortable. It's not a fashion show." },
      { topic: "Trainers & classes", weight: 3, keys: ["trainer", "personal train", "coach", "instruction", "class", "classes", "aerobic", "yoga", "zumba"],
        a: "We offer professional instruction to help you reach your goals. I'll have the team send you current class and training details. What's your name?",
        capture: true },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "direction", "parkway", "vestal", "phone", "call", "email"],
        a: "We're at 1808 Vestal Parkway East, Vestal, NY 13850. Phone 1-607-786-0800." }
    ]
  },

  bts: {
    sampleTopic: "Insurance programs",
    recentLeads: [["Dana Whitfield", "Website chat · Insurance fitness program", "Booked"], ["Marcus Lowell", "Website form · Classic membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in American Family Fitness Center! {asked}\n\nWe're at 1808 Vestal Parkway East, open Monday to Thursday 6am–10pm, Friday 6am–9pm and weekends 7am–7pm. Reply with a day and time that works and we'll show you the gym.\n\nSee you soon,\nAmerican Family Fitness Center\n1-607-786-0800"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here are our Classic and Plus memberships.”"],
      ["Day 3", "“Want to see the gym, {first}? Pick a time that suits you.”"],
      ["Day 7", "“On Silver Sneakers, Silver&Fit or Renew Active, {first}? We can help you get set up.”"]
    ],
    report: [["38", "new enquiries"], ["17", "visited the gym"], ["9", "new members"], ["$180", "in new monthly dues (9 × Classic)"]],
    cta: {
      title: "Want this running at American Family Fitness?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
