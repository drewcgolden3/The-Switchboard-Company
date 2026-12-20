/* Somers Point Fitness, 1201 Atkinson Avenue, Somers Point NJ 08244.
   Facts from somerspointfitness.com, checked 2026-12-19: home, /about, /about-8 (FAQ),
   /hours, /team-1, /pricing-plans/plans-pricing.
   Site conflicts: day pass is $12 on the pricing page (used here) but $10 in the FAQ;
   some pages print the ZIP as 08224. The seasonal college special is left out on purpose.
   Logo is the club's white logo, inverted for the light header. */
window.CLUB = {
  slug: "somers-point-fitness-nj",
  name: "Somers Point Fitness",
  shortName: "Somers Point Fitness",
  monogram: "SPF",
  logo: "img/logo.png",
  contactPerson: "the Somers Point Fitness team",
  website: "somerspointfitness.com",

  colors: {
    ink: "#111616",
    "ink-2": "#44504f",
    "ink-3": "#86918f",
    paper: "#f7f9f8",
    soft: "#e8efee",
    line: "#d5e0de",
    accent: "#0f6e6a",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Poppins", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Somers Point · Family owned since 1984",
    title: "Two floors. No waiting on equipment.",
    sub: "A family-owned fitness and personal training center with cardio, strength machines, a full free-weight floor and a boxing room.",
    image: "img/hero.jpg",
    alt: "Members on the treadmills at Somers Point Fitness",
    position: "50% 55%",
    cta: "Book a free tour",
    secondary: ["See memberships", "#pricing"],
    meta: "1201 Atkinson Avenue, Somers Point · (609) 653-1284"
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
    sub: "Request a tour and tell us what you're curious about. Not ready to join? Pick \"Just keeping in touch\" and we'll send you the details.",
    formTitle: "Book a free tour",
    interests: ["A free tour", "Membership", "Student membership", "Couple or family plan", "Personal training", "Just keeping in touch"],
    submit: "Request my free tour"
  },

  contact: {
    address: "1201 Atkinson Avenue, Somers Point, NJ 08244",
    phone: "(609) 653-1284",
    email: "somerspointfitness@gmail.com",
    hours: ["Mon–Thu 5am–9pm", "Fri 5am–8pm", "Sat 7am–7pm", "Sun 7am–6pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Somers Point Fitness: memberships, hours, training…",
    greeting: "Hi! I'm the Somers Point Fitness assistant. Ask me about memberships, hours, personal trainers, or booking a tour.",
    suggestions: ["How much is a membership?", "Who are the personal trainers?", "What are your hours?", "Can my teenager join?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Somers Point Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Somers Point Fitness team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit the gym", "can i visit", "first visit"],
        a: "You're welcome to stop in for a tour anytime. Tell us a bit about you and we'll let the team know you're coming. What's your name?",
        capture: true },
      { topic: "Not ready to join", weight: 3, keys: ["not ready", "just looking", "thinking about it", "keep in touch", "stay in touch", "send me info", "send info", "more info", "information", "maybe later", "not sure yet", "browsing"],
        a: "No pressure at all. I can have the team send you the membership details so you have them when you're ready. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "weekend", "saturday", "sunday"],
        a: "Monday–Thursday 5am–9pm, Friday 5am–8pm, Saturday 7am–7pm and Sunday 7am–6pm." },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans", "fee"],
        a: "Some of the options:\n• Monthly recurring (online, 12 months): $24.99 a month\n• 1 month: $35\n• 3 months: $79\n• 6 months: $139\n• 1 year: $250 ($215 for new members)\n\nYou can buy online or in person. Student, couple and family plans are available too.",
        follow: "Can I book a tour?" },
      { topic: "Student memberships", weight: 3, keys: ["student", "college", "high school"],
        a: "Student options:\n• 1 month: $30\n• 3 months: $69\n• 4 months: $89\n• High school, 1 year: $155\n• College, 1 year: $215\n\nSome plans ask for a student ID at your first visit." },
      { topic: "Couple & family plans", weight: 3, keys: ["couple", "family", "two people", "2 people", "three people", "partner", "spouse", "wife", "husband"],
        a: "Two people: $245 for 6 months or $450 for a year ($425 for two new members). Three people: $345 for 6 months or $555 for a year." },
      { topic: "Day & week passes", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "daily", "visitor", "guest", "week pass", "one week", "vacation", "visiting"],
        a: "A 1-day pass is $12 and 1 week is $30, online or in person. There are no free guest visits." },
      { topic: "Personal trainers", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach", "rehab", "injury", "bodybuilding"],
        a: "Our trainers are John Agnew, Faith McAdam, Roger Ulland, Nuno Custovic, Heli Gutierrez and Tom Bordonaro. Training covers injury rehab, strength and conditioning, sports-specific work, bodybuilding and more. Each trainer sets their own rates, separate from membership.\n\nWant to be matched with one? What's your name?",
        capture: true },
      { topic: "Teens & kids", weight: 3, keys: ["teen", "kids", "child", "children", "how old", "age limit", "age requirement", "minor", "under 18", "my son", "my daughter"],
        a: "No children under 12 in the facility. Ages 12–14 must be accompanied by a parent or guardian to work out. Student memberships run from one month to one year." },
      { topic: "Refunds & freezes", weight: 3, keys: ["refund", "freeze", "cancel", "cancellation", "transfer", "contract", "commitment"],
        a: "Memberships are non-refundable and non-transferable. Medical freezes are at management's discretion with a doctor's note, and there is a $20 freeze fee. For the monthly recurring plan, check the terms on the plan before you buy.\n\nI can have the team go over it with you. What's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machines", "weights", "dumbbell", "squat", "deadlift", "cardio", "treadmill", "stairmaster"],
        a: "Two floors: cardio and cable/strength machines downstairs, and free weights upstairs with three squat racks, a Rogue deadlifting platform and dumbbells from 5 to 120 lbs. Cardio includes Woodway curved treadmills, Stairmaster Gauntlets, rowers and a Jacob's Ladder." },
      { topic: "Boxing & functional room", weight: 3, keys: ["boxing", "heavy bag", "speed bag", "functional", "turf", "sled", "battle rope", "aerobics", "classes"],
        a: "Upstairs there's a boxing room with heavy bags, a speed bag and battle ropes, open to any member, plus a functional training room and an aerobics room. For a class schedule, the team can fill you in." },
      { topic: "Showers & amenities", weight: 2, keys: ["shower", "locker", "bathroom", "wifi", "wi-fi", "towel", "protein", "drinks", "amenities"],
        a: "Men's and women's locker rooms with showers, free lockers (bring your own lock), free member Wi-Fi, TVs, and water, energy drinks, protein drinks and bars for sale." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "atkinson", "phone number"],
        a: "We're at 1201 Atkinson Avenue, Somers Point, NJ 08244. Phone: (609) 653-1284." }
    ]
  },

  bts: {
    sampleTopic: "Personal trainers",
    recentLeads: [["Dana Whitfield", "Website form · Free tour", "Booked"], ["Marcus Lowell", "Website chat · Student membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Somers Point Fitness! {asked}\n\nWe're at 1201 Atkinson Avenue, open Mon–Thu 5am–9pm, Fri 5am–8pm, Sat 7am–7pm and Sun 7am–6pm. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nSomers Point Fitness\n(609) 653-1284"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here are the membership options so you can compare.”"],
      ["Day 3", "“Want to see both floors first, {first}? Pick a time for a tour.”"],
      ["Day 7", "“Thinking about a trainer, {first}? Tell us your goal and we'll point you to one.”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured or took a pass"], ["9", "new members"], ["$225", "in new monthly dues (9 × $24.99)"]],
    cta: {
      title: "Want this running at Somers Point Fitness?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
