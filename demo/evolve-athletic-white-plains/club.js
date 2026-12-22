/* Evolve Athletic Club, 188 E. Post Rd, White Plains NY 10601.
   Facts come only from eacwp.com, checked 2026-12-21: /, /about, /pricing, /classes,
   /overview, /recovery, /our-team, /contact.
   Phone (914) 437-8484, evolve@m3newyork.com (the email on /contact). Booking runs
   through Mindbody. Not published: trial or free class, cancel/freeze policy,
   recovery-only prices, parking. Saturday closing time differs on the site
   (1pm on /about, 2pm in the footer), so only the opening time is stated.
   Class times are the ones listed on the home page. Don't add claims beyond these. */
window.CLUB = {
  slug: "evolve-athletic-white-plains",
  name: "Evolve Athletic Club",
  shortName: "Evolve",
  monogram: "EV",
  logo: "img/logo.png",
  contactPerson: "the Evolve team",
  website: "eacwp.com",

  colors: {
    ink: "#0f130e",
    "ink-2": "#454d42",
    "ink-3": "#8a9287",
    paper: "#f8f9f7",
    soft: "#ecefe9",
    line: "#dce1d8",
    accent: "#3d7a1c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oxanium", body: "Inter", headingWeight: 700, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "White Plains, NY · Fitness, strength and recovery",
    title: "Change has no boundaries.",
    sub: "HIIT and strength classes, private and semi-private training, and recovery under one roof.",
    image: "img/hero.jpg",
    alt: "Members and coaches gathered in front of the Evolve Athletic Club logo wall",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See pricing", "#pricing"],
    meta: "188 E. Post Rd, White Plains · (914) 437-8484"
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
    formTitle: "Plan your first visit"
  },

  book: {
    eyebrow: "Plan your first visit",
    title: "Find the right way to train.",
    sub: "Tell us what you're working toward and the Evolve team will point you to the right option.",
    formTitle: "Plan your first visit",
    interests: ["EVO HIIT", "EVO Strength", "EVO PRO (HIIT + Strength)", "A class pack or single class", "Semi-private training", "Private training", "Recovery", "Not sure yet"],
    submit: "Send my request"
  },

  contact: {
    address: "188 E. Post Rd, White Plains, NY 10601",
    phone: "(914) 437-8484",
    email: "evolve@m3newyork.com",
    hours: ["Mon & Wed 6am–7pm", "Tue & Thu 9am–7:30pm", "Fri 6am–2pm", "Sat from 9am"]
  },

  chat: {
    tip: "Hi! Ask me about classes, memberships or which option fits your goal…",
    greeting: "Hi! I'm the Evolve Athletic Club assistant. Ask me how the classes differ, what a membership includes, or which option fits your goal.",
    suggestions: ["How do the classes differ?", "What's included in a membership?", "Which option is right for me?", "How much is it?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Evolve team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Evolve team so they can follow up. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Class differences", weight: 4, keys: ["difference", "differ", "compare", " vs ", "versus", "what classes", "which classes", "types of class", "class options", "kind of classes", "kinds of classes", "class offerings"],
        a: "• EVO HIIT: 1-hour, fast-paced, coach-led conditioning. Cardio and calorie burn, all levels.\n• EVO PUSH: squats, bench press, push-ups, triceps.\n• EVO PULL: deadlifts, rows, pull-ups, biceps.\n• EVO POWER: slams, swings, throws and jumps.\n• LEGS: Thursday leg day, building leg strength and endurance.\n\nPUSH, PULL, POWER and LEGS are the strength program. It suits intermediate to experienced lifters best, and beginners are welcome.",
        follow: "Which option is right for me?" },
      { topic: "What's included", weight: 4, keys: ["include", "included", "what do i get", "what you get", "comes with", "come with", "perks", "open gym"],
        a: "• EVO HIIT ($150/mo): unlimited HIIT classes, open gym, 15% off other amenities.\n• EVO STRENGTH ($150/mo): unlimited strength classes, open gym, 15% off other amenities.\n• EVO PRO ($225/mo): both class programs.\n• Semi-private (from $399/mo): coached program, unlimited classes, open gym and sauna.\n• Private (from $150/session): unlimited classes, open gym and recovery, including sauna, boots and cupping." },
      { topic: "Which option fits", weight: 3, keys: ["which option", "which membership", "which one", "right for me", "best for me", "recommend", "should i", "what should", "my goal", "goals"],
        a: "It depends on your goal:\n• Cardio, fat loss or a high-energy class: EVO HIIT\n• Getting stronger and building muscle: EVO STRENGTH\n• Both strength and endurance: EVO PRO\n• A tailored program with coaching and some flexibility: semi-private\n• Fully 1-on-1: private training\n\nWhat are you working toward?" },
      { topic: "Fat loss and cardio", weight: 8, keys: ["lose weight", "weight loss", "fat loss", "lose fat", "burn", "cardio", "get in shape", "conditioning", "tone", "toning", "endurance", "baby weight"],
        a: "EVO HIIT is the class built for that. Evolve lists fat loss, muscle toning, better cardiovascular output and more daily energy as results you may see. It's $150 a month unlimited.\n\nIf you want strength work too, EVO PRO is $225 a month for both.",
        follow: "Is it OK for beginners?" },
      { topic: "Strength and muscle", weight: 7, keys: ["get stronger", "build strength", "build muscle", "gain muscle", "muscle", "strength", "lifting", "powerlifting", "olympic", "deadlift", "bench", "squat", "evo push", "evo pull", "evo power", "leg day"],
        a: "The EVO STRENGTH program is for that: 60-minute PUSH, PULL, POWER and LEGS sessions drawing on Olympic lifting and powerlifting, with attention to form. It's $150 a month unlimited, or $225 with HIIT as EVO PRO.\n\nIt can get technical, so beginners should feel free to ask questions." },
      { topic: "Beginners and injuries", weight: 5, keys: ["beginner", "never worked out", "never lifted", "out of shape", "new to", "first time", "injury", "injured", "modif", "intimidat", "level"],
        a: "All levels are welcome. In HIIT, coaches modify for people who are less active or coming back from an injury. Strength suits intermediate and experienced lifters best, though beginners are welcome.\n\nPrivate and semi-private training start with a performance evaluation covering injury history and goals." },
      { topic: "Pricing", weight: 2, keys: ["price", "pricing", "cost", "how much", "rates", "monthly", "per month", "membership", "join", "sign up", "signup"],
        a: "• EVO HIIT: $150/mo\n• EVO STRENGTH: $150/mo\n• EVO PRO (both): $225/mo\n• Semi-private: starting at $399/mo\n• Private: starting at $150/session\n\nClass packs are there too if you'd rather not do a monthly membership.",
        follow: "What's included in a membership?" },
      { topic: "Class packs and drop-ins", weight: 5, keys: ["pack", "drop in", "drop-in", "single class", "one class", "punch card", "day pass", "without a membership", "no membership"],
        a: "Class packs work for both HIIT and Strength:\n• Single: $30\n• 5 classes: $140\n• 10 classes: $270\n• 20 classes: $390\n\nPacks expire after 3 months, don't renew automatically and unused classes don't roll over." },
      { topic: "Private and semi-private", weight: 4, keys: ["private", "personal train", "trainer", "one on one", "1 on 1", "coaching", "small group"],
        a: "Both start with a performance evaluation and a program built around you. Private is 1-on-1, from $150 a session. Semi-private is from $399 a month, capped at 6 people an hour, and fits if you have some experience and want coaching plus room to train on your own.\n\nWant the team to set up an evaluation? What's your name?",
        capture: true },
      { topic: "Class times", weight: 3, keys: ["schedule", "class times", "what time are", "when are", "when is", "timetable", "saturday class", "evening", "morning class"],
        a: "Times listed on the website:\n• HIIT: Mon–Sat, various times\n• PULL: Mon 10:45am and 4pm\n• PUSH: Tue and Thu 4pm\n• POWER: Wed 10:45am and 4pm, Sat 10:15am\n\nCheck the live Mindbody calendar on the Class Schedule page before you come." },
      { topic: "Hours", weight: 3, keys: ["hours", "what time do you", "open on", "are you open", "close", "closing", "sunday", "weekend"],
        a: "Mon and Wed 6am–7pm, Tue and Thu 9am–7:30pm, Friday 6am–2pm, and Saturday from 9am. For Saturday closing or Sunday, please check with the team." },
      { topic: "Class size and age", weight: 5, keys: ["class size", "how big", "how many people", "crowded", "how old", "age limit", "teen", "kids", "under 18", "how long"],
        a: "Classes are 60 minutes and limited to under 15 people, so you get attention. They're open to ages 16 and up. Semi-private training is capped at 6 per hour." },
      { topic: "Recovery", weight: 4, keys: ["recovery", "sauna", "compression", "boots", "cupping", "massage", "stretch", "taping"],
        a: "Recovery options include an infrared sauna, compression boots, cupping, heat and ice, KT taping, Hypervolt and assisted stretching tables. Private training includes recovery services. Ask the team about using them with other options." },
      { topic: "First visit", weight: 3, keys: ["tour", "visit", "come by", "stop by", "trial", "free class", "try a class", "try it", "evaluation", "consult", "cancel", "freeze", "contract"],
        a: "The team can answer that directly and help you plan a first visit. What's your name?",
        capture: true },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "located", "direction", "post rd", "post road", "phone", "number"],
        a: "188 E. Post Rd, White Plains, NY 10601. Phone (914) 437-8484." }
    ]
  },

  bts: {
    sampleTopic: "Which option fits",
    recentLeads: [["Tessa Brannigan", "Website form · EVO HIIT", "Booked"], ["Owen Castellanos", "Website chat · Semi-private training", "Joined"], ["Nadia Ferris", "Website chat · Class packs", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Evolve Athletic Club! {asked}\n\nWe're at 188 E. Post Rd in White Plains. Reply with a day that works and what you're training for, and we'll help you pick the right option.\n\nSee you soon,\nEvolve Athletic Club\n(914) 437-8484"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how HIIT, Strength and EVO PRO compare.”"],
      ["Day 3", "“What are you training for, {first}? We can point you to the right class.”"],
      ["Day 7", "“Want us to set up your first visit, {first}? Just reply with a day.”"]
    ],
    report: [["38", "new enquiries"], ["17", "visited or took a class"], ["9", "new members"], ["$2,025", "in new monthly dues (9 × EVO PRO)"]],
    cta: {
      title: "Want this running at Evolve?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
