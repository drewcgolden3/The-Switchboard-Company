/* Real Steel Fitness, 66 Pleasant Street, Claremont NH 03743. (603) 287-8468,
   realsteelfitnessnh@yahoo.com. Owner Tim Chapin (home page "Our Owner").
   Trainer listed: Ryan Hodgman (/trainers). Facts come from
   realsteelfitnessnh.com: /, /membership, /trainers, /tanning,
   /terms-conditions, /join, checked 2026-12-08. Open 24/7 with staffed hours
   11am-5pm Mon-Fri. Photos and logo are the club's own. Pitch angle: the home
   page lists "Hours 11am – 5pm Mon-Fri" under Location while the site says
   "Open 24/7". Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "real-steel-fitness",
  name: "Real Steel Fitness",
  shortName: "Real Steel",
  monogram: "RS",
  logo: "img/logo.png",
  contactPerson: "Tim",
  website: "realsteelfitnessnh.com",

  colors: {
    ink: "#101a2b",
    "ink-2": "#44505f",
    "ink-3": "#8892a0",
    paper: "#f6f7f9",
    soft: "#e9edf2",
    line: "#d8dee6",
    accent: "#1b73c9",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "0.005em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Team", "#about"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Claremont, NH · Open 24/7",
    title: "Do your body a favor.",
    sub: "Claremont's only 24/7 gym: two floors, over 12,000 square feet, 65 feet of indoor turf and a full free-weight room downstairs.",
    image: "img/hero.jpg",
    alt: "Cardio and circuit machines on the upper floor at Real Steel Fitness",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "66 Pleasant Street, Claremont · (603) 287-8468"
  },

  offer: {
    label: "Try it first",
    title: "Day pass: $10.",
    sub: "Come train for the day and see the two floors for yourself.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Real Steel Claremont",
    title: "Two floors. Everything you need.",
    sub: "Cardio and circuit machines up top, free weights, Hammer Strength and the group fitness studio downstairs.",
    items: [
      { title: "Cardio & circuit", text: "Treadmills, ellipticals, stair climbers, Jacob's Ladder, stationary bikes and circuit training machines, next to 65 feet of indoor turf.", meta: "Upstairs" },
      { title: "Free weights", text: "2,300 square feet of free weights and Hammer Strength equipment, with barbells, bumper plates and dumbbells up to 120 lbs.", meta: "Downstairs" },
      { title: "Group fitness studio", text: "A dedicated studio with yoga mats and blocks, T-RX bands and step benches.", meta: "Downstairs" },
      { title: "Personal training", text: "Certified trainers who understand that no two bodies are alike and work with you to get fit at the right pace.", meta: "Meet Ryan" },
      { title: "Tanning", text: "A 12-minute mega-bed with 48 body lamps, 4 shoulder lamps and 4 face lamps.", meta: "From $10" }
    ],
    gallery: [
      ["img/floor.jpg", "The strength floor at Real Steel Fitness"],
      ["img/hammer.jpg", "Hammer Strength equipment"],
      ["img/dumbbells.jpg", "Dumbbell racks and benches"],
      ["img/studio.jpg", "The group fitness studio"],
      ["img/storefront.jpg", "Real Steel Fitness on Pleasant Street"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Our owner",
    title: "Local, welcoming, and here to help.",
    paragraphs: [
      "Tim Chapin is a local fitness enthusiast and the owner of Real Steel Fitness. He and his knowledgeable staff of personal trainers work with you to achieve the results you desire and deserve.",
      "Real Steel welcomes everyone, regardless of what level they're starting at. It's all about your own journey, so you only have to live up to your own standards."
    ],
    chips: ["Certified trainers", "Open 24/7", "All levels welcome"],
    image: "img/desk.jpg",
    alt: "The front desk and entrance at Real Steel Fitness"
  },

  pricing: {
    eyebrow: "Packages & monthly rates",
    title: "Simple memberships. Open 24/7.",
    sub: "Pay in full for the best deal, or go month to month with automatic bill pay.",
    groups: [
      { name: "Paid in full", note: "Cash or check, full amount up front", rows: [["1 year", "$450"], ["6 months", "$270"], ["3 months", "$150"]] },
      { name: "Month to month", note: "Automatic bill pay, any major credit card", rows: [["1 year contract", "$45/mo"], ["6 month contract", "$50/mo"], ["3 month contract", "$55/mo"], ["1 month contract", "$60/mo"], ["Day pass", "$10"]] },
      { name: "Senior & discounts", note: "Seniors have their own rates", rows: [["Senior 1 year", "$30/mo"], ["Senior 6 month", "$35/mo"], ["Senior 3 month", "$40/mo"], ["Senior 1 month", "$45/mo"], ["Military, veteran or student", "$5 off monthly"]] }
    ],
    fine: "Canceling before the end of your agreement carries a termination fee ($99.95 in months 1–3, $69.95 in months 3–6, $39.95 in months 6–9, $0 in months 9–12). Renewals are at non-promo rates unless a promotion is active."
  },

  amenities: {
    eyebrow: "Equipment & facilities",
    title: "What's on the floor.",
    items: [
      "Open 24/7", "65 feet of indoor turf", "Treadmills", "Ellipticals", "Stair climbers", "Jacob's Ladder",
      "Stationary bikes", "Circuit training machines", "Hammer Strength", "Barbells & bumper plates", "Dumbbells to 120 lbs", "Battle ropes",
      "Group fitness studio", "T-RX bands", "Locker room & showers", "Tanning"
    ]
  },

  quotes: {
    eyebrow: "Testimonials",
    title: "What members say.",
    items: [
      ["I trained there today and absolutely loved it. I've been to a lot of gyms and I would say it is one of the best in NH. The owner is very welcoming, friendly and knowledge, refreshing these days.", "Nate Spear, Member"],
      ["I love this gym, also if you're looking for a change and need help this is your answer. I've been training with Dan for about 3 weeks already and I've already gone down one clothing size.", "Teresa Rock, Member"]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Day pass", "Membership", "Senior membership", "Personal training", "Tanning", "A tour"],
    submit: "Send"
  },

  contact: {
    address: "66 Pleasant Street, Claremont, NH 03743",
    phone: "(603) 287-8468",
    email: "realsteelfitnessnh@yahoo.com",
    hours: ["Open 24/7", "Staffed hours: 11am – 5pm Monday through Friday"]
  },

  chat: {
    tip: "Hi! Ask me anything about Real Steel: prices, hours, training…",
    greeting: "Hi! I'm the Real Steel Fitness assistant. Ask me about memberships, day passes, hours, personal training or tanning.",
    suggestions: ["How much is a membership?", "Are you really open 24/7?", "Is there a senior rate?", "How much is a day pass?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Tim get back to you directly.",
    done: "Got it, {first}! I've passed this to Tim, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "month to month"],
        a: "Month-to-month memberships (automatic bill pay, any major credit card):\n• 1 year contract: $45/month\n• 6 month contract: $50/month\n• 3 month contract: $55/month\n• 1 month contract: $60/month\n\nPaying in full by cash or check is the best deal: $450 for a year, $270 for 6 months, $150 for 3 months. A day pass is $10.",
        follow: "Is there a senior rate?" },
      { topic: "Paid in full", weight: 3, keys: ["paid in full", "pay in full", "upfront", "up front", "cash", "check", "best deal", "cheapest", "yearly", "annual"],
        a: "Paid-in-full memberships (cash or check, full amount up front) are the best deals: $450 for 1 year, $270 for 6 months, $150 for 3 months." },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "visiting", "guest", "try it", "trial"],
        a: "A day pass is $10." },
      { topic: "Hours", weight: 3, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "late night", "early morning", "what time", "staffed", "front desk"],
        a: "Real Steel is open 24/7. Staffed hours are 11am to 5pm, Monday through Friday." },
      { topic: "Senior rates", weight: 3, keys: ["senior", "seniors", "older", "retired", "65"],
        a: "Yes, seniors have their own monthly rates:\n• 1 year contract: $30/month\n• 6 month contract: $35/month\n• 3 month contract: $40/month\n• 1 month contract: $45/month" },
      { topic: "Discounts", weight: 3, keys: ["student", "discount", "military", "veteran", "deal"],
        a: "Military and veterans get $5 off any monthly package, and students get $5 off any monthly package." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "ryan", "training", "weight loss", "coach"],
        a: "All of our trainers are certified. Ryan Hodgman, who grew up in Claremont and is ISSA certified, specializes in weight loss and management, body shaping and strength training. Training prices aren't posted, so I'll have Tim reach out. What's your name?",
        capture: true },
      { topic: "Tanning", weight: 3, keys: ["tanning", "tan", "tanning bed", "bronze"],
        a: "Our 12-minute mega-bed has 48 body lamps, 4 shoulder lamps and 4 face lamps. Tanning only: 1 visit is $10, 5 visits are $45 and 10 visits are $75. Monthly and annual packages are also available." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machines", "weights", "dumbbell", "treadmill", "cardio", "turf", "hammer strength", "barbell", "free weight", "battle rope"],
        a: "Upstairs: treadmills, ellipticals, stair climbers, Jacob's Ladder, stationary bikes and circuit machines, next to 65 feet of indoor turf. Downstairs: 2,300 square feet of free weights and Hammer Strength, barbells and bumper plates, dumbbells up to 120 lbs, battle ropes, plus the group fitness studio." },
      { topic: "Facilities", weight: 2, keys: ["locker", "shower", "studio", "yoga", "group fitness", "classes"],
        a: "There's a locker room with showers, and a group fitness studio with yoga mats and blocks, T-RX bands and step benches." },
      { topic: "Cancellation", weight: 3, keys: ["cancel", "cancellation", "terminate", "termination", "contract", "renew", "fee"],
        a: "If you cancel before the end of your agreement there's a termination fee: $99.95 in months 1–3, $69.95 in months 3–6, $39.95 in months 6–9, and $0 in months 9–12. Renewals are at non-promo rates unless a promotion is active." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around"],
        a: "We'd love to show you around! Tell us when works and Tim will get back to you. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "pleasant street", "claremont", "phone", "call"],
        a: "We're at 66 Pleasant Street, Claremont, NH 03743. Call us at (603) 287-8468." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Melissa Grant", "Website chat · Membership", "Joined"], ["Jordan Pierce", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Real Steel Fitness! {asked}\n\nWe're open 24/7 (staffed 11am–5pm Monday through Friday), memberships start at $45/month, and a day pass is $10 if you'd like to try us first. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nReal Steel Fitness\n(603) 287-8468"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here are our membership rates.”"],
      ["Day 3", "“Want a look around first? A day pass is just $10.”"],
      ["Day 7", "“Open 24/7 from $45/month. Want us to get you set up?”"]
    ],
    report: [["30", "new enquiries"], ["12", "came in for a visit"], ["7", "new members"], ["$345", "in new monthly dues (5 at $45, 2 at $60)"]],
    cta: {
      title: "Want this running at Real Steel?",
      text: "Right now the home page lists “11am – 5pm Mon-Fri” under Hours, while the same page says “Open 24/7”, so a late-night visitor has to guess. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
