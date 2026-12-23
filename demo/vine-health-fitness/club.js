/* Vine Health and Fitness, 20 North Main Street, Cortland NY 13045.
   Facts from vinehealthandfitness.com/HTML/ (home, about-us, our-staff, training-classes,
   gym-membership) and the club's Mindbody portal (studio 510522), checked 2026-12-22.
   Staffed hours and personal training prices are not published. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "vine-health-fitness",
  name: "Vine Health and Fitness",
  shortName: "Vine",
  monogram: "V",
  logo: "img/logo.png",
  contactPerson: "the Vine team",
  website: "vinehealthandfitness.com",

  colors: {
    ink: "#1f2f52",
    "ink-2": "#4a5674",
    "ink-3": "#8a93a9",
    paper: "#f8f9f7",
    soft: "#eef1ea",
    line: "#dde2d8",
    accent: "#56773a",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Raleway", body: "Raleway", headingWeight: 700, headingTrack: "0.04em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Downtown Cortland · Key card access 4am–11pm",
    title: "Vine Health and Fitness",
    sub: "A 7,000 sq ft full-service gym with free weights, Precor cardio, group classes and personal training.",
    image: "img/hero.jpg",
    alt: "The training floor at Vine Health and Fitness",
    position: "50% 55%",
    cta: "Book a free tour",
    secondary: ["See memberships", "#pricing"],
    meta: "20 North Main Street, Cortland, NY 13045 · 607-756-4905"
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
    formTitle: "Book a tour"
  },

  book: {
    eyebrow: "Book a tour",
    title: "Come see it for yourself.",
    sub: "Request a tour and tell us what you're looking for. Not ready to join? Pick \"Just keeping in touch\" and we'll send you the details.",
    formTitle: "Book a tour",
    interests: ["A tour", "Single membership", "Couple's or family membership", "Senior membership", "Group classes", "Personal training", "Just keeping in touch"],
    submit: "Request my tour"
  },

  contact: {
    address: "20 North Main Street, Cortland, NY 13045",
    phone: "607-756-4905",
    email: "info@vinehealthandfitness.com",
    hours: ["Key card entry 4am–11pm every day", "Call or email for this week's staffed hours"]
  },

  chat: {
    tip: "Hi! Ask me about memberships, classes, key card hours, or a tour…",
    greeting: "Hi! I'm the Vine Health and Fitness assistant. Ask me about memberships, classes, key card access, personal training, or booking a tour.",
    suggestions: ["How much is a membership?", "What are your hours?", "Do you have classes?", "Can I book a tour?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Vine team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Vine team. Anything else I can help with?",
    faqs: [
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "see the gym", "visit", "show me around"],
        a: "We'd love to show you around. Appointments for tours and sign-ups are recommended. What's your name?",
        capture: true },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "rates", "plans"],
        a: "Monthly or yearly:\n• Singles: $45 / $450\n• Couples: $65 / $675\n• Family: $80 / $800\n• Senior: $35 / $350\n• Senior couples: $60 / $600\n• Service member: $25 / $250 (purchased in person)",
        follow: "Can I book a tour?" },
      { topic: "Signing up", weight: 2, keys: ["sign up", "signup", "sign-up", "enroll", "online", "contract", "cancel", "auto renew", "enrollment fee"],
        a: "You can sign up online through our Mindbody store, then stop in during staffed hours or call to activate your key card. The single monthly membership is $45 a month on a 12-month contract that auto-renews until you cancel, with $70 due to start, including an enrollment fee." },
      { topic: "Key card access", weight: 3, keys: ["key card", "keycard", "24 hour", "24/7", "early", "late", "activate", "activation", "after hours"],
        a: "Members have key card entry from 4am to 11pm every day. Email janine@vinehealthandfitness.com or call 607-756-4905 for key activation and orientation." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "staffed", "front desk"],
        a: "Key card entry is 4am to 11pm every day. Staffed hours are set weekly, so call 607-756-4905 or email info@vinehealthandfitness.com for this week's." },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "yoga", "zumba", "group fitness", "schedule"],
        a: "We run group classes, including yoga, Total Body Intervals, Strength and Endurance, and Burn and Tone. Sign up on the website or the Vine Health and Fitness app, where you'll find the current schedule." },
      { topic: "Class pricing", weight: 3, keys: ["class price", "class cost", "drop in", "drop-in", "class pass", "10 class", "a class cost", "much is a class", "much are classes"],
        a: "A group class is $6, or $55 for 10 classes." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training session", "one on one", "1 on 1", "coach"],
        a: "Personal training is offered for an additional fee. I'll have the team send you the details. What's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "weights", "squat", "deadlift", "bench", "cardio", "rogue", "precor", "kettlebell"],
        a: "Free weights, Precor cardio and resistance machines, Rogue bench press, a deadlift platform, multiple squat racks, a Ski-erg, a Hoist MotionCage, and a 1,200 sq ft group exercise room." },
      { topic: "Showers & towels", weight: 3, keys: ["shower", "locker", "towel"],
        a: "Yes. There are spa-inspired locker rooms with showers and towel service. Locker rentals are listed in our online store." },
      { topic: "Age", weight: 3, keys: ["how old", "age limit", "teen", "kids", "child", "under 18"],
        a: "Single memberships are for ages 18 and up. Members aged 14 to 17 must be accompanied by an adult 21 or older." },
      { topic: "Nutrition", weight: 3, keys: ["nutrition", "dietitian", "dietician", "diet"],
        a: "Andrea Hart, Registered Dietitian, provides nutrition services at Vine. Contact her at andrea@nutritionfromthehart.com." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "downtown", "main street"],
        a: "We're at 20 North Main Street in downtown Cortland, NY 13045. Call 607-756-4905." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Dana Whitfield", "Website form · Tour", "Booked"], ["Marcus Lowell", "Website chat · Single membership", "Joined"], ["Priya Raman", "Website chat · Group classes", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Vine Health and Fitness! {asked}\n\nWe're at 20 North Main Street in downtown Cortland, with key card entry from 4am to 11pm. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nVine Health and Fitness\n607-756-4905"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how membership and key card access work.”"],
      ["Day 3", "“Want to see the gym first, {first}? Pick a time for a tour.”"],
      ["Day 7", "“Curious about our group classes, {first}? A single class is $6.”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured or tried a class"], ["9", "new members"], ["$405", "in new monthly dues (9 × Singles)"]],
    cta: {
      title: "Want this running at Vine?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up automatically.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
