/* X93 Fitness, 673 Amsterdam Avenue, New York NY 10025 (Upper West Side).
   Boutique personal training studio. Facts come from x93fitness.com (/, /about/,
   /services/, /rates-packages/, /who-we-are/, /testimonials/, /space-for-trainers/)
   and the club's own Square booking site x93fitness.square.site, checked 2026-12-12.
   Phone 212-280-0689, text 646-820-7120, Info@X93Fitness.com. Founder Chris Fernandez,
   manager Anthony Ortega (who-we-are page). Square site hours differ from the
   website footer; the website footer hours are used. Photos are the club's own
   (wp-content/uploads 2013 and 2014). Don't add claims outside those sources. */
window.CLUB = {
  slug: "x93-fitness",
  name: "X93 Fitness",
  shortName: "X93",
  monogram: "X93",
  logo: "img/logo.jpg",
  logoName: false,
  contactPerson: "Chris and Anthony",
  contactPlural: true,
  website: "x93fitness.com",
  bookUrl: "https://x93fitness.square.site/",

  colors: {
    ink: "#1d1f22",
    "ink-2": "#4b4d52",
    "ink-3": "#8c8e93",
    paper: "#f7f7f4",
    soft: "#ecece6",
    line: "#dcdcd4",
    accent: "#c9d400",
    "accent-ink": "#1d1f22"
  },
  fonts: { heading: "Bebas Neue", body: "Inter", headingWeight: 400, headingTrack: "0.03em", headingCase: "uppercase" },

  nav: [["Services", "#services"], ["Rates", "#pricing"], ["Team", "#about"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Upper West Side, NYC · Personal training you can afford",
    title: "No enrollment fees. No monthly fees.",
    sub: "A boutique personal training studio on Amsterdam Avenue. Master trainers, custom programs, and you only pay for the sessions you book.",
    image: "img/hero.jpg",
    alt: "The equipment floor at X93 Fitness",
    position: "50% 55%",
    cta: "Book a session",
    secondary: ["See rates", "#pricing"],
    meta: "673 Amsterdam Avenue · 212-280-0689"
  },

  offer: {
    label: "Book online",
    title: "Pick a package and book in a minute.",
    sub: "Single sessions, packages of 4 to 96, and 2 Fit partner training, all on X93's own Square booking page.",
    cta: "Book a session"
  },

  services: {
    eyebrow: "What X93 offers",
    title: "Training built around you.",
    sub: "Every program is customized for each client, using machines, free weights, TRX, kettle bells, medicine and stability balls, and your own body.",
    items: [
      { title: "1:1 personal training", text: "Custom exercise programs with a Master Trainer to reach your goals. 60-minute or 30-minute sessions.", meta: "$185 per 60-minute session" },
      { title: "2 Fit partner training", text: "Two people train with one Master Trainer. Perfect for couples and friends.", meta: "$207 per 60-minute session" },
      { title: "Weight loss and conditioning", text: "Focus on reduction of body fat, plus cardiovascular and interval training to build endurance and stamina.", meta: "Weight loss · Cardio" },
      { title: "Strength and body building", text: "Strength training to build lean muscle, body building, and toning and body sculpting.", meta: "Strength · Toning" },
      { title: "Sport specific and boxing", text: "Sport-specific movements, plus boxing and kick boxing to sculpt the body.", meta: "Sport · Boxing" },
      { title: "Injury recovery and medical exercise", text: "Training to improve body movement after injury, and exercise to help control high blood pressure and other health issues.", meta: "Recovery · Medical" },
      { title: "Prenatal and pre-wedding", text: "Safe, effective exercise regimens for expectant mothers, and training to reach your goals for the big day.", meta: "Prenatal · Pre-wedding" },
      { title: "Youth training", text: "Expert youth trainers for younger clients.", meta: "Youth" }
    ],
    gallery: [
      ["img/floor.jpg", "Machines and free weights on the X93 floor"],
      ["img/awning.jpg", "The X93 Fitness awning on Amsterdam Avenue"],
      ["img/window.jpg", "The Personal Training window at X93"],
      ["img/dumbbells.jpg", "Dumbbell rack at X93 Fitness"],
      ["img/machines.jpg", "Strength machines at X93 Fitness"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Meet the team",
    title: "Run by trainers.",
    paragraphs: [
      "Founder Chris Fernandez is a NASM-certified personal trainer who spent years as a top-ranked Master Trainer at a large New York gym chain before founding the first X93 Fitness on the Upper West Side in 2013.",
      "Anthony Ortega is X93's manager and a Master Trainer. The team brings a combined 30+ years of experience."
    ],
    chips: ["Master Trainers", "30+ years combined", "Customized programs"],
    image: "img/window.jpg",
    alt: "The Personal Training window at X93 Fitness"
  },

  pricing: {
    eyebrow: "Rates & packages",
    title: "Pay per session. The bigger the package, the more you save.",
    sub: "No enrollment fees and no monthly fees. Packages expire after the first use window listed on the rates page.",
    groups: [
      { name: "1:1 · 60 minutes", note: "With a Master Trainer", rows: [["1 session", "$185"], ["4 sessions", "$615"], ["8 sessions", "$1,168"], ["12 sessions", "$1,699"], ["24 sessions", "$3,267"]] },
      { name: "2 Fit · 60 minutes", note: "2 people + 1 trainer", rows: [["1 session", "$207"], ["4 sessions", "$758"], ["8 sessions", "$1,481"], ["12 sessions", "$2,156"], ["24 sessions", "$4,181"]] },
      { name: "1:1 · 30 minutes", note: "With a Master Trainer", rows: [["1 session", "$110"], ["4 sessions", "$427"], ["8 sessions", "$837"], ["12 sessions", "$1,216"], ["24 sessions", "$2,326"]] }
    ],
    fine: "Larger 1:1 packages are also available (6, 48 and 96 sessions). X93 offers a 10% discount to active or retired firefighters and police. Package expiry windows are listed on the X93 rates page."
  },

  amenities: {
    eyebrow: "At the studio",
    title: "What you train with.",
    items: ["Weight lifting machines", "Cardio machines", "Free weights", "Medicine balls", "Stability balls", "TRX", "Kettle bells", "Boxing", "Gift cards", "Firefighter and police discount"]
  },

  quotes: {
    eyebrow: "From the X93 testimonials page",
    title: "What clients say.",
    items: [
      ["Chris Fernandez takes the time to create workouts specifically tailored to the needs of individuals. He accommodates to specific injuries or disabilities where present, in order to enhance both strength and mobility.", "Carlota"],
      ["Chris has changed me body and mind. His positive spirit and challenging workouts give the mind and body a happy jolt.", "Myriam J."]
    ]
  },

  book: {
    eyebrow: "Get started",
    title: "Book a session, or ask a question first.",
    sub: "Ready to go? Use the Book button for X93's online booking. Want to talk first? Send a note and we'll get back to you.",
    formTitle: "Ask a question",
    interests: ["Book a session", "1:1 personal training", "2 Fit partner training", "Weight loss", "Injury recovery", "Prenatal", "Gift card"],
    submit: "Send"
  },

  contact: {
    address: "673 Amsterdam Avenue, New York, NY 10025",
    phone: "212-280-0689 (text 646-820-7120)",
    email: "Info@X93Fitness.com",
    hours: ["Mon-Thu 6:00am-9:00pm", "Fri 6:00am-6:00pm", "Sat 7:00am-4:00pm", "Sun 7:00am-3:00pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about X93: rates, training, hours…",
    greeting: "Hi! I'm the X93 Fitness assistant. Ask me about rates, 2 Fit partner training, hours, or booking a session.",
    suggestions: ["How much is a session?", "What is 2 Fit?", "What are your hours?", "How do I book?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Chris or Anthony get back to you directly.",
    done: "Got it, {first}! I've passed this to Chris and Anthony, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Session pricing", keys: ["price", "cost", "how much", "rates", "per session", "pricing", "single session", "one session", "package"],
        a: "X93 is pay-per-session, with no enrollment fees and no monthly fees. 1:1 training with a Master Trainer:\n• 60 minutes: $185 for 1 session, $615 for 4, $1,168 for 8, $1,699 for 12\n• 30 minutes: $110 for 1 session, $427 for 4, $837 for 8\n\nThe bigger the package, the more you save.",
        follow: "What is 2 Fit?" },
      { topic: "2 Fit", weight: 3, keys: ["2 fit", "2fit", "two fit", "partner", "couple", "friend", "two people", "with a friend"],
        a: "2 Fit is two people training with one Master Trainer, perfect for couples and friends. A 60-minute session is $207, 4 sessions are $758, 8 are $1,481 and 12 are $2,156." },
      { topic: "Booking online", weight: 3, keys: ["book", "booking", "appointment", "reserve", "schedule a session", "sign up", "square"],
        a: "You can book online with X93's Square booking page. Hit the Book button at the top of the page. Prefer to talk first? Call 212-280-0689 or text 646-820-7120." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "sunday", "saturday", "weekend"],
        a: "X93 is open Monday to Thursday 6:00am-9:00pm, Friday 6:00am-6:00pm, Saturday 7:00am-4:00pm and Sunday 7:00am-3:00pm." },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "direction", "amsterdam", "upper west", "find you"],
        a: "X93 Fitness is at 673 Amsterdam Avenue, New York, NY 10025, on the Upper West Side. Call 212-280-0689." },
      { topic: "Fees", weight: 3, keys: ["enrollment", "monthly fee", "membership fee", "membership", "contract", "no fees", "join fee"],
        a: "There are no enrollment fees and no monthly fees at X93. You pay only for the training sessions you book." },
      { topic: "Discounts", weight: 3, keys: ["discount", "firefighter", "police", "first responder", "retired", "deal"],
        a: "X93 offers a 10% discount to active or retired firefighters and police." },
      { topic: "Services", weight: 2, keys: ["services", "what do you offer", "weight loss", "boxing", "kick box", "strength", "body building", "sport", "toning", "youth", "kids"],
        a: "X93 offers personal training, weight loss, cardio and interval training, sport-specific training, body building, toning, strength training, injury recovery, medical exercise, pre-wedding goals, prenatal training, youth training, functional training, and boxing and kick boxing." },
      { topic: "Prenatal and injury", weight: 3, keys: ["prenatal", "pregnant", "pregnancy", "injury", "injured", "recovery", "blood pressure", "medical"],
        a: "Yes. X93 offers prenatal personal training with safe, effective regimens for expectant mothers, plus injury recovery and medical exercise (for example, controlling high blood pressure).\n\nI'll have Chris or Anthony reach out about your situation. What's your name?",
        capture: true },
      { topic: "Gift cards", weight: 3, keys: ["gift card", "gift", "egift", "present"],
        a: "Yes, X93 sells gift cards for friends and family or for your own future use. You can find the gift card link on the Rates & Packages page." },
      { topic: "Trainer space", weight: 3, keys: ["independent trainer", "rent space", "rent", "my clients", "space for trainers", "trainer space"],
        a: "X93 rents space to independent trainers: $40 an hour for a single session, with discounted hour packages. You'll need an up-to-date CPR, trainer certification and insurance. I'll have Chris or Anthony follow up. What's your name?",
        capture: true },
      { topic: "Consultation", weight: 2, keys: ["consult", "talk to", "call me", "meet a trainer", "tour", "stop by", "visit"],
        a: "We'd love to meet you. Tell us what you're looking for and a Master Trainer will be in touch. What's your name?",
        capture: true }
    ]
  },

  bts: {
    sampleTopic: "Consultation",
    recentLeads: [["Dana Whitfield", "Website chat · 2 Fit partner training", "Booked"], ["Marcus Hale", "Website form · 1:1 personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in X93 Fitness! {asked}\n\nThere are no enrollment or monthly fees. You can book a session any time on our online booking page, or just reply with a time that works and we'll set it up.\n\nSee you soon,\nX93 Fitness\n212-280-0689"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? You can book a session online whenever you're ready.”"],
      ["Day 3", "“Training with a friend? 2 Fit lets two people train with one Master Trainer.”"],
      ["Day 7", "“No enrollment or monthly fees, just the sessions you book. Want us to hold a time?”"]
    ],
    report: [["30", "new enquiries"], ["14", "booked a first session"], ["9", "bought a package"], ["$5,535", "in package sales (9 × a 4-session 1:1 package, $615)"]],
    cta: {
      title: "Want this running at X93?",
      text: "Right now, the “Purchase” buttons on Rates & Packages have an empty link (href=\"\"), and the Square booking page at x93fitness.square.site isn't linked anywhere on x93fitness.com. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they book.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
