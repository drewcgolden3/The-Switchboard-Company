/* Determined Fitness, 668 Dutchess Turnpike, Poughkeepsie NY 12603.
   Facts come from determinedfitness.com (/memberships, /personal-training, /gym-perks,
   /cafe, /our-facility, /contact) and join.determinedfitness.com, checked 2026-12-21.
   Day passes and a class schedule are not published. Photos and logo are the club's own.
   Don't add claims beyond those sources. */
window.CLUB = {
  slug: "determined-fitness-poughkeepsie",
  name: "Determined Fitness",
  shortName: "Determined Fitness",
  monogram: "DF",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Determined Fitness team",
  website: "determinedfitness.com",

  colors: {
    ink: "#0e0f12",
    "ink-2": "#45474e",
    "ink-3": "#70727a",
    paper: "#f4f3f1",
    soft: "#e8e6e2",
    line: "#d5d2cc",
    accent: "#d8141c",
    "accent-ink": "#ffffff",
    blue: "#0071cd",
    night: "#0e0f12"
  },
  fonts: { heading: "Zilla Slab", body: "Archivo", headingWeight: 700, headingTrack: "0", headingCase: "uppercase" },

  nav: [["The floor", "#services"], ["About", "#about"], ["Rates & café", "#pricing"], ["Perks", "#amenities"], ["Visit", "#book"]],

  hero: {
    eyebrow: "668 Dutchess Turnpike, Poughkeepsie",
    title: "No labels. Just determined.",
    sub: "Free weights, Hammer Strength and Life Fitness machines, cardio and personal training. All levels and all ages.",
    image: "img/hero.jpg",
    alt: "A member facing the squat racks and the Determined graffiti wall",
    position: "50% 40%",
    cta: "Book a tour",
    secondary: ["See memberships", "#pricing"],
    meta: "Mon–Fri 5am–10pm · Sat–Sun 7am–7pm"
  },

  offer: {
    label: "Not sure where to start?",
    title: "Get a free needs assessment",
    sub: "Sit down with our staff or a personal trainer about what you want to work on.",
    cta: "Ask for one"
  },

  services: {
    eyebrow: "The floor",
    title: "Room to lift, pull and run",
    sub: "Whether you want to bulk up, get toned or climb the stairs without getting winded.",
    items: [
      { title: "Free weights", text: "A well-stocked weight area with Icarian and Hammer Strength plate-loaded equipment.", meta: "Gym membership" },
      { title: "Machines", text: "Life Fitness selectorized strength equipment, plus circuit and cable machines.", meta: "All memberships" },
      { title: "Cardio", text: "A variety of Life Fitness and Stairmaster cardio pieces.", meta: "All memberships" },
      { title: "Personal training", text: "Half-hour, one-hour and small group sessions with flexible scheduling.", meta: "From $35 a session" }
    ],
    gallery: [
      ["img/floor.jpg", "The free weight floor with benches, plate trees and red posts"],
      ["img/mural.jpg", "Plate-loaded machines in front of the warrior mural"],
      ["img/rowers.jpg", "A row of orange rowing machines"],
      ["img/cardio.jpg", "Treadmills and bikes on the cardio floor"],
      ["img/legpress.jpg", "A member on the leg press"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "About the gym",
    title: "A second home for a lot of our members",
    image: "img/platform.jpg",
    alt: "Squat racks and a lifting platform with the Determined Fitness logo",
    paragraphs: [
      "We encourage all levels of fitness and training styles. Our members are a widely diverse group: younger or older, male or female, what they have in common is the determination to be the best possible version of themselves.",
      "Gyms can be intimidating places. We work to keep this one comfortable and free of judgment, with a friendly family environment from the moment you walk in."
    ],
    chips: ["All fitness levels", "All ages", "Family environment"]
  },

  pricing: {
    eyebrow: "Rates",
    title: "No hidden costs",
    sub: "Dues are billed every two weeks. Bank draft (EFT) is $2 cheaper than a credit or debit card.",
    groups: [
      { name: "Fitness", note: "Cardio, circuit and cable machines, limited selection of weights", rows: [["Every two weeks", "$7.49"], ["Paying by card", "$9.49"], ["Due at sign-up", "$56.49"], ["Commitment", "1 year"]] },
      { name: "FitPlus", note: "Fitness, plus unlimited tanning and hydromassage", rows: [["Every two weeks", "$14.99"], ["Paying by card", "$16.99"], ["Due at sign-up", "$63.99"], ["Commitment", "None"]] },
      { name: "Gym", note: "All-inclusive: cardio, circuit, free weights, tanning and hydromassage", rows: [["Every two weeks", "$24.99"], ["Paying by card", "$26.99"], ["Due at sign-up", "$73.99"], ["Commitment", "None"]] },
      { name: "Half hour", note: "Price per session", rows: [["Once a week", "$40"], ["Twice a week", "$39"], ["3 times a week", "$37"], ["4 times a week", "$35"]] },
      { name: "One hour", note: "Price per session", rows: [["Once a week", "$70"], ["Twice a week", "$68"], ["3 times a week", "$65"], ["4 times a week", "$60"]] },
      { name: "Small group", note: "Price per person, per session", rows: [["Once a week", "$40"], ["Twice a week", "$39"], ["3 times a week", "$37"], ["4 times a week", "$35"]] },
      { name: "Protein shake & snack bar", note: "Smoothies: strawberry, strawberry banana, strawberry mango, four berry or blueberry. Shakes include chocolate, vanilla peanut butter, red velvet, Oreo cookies & cream and piña colada.", rows: [["Hot coffee, 12 / 16 oz", "$1.59 / $1.79"], ["Iced coffee, 12 / 16 oz", "$2.49 / $2.99"], ["Frappé, 12 / 16 oz", "$2.39 / $2.79"], ["Latte, 12 / 16 oz", "$2.99 / $3.59"], ["Smoothie", "$5.00"], ["Smoothie with protein", "$7.00"], ["Shake", "$5.00"], ["Fruit add-on", "$2.00"], ["Creatine add-on", "$1.00"]] }
    ],
    fine: "Memberships: due at sign-up is your first dues plus a one-time $49 enrollment fee. A $49 annual fee is billed two months after sign-up. The Fitness membership has a $50 cancellation fee if the year isn't completed."
  },

  amenities: {
    eyebrow: "Gym perks",
    title: "After the last set",
    sub: "Tanning, hydromassage and guest privileges come with FitPlus.",
    items: ["Tanning beds, kept clean and ready", "Hydromassage beds, about 10 minutes, with touch-screen speed and pressure", "Guest privileges for FitPlus members, so you can bring a friend", "Protein shakes, smoothies, coffee and energy drinks", "Free needs assessment with staff or a personal trainer"]
  },

  quotes: null,

  book: {
    eyebrow: "Visit",
    title: "Come see the gym.",
    sub: "Tell us what you're interested in and the team will get back to you.",
    formTitle: "Book a tour",
    interests: ["A tour", "Gym Membership", "FitPlus Membership", "Fitness Membership", "Personal training", "Free needs assessment", "Just keeping in touch"],
    submit: "Request my tour"
  },

  contact: {
    address: "668 Dutchess Turnpike, Poughkeepsie, NY 12603",
    phone: "(845) 485-8555",
    email: "determinedfitness@aol.com",
    hours: ["Mon–Fri 5am–10pm", "Sat–Sun 7am–7pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Determined Fitness: memberships, training, hours…",
    greeting: "Hi! I'm the Determined Fitness assistant. Ask me about memberships, personal training, hours, or booking a tour.",
    suggestions: ["How much is a membership?", "What are your hours?", "Is there a commitment?", "How much is personal training?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Determined Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Determined Fitness team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "see the gym", "show me around", "visit"],
        a: "We'd love to show you around. Tell us a bit about you and we'll set up your tour. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "weekend", "saturday", "sunday"],
        a: "We're open Monday to Friday 5am–10pm, and Saturday and Sunday 7am–7pm." },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans"],
        a: "Biweekly, with EFT (bank draft) on file:\n• Fitness: $7.49 (1-year commitment)\n• FitPlus: $14.99 (no commitment)\n• Gym, all-inclusive: $24.99 (no commitment)\n\nPaying by credit or debit is $2 more. There's a one-time $49 enrollment fee and a $49 annual fee billed two months after sign-up. You can join online at join.determinedfitness.com.",
        follow: "Can I book a tour?" },
      { topic: "Commitment & cancelling", weight: 3, keys: ["contract", "commitment", "cancel", "cancellation", "lock in", "locked in"],
        a: "FitPlus and Gym memberships have no commitment. The Fitness membership is a 1-year commitment, with a $50 cancellation fee if the year isn't completed." },
      { topic: "What's included", weight: 3, keys: ["included", "include", "difference", "fitplus", "fit plus", "free weights", "all inclusive", "all-inclusive"],
        a: "• Fitness: cardio, circuit and cable machines and a limited selection of weights\n• FitPlus: Fitness plus unlimited tanning and hydromassage\n• Gym: all-inclusive cardio, circuit, a large selection of free weights, tanning and hydromassage" },
      { topic: "Tanning & hydromassage", weight: 3, keys: ["tanning", "tanning bed", "hydromassage", "massage"],
        a: "Unlimited tanning and hydromassage come with the FitPlus and Gym memberships. Hydromassage sessions are generally 10 minutes." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "coach", "session"],
        a: "• 30-minute session: $40 once a week, down to $35 at 4x a week\n• 1-hour session: $70 once a week, down to $60 at 4x a week\n• Small group: $40 per person once a week, down to $35 at 4x a week\n\nWant a trainer to get in touch? What's your name?",
        capture: true },
      { topic: "Needs assessment", weight: 3, keys: ["assessment", "beginner", "new to the gym", "getting started", "never been"],
        a: "All levels are welcome, and you can sign up for a free needs assessment with our staff or personal trainers. What's your name?",
        capture: true },
      { topic: "Equipment", weight: 3, keys: ["equipment", "machines", "cardio", "weights", "hammer strength", "stairmaster", "life fitness", "squat"],
        a: "Life Fitness selectorized strength machines, Life Fitness and Stairmaster cardio, and a weight area with Icarian and Hammer Strength plate-loaded equipment." },
      { topic: "Cafe", weight: 3, keys: ["cafe", "café", "smoothie", "shake", "coffee", "protein", "snack"],
        a: "There's a protein shake and snack bar with coffee, energy drinks, smoothies and shakes. Smoothies are $5, or $7 with protein." },
      { topic: "Guests & day passes", weight: 3, keys: ["guest", "friend", "bring someone", "day pass", "daypass", "drop in", "drop-in"],
        a: "FitPlus members get guest privileges. For day passes, I'll have the team confirm the options with you. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "dutchess"],
        a: "We're at 668 Dutchess Turnpike, Poughkeepsie, NY 12603. Phone: (845) 485-8555." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Dana Whitfield", "Website form · A tour", "Booked"], ["Marcus Lowell", "Website chat · Gym Membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Determined Fitness! {asked}\n\nWe're at 668 Dutchess Turnpike, open Monday to Friday 5am–10pm and weekends 7am–7pm. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nDetermined Fitness\n(845) 485-8555"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our three memberships compare.”"],
      ["Day 3", "“Want to see the gym first, {first}? Pick a time for a tour.”"],
      ["Day 7", "“Not sure where to start? Sign up for a free needs assessment.”"]
    ],
    report: [["38", "new enquiries"], ["17", "came in for a tour"], ["9", "new members"], ["$225", "in new biweekly dues (9 × Gym)"]],
    cta: {
      title: "Want this running at Determined Fitness?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
