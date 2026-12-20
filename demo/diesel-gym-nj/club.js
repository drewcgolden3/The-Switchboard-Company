/* Diesel Gym, 1485 Livingston Ave, North Brunswick, NJ 08902.
   Facts come from dieselgymnj.com (home, /about, /memerships, /personal-training,
   /contact), checked 2026-12-19. Open 24/7/365; staffed Mon-Sun 9am-12pm and
   4pm-11pm, unstaffed the rest of the day. How members get in while unstaffed is
   not published. PT prices are not published. The seasonal membership special is
   left out on purpose. Photo and figure logo are the gym's own. */
window.CLUB = {
  slug: "diesel-gym-nj",
  name: "Diesel Gym",
  shortName: "Diesel Gym",
  monogram: "DG",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the Diesel Gym team",
  website: "dieselgymnj.com",

  colors: {
    ink: "#111111",
    "ink-2": "#45403f",
    "ink-3": "#8c8584",
    paper: "#faf8f7",
    soft: "#f0ebea",
    line: "#e0d9d8",
    accent: "#b3140f",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Poppins", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "North Brunswick · Open 24/7/365",
    title: "Join the Diesel family.",
    sub: "Powerlifting, bodybuilding and 1-on-1 personal training, open around the clock.",
    image: "img/hero.jpg",
    alt: "Strength machines on the red-walled floor at Diesel Gym",
    position: "50% 55%",
    cta: "Book a free fitness assessment",
    secondary: ["See memberships", "#pricing"],
    meta: "1485 Livingston Ave, North Brunswick · Staffed daily 9am–12pm and 4pm–11pm · (732) 940-0997"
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
    formTitle: "Book a free fitness assessment"
  },

  book: {
    eyebrow: "Book a free fitness assessment",
    title: "Start with a free assessment.",
    sub: "Tell us what you're training for. Not ready to join? Pick \"Just keeping in touch\" and we'll send you the details.",
    formTitle: "Book a free fitness assessment",
    interests: ["Free fitness assessment", "Month-to-month membership", "1 or 2 month membership", "Day pass", "Personal training", "Just keeping in touch"],
    submit: "Send my request"
  },

  contact: {
    address: "1485 Livingston Ave, North Brunswick, NJ 08902",
    phone: "(732) 940-0997",
    email: "dieselgymnj@gmail.com",
    hours: ["Open 24/7/365", "Staffed daily 9am–12pm", "Staffed daily 4pm–11pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Diesel Gym: 24/7 hours, memberships, training…",
    greeting: "Hi! I'm the Diesel Gym assistant. Ask me about hours, memberships, day passes, powerlifting or personal training.",
    suggestions: ["Is it open 24 hours?", "How much is a membership?", "Do you have a day pass?", "Can I get a personal trainer?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Diesel Gym team get back to you directly. What's your name?",
    done: "Got it, {first}! I've passed this to the Diesel Gym team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free fitness assessment", weight: 3, keys: ["assessment", "tour", "look around", "come by", "stop by", "see the gym", "visit", "free session", "try it"],
        a: "You can start with a free fitness assessment. Tell me a bit about you and the team will set it up. What's your name?",
        capture: true },
      { topic: "24/7 access", weight: 3, keys: ["24 hour", "24-hour", "24 hours", "24/7", "24 7", "open 24", "all night", "overnight", "late night", "early morning", "holiday"],
        a: "Yes, Diesel Gym is open 24/7/365. Staff are in every day 9am–12pm and 4pm–11pm, and the rest of the day is unstaffed." },
      { topic: "Getting in after hours", weight: 3, keys: ["key fob", "key-fob", "keyfob", "fob", "key card", "door code", "after hours", "get in", "unstaffed access"],
        a: "The gym is open 24/7, including unstaffed hours. I'll have the team explain how you get in when nobody's at the desk. What's your name?",
        capture: true },
      { topic: "Staffed hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "staffed", "front desk"],
        a: "The gym is open 24/7/365. Staffed hours are Monday to Sunday, 9am–12pm and 4pm–11pm." },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans", "fee"],
        a: "• Month to month: $50 (billed on the day of the month you sign up)\n• 1 month, paid in full: $60\n• 2 months, paid in full: $110\n• Day pass: $15\n\nTax is included, with zero hidden fees. Month to month needs 60 days' notice to cancel." },
      { topic: "Cancelling", weight: 3, keys: ["cancel", "cancellation", "contract", "commitment", "month to month", "month-to-month", "notice"],
        a: "The month-to-month membership is $50 and needs 60 days' notice to cancel. The 1 and 2 month memberships are paid in full and expire on their own." },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "single visit", "visitor"],
        a: "A day pass is $15, tax included. It runs until midnight on the day you sign up." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "1-on-1", "training plan", "workout plan", "nutrition", "weight loss", "beginner"],
        a: "Diesel Coaches build personalized programs for strength, weight loss, nutrition and conditioning, and you can start with a free fitness assessment. I'll have the team follow up with details. What's your name?",
        capture: true },
      { topic: "Powerlifting", weight: 3, keys: ["powerlift", "power lift", "squat", "deadlift", "kilo plates", "calibrated", "power bar", "vlln", "meet prep", "strength"],
        a: "Diesel has a thriving powerlifting community with competition-standard equipment, including calibrated kilo plates and power bars. The VLLN coaching team helps lifters get stronger." },
      { topic: "Bodybuilding & equipment", weight: 3, keys: ["bodybuild", "physique", "machines", "equipment", "free weights", "dumbbell", "isolation"],
        a: "There are advanced isolation machines and free weights for bodybuilding, whether you're prepping for a show or training for yourself." },
      { topic: "Classes and amenities", weight: 3, keys: ["class", "classes", "yoga", "shower", "sauna", "locker", "towel", "parking"],
        a: "I don't have that listed, so I'll have the team answer you directly. What's your name?",
        capture: true },
      { topic: "Not ready to join", weight: 3, keys: ["not ready", "just looking", "thinking about it", "keep in touch", "stay in touch", "send me info", "send info", "more info", "maybe later", "not sure yet"],
        a: "No pressure at all. The team can send you the details so you have them when you're ready. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "livingston", "north brunswick", "phone"],
        a: "Diesel Gym is at 1485 Livingston Ave, North Brunswick, NJ 08902. Phone: (732) 940-0997." }
    ]
  },

  bts: {
    sampleTopic: "Free fitness assessment",
    recentLeads: [["Dana Whitfield", "Website form · Free fitness assessment", "Booked"], ["Marcus Lowell", "Website chat · Month-to-month membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Diesel Gym! {asked}\n\nWe're at 1485 Livingston Ave, open 24/7 and staffed daily 9am–12pm and 4pm–11pm. Reply with a day and time that works and we'll set you up.\n\nSee you soon,\nDiesel Gym\n(732) 940-0997"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our memberships and day pass work.”"],
      ["Day 3", "“Want to start with a free fitness assessment, {first}? Pick a time.”"],
      ["Day 7", "“Still thinking it over, {first}? A $15 day pass is an easy way to try the floor.”"]
    ],
    report: [["38", "new enquiries"], ["17", "assessed or took a day pass"], ["9", "new members"], ["$450", "in new monthly dues (9 × month to month)"]],
    cta: {
      title: "Want this running at Diesel Gym?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
