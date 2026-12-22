/* Fitness Gallery Gym, 1601 Gravesend Neck Rd, 2nd Floor, Brooklyn NY 11229 (Gravesend).
   Facts come from fitnessgalleryny.com (home, /personal-trainings, /classes, /igor-kapko,
   /contact), checked 2026-12-22. Membership: $360 / 6 months, $660 / 12 months, 6-month
   minimum, ask about 7-9 months. PT $750 / 10 sessions; small groups (2-3) $450 per person
   / 10 sessions; sessions last one hour. Owner and coach: Igor Kapko, PhD.
   Day passes, monthly plans, cancellation, age rules and parking are not published.
   Photo and logo are the club's own. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "fitness-gallery-brooklyn",
  name: "Fitness Gallery Gym",
  shortName: "Fitness Gallery",
  monogram: "FG",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Fitness Gallery team",
  website: "fitnessgalleryny.com",

  colors: {
    ink: "#141414",
    "ink-2": "#4a4a4a",
    "ink-3": "#8c8c8c",
    paper: "#faf9f8",
    soft: "#f0edeb",
    line: "#e2dedb",
    accent: "#c4121a",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Open Sans", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Gravesend, Brooklyn · Private gym",
    title: "Personal training in Brooklyn.",
    sub: "Train one-to-one with Igor Kapko, in a small group of 2–3, or on your own with a membership.",
    image: "img/hero.jpg",
    alt: "Strength machines, benches and cardio equipment inside Fitness Gallery Gym",
    position: "50% 55%",
    cta: "Arrange a visit",
    secondary: ["See memberships", "#pricing"],
    meta: "1601 Gravesend Neck Rd, 2nd Floor · Mon–Fri 8am–9pm, Sat–Sun 8am–5pm · 718-500-2660"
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
    formTitle: "Arrange a gym visit"
  },

  book: {
    eyebrow: "Arrange a visit",
    title: "Come see the gym.",
    sub: "Look around, ask questions and get help getting started.",
    formTitle: "Arrange a gym visit",
    interests: ["A gym visit", "Gym membership", "Personal training", "Small-group training", "Just keeping in touch"],
    submit: "Request my visit"
  },

  contact: {
    address: "1601 Gravesend Neck Rd, 2nd Floor, Brooklyn, NY 11229",
    phone: "718-500-2660",
    email: "fitnessgallerynyc@gmail.com",
    hours: ["Mon–Fri 8am–9pm", "Sat–Sun 8am–5pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Fitness Gallery: memberships, training, hours…",
    greeting: "Hi! I'm the Fitness Gallery assistant. Ask me about memberships, personal training, small groups, or arranging a visit.",
    suggestions: ["How much is a membership?", "What does personal training cost?", "Can I visit the gym?", "What are your hours?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Fitness Gallery team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Fitness Gallery team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Gym visit", weight: 3, keys: ["tour", "visit", "look around", "come by", "stop by", "see the gym", "check it out", "first time", "trial"],
        a: "Come take a look. It's a quieter, friendly private gym, and on your first visit you can look around, ask questions and get help getting started. I'll set it up. What's your name?",
        capture: true },
      { topic: "Membership pricing", weight: 2, keys: ["membership", "join", "how much", "price", "cost", "rates", "plans", "sign up", "signup", "monthly", "per month", "fee"],
        a: "Memberships are paid upfront:\n• 6 months: $360 ($60 per month equivalent)\n• 12 months: $660 ($55 per month equivalent)\n\n6-month minimum, no hidden fees, and you can use all gym equipment during opening hours. You can also ask about 7–9 month memberships.",
        follow: "Can I visit the gym?" },
      { topic: "Shorter or custom terms", weight: 3, keys: ["7 month", "8 month", "9 month", "one month", "1 month", "month to month", "month-to-month", "3 month", "three month", "shorter", "cancel", "freeze", "day pass", "drop in", "drop-in", "one day", "guest pass"],
        a: "The published memberships start at a 6-month minimum, with 7–9 month options on request. For anything else, I'll have the team answer you directly. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "one-on-one", "one to one", "one-to-one", "1 on 1", "coach", "private session", "training cost", "beginner", "new to"],
        a: "One-to-one coaching is $750 for 10 one-hour sessions ($75 per session equivalent). It works whether you're new to training or getting back into a routine, with help on technique, strength and goals. Want the team to send you available times? What's your name?",
        capture: true },
      { topic: "Small groups", weight: 3, keys: ["small group", "group", "semi private", "semi-private", "with a friend", "partner", "classes", "class"],
        a: "Small-group training is one-hour coaching for 2–3 people, $450 per person for 10 sessions. It's a good way to train with a friend or partner." },
      { topic: "Owner & coaching experience", weight: 3, keys: ["owner", "who runs", "who coaches", "who is", "igor", "experience", "qualification", "credential", "powerlifting"],
        a: "Fitness Gallery is owned and coached by Igor Kapko, PhD in Physical Culture and Education and an Honored Coach of Ukraine, with more than 20 years of coaching experience and a background in powerlifting, fitness and sports education." },
      { topic: "Hours", weight: 3, keys: ["hours", "open", "close", "closing", "what time", "weekend", "saturday", "sunday"],
        a: "We're open Monday to Friday 8am–9pm, and Saturday and Sunday 8am–5pm." },
      { topic: "Session times", weight: 3, keys: ["available", "availability", "schedule", "book a session", "how long", "session length"],
        a: "All coaching sessions last one hour. The team confirms available times directly. What's your name?",
        capture: true },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "direction", "gravesend", "neck rd", "brooklyn", "floor"],
        a: "We're at 1601 Gravesend Neck Rd, 2nd Floor, Brooklyn, NY 11229, in Gravesend." },
      { topic: "Contact", weight: 2, keys: ["phone", "number", "call", "text", "email", "contact", "reach you"],
        a: "Text or call 718-500-2660, or email fitnessgallerynyc@gmail.com." }
    ]
  },

  bts: {
    sampleTopic: "Gym visit",
    recentLeads: [["Dana Whitfield", "Website form · Gym visit", "Booked"], ["Marcus Lowell", "Website chat · Personal training", "Joined"], ["Priya Raman", "Website chat · Gym membership", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Fitness Gallery Gym! {asked}\n\nWe're at 1601 Gravesend Neck Rd, 2nd Floor, open Mon–Fri 8am–9pm and Sat–Sun 8am–5pm. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nFitness Gallery Gym\n718-500-2660"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our 6 and 12 month memberships work.”"],
      ["Day 3", "“Want to see the gym first, {first}? Pick a time to visit.”"],
      ["Day 7", "“Would coaching help, {first}? We do one-to-one and small groups of 2–3.”"]
    ],
    report: [["38", "new enquiries"], ["17", "visited the gym"], ["9", "new members"], ["$3,240", "in new memberships (9 × 6 months)"]],
    cta: {
      title: "Want this running at Fitness Gallery?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
