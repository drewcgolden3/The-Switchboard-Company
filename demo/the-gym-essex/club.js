/* The Gym at Essex, 239 Western Ave, Essex MA 01929. Key-fob access gym,
   open 4am-10:30pm every day. info@gymessex.com, (978) 890-7450.
   Owner not named anywhere public (Google reviews mention a "new owner"),
   so alerts go to "the Gym team".
   Facts come from gymessex.com (Squarespace: Home, Memberships, FAQ), the
   GymMaster sign-up portal embedded on /memberships
   (thegymatessex.gymmasteronline.com/portal/signup) and their Google
   Business Profile (4.8, 15 reviews), checked 2026-11-30.
   No Facebook or Instagram linked from the site.
   Photos are frames from the club's own hero video on gymessex.com
   (video.squarespace-cdn.com/.../806351e4-...). The logo is their own
   (IMG_2415.png on the site). The share image IMG_2741.jpeg shows a
   different-looking room, so it isn't used.
   Pitch angles: the site's only ways to ask anything are an email address
   and a phone number (the one form is a newsletter sign-up); the FAQ says
   new members can only sign up online, but the sign-up portal offers just
   the individual monthly and annual plans, not the family plan the home
   page advertises. Not published: classes, personal training, day passes,
   staffed hours. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "the-gym-essex",
  name: "The Gym at Essex",
  shortName: "The Gym",
  monogram: "TG",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the Gym team",
  website: "gymessex.com",

  colors: {
    ink: "#111111",
    "ink-2": "#4a4a4a",
    "ink-3": "#8a8a8a",
    paper: "#f6f6f4",
    soft: "#ebebe8",
    line: "#dcdcd8",
    accent: "#111111",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Reviews", "#quotes"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Essex, MA · 4.8 on Google",
    title: "A gym dedicated to serving the community.",
    sub: "A modern, key fob–access fitness center with cardio machines, free weights and strength machines. Open 4am to 10:30pm, seven days a week, for $40 a month.",
    image: "img/hero.jpg",
    alt: "The row of treadmills at The Gym at Essex",
    position: "50% 60%",
    cta: "Join the gym",
    secondary: ["See memberships", "#pricing"],
    meta: "239 Western Ave, Essex · No sign-up, annual or maintenance fees"
  },

  offer: null,

  services: {
    eyebrow: "The Gym at Essex",
    title: "Clean, accessible and welcoming.",
    sub: "Whether you're getting in a quick workout, building muscle or improving your overall fitness, everything you need is on one floor.",
    items: [
      { title: "Cardio", text: "A full row of treadmills, plus ellipticals, arc trainers and a stair climber.", meta: "Treadmills to stair climber" },
      { title: "Free weights", text: "Full dumbbell racks, Olympic benches, squat racks and a Smith machine.", meta: "Benches & racks" },
      { title: "Strength machines", text: "Selectorized and cable machines for every muscle group.", meta: "Machines & cables" },
      { title: "Key fob access", text: "Your fob gets you in any time from 4:00am to 10:30pm, Monday through Sunday.", meta: "7 days a week" }
    ],
    gallery: [
      ["img/dumbbells.jpg", "Dumbbell racks"],
      ["img/cardio.jpg", "Ellipticals and the stair climber"],
      ["img/racks.jpg", "Squat racks and the Smith machine"],
      ["img/cables.jpg", "The cable station"],
      ["img/machines.jpg", "Strength machines"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "How it works",
    title: "Sign up online. Get your fob. Train.",
    paragraphs: [
      "New members sign up online through the Memberships page. After signing up, you'll get instructions on how to pick up your key fob.",
      "From then on, the gym is yours from 4:00am to 10:30pm, every day of the week. Lose your fob? We'll deactivate it and set you up with a new one."
    ],
    chips: ["Online sign-up", "Key fob access", "4am–10:30pm daily"],
    image: "img/bench.jpg",
    alt: "Olympic benches at The Gym at Essex"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Just your monthly dues.",
    sub: "No sign-up fee, no annual fee, no maintenance fee.",
    groups: [
      { name: "Monthly", note: "No commitment", rows: [["Individual", "$40/mo"], ["Family", "$40 + $30/mo per additional member"]] },
      { name: "Yearly", note: "Billed annually", rows: [["Individual", "$400/yr"], ["Family", "$400 + $340/yr per additional member"]] }
    ],
    fine: "Rates apply to new members and returning members without an active membership. No-commitment memberships can be cancelled any time, 7 days before your billing date."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything you need.",
    items: [
      "Open 4am–10:30pm daily", "Key fob access", "Treadmills", "Ellipticals & arc trainers",
      "Stair climber", "Dumbbells", "Squat racks", "Olympic benches",
      "Cable machines", "Strength machines", "No sign-up fees", "Family plans"
    ]
  },

  quotes: {
    eyebrow: "4.8 on Google · 15 reviews",
    title: "What members say.",
    items: [
      ["The gym has everything you need equipment wise got cardio, free weights, and machines for every muscle group. Definitely recommend joining!", "Luke G."],
      ["Owner runs a tight operation with all equipment working as expected. Definitely would recommend.", "Zach J."],
      ["Well equipped excellent private little location", "Spectrum Training"]
    ]
  },

  book: {
    eyebrow: "Get started",
    title: "Join The Gym at Essex.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Ask about joining",
    interests: ["Monthly membership", "Yearly membership", "Family plan", "A look around first", "Something else"],
    submit: "Send"
  },

  contact: {
    address: "239 Western Ave, Essex, MA 01929",
    phone: "(978) 890-7450",
    email: "info@gymessex.com",
    hours: ["Key fob access: Mon–Sun, 4:00am–10:30pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about The Gym: prices, hours, signing up…",
    greeting: "Hi! I'm The Gym at Essex assistant. Ask me about memberships, family plans, hours, key fobs or the equipment.",
    suggestions: ["How much is a membership?", "Do you have a family plan?", "What are your hours?", "How do I get in?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Gym team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Gym team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "member", "how much", "price", "cost", "monthly", "per month", "rate", "dues"],
        a: "Memberships are $40 a month with no commitment, or $400 a year billed annually. There's no sign-up fee, no annual fee and no maintenance fee, just your dues.",
        follow: "Do you have a family plan?" },
      { topic: "Family plan", weight: 3, keys: ["family", "spouse", "wife", "husband", "partner", "kids", "couple", "additional"],
        a: "Family plans are $40 a month for the first member and $30 for each additional member. Paying yearly, it's $400 plus $340 per additional member." },
      { topic: "Yearly membership", weight: 3, keys: ["year", "annual", "12 month", "twelve month"],
        a: "The yearly membership is $400, billed annually, with no sign-up fee. That works out to about $33 a month." },
      { topic: "Fees", weight: 2, keys: ["fee", "sign-up fee", "signup fee", "enrollment", "hidden", "maintenance"],
        a: "No sign-up fee, no annual fee and no maintenance fee. Just your monthly dues." },
      { topic: "Signing up", weight: 2, keys: ["sign up", "signup", "join", "register", "get started", "enroll"],
        a: "New members sign up online on our Memberships page. After signing up, you'll get instructions on how to pick up your key fob." },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "early", "late", "weekend", "sunday", "saturday", "4am", "morning"],
        a: "Members can get in with their key fob from 4:00am to 10:30pm, Monday through Sunday." },
      { topic: "Key fob", weight: 2, keys: ["fob", "get in", "access", "key", "entry", "lost"],
        a: "The gym is accessed with a key fob from 4:00am to 10:30pm, every day. If you lose or damage your fob, we'll deactivate it and replace it for $20, and if it's simply defective, the replacement is free." },
      { topic: "Cancelling", weight: 2, keys: ["cancel", "commitment", "contract", "quit", "stop"],
        a: "With the no-commitment monthly membership, you can cancel any time without penalty. Just cancel at least 7 days before your billing date for the following month." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "treadmill", "elliptical", "weights", "dumbbell", "rack", "bench", "squat", "machine", "cardio", "cable", "stair"],
        a: "We have a full range of equipment: treadmills, ellipticals, arc trainers and a stair climber for cardio, plus dumbbells, benches, squat racks, cable stations and strength machines for every muscle group." },
      { topic: "Tour", weight: 2, keys: ["tour", "look around", "come by", "stop by", "see the gym", "visit", "try it"],
        a: "Good idea to see it first! I'll pass this to the Gym team so they can get back to you about a time. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "western ave", "essex"],
        a: "We're at 239 Western Ave in Essex, MA." },
      { topic: "Contact", keys: ["phone", "email", "call", "contact", "reach"],
        a: "You can email us at info@gymessex.com or call (978) 890-7450." }
    ]
  },

  bts: {
    sampleTopic: "Family plan",
    recentLeads: [["Megan Callahan", "Website chat · Family plan", "Joined"], ["Tom Riordan", "Website form · Yearly membership", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in The Gym at Essex! {asked}\n\nMemberships are $40 a month with no commitment ($30 for each additional family member), and there are no sign-up, annual or maintenance fees. Members get in with their key fob from 4am to 10:30pm, every day.\n\nSee you soon,\nThe Gym at Essex\n(978) 890-7450"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Sign-up is online, and there's no sign-up fee.”"],
      ["Day 3", "“Training with family? Each extra member is just $30 a month.”"],
      ["Day 7", "“Open 4am to 10:30pm, $40 a month, cancel any time. Want us to get you set up?”"]
    ],
    report: [["28", "new enquiries"], ["11", "asked about family plans"], ["8", "new members"], ["$320", "in new monthly dues"]],
    cta: {
      title: "Want this running at The Gym?",
      text: "Right now, the only way to ask a question on your site is to email or call, and new members can only sign up online, but the sign-up page doesn't offer the family plan your home page advertises. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they join.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
