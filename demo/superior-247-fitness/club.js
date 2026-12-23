/* Superior 24/7 Fitness, 3523 Country Club Rd #3, Endwell NY 13760.
   Facts from superior247fitness.com (home, /about, /memberships, /contact-6) and the
   club's Twin Oaks join portal (superior24-7fitness.thememberspot.com), checked 2026-12-22.
   Membership rates are the /memberships page rates; the home page and portal also run
   holiday specials, left out because they expire. No email is published on the site.
   Photo and logo are the club's own. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "superior-247-fitness",
  name: "Superior 24/7 Fitness",
  shortName: "Superior 24/7",
  monogram: "S247",
  logo: "img/logo.png",
  contactPerson: "the Superior 24/7 team",
  website: "superior247fitness.com",

  colors: {
    ink: "#101a33",
    "ink-2": "#46516e",
    "ink-3": "#8891a8",
    paper: "#f8f8fa",
    soft: "#eceef4",
    line: "#dadde8",
    accent: "#1f3f8f",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo Black", body: "Inter", headingWeight: 400, headingTrack: "0", headingCase: "none" },

  nav: [],

  hero: {
    eyebrow: "Endwell, NY · Open 24/7",
    title: "Where fitness is always available.",
    sub: "24/7 access, a semi-private workout room, locker rooms with showers, and ISSA-certified trainers.",
    image: "img/hero.jpg",
    alt: "Racks and strength equipment on the floor at Superior 24/7 Fitness",
    position: "50% 55%",
    cta: "Book a free consultation",
    secondary: ["See memberships", "#pricing"],
    meta: "3523 Country Club Road #3, Endwell · (607) 239-5816"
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
    formTitle: "Get started at Superior 24/7"
  },

  book: {
    eyebrow: "Get started",
    title: "Come see the gym.",
    sub: "Tell us what you're interested in and the team will get back to you.",
    formTitle: "Get started at Superior 24/7",
    interests: ["A look around the gym", "1-year membership", "No-commitment membership", "Student or first responder rate", "Personal training consultation", "Just keeping in touch"],
    submit: "Send my request"
  },

  contact: {
    address: "3523 Country Club Road #3, Endwell, NY 13760",
    phone: "(607) 239-5816",
    email: "",
    hours: ["24/7 access", "Staffed Mon–Fri 10am–6pm", "Staffed Sat 10am–2pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Superior 24/7: memberships, 24/7 access, training…",
    greeting: "Hi! I'm the Superior 24/7 Fitness assistant. Ask me about memberships, 24/7 access, staffed hours or personal training.",
    suggestions: ["Is there a plan with no commitment?", "Is it open 24 hours?", "Do you have a student rate?", "Do you have personal trainers?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Superior 24/7 team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Superior 24/7 team. Anything else I can help with?",
    faqs: [
      { topic: "24/7 access", weight: 3, keys: ["24 hour", "24-hour", "24/7", "24 7", "open 24", "all night", "overnight", "late night", "early morning", "after hours"],
        a: "Yes. Members have 24/7 access. Staff are in Monday–Friday 10am–6pm and Saturday 10am–2pm." },
      { topic: "Staffed hours", weight: 2, keys: ["hours", "staffed", "front desk", "what time", "open", "close", "sunday", "saturday"],
        a: "Staffed hours are Monday–Friday 10am–6pm and Saturday 10am–2pm. Member access is 24/7." },
      { topic: "No-commitment plan", weight: 3, keys: ["no commitment", "no-commitment", "commitment", "contract", "month to month", "month-to-month", "cancel", "cancellation"],
        a: "Yes. The non-commitment plan is $52 a month with no cancellation fee, plus a $50 enrollment fee and a $49 annual rate guarantee.\n\nThe 1-year plan is $45 a month with no enrollment fee, and a $99 fee if canceled within the first year." },
      { topic: "Membership pricing", keys: ["membership", "join", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans", "fee"],
        a: "• 1-year commitment: $45 a month, no enrollment fee\n• No commitment: $52 a month, $50 enrollment\n• 1 year paid in full: $450\n• 3 months paid in full: $156\n• 1 month: $50\n\nThe monthly plans also list a $49 annual rate guarantee.",
        follow: "Do you have a student rate?" },
      { topic: "Student & first responder rates", weight: 3, keys: ["student", "college", "first responder", "police", "firefighter", "nurse", "emt", "discount"],
        a: "Students are $43 a month and first responders are $35 a month. Either rate needs proof of ID in person." },
      { topic: "Family plan", weight: 3, keys: ["family", "couple", "spouse", "partner", "wife", "husband", "two people", "friend"],
        a: "The family plan on the 1-year commitment is $43 a month per person." },
      { topic: "Passes", weight: 3, keys: ["day pass", "daypass", "week pass", "one week", "drop in", "drop-in", "visitor", "visiting", "guest", "one month"],
        a: "You can buy a day pass, a one week pass ($30) or a one month pass ($50) through the online join page." },
      { topic: "Personal training", weight: 3, keys: ["trainer", "training", "coach", "nutrition", "consultation", "one on one", "1 on 1"],
        a: "We have ISSA-certified personal trainers and a nutrition coach, and memberships include one free fitness consultation with a personal trainer.\n\nI'll have the team set yours up. What's your name?",
        capture: true },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "see the gym", "check it out", "visit the gym", "can i visit"],
        a: "Staff are in Monday–Friday 10am–6pm and Saturday 10am–2pm. I'll let the team know you'd like a look around. What's your name?",
        capture: true },
      { topic: "Amenities", weight: 2, keys: ["shower", "locker", "semi-private", "private", "amenities", "equipment", "weights", "cardio"],
        a: "The gym has a spacious workout floor, a semi-private workout room, and locker rooms with showers." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "endwell", "country club"],
        a: "3523 Country Club Road #3, Endwell, NY 13760. Phone (607) 239-5816." }
    ]
  },

  bts: {
    sampleTopic: "Membership pricing",
    recentLeads: [["Dana Whitfield", "Website form · A look around", "Booked"], ["Marcus Lowell", "Website chat · 1-year membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Superior 24/7 Fitness! {asked}\n\nWe're at 3523 Country Club Road in Endwell. Staff are in Monday to Friday 10am to 6pm and Saturday 10am to 2pm. Reply with a time that works and we'll show you around.\n\nSee you soon,\nSuperior 24/7 Fitness\n(607) 239-5816"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how 24/7 access and our plans work.”"],
      ["Day 3", "“Want to see the gym first, {first}? Pick a time during staffed hours.”"],
      ["Day 7", "“Membership includes a free consultation with a trainer. Want us to set it up?”"]
    ],
    report: [["38", "new enquiries"], ["17", "stopped by"], ["9", "new members"], ["$405", "in new monthly dues (9 × $45)"]],
    cta: {
      title: "Want this running at Superior 24/7?",
      text: "Switchboard answers questions when the desk is empty, captures every lead and follows up.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
