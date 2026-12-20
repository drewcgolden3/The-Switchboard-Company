/* The Workout District, 1140 Route 130 South, Robbinsville, NJ 08691.
   Facts come from theworkoutdistrict.com (home, /about, /classes, /personal-training,
   /join-now) and the class schedule embedded on /classes (mico.myiclubonline.com,
   club 7857), checked 2026-12-19. Pricing is shown only after the /join-now form, so
   it is deliberately not quoted here. Class names only, no dated times.
   Logo and photo are the club's own. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "workout-district-robbinsville-nj",
  name: "The Workout District",
  shortName: "The Workout District",
  monogram: "WD",
  logo: "img/logo.png",
  contactPerson: "the Workout District team",
  website: "theworkoutdistrict.com",

  colors: {
    ink: "#111111",
    "ink-2": "#4a4540",
    "ink-3": "#948c83",
    paper: "#faf8f5",
    soft: "#f1ece5",
    line: "#e3dbd1",
    accent: "#e09451",
    "accent-ink": "#111111"
  },
  fonts: { heading: "Bebas Neue", body: "Barlow", headingWeight: 400, headingTrack: "0.02em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Robbinsville, NJ · Open 24 hours for members",
    title: "Train with purpose. Train with heart.",
    sub: "A 40,000+ sq ft club with group classes, personal training and 24-hour member access.",
    image: "img/hero.jpg",
    alt: "Plate-loaded machines on the floor at The Workout District",
    position: "50% 50%",
    cta: "Plan a visit",
    secondary: ["See pricing", "#book"],
    meta: "1140 Route 130 South, Robbinsville · 609-208-1999"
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
    formTitle: "Plan your visit"
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see the District.",
    sub: "Tell us what you're interested in and we'll be in touch. Not ready to join? Pick \"Just keeping in touch\".",
    formTitle: "Plan your visit",
    interests: ["A visit to the club", "Membership pricing", "Group classes", "Personal training", "Just keeping in touch"],
    submit: "Send my request"
  },

  contact: {
    address: "1140 Route 130 South, Robbinsville, NJ 08691",
    phone: "609-208-1999",
    email: "info@theworkoutdistrict.com",
    hours: ["Open 24 hours for members", "Staffed Mon–Thu 8am–8pm", "Staffed Fri 8am–4pm", "Staffed Sat–Sun 8am–1pm"]
  },

  chat: {
    tip: "Hi! Ask me about 24-hour access, classes, personal training…",
    greeting: "Hi! I'm The Workout District's assistant. Ask me about 24-hour access, classes, personal training, or planning a visit.",
    suggestions: ["Are you open 24 hours?", "What classes do you have?", "Is there a women's only area?", "How much is a membership?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Workout District team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Workout District team, and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Visit the club", weight: 3, keys: ["tour", "visit", "come by", "stop by", "check it out", "see the gym", "look around", "show me around", "try it", "trial"],
        a: "Come see what The Workout District is all about, with no commitment and no pressure. I can have the team set it up with you. What's your name?",
        capture: true },
      { topic: "Membership pricing", weight: 2, keys: ["membership", "join", "member", "how much", "price", "pricing", "cost", "monthly", "per month", "sign up", "signup", "rates", "fee"],
        a: "I can have the team send you membership pricing and help you pick the right option. What's your name?",
        capture: true },
      { topic: "24-hour access", weight: 3, keys: ["24 hour", "24-hour", "24/7", "24 7", "open 24", "all night", "overnight", "late night", "early morning", "after hours"],
        a: "Yes, the club is open 24 hours a day for members. Staff are in Mon–Thu 8am–8pm, Friday 8am–4pm and weekends 8am–1pm." },
      { topic: "Staffed hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "staffed", "front desk"],
        a: "Members have 24-hour access. Staffed hours are Mon–Thu 8am–8pm, Friday 8am–4pm and weekends 8am–1pm." },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "group fitness", "zumba", "yoga", "pilates", "barre", "schedule"],
        a: "Classes include Blast, Power, Fight, Centergy, Build and Burn, Pilates Sculpt, Raise the Barre, Yoga, Zumba and X-Cycle. Current times are on the Classes page of the website." },
      { topic: "Cycling", weight: 3, keys: ["cycle", "cycling", "spin", "bike", "x-cycle"],
        a: "Yes. There's a dedicated cycling room with group cycling, including X-Cycle classes. Current times are on the Classes page." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "personal coaching", "one on one", "1 on 1", "coach"],
        a: "Certified personal trainers build you a plan and keep you accountable. I'll have the team follow up about getting started. What's your name?",
        capture: true },
      { topic: "Women's only section", weight: 3, keys: ["women", "woman", "ladies", "female", "women's only", "womens only"],
        a: "Yes, The Workout District has a women's only section." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "weights", "machines", "plate loaded", "cable", "dumbbell", "cardio", "treadmill", "elliptical"],
        a: "The floor has plate-loaded machines, cable machines, free weights, a functional training area and cardio equipment with personal TVs." },
      { topic: "Lockers & amenities", weight: 3, keys: ["locker", "changing", "amenities", "stretch", "abdominal", "theatre", "theater", "facility", "how big"],
        a: "It's a 40,000+ sq ft club with private locker rooms, a cycling room, a stretching zone, an abdominal area, a functional training area and a theatre." },
      { topic: "Nutrition", weight: 3, keys: ["nutrition", "diet", "meal", "weight loss", "lose weight"],
        a: "The club offers nutrition guidance alongside its coaching. I can have the team tell you more. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "located", "direction", "route 130", "robbinsville"],
        a: "We're at 1140 Route 130 South, Robbinsville, NJ 08691. Phone 609-208-1999." }
    ]
  },

  bts: {
    sampleTopic: "Membership pricing",
    recentLeads: [["Dana Whitfield", "Website form · A visit", "Booked"], ["Marcus Lowell", "Website chat · Membership pricing", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in The Workout District! {asked}\n\nWe're at 1140 Route 130 South in Robbinsville. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nThe Workout District\n609-208-1999"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's what members get, including 24-hour access.”"],
      ["Day 3", "“Want to see the club first, {first}? Pick a time to stop by.”"],
      ["Day 7", "“Curious about classes or personal training, {first}? We can help you get started.”"]
    ],
    report: [["38", "new enquiries"], ["17", "visited the club"], ["9", "new members"], ["12", "still in follow-up"]],
    cta: {
      title: "Want this running at The Workout District?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
