/* Forum Fitness Club, 21-29 West 25th Street, Bayonne NJ 07002.
   Facts come from the club's page on livewellthynow.com/forum-fitness-club/
   (a page on Kathleen Pacifico's LiveWELLthyNow site), checked 2026-12-16:
   since 1982, 8 renovations, facilities list, group fitness, hybrid app with
   Les Mills On-Demand, basketball, redevelopment into a ten-story mixed-use
   project with a 12,500 sq ft Community Recreation Center. Prices, hours and
   the class timetable are NOT published, so none are shown here.
   Pitch angles: every "BECOME A MEMBER" button opens a Jotform
   (membership-savings-leads) that asks gender, birthdate and three lists of
   interests; the page's other CTA is "Schedule Your 1-1 Discovery Session"
   (Kathleen's coaching). Photos are the club's own (promo GIF frames, page
   photos). Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "forum-fitness-nj",
  name: "Forum Fitness Club",
  shortName: "Forum",
  monogram: "FFC",
  logoName: true,
  contactPerson: "the Forum team",
  website: "livewellthynow.com/forum-fitness-club",

  colors: {
    ink: "#0e2347",
    "ink-2": "#44506a",
    "ink-3": "#8590a5",
    paper: "#f6f7f9",
    soft: "#e9edf3",
    line: "#d8dee8",
    accent: "#e8651e",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["The club", "#services"], ["Amenities", "#amenities"], ["Our story", "#about"], ["Book a tour", "#book"]],

  hero: {
    eyebrow: "Bayonne, NJ · Serving the community since 1982",
    title: "Not a chain. A link in the community.",
    sub: "Forum Fitness has been Bayonne's home base for 44 years: strength floor, live group classes, basketball, sauna and steam. Come see it. Tours take a couple of minutes to book.",
    image: "img/hero.jpg",
    alt: "A group strength class at Forum Fitness Club",
    position: "50% 45%",
    cta: "Book a tour",
    secondary: ["Quick question? Ask us", "#book"],
    meta: "21-29 West 25th Street, Bayonne · Text 973-943-9315"
  },

  offer: {
    label: "Start here",
    title: "A tour, then you decide.",
    sub: "No long application. Leave your name and number, pick a time to walk the club, and we'll take it from there.",
    cta: "Book a tour"
  },

  services: {
    eyebrow: "Forum Fitness Club",
    title: "Everything the club does, in one place.",
    sub: "A modern, thoughtfully designed club that has been renovated eight times and never lost its neighborhood feel.",
    items: [
      { title: "Strength & cardio", text: "Cardio machines with personal TVs, free weights and strength conditioning areas, plus stretching and core zones featuring Technogym equipment.", meta: "Technogym" },
      { title: "Live group fitness", text: "HIIT, strength, cycle, yoga, dance and more, led by expert instructors in a supportive community.", meta: "Instructor-led" },
      { title: "Basketball", text: "A basketball court for pickup games, clinics, skill practice and casual play.", meta: "Pickup & clinics" },
      { title: "Hybrid fitness app", text: "Train at the club, at home or on the go, with classes, coaching and Les Mills On-Demand in your pocket.", meta: "Les Mills On-Demand" }
    ],
    gallery: [
      ["img/floor.jpg", "Members training on the Forum Fitness strength floor"],
      ["img/club.jpg", "The cardio floor at Forum Fitness Club"],
      ["img/boxing.jpg", "A member working the heavy bag"],
      ["img/app.jpg", "The Forum Fitness app on a phone"],
      ["img/hero.jpg", "A group strength class at Forum Fitness Club"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Our story",
    title: "44 years, and the next chapter.",
    paragraphs: [
      "Since 1982, through 8 renovations, Forum Fitness has been a place where generations trained together, friendships were forged and real lives were shaped.",
      "The property is being redeveloped into a ten-story mixed-use project that includes a 12,500 sq. ft. Community Recreation Center, to carry the club's mission forward for generations."
    ],
    chips: ["Since 1982", "8 renovations", "Community Recreation Center"],
    image: "img/club.jpg",
    alt: "Inside Forum Fitness Club"
  },

  pricing: null,

  amenities: {
    eyebrow: "At the club",
    title: "Train, play, recover.",
    items: [
      "Cardio with personal TVs", "Free weights", "Strength conditioning areas", "Technogym stretching & core zone",
      "Basketball court", "Sauna", "Steam rooms", "nRg Juice Bar", "Live group classes", "Hybrid fitness app",
      "Les Mills On-Demand", "Hybrid coaching"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Book a tour",
    title: "See the club. Skip the paperwork.",
    sub: "Three quick fields and a time that works. A real person confirms your tour. That's the whole first step.",
    formTitle: "Book a tour",
    interests: ["A tour", "Membership options", "Group classes", "Basketball", "Hybrid app", "Something else"],
    submit: "Request my tour"
  },

  contact: {
    address: "21-29 West 25th Street, Bayonne, NJ 07002",
    phone: "973-943-9315 (text)",
    email: "kathleen@livewellthynow.com",
    hours: ["Text 973-943-9315", "Hours and pricing: ask us"]
  },

  chat: {
    tip: "Hi! Ask me anything about Forum: classes, basketball, booking a tour…",
    greeting: "Hi! I'm the Forum Fitness Club assistant. Ask me about the club, classes, basketball or booking a tour.",
    suggestions: ["Can I book a tour?", "What classes do you have?", "Do you have a basketball court?", "Is there an app?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Forum team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Forum team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the club", "see the gym", "show me around", "visit"],
        a: "We'd love to show you around! Tell us what day works and we'll set up a tour. No application needed. What's your name?",
        capture: true },
      { topic: "Membership", weight: 2, keys: ["membership", "join", "member", "sign up", "become a member", "how much", "price", "cost", "rates", "monthly"],
        a: "Membership pricing isn't posted online, so I'd rather not guess. The easiest next step is a tour, where we can go over options with you. What's your name?",
        capture: true },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "group fitness", "group class", "hiit", "cycle", "yoga", "dance", "spin"],
        a: "Live group classes are led by expert instructors and include HIIT, strength, cycle, yoga, dance and more. For this week's timetable, I'll have the team reach out. What's your name?",
        capture: true },
      { topic: "Basketball", weight: 3, keys: ["basketball", "hoops", "pickup", "court", "clinic"],
        a: "Yes, we have a basketball court for pickup games, skill practice, clinics and casual play." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "weights", "free weights", "cardio", "treadmill", "technogym", "machines", "strength", "stretching"],
        a: "The floor has cardio machines with personal TVs, free weights and strength conditioning areas, and stretching and core zones featuring Technogym equipment." },
      { topic: "Sauna and steam", weight: 3, keys: ["sauna", "steam", "relax", "recovery"],
        a: "Yes, there are sauna and steam rooms for relaxation." },
      { topic: "Juice bar", weight: 3, keys: ["juice", "smoothie", "juice bar", "nrg", "refuel"],
        a: "The nRg Juice Bar is there to help you refuel and recharge after a workout." },
      { topic: "Hybrid app", weight: 3, keys: ["app", "online", "at home", "les mills", "on demand", "on-demand", "hybrid", "remote", "travel"],
        a: "Yes. The hybrid approach lets you train in the club, at home or on the go, with classes and coaching in the app plus Les Mills On-Demand." },
      { topic: "History and redevelopment", weight: 3, keys: ["history", "since 1982", "how long", "legacy", "redevelopment", "recreation center", "community center", "renovation", "new building"],
        a: "Forum Fitness has served the Bayonne community since 1982 and has been through 8 renovations. The property is being redeveloped into a ten-story mixed-use project featuring a 12,500 sq. ft. Community Recreation Center." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "when are you open"],
        a: "I don't have the hours posted here, so I'll have the team confirm for you. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "bayonne", "west 25th", "parking"],
        a: "We're at 21-29 West 25th Street in Bayonne, NJ 07002. You can text us at 973-943-9315." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Dana Whitfield", "Website form · Tour", "Joined"], ["Marcus Reyes", "Website chat · Group classes", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Forum Fitness Club! {asked}\n\nThe best next step is a quick tour. Just reply with a day and time that works and we'll walk you through the club. No application needed.\n\nSee you soon,\nForum Fitness Club\n21-29 West 25th Street, Bayonne"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Pick a time and we'll show you around.”"],
      ["Day 3", "“Curious about classes or the court? A tour covers it all in a few minutes.”"],
      ["Day 7", "“We'd love to see you at Forum. Want us to save you a tour slot?”"]
    ],
    report: [["38", "new enquiries"], ["17", "booked a tour"], ["10", "came in and joined"], ["26", "answered after hours by chat"]],
    cta: {
      title: "Want this running at Forum?",
      text: "Right now, every “BECOME A MEMBER” button opens a form that asks for gender, birthdate and three lists of interests, and the page's other button reads “Schedule Your 1-1 Discovery Session”. Switchboard puts tour booking up front, answers questions in seconds day or night, and follows up until they walk in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
