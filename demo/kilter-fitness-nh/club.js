/* Kilter Fitness & Community Health, 20 Lake St. Unit C, Bristol NH 03222.
   Facts come from kilterfitnessnh.com (Weebly), checked 2026-12-11: /about-us.html,
   /join-today.html (pricing and insurance cards are images, read by eye),
   /open-hours.html, /coaches--classes.html, /classes.html,
   /responders-together-nh.html, footer contact block. Phone (603) 217-0085,
   nevergiveup@kilterfitnessnh.com. No owner names are published.
   Pitch angles (both visible in a plain curl of the HTML): the Coaches &
   Classes page lists "Yoga w/ Jen ~$15" while the Classes page lists
   "Yoga w/ Michelle ~$15"; classes are booked by phoning each instructor
   ("Please contact the appropriate instructor to register for classes").
   Photos are the club's own (home page slideshow and Kilter Pictures page).
   The AI-generated home-page banner (80cb1f5e-e582-43cf-9d2a-6204450824e7_orig.png)
   is deliberately NOT used. Logo on the site is tiny, so a wordmark is used. */
window.CLUB = {
  slug: "kilter-fitness-nh",
  name: "Kilter Fitness & Community Health",
  shortName: "Kilter",
  monogram: "KF",
  logo: null,
  logoName: true,
  contactPerson: "the Kilter team",
  website: "kilterfitnessnh.com",

  colors: {
    ink: "#1d1a18",
    "ink-2": "#4d4743",
    "ink-3": "#8c857e",
    paper: "#f8f3e8",
    soft: "#efe7d6",
    line: "#ddd2bc",
    accent: "#8a1b21",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Bristol, NH · Open 24/7 for members",
    title: "Never give up. Come train.",
    sub: "A community gym on Lake Street in Bristol, with strength and cardio equipment, group classes, personal trainers and an open gym for first responders.",
    image: "img/hero.jpg",
    alt: "Kilter Fitness members gathered in front of the American flag at the gym",
    position: "50% 40%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "20 Lake St. Unit C, Bristol · (603) 217-0085"
  },

  offer: {
    label: "Try it first",
    title: "Day pass: $10.",
    sub: "Stop in during visitor hours to look around and work out. A week pass is $20, and a 10 pass pack is $90.",
    cta: "Ask about a pass"
  },

  services: {
    eyebrow: "Kilter Fitness & Community Health",
    title: "More than a gym.",
    sub: "A place where people feel welcome, included, supported and safe, whether it is your first workout or your thousandth.",
    items: [
      { title: "Strength & cardio floor", text: "Selectorized machines, cable stations, free weights and a cardio room, with an open functional training area.", meta: "Open 24/7 for members" },
      { title: "Personal training", text: "Personal trainers listed on the Coaches page, including nutrition coaching and online training.", meta: "Contact the gym to get started" },
      { title: "Group classes", text: "Barre, Cardio & Core, Yoga, and Tizzy Tone & Piyo Soul Fusion, each led by its own instructor.", meta: "$10 to $15 per class" },
      { title: "Responders Together NH", text: "An open gym for fire/EMS, law enforcement, military, veterans, dispatchers and corrections. Sign a waiver and work out.", meta: "Fridays 2:00pm to 6:00pm" }
    ],
    gallery: [
      ["img/floor.jpg", "The strength floor at Kilter Fitness under the Never Give Up sign"],
      ["img/strength.jpg", "Benches and strength equipment at Kilter"],
      ["img/dumbbells.jpg", "Dumbbell rack, kettlebells and battle ropes"],
      ["img/cardio.jpg", "The cardio room with bikes, ellipticals and rowers"],
      ["img/treadmills.jpg", "A row of treadmills at Kilter Fitness"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Our mission",
    title: "Healthier people, stronger community.",
    paragraphs: [
      "Kilter was founded on the belief that healthier individuals help create healthier families, and healthier families help build stronger communities.",
      "The team has lived, worked and served in this community for life, including through fire and EMS. Kilter is an extension of that service: a place where people feel valued, encouraged, educated and supported as they work toward positive change."
    ],
    chips: ["Welcome", "Included", "Supported", "Safe"],
    image: "img/bench.jpg",
    alt: "Members training on the Kilter gym floor"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Simple, local pricing.",
    sub: "Membership gives you access to the gym 24/7.",
    groups: [
      { name: "Memberships", note: "Month to month is charged to the card on file on the 1st", rows: [["Month to month", "$45"], ["1st responder / military, month to month", "$35"], ["1 year paid in full", "$420"]] },
      { name: "Passes", note: "Try Kilter without joining", rows: [["Day pass", "$10"], ["Week pass", "$20"], ["10 pass pack (good for 1 year)", "$90"]] },
      { name: "Insurance-based", note: "Sign up in person during business hours", rows: [["Silver Sneakers", "Accepted"], ["Tivity Health", "Accepted"], ["American Specialty Health", "Accepted"], ["Active & Fit / Silver & Fit", "Accepted"]] }
    ],
    fine: "The 1 year paid-in-full membership has a no refund policy. Insurance-based memberships are signed up in person during business hours."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "What you will find.",
    items: [
      "Open 24/7 for members", "Selectorized machines", "Cable stations", "Free weights and dumbbells", "Cardio room",
      "Treadmills", "Functional training area", "Personal training", "Nutrition coaching", "Group classes",
      "Responders Together open gym", "Insurance-based memberships"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you are interested in and the Kilter team will get back to you.",
    formTitle: "Plan your first visit",
    interests: ["A visit", "Month to month membership", "Day or week pass", "Personal training", "Group classes", "Insurance-based membership", "Responders Together"],
    submit: "Send"
  },

  contact: {
    address: "20 Lake St. Unit C, Bristol, NH 03222",
    phone: "(603) 217-0085",
    email: "nevergiveup@kilterfitnessnh.com",
    hours: ["Gym open 24/7 for members", "Visitor hours: Tue 2-6pm · Wed 9am-1pm · Fri 2-6pm · Sat 8am-12pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Kilter: prices, classes, hours…",
    greeting: "Hi! I'm the Kilter Fitness assistant. Ask me about memberships, day passes, classes, personal training or visiting the gym.",
    suggestions: ["How much is a membership?", "When can I stop in to look around?", "What classes do you offer?", "Do you take Silver Sneakers?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Kilter team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Kilter team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "month to month"],
        a: "Memberships:\n• Month to month: $45, charged to your card on file on the 1st\n• 1st responder / military month to month: $35\n• 1 year paid in full: $420 (no refund policy)\n\nWant to try it first? A day pass is $10.",
        follow: "Can I get a day pass?" },
      { topic: "Day, week and pass pack", weight: 3, keys: ["day pass", "daypass", "week pass", "weekly pass", "pass pack", "10 pass", "drop in", "drop-in", "try it", "one day", "visiting", "guest"],
        a: "Passes:\n• Day pass: $10\n• Week pass: $20\n• 10 pass pack: $90, good for 1 year from purchase" },
      { topic: "First responder & military", weight: 3, keys: ["first responder", "responder", "military", "veteran", "police", "firefighter", "fire", "ems", "law enforcement", "dispatcher", "corrections"],
        a: "First responder and military month-to-month membership is $35 (regular month to month is $45). There's also Responders Together NH, an open gym for fire/EMS, law enforcement, military, veterans, dispatchers and corrections every Friday from 2:00pm to 6:00pm. Sign a waiver and work out." },
      { topic: "Responders Together NH", weight: 3, keys: ["responders together", "open gym"],
        a: "Responders Together NH is an open gym at Kilter for fire/EMS, law enforcement, active military, veterans, dispatchers and corrections. Come down any Friday between 2pm and 6pm, sign a waiver and enjoy your workout." },
      { topic: "Insurance memberships", weight: 3, keys: ["silver sneakers", "silversneakers", "tivity", "active and fit", "active & fit", "silver and fit", "silver & fit", "insurance", "medicare", "american specialty"],
        a: "Yes. Kilter offers insurance-based memberships through Silver Sneakers, Tivity Health, American Specialty Health, Active & Fit and Silver & Fit. To sign up, visit the gym during business hours." },
      { topic: "Visitor hours", weight: 3, keys: ["visitor hours", "business hours", "stop in", "look around", "come in", "check us out", "tour", "see the gym", "visit", "come by", "stop by"],
        a: "The gym is open 24/7 for members. If you're not a member yet, come in to check us out during these times:\n• Tuesday 2:00pm to 6:00pm\n• Wednesday 9:00am to 1:00pm\n• Friday 2:00pm to 6:00pm\n• Saturday 8:00am to 12:00pm\n\nWant me to have the team expect you? What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "late night", "early morning", "what time"],
        a: "The gym is open 24/7 for members. Not a member yet? Stop in to look around Tue 2-6pm, Wed 9am-1pm, Fri 2-6pm or Sat 8am-12pm." },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "barre", "yoga", "piyo", "tizzy", "cardio and core", "cardio & core", "group fitness", "pilates"],
        a: "Group classes are each led by their own instructor:\n• Barre: $12\n• Cardio & Core: $10\n• Yoga: $15\n• Tizzy Tone & Piyo Soul Fusion: $12\n\nTo register, contact the class's instructor. I can have the Kilter team point you to the right one. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach", "coaching", "nutrition", "online training", "training"],
        a: "Kilter lists personal trainers, including a trainer who is also a nutrition coach and one who trains online. Pricing isn't posted, so I'll have the team reach out. What's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machines", "weights", "dumbbell", "cardio", "treadmill", "cable", "free weights", "what do you have", "amenities"],
        a: "The gym has selectorized strength machines, cable stations, free weights and dumbbells, a cardio room with bikes and rowers, treadmills, and a functional training area." },
      { topic: "Refunds", weight: 3, keys: ["refund", "cancel", "cancellation", "paid in full", "1 year", "one year", "annual"],
        a: "The 1 year paid-in-full membership is $420 and has a no refund policy. Month-to-month memberships are charged to your card on file on the 1st of each month. For cancellation details, I'll have the team follow up. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "lake st", "bristol", "parking"],
        a: "We're at 20 Lake St. Unit C, Bristol, NH 03222. Call (603) 217-0085 or email nevergiveup@kilterfitnessnh.com." }
    ]
  },

  bts: {
    sampleTopic: "Visitor hours",
    recentLeads: [["Dana Whitfield", "Website chat · Month to month", "Joined"], ["Marcus Bell", "Website form · Silver Sneakers", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Kilter Fitness! {asked}\n\nThe gym is open 24/7 for members, month to month is $45, and a day pass is $10 if you'd like to try us first. Stop in during visitor hours (Tue 2-6pm, Wed 9am-1pm, Fri 2-6pm, Sat 8am-12pm) or reply with a time that works.\n\nSee you soon,\nKilter Fitness & Community Health\n(603) 217-0085"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's when you can stop in to look around.”"],
      ["Day 3", "“A day pass is $10 if you'd like to try Kilter before joining.”"],
      ["Day 7", "“Month to month is $45. Want us to get you set up?”"]
    ],
    report: [["28", "new enquiries"], ["12", "visited or bought a pass"], ["7", "new members"], ["$315", "in new monthly dues (7 month-to-month)"]],
    cta: {
      title: "Want this running at Kilter?",
      text: "Right now a visitor sees “Yoga w/ Jen ~$15” on the Coaches & Classes page and “Yoga w/ Michelle ~$15” on the Classes page, and “Please contact the appropriate instructor to register for classes” means calling several different numbers. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
