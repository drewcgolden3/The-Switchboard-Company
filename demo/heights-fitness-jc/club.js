/* Heights Fitness JC Heights, 338 Central Ave, Jersey City NJ 07307.
   (A separate "JC Downtown" location exists; this demo is ONLY the JC Heights site.)
   Facts come from heightsfitnessjcheights.com (Squarespace, rendered in a browser),
   checked 2026-12-16: /memberships (prices + access times), /faq-1, /aboutus,
   /personaltraining, /ourtrainers, /trainingcost, /tour, /contact.
   Phone (201) 375-6966, support@heightsfitnessjcheights.com. Staffed 6am-10pm
   weekdays, 7am-9pm weekends; 24-hour access is by $5 key-fob on the Full Access
   and multi-month plans. Joining runs through GymMaster (heightsfitness.gymmasteronline.com).
   Personal training prices are not published; first session is free.
   Pitch angles: the /tour page is photos plus "Contact Us: support@..." (no tour
   request form); "How much does it cost?" on PT leads to a page that only says
   "Get a complimentary session now!".
   Photos are from the club's own /tour page. Logo is a blue-background banner, so the
   name is set in type instead. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "heights-fitness-jc",
  name: "Heights Fitness JC Heights",
  shortName: "Heights Fitness",
  monogram: "HF",
  logo: null,
  contactPerson: "the Heights Fitness team",
  website: "heightsfitnessjcheights.com",

  colors: {
    ink: "#0b1d4a",
    "ink-2": "#42507a",
    "ink-3": "#8590ab",
    paper: "#f7f8fb",
    soft: "#eaedf5",
    line: "#d9deeb",
    accent: "#0743ab",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Poppins", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Jersey City Heights · 24-hour access · Founded 2021",
    title: "Your gym, any hour. Your plan, your terms.",
    sub: "24-hour key-fob access, memberships with no contract, and personal training that starts with a free session. Come see it before you decide.",
    image: "img/hero.jpg",
    alt: "Dumbbell racks and benches on the floor at Heights Fitness JC Heights",
    position: "50% 55%",
    cta: "Book a free tour",
    secondary: ["See memberships", "#pricing"],
    meta: "338 Central Ave, Jersey City · Staffed 6am–10pm weekdays, 7am–9pm weekends · (201) 375-6966"
  },

  offer: null,

  services: null,

  schedule: null,

  about: null,

  pricing: null,

  amenities: null,
  quotes: null,

  lite: {
    eyebrow: "Heights Fitness JC Heights · Demo",
    title: "Every enquiry answered in seconds. Every lead followed up.",
    sub: "Right now a tour request is an email address. Here, the assistant answers questions at any hour, the form catches people who aren't ready to join yet, and follow-ups go out on their own.",
    next: { eyebrow: "After someone reaches out", title: "What happens in the next seven days.", sub: "Submit the form on the right with your own name and email to see it fill in." },
    formTitle: "Book a free tour"
  },

  book: {
    eyebrow: "Book a free tour",
    title: "Come see it for yourself.",
    sub: "Request a tour and tell us what you're curious about. Not ready to join? Pick \"Just keeping in touch\" and we'll send you the details so you have them when you are.",
    formTitle: "Book a free tour",
    interests: ["A free tour", "Full Access membership", "Off-Peak or Vampire plan", "Short-time pass", "Free personal training session", "Just keeping in touch"],
    submit: "Request my free tour"
  },

  contact: {
    address: "338 Central Ave, Jersey City, NJ 07307",
    phone: "(201) 375-6966",
    email: "support@heightsfitnessjcheights.com",
    hours: ["Staffed Mon–Fri 6am–10pm", "Staffed Sat–Sun 7am–9pm", "24-hour key-fob access on Full Access plans"]
  },

  chat: {
    tip: "Hi! Ask me anything about Heights Fitness: 24-hour access, plans, training…",
    greeting: "Hi! I'm the Heights Fitness JC Heights assistant. Ask me about 24-hour access, memberships, personal training, or booking a free tour.",
    suggestions: ["Can I book a tour?", "Is it open 24 hours?", "Do you have contracts?", "How does personal training work?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Heights Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Heights Fitness team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit the gym", "can i visit", "first visit", "try it"],
        a: "We'd love to show you around. JC Heights residents can also visit free the first time with proof of residence. Tell us a bit about you and we'll set up your tour. What's your name?",
        capture: true },
      { topic: "Not ready to join", weight: 3, keys: ["not ready", "just looking", "thinking about it", "keep in touch", "stay in touch", "send me info", "send info", "more info", "information", "maybe later", "not sure yet", "browsing"],
        a: "No pressure at all. I can send you our plans and 24-hour access details so you have them when you're ready. What's your name?",
        capture: true },
      { topic: "24-hour access", weight: 3, keys: ["24 hour", "24-hour", "24/7", "24 7", "open 24", "all night", "overnight", "late night", "early morning", "after hours", "key fob", "key-fob", "keyfob", "fob"],
        a: "Full Access members and 3, 6 and 12 month pass holders get in 24 hours a day, 365 days a year, holidays included, with a $5 key-fob. Staff are on site 6am–10pm Mon–Fri and 7am–9pm Sat–Sun. Off-Peak and Vampire plans have set windows instead." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "staffed", "front desk"],
        a: "Staff are on site Mon–Fri 6am–10pm and Sat–Sun 7am–9pm. Full Access members can train 24 hours a day with a key-fob. Day passes must be bought during staffed hours." },
      { topic: "Contracts & cancelling", weight: 3, keys: ["contract", "commitment", "cancel", "cancellation", "lock in", "locked in", "month to month", "month-to-month", "autopay", "auto renew"],
        a: "No contracts. Monthly memberships auto-renew each month, and you can cancel any time before the 1st with no cancellation fee. Cancellations go through the form on the website. Holds are $10 a month." },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans", "fee"],
        a: "Monthly plans, no contract:\n• Full Access (24 hours): $59.99\n• Off-Peak: $39.99\n• Vampire (overnight): $29.99\n\nThere's a $59.99 + tax sign-up fee and a $5 key-fob. Prefer to prepay? 3 months is $179.99, 6 is $329.99 and 12 is $599.99.",
        follow: "Can I book a tour?" },
      { topic: "Passes", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "visitor", "guest", "week pass", "1 week", "month pass", "short time"],
        a: "Passes are bought in person: 1 visit is $15, 1 week is $44.99 and 1 month (24-hour access) is $79.99. Members can bring a guest for $5 per visit. JC Heights residents visit free the first time with proof of residence." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "coach", "power lifting", "powerlifting", "bodybuilding", "free session", "complimentary"],
        a: "Four trainers coach general fitness, health, power lifting and bodybuilding. Your first session is free, and while you train you can use the gym at no extra charge. Pricing is set with your trainer.\n\nI'll have the team set up your free session. What's your name?",
        capture: true },
      { topic: "Add a person", weight: 3, keys: ["add someone", "add a person", "partner", "spouse", "wife", "husband", "couple", "friend", "family", "bring someone"],
        a: "On Full Access you can add 1 person for $39.99 a month (plus tax). Multi-month plans allow add-ons too, and you can add up to 3 people in total. Members can also bring a guest for $5 per visit." },
      { topic: "Age & kids", weight: 3, keys: ["how old", "age limit", "age requirement", "teen", "kids", "child", "children", "minor", "under 18"],
        a: "Individual memberships are for ages 16 and up. 14 and 15 year olds can be added to a membership and train with a parent supervising every visit. Children can't come into the gym." },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "yoga", "spin", "group fitness", "zumba"],
        a: "We don't run classes at JC Heights. We're a strength and cardio gym, and the FAQ notes classes are planned for the Union City location." },
      { topic: "Payment", weight: 2, keys: ["payment", "credit card", "apple pay", "google pay", "cash", "debit"],
        a: "We take Visa, Mastercard, Discover, AMEX, Apple Pay, Google Pay and cash. Autopay memberships need a card on file." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "central ave", "jersey city", "downtown"],
        a: "This is the JC Heights gym at 338 Central Ave, Jersey City, NJ 07307. Call us at (201) 375-6966." }
    ]
  },

  bts: {
    sampleTopic: "Free tour",
    recentLeads: [["Dana Whitfield", "Website form · Free tour", "Booked"], ["Marcus Lowell", "Website chat · Full Access membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Heights Fitness JC Heights! {asked}\n\nWe're at 338 Central Ave, staffed 6am–10pm weekdays and 7am–9pm weekends, with 24-hour access on Full Access plans. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nHeights Fitness JC Heights\n(201) 375-6966"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how 24-hour access and our no-contract plans work.”"],
      ["Day 3", "“Want to see the gym first, {first}? Pick a time for a free tour.”"],
      ["Day 7", "“Your first personal training session is on us. Want us to set it up?”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured or took a pass"], ["9", "new members"], ["$540", "in new monthly dues (9 × Full Access)"]],
    cta: {
      title: "Want this running at Heights Fitness?",
      text: "Right now, the Tour page is photos with “Contact Us: support@heightsfitnessjcheights.com”, and “How much does it cost?” under personal training leads to a page that says “Get a complimentary session now!”. Switchboard answers every question in seconds, captures every lead (even the ones not ready to join), and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
