/* Eastpointe Health & Fitness, 2371 Highway 36, Atlantic Highlands NJ 07716.
   Facts from eastpointehealthandfitness.com, checked 2026-12-19: home, /gym/,
   /gym/membership/, /gym/amenities/, /gym/amenities/onsite-childcare/,
   /gym/group-fitness/, /gym/training/, /gym/faq/, /gym/staff/, /contact-us/.
   Integrated Healthcare is next door at 2373 Highway 36.
   Owner & Manager: Paul Mazzella. General Manager & Nutritionist: Kim Mazzella.
   The free pass length is not published, so none is stated. */
window.CLUB = {
  slug: "eastpointe-health-fitness-nj",
  name: "Eastpointe Health & Fitness",
  shortName: "Eastpointe",
  monogram: "EP",
  logo: "img/logo.jpg",
  logoName: true,
  contactPerson: "Paul",
  website: "eastpointehealthandfitness.com",

  colors: {
    ink: "#0c1f3a",
    "ink-2": "#44546e",
    "ink-3": "#8694aa",
    paper: "#f7f9fc",
    soft: "#e9eff7",
    line: "#d7e0ee",
    accent: "#0b5394",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [],

  hero: {
    eyebrow: "Atlantic Highlands, NJ",
    title: "Health and fitness under one roof.",
    sub: "Strength and cardio, group fitness, training, childcare and integrated healthcare on Route 36.",
    image: "img/hero.jpg",
    alt: "Squat racks, dumbbells and turf on the gym floor at Eastpointe Health & Fitness",
    position: "50% 50%",
    cta: "Get a free pass",
    secondary: ["See memberships", "#pricing"],
    meta: "2371 Highway 36, Atlantic Highlands · 732-872-6595"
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
    formTitle: "Get a free gym pass"
  },

  book: {
    eyebrow: "Free gym pass",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Get a free gym pass",
    interests: ["A free gym pass", "Membership", "Group fitness classes", "Personal training", "Free fitness consultation", "Childcare", "Integrated Healthcare"],
    submit: "Send my pass"
  },

  contact: {
    address: "2371 Highway 36, Atlantic Highlands, NJ 07716",
    phone: "732-872-6595",
    email: "info@EastpointeHealthandFitness.com",
    hours: ["Mon–Thu 5am–10pm", "Fri 5am–8pm", "Sat 7am–7pm", "Sun 7am–5pm"]
  },

  chat: {
    tip: "Hi! Ask me about Eastpointe: memberships, classes, childcare…",
    greeting: "Hi! I'm the Eastpointe Health & Fitness assistant. Ask me about memberships, group classes, childcare, training, or a free gym pass.",
    suggestions: ["Do you have childcare?", "How much is a membership?", "Can I get a free pass?", "What classes do you have?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Eastpointe team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Eastpointe team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free gym pass", weight: 3, keys: ["free pass", "gym pass", "trial", "try it", "try the gym", "tour", "visit", "come by", "stop by", "look around", "see the gym"],
        a: "We'd love to have you in to try the gym. I can set you up with a free pass. What's your name?",
        capture: true },
      { topic: "Childcare", weight: 3, keys: ["childcare", "child care", "babysit", "kids", "kid", "child", "children", "daycare", "nursery", "my son", "my daughter"],
        a: "Yes. Childcare is complimentary for members, for ages 3 months to 13 years. Hours are 8am–12 noon Monday through Sunday, plus 4pm–7pm Tuesday, Wednesday and Thursday. Please register your child in advance." },
      { topic: "Membership pricing", keys: ["membership", "join", "how much", "price", "pricing", "cost", "monthly", "per month", "annual", "yearly", "sign up", "signup", "rates", "fee"],
        a: "• Monthly: $49 a month with auto-pay, no commitment and no sign-up fee\n• Annual: $549 paid in full\n\nThere are also term memberships from 1 month to 1 year.",
        follow: "Can I get a free pass?" },
      { topic: "Discounts", weight: 3, keys: ["discount", "student", "senior", "family", "couple", "military"],
        a: "There are discounted rates for students, seniors, families and couples. I can have the team send you the right one. What's your name?",
        capture: true },
      { topic: "Contracts & cancelling", weight: 3, keys: ["contract", "commitment", "cancel", "lock in", "locked in", "month to month", "month-to-month"],
        a: "No contract needed. Month-to-month memberships let you join and cancel any time without additional fees. Term memberships from 1 month to 1 year are also available." },
      { topic: "Guest rates", weight: 3, keys: ["guest", "day pass", "daily", "drop in", "drop-in", "weekend", "weekly", "bring a friend", "friend"],
        a: "Daily, weekend and weekly rates are available for guests, and members can bring a guest for a small fee. I can have the team send you the current rates. What's your name?",
        capture: true },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "yoga", "pilates", "zumba", "spin", "kickboxing", "tai chi", "hiit", "group fitness", "schedule"],
        a: "There are 50 group fitness classes each week, included with your membership: Spin, Yoga, Pilates, Zumba, Total Body Strength, Cardio Dance, Core Strength, Body Sculpt and more. Classes run 30 minutes to an hour. For today's times, check the class schedule on the website." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "coach", "small group", "consultation", "body fat"],
        a: "We offer one-on-one personal training, small group training and nutritional guidance. You can start with a free fitness consultation, which includes a free body fat analysis. What's your name?",
        capture: true },
      { topic: "Nutrition", weight: 3, keys: ["nutrition", "diet", "nutritionist", "weight loss", "lose weight", "inbody"],
        a: "Nutrition counseling is available, with personalised plans and ongoing support. I can have the team reach out. What's your name?",
        capture: true },
      { topic: "Healthcare services", weight: 3, keys: ["physical therapy", "chiropract", "massage", "acupuncture", "occupational", "healthcare", "therapy", "pain", "injury"],
        a: "Eastpointe Integrated Healthcare is next door at 2373 Highway 36, offering physical therapy, occupational therapy, chiropractic, massage and acupuncture. Healthcare hours are 9am–7pm weekdays and 9am–2pm Saturday. Call 732-872-1498, or leave your name and the team will reach out.",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "holiday"],
        a: "The fitness center is open:\n• Mon–Thu 5am–10pm\n• Fri 5am–8pm\n• Sat 7am–7pm\n• Sun 7am–5pm\n\nHoliday hours differ." },
      { topic: "Amenities", weight: 2, keys: ["amenit", "sauna", "locker", "shower", "towel", "shake", "equipment", "weights", "dumbbell", "squat", "cardio", "treadmill"],
        a: "Cardio machines, Icarian selectorized and plate-loaded strength equipment, four lifting racks, dumbbells up to 130 lbs, two group fitness studios, a stretch room, locker rooms with showers and sauna, free towel service and the Shore Shakes shake bar." },
      { topic: "Location", keys: ["where", "address", "located", "location", "direction", "route 36", "highway 36"],
        a: "We're at 2371 Highway 36, Atlantic Highlands, NJ 07716. The phone number is 732-872-6595." }
    ]
  },

  bts: {
    sampleTopic: "Free gym pass",
    recentLeads: [["Dana Whitfield", "Website form · Free gym pass", "Booked"], ["Marcus Lowell", "Website chat · Membership", "Joined"], ["Priya Raman", "Website chat · Childcare", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Eastpointe Health & Fitness! {asked}\n\nWe're at 2371 Highway 36 in Atlantic Highlands, open 5am–10pm Monday to Thursday. Reply with a day that works and we'll have your pass ready.\n\nSee you soon,\nEastpointe Health & Fitness\n732-872-6595"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our no-commitment monthly membership works.”"],
      ["Day 3", "“Want to try the gym first, {first}? Pick a day to use your free pass.”"],
      ["Day 7", "“A free fitness consultation is a good place to start. Want us to set one up?”"]
    ],
    report: [["38", "new enquiries"], ["17", "used a free pass"], ["9", "new members"], ["$441", "in new monthly dues (9 × $49)"]],
    cta: {
      title: "Want this running at Eastpointe?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
