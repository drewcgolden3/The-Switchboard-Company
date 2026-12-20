/* Pure Focus Sports Club, 2055 NJ-88, Brick Township, NJ 08724. Owner: Kent Bierly.
   Facts come only from pfsportsclub.com (Wix), checked 2026-12-19: home page,
   /bodybuilding-and-physique, /strength-and-powerlifting, /adult-fitness-and-health,
   /teen-and-youth-fitness, /for-fitness-professionals.
   Not published: day passes, sign-up fees, contracts, cancellation, training prices,
   classes, teen age limits. The chat hands those to a person. The site also has a
   past powerlifting meet flyer (Nov 1); it is left out on purpose.
   Hero photo and logo are the club's own. */
window.CLUB = {
  slug: "pure-focus-brick-nj",
  name: "Pure Focus Sports Club",
  shortName: "Pure Focus",
  monogram: "PF",
  logo: "img/logo.png",
  contactPerson: "the Pure Focus team",
  website: "pfsportsclub.com",

  colors: {
    ink: "#111114",
    "ink-2": "#45454d",
    "ink-3": "#8b8b93",
    paper: "#f8f8f8",
    soft: "#ececee",
    line: "#dcdce0",
    accent: "#17378c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Poppins", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Brick Township · 24/7 member access · Family owned",
    title: "The only real gym around.",
    sub: "Family owned and local for 25+ years. $40 a month memberships with 24/7 access.",
    image: "img/hero.jpg",
    alt: "The Pure Focus storefront in Brick, with a sign reading The Only Real Gym Around",
    position: "50% 40%",
    cta: "Get a free workout",
    secondary: ["Ask a question", "#chat"],
    meta: "2055 NJ-88, Brick Township · (732) 840-5393"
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
    formTitle: "Get a free workout"
  },

  book: {
    eyebrow: "Free workout",
    title: "Come train once on us.",
    sub: "Tell us what you're training for. Not ready yet? Pick \"Just keeping in touch\".",
    formTitle: "Get a free workout",
    interests: ["A free workout", "$40/month membership", "Personal training", "Powerlifting coaching", "Bodybuilding or physique prep", "Teen training", "Training my own clients here", "Just keeping in touch"],
    submit: "Request my free workout"
  },

  contact: {
    address: "2055 NJ-88, Brick Township, NJ 08724",
    phone: "(732) 840-5393",
    hours: ["Members: 24/7", "Walk-ins and visitors Mon–Fri 8am–8pm", "Walk-ins and visitors Sat–Sun 8am–4pm"]
  },

  chat: {
    tip: "Hi! Ask me about Pure Focus: the free workout, membership, training, hours…",
    greeting: "Hi! I'm the Pure Focus Sports Club assistant. Ask me about the free workout, membership, 24/7 access or training.",
    suggestions: ["Can I get a free workout?", "How much is membership?", "Are you open 24/7?", "Do you coach powerlifting?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Pure Focus team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Pure Focus team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free workout", weight: 3, keys: ["free workout", "free trial", "trial", "try the gym", "try it", "tour", "come by", "stop by", "check it out", "visit the gym", "free session", "first workout"],
        a: "Yes, your first workout can be on us. I'll have the team set it up. What's your name?",
        capture: true },
      { topic: "Not ready to join", weight: 3, keys: ["not ready", "just looking", "thinking about it", "keep in touch", "stay in touch", "send me info", "send info", "more info", "information", "maybe later", "not sure yet"],
        a: "No pressure. I can pass your details along so you have the info when you're ready. What's your name?",
        capture: true },
      { topic: "24/7 access", weight: 3, keys: ["24 hour", "24-hour", "24/7", "24 7", "open 24", "all night", "overnight", "late night", "early morning", "after hours"],
        a: "Members have 24/7 access. Walk-ins and visitors can come in Mon–Fri 8am–8pm and Sat–Sun 8am–4pm." },
      { topic: "Visitor hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "walk in", "walk-in", "front desk", "weekend", "saturday", "sunday"],
        a: "For walk-ins and visitors: Mon–Fri 8am–8pm and Sat–Sun 8am–4pm. Members can train 24/7." },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans"],
        a: "Memberships are $40 a month with 24/7 access. You can also call (732) 840-5393 for a free workout first.",
        follow: "Can I get a free workout?" },
      { topic: "Fees, contracts & passes", weight: 3, keys: ["contract", "commitment", "cancel", "cancellation", "sign-up fee", "signup fee", "joining fee", "initiation", "day pass", "daypass", "drop in", "drop-in", "discount", "student rate", "family plan", "gift"],
        a: "I don't have that detail, so I'd rather have the team answer it properly. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach", "lose weight", "weight loss", "endurance", "get in shape", "beginner"],
        a: "Certified trainers build a plan around your goals, whether that's losing weight, building strength, improving endurance or just living healthier. All ages and fitness levels are welcome. I'll have someone follow up about training. What's your name?",
        capture: true },
      { topic: "Powerlifting", weight: 3, keys: ["powerlifting", "power lifting", "powerlift", "strength training", "squat", "bench press", "deadlift", "joey"],
        a: "Yes. Joey Bierly, a record-holding, multi-state champion and nationally qualified powerlifter, is on site. Coaching is for everyone from complete beginners to seasoned lifters." },
      { topic: "Bodybuilding & physique", weight: 3, keys: ["bodybuilding", "bodybuilder", "physique", "posing", "competition prep", "contest", "natural show", "anbf", "kent"],
        a: "Owner Kent Bierly is a natural bodybuilding champion with a career spanning six decades, and President of the American Natural Bodybuilding Federation. There's competition prep and posing classes for men and women." },
      { topic: "Teen training", weight: 3, keys: ["teen", "youth", "kids", "child", "my son", "my daughter", "high school", "athlete", "how old", "age limit"],
        a: "There's a teen and youth program covering speed, agility, strength and coordination, plus sport-specific training. For age requirements and pricing, I'll have the team reach out. What's your name?",
        capture: true },
      { topic: "For trainers", weight: 3, keys: ["i am a trainer", "i'm a trainer", "my clients", "own clients", "work here", "job", "hiring", "fitness professional"],
        a: "Certified personal trainers can work with their own clients here, with customizable arrangements. What's your name, so the team can follow up?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "located", "direction", "route 88", "rt 88", "brick", "phone number", "call you"],
        a: "We're at 2055 NJ-88, Brick Township, NJ 08724. Phone (732) 840-5393." }
    ]
  },

  bts: {
    sampleTopic: "Free workout",
    recentLeads: [["Dana Whitfield", "Website form · Free workout", "Booked"], ["Marcus Lowell", "Website chat · Membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Your free workout at Pure Focus, {first}",
      body: "Hi {first},\n\nThanks for reaching out to Pure Focus Sports Club! {asked}\n\nWe're at 2055 NJ-88 in Brick. Visitors can come in Mon–Fri 8am–8pm and Sat–Sun 8am–4pm. Reply with a day and time that works for your free workout.\n\nSee you soon,\nPure Focus Sports Club\n(732) 840-5393"
    },
    followups: [
      ["Day 1", "“Ready for that free workout, {first}? Pick a day that works.”"],
      ["Day 3", "“Memberships are $40 a month with 24/7 access, {first}. Any questions?”"],
      ["Day 7", "“What are you training for, {first}? We can point you to the right coach.”"]
    ],
    report: [["38", "new enquiries"], ["17", "came in for a workout"], ["9", "new members"], ["$360", "in new monthly dues (9 × $40)"]],
    cta: {
      title: "Want this running at Pure Focus?",
      text: "Switchboard answers questions in seconds, captures each lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
