/* Q Performance Training Center, 75 Route 17 South, Hasbrouck Heights NJ 07604.
   Operated by Quest Health Club LLC. Facts come from qperformance.fit, checked
   2026-12-19: home (hours, day pass, phone, HYROX), /copy-of-join-now (prices),
   /groupclasses (class list, 2-day reservations), /schedule-gym-time (class login),
   /questfacility (facility), /personal-training, /copy-of-tour-appointments (free
   consult), /cancel-request, /the-q-way (family-owned), /contact.
   Date-limited promos (December first month free, holiday PT package) are left out.
   Personal training prices are not published. Photo and logo are the club's own. */
window.CLUB = {
  slug: "q-performance-hasbrouck-nj",
  name: "Q Performance Training Center",
  shortName: "Q Performance",
  monogram: "Q",
  logo: "img/logo.png",
  contactPerson: "the Q Performance team",
  website: "qperformance.fit",

  colors: {
    ink: "#141414",
    "ink-2": "#4a4a4a",
    "ink-3": "#8c8c8c",
    paper: "#faf9f8",
    soft: "#f0eceb",
    line: "#e1dad9",
    accent: "#a81f28",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Barlow Condensed", body: "Barlow", headingWeight: 700, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Hasbrouck Heights · HYROX affiliate gym",
    title: "Exercise with a purpose.",
    sub: "A family-owned training center with a turf zone, team training classes, a cycle studio and certified personal trainers.",
    image: "img/hero.jpg",
    alt: "The turf training floor at Q Performance Training Center",
    position: "50% 55%",
    cta: "Book a free tour",
    secondary: ["See memberships", "#pricing"],
    meta: "75 Route 17 South, Hasbrouck Heights · Mon–Fri 5am–10pm, Sat–Sun 7am–6pm · 201-462-0010"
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
    title: "Come see the club.",
    sub: "Tell us what you're curious about. Not ready to join? Pick \"Just keeping in touch\" and we'll send you the details.",
    formTitle: "Book a free tour",
    interests: ["A free tour", "Full Access membership", "Team training classes", "Free personal training consult", "Day pass", "Just keeping in touch"],
    submit: "Request my free tour"
  },

  contact: {
    address: "75 Route 17 South, Hasbrouck Heights, NJ 07604",
    phone: "201-462-0010",
    email: null,
    hours: ["Mon–Fri 5am–10pm", "Sat–Sun 7am–6pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Q Performance: classes, memberships, training…",
    greeting: "Hi! I'm the Q Performance assistant. Ask me about team training classes, memberships, personal training, or visiting the club.",
    suggestions: ["How do I reserve a class?", "How much is a membership?", "Do you have a day pass?", "Can I get a free PT consult?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Q Performance team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Q Performance team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit the gym", "can i visit", "first visit"],
        a: "No appointment is needed to tour or sign up, so you're welcome any time we're open. If you'd like someone to expect you, tell us a bit about you. What's your name?",
        capture: true },
      { topic: "Not ready to join", weight: 3, keys: ["not ready", "just looking", "thinking about it", "keep in touch", "stay in touch", "send me info", "send info", "more info", "information", "maybe later", "not sure yet"],
        a: "No pressure at all. I can have the team send you membership and class details for when you're ready. What's your name?",
        capture: true },
      { topic: "Reserving classes", weight: 3, keys: ["reserve", "reservation", "book a class", "sign up for a class", "sign up for class", "class sign up", "class signup", "save a spot", "secure my spot", "log in", "login", "password", "member id"],
        a: "Reserve your class to secure a spot, up to 2 days in advance. Members log in to the class booking page with their member ID number (not the key tag number). If you don't know yours, call the club at 201-462-0010." },
      { topic: "Classes", weight: 2, keys: ["class", "classes", "team training", "group fitness", "pilates", "yoga", "cycle", "spin", "bootcamp", "schedule"],
        a: "There are classes 7 days a week, and every Team Training class is included in all memberships. Formats include BEAT, Pumped Up, Amped Up, Super Strength, Core Cuts, Tread and Shred, Turf Wars, Pilates, Power Yoga, Long and Lean and cycling.",
        follow: "How do I reserve a class?" },
      { topic: "HYROX", weight: 3, keys: ["hyrox"],
        a: "Yes, Q Performance is a HYROX affiliate gym. I can have the team tell you how HYROX training works here. What's your name?",
        capture: true },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans", "fee", "contract"],
        a: "Two Full Access options:\n• No contract: $66 a month + tax\n• 12-month contract: $49 a month + tax\n\nBoth have a one-time $49 enrollment fee and no annual fee, and all classes are included.",
        follow: "Can I book a tour?" },
      { topic: "Cancel or freeze", weight: 3, keys: ["cancel", "cancellation", "freeze", "pause", "on hold", "stop my membership"],
        a: "Cancelling takes 30 days' notice (after the 12 months on a contract plan) through the Cancel Request form, and a manager approves it. If you're still in a commitment and need a break, use the Freeze Request form." },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "visitor", "guest pass"],
        a: "Day passes are $20. You must be 18 or older." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach", "consult", "evaluation", "training session"],
        a: "Certified personal trainers build a program around your goals. New members get a free evaluation, and the free consult needs no membership or trial (24 hours' notice to cancel). Rates aren't listed online.\n\nI can pass your consult request to the team. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "weekend"],
        a: "We're open Monday to Friday 5am–10pm, and Saturday and Sunday 7am–6pm. Holiday hours can differ, so call 201-462-0010 to check." },
      { topic: "Equipment", weight: 3, keys: ["equipment", "turf", "sled", "dumbbell", "weights", "olympic", "treadmill", "cardio", "rower", "boxing"],
        a: "There's a 2,500 sq ft turf zone with sleds, battle ropes, kettlebells, TRX and heavy bags, a cardio deck, a weight area with an Olympic platform and dumbbells up to 150 lbs, plus cycle and team training studios." },
      { topic: "Locker rooms & shake bar", weight: 3, keys: ["locker", "shower", "steam", "towel", "shake", "smoothie", "amenities", "changing room"],
        a: "Day lockers are free, with rentals for longer use. Showers have shampoo, conditioner and body wash, the men's locker room has a eucalyptus steam room, and the ladies' has 2 private changing rooms. There's also a shake bar." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "route 17", "hasbrouck"],
        a: "We're at 75 Route 17 South, Hasbrouck Heights, NJ 07604. Call 201-462-0010." }
    ]
  },

  bts: {
    sampleTopic: "Free tour",
    recentLeads: [["Dana Whitfield", "Website form · Free tour", "Booked"], ["Marcus Lowell", "Website chat · Full Access membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Q Performance Training Center! {asked}\n\nWe're at 75 Route 17 South in Hasbrouck Heights, open 5am–10pm weekdays and 7am–6pm weekends. No appointment is needed to tour, so reply with when you're thinking of coming and we'll look out for you.\n\nSee you soon,\nQ Performance Training Center\n201-462-0010"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. All team training classes come with every membership.”"],
      ["Day 3", "“Want to see the turf and studios, {first}? Stop in any time we're open.”"],
      ["Day 7", "“A personal training consult is free, {first}. Want us to set one up?”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured or took a pass"], ["9", "new members"], ["$441", "in new monthly dues (9 × 12-month rate)"]],
    cta: {
      title: "Want this running at Q Performance?",
      text: "Switchboard answers questions in seconds, captures every lead (even the ones not ready to join), and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
