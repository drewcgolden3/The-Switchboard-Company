/* Energy Fitness and Performance Center, 50 Piermont Rd, Cresskill NJ 07626.
   Facts come from energycresskill.com (home, /membership, /personal-training,
   /contact, /location-2, /facility), checked 2026-12-19. The site publishes no
   opening hours and no class schedule, so none are claimed. Photo is the club's
   own (facility_22). The header logo reads "perforance", so the name is set in
   type instead. */
window.CLUB = {
  slug: "energy-fitness-cresskill-nj",
  name: "Energy Fitness",
  shortName: "Energy Fitness",
  monogram: "EF",
  logo: null,
  contactPerson: "the Energy Fitness team",
  website: "energycresskill.com",

  colors: {
    ink: "#2a0614",
    "ink-2": "#5e4049",
    "ink-3": "#998389",
    paper: "#faf7f8",
    soft: "#f2eaec",
    line: "#e5d8dc",
    accent: "#6e0330",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Libre Baskerville", body: "Source Sans 3", headingWeight: 700, headingTrack: "0em", headingCase: "none" },

  nav: [],

  hero: {
    eyebrow: "Cresskill, NJ · Month-to-month · No contract",
    title: "Train in Cresskill, on your terms.",
    sub: "Month-to-month memberships with no contract, personal training, and a clean, spacious facility that is never overcrowded.",
    image: "img/hero.jpg",
    alt: "Strength machines on the floor at Energy Fitness and Performance Center",
    position: "50% 55%",
    cta: "Book a free tour",
    secondary: ["See memberships", "#pricing"],
    meta: "50 Piermont Rd, Cresskill · (201) 567-5588"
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
    interests: ["A free tour", "Standard membership", "Family plan", "Day or week pass", "Personal training", "Just keeping in touch"],
    submit: "Request my tour"
  },

  contact: {
    address: "50 Piermont Rd, Cresskill, NJ 07626",
    phone: "(201) 567-5588",
    email: "sdmfitness@yahoo.com",
    hours: null
  },

  chat: {
    tip: "Hi! Ask me anything about Energy Fitness: memberships, passes, training…",
    greeting: "Hi! I'm the Energy Fitness assistant. Ask me about memberships, day passes, personal training, or booking a tour.",
    suggestions: ["How much is a membership?", "Is there a contract?", "Do you have a day pass?", "Any personal training special?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Energy Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Energy Fitness team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit"],
        a: "Our staff would love to give you a tour and answer your questions in person. Tell us a bit about you and we'll set it up. What's your name?",
        capture: true },
      { topic: "Not ready to join", weight: 3, keys: ["not ready", "just looking", "thinking about it", "keep in touch", "stay in touch", "send me info", "send info", "more info", "maybe later", "not sure yet"],
        a: "No pressure at all. I can have the team send you the membership details so you have them when you're ready. What's your name?",
        capture: true },
      { topic: "Membership pricing", keys: ["membership", "join", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans", "enrollment"],
        a: "Standard Facility Membership is $45 a month, month-to-month, with a $0 enrollment fee. There's also a 12-month membership for $500. It includes full use of the facility, including the basketball courts, Cross-Fit functional room and free weight area.",
        follow: "Can I book a tour?" },
      { topic: "Contracts", weight: 3, keys: ["contract", "commitment", "lock in", "locked in", "month to month", "month-to-month", "cancel", "cancellation"],
        a: "No contracts and no commitments: easy month-to-month memberships are available. For anything specific about cancelling, I can have the team get back to you." },
      { topic: "Family plans", weight: 3, keys: ["family", "spouse", "wife", "husband", "couple", "household"],
        a: "Family plans are month-to-month with a $0 enrollment fee:\n• 3 people: $110 a month\n• 4 people: $135 a month\nThey include all the Standard Membership benefits." },
      { topic: "Day & week passes", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "guest", "week pass", "1 week", "2 week", "two week", "short term"],
        a: "Passes give you full use of the facility:\n• 1 day: $10\n• 1 week: $25\n• 2 weeks: $35" },
      { topic: "First-time training special", weight: 3, keys: ["special", "training special", "any personal training special", "first time", "first-time", "intro", "deal", "offer", "discount"],
        a: "First-time personal training clients can get 10 personal training sessions for $399. Call 201-414-1743, or leave your name here and the team will reach out. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "coach", "session", "small group"],
        a: "1-on-1 (1 hour) is $80 a session, $750 for 10 or $1,450 for 20. 10 half-hour sessions are $450. There's also 2-on-1 and small group training (3-4 people, $400 per person for 10). First-time clients: 10 sessions for $399. The training line is 201-414-1743." },
      { topic: "Equipment & facility", weight: 2, keys: ["equipment", "weights", "machines", "cardio", "treadmill", "rower", "strength", "basketball", "court", "cross-fit", "crossfit", "amenities"],
        a: "Strength equipment from Life Fitness, Hammer Strength, Cybex, Rogue and Precor, a free weight area, treadmills, Precor AMTs, Concept 2 rowers and skiers, basketball courts and a Cross-Fit functional room." },
      { topic: "Pre-teens", weight: 3, keys: ["pre-teen", "preteen", "teen", "kids", "child", "children", "how old", "age limit", "minimum age", "youth"],
        a: "Pre-teens are welcome. For the details that apply to your child's age, I'll have the team get back to you. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time"],
        a: "I don't want to guess on opening hours. Call (201) 567-5588, or leave your name and the team will get back to you. What's your name?",
        capture: true },
      { topic: "Location & parking", weight: 2, keys: ["where", "address", "location", "located", "direction", "parking", "piermont"],
        a: "We're at 50 Piermont Rd, Cresskill, NJ 07626, next to the CVS and School of Rock. There's ample parking behind the gym." }
    ]
  },

  bts: {
    sampleTopic: "Free tour",
    recentLeads: [["Dana Whitfield", "Website form · Free tour", "Booked"], ["Marcus Lowell", "Website chat · Standard membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Energy Fitness! {asked}\n\nWe're at 50 Piermont Rd in Cresskill, with parking behind the gym. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nEnergy Fitness and Performance Center\n(201) 567-5588"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our month-to-month, no-contract membership works.”"],
      ["Day 3", "“Want to see the gym first, {first}? Pick a time for a tour.”"],
      ["Day 7", "“New to personal training? First-time clients get 10 sessions for $399. Want details?”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured or took a pass"], ["9", "new members"], ["$405", "in new monthly dues (9 × Standard)"]],
    cta: {
      title: "Want this running at Energy Fitness?",
      text: "Switchboard answers questions in seconds, captures every lead, and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
