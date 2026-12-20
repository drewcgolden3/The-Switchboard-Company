/* Soma Fitness Center, 554 Bloomfield Ave, Bloomfield NJ 07003.
   Facts come only from somafitnesscenter.com, checked 2026-12-19: /, /memberships,
   /trainingpackages, /daypass, /about-us, /trainers, /locations.
   Phone (973) 826-9909. daniel@somafitnesscenter.com is published on the club's
   Facebook About page (not on the site). Sunday hours are not listed.
   The $100 sign-up fee sits under Silver; which terms it covers is not stated.
   Photo and logo are the club's own. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "soma-fitness-bloomfield-nj",
  name: "Soma Fitness Center",
  shortName: "Soma Fitness",
  monogram: "SF",
  logo: "img/logo.png",
  contactPerson: "the Soma Fitness team",
  website: "somafitnesscenter.com",

  colors: {
    ink: "#0f2444",
    "ink-2": "#45566f",
    "ink-3": "#8793a6",
    paper: "#f7f9fc",
    soft: "#e9eff7",
    line: "#d7e0ec",
    accent: "#1b4f93",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Poppins", headingWeight: 700, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Bloomfield, NJ",
    title: "Affordable health and wellness in Bloomfield.",
    sub: "Gym memberships, personal and group training, classes and a recovery room.",
    image: "img/hero.jpg",
    alt: "A group class on the training floor at Soma Fitness Center",
    position: "50% 50%",
    cta: "Get a free day pass",
    secondary: ["See memberships", "#pricing"],
    meta: "554 Bloomfield Ave, Bloomfield · (973) 826-9909"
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
    formTitle: "Get your free day pass"
  },

  book: {
    eyebrow: "Free day pass",
    title: "Come see what we're about.",
    sub: "Request your free pass or a tour and tell us what you're curious about. Not ready to join? Pick \"Just keeping in touch\".",
    formTitle: "Get your free day pass",
    interests: ["Free 3-day pass", "Free 20-minute tour", "Platinum or Silver membership", "Resident, teacher or student rate", "Personal training", "Classes", "Just keeping in touch"],
    submit: "Request my free pass"
  },

  contact: {
    address: "554 Bloomfield Ave, Bloomfield, NJ 07003",
    phone: "(973) 826-9909",
    email: "daniel@somafitnesscenter.com",
    hours: ["Mon–Fri 7am–9pm", "Saturday 8am–5pm"]
  },

  chat: {
    tip: "Hi! Ask me about Soma Fitness: free pass, memberships, classes, training…",
    greeting: "Hi! I'm the Soma Fitness Center assistant. Ask me about the free day pass, memberships, classes or personal training.",
    suggestions: ["Can I try the gym for free?", "How much is a membership?", "When are the classes?", "Do you have a sauna?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Soma Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Soma Fitness team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free day pass", weight: 3, keys: ["free pass", "day pass", "daypass", "for free", "free trial", "try the gym", "try it", "trial", "guest pass", "drop in", "drop-in"],
        a: "Yes. You can try the facility for 3 days with a free pass. I can get that set up for you. What's your name?",
        capture: true },
      { topic: "Free tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "see the gym", "show me around", "visit"],
        a: "We offer a free 20-minute tour, where you can try equipment and get your questions answered. What's your name?",
        capture: true },
      { topic: "Membership pricing", keys: ["membership", "join", "how much", "price", "pricing", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans", "platinum", "silver"],
        a: "Per month, plus tax:\n• Platinum: $65 on a 1-year contract, $70 on 6 months, $85 month to month. No sign-up fee on the 1-year.\n• Silver: $35 on a 1-year contract, $40 on 6 months, $50 month to month. A $100 sign-up fee is listed with Silver.",
        follow: "Can I try the gym for free?" },
      { topic: "Platinum vs Silver", weight: 3, keys: ["difference", "what's included", "what is included", "comes with", "compare", "platinum include", "silver include"],
        a: "Silver includes gym access and discounted boot camp classes. Platinum adds a monthly 30-minute personal training session, a monthly Styku 3D body composition scan, and the cold plunge and sauna." },
      { topic: "Resident & student rates", weight: 3, keys: ["student", "teacher", "resident", "high school", "highschool", "college", "discount"],
        a: "Bloomfield residents and teachers: $25 + tax on a 12-month contract. Bloomfield high school and college students: $19.99 + tax on a July to June school-year contract. Both include gym access and discounted boot camp classes." },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "zumba", "boxing", "strength camp", "boot camp", "bootcamp", "schedule"],
        a: "• Strength Camp: Mon, Tue and Thu, 6–7pm and 8–9pm\n• Zumba: Tue and Thu, 7–8pm\n• Boxing: Tue and Thu, 6–7pm\n\nThere's also a 2-session free class trial. Want me to have the team set it up?" },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "coach", "package", "session"],
        a: "Training packages:\n• 30 min: 4 sessions $130, 8 for $220, 12 for $320\n• 60 min: 4 sessions $200, 8 for $400, 12 for $500\n\nPrograms are tailored to you. Want the team to reach out? What's your name?",
        capture: true },
      { topic: "Recovery & sauna", weight: 3, keys: ["sauna", "cold plunge", "ice bath", "recovery", "massage", "sound therapy", "aroma", "rejuvenat"],
        a: "There's a recovery room with massage, aroma and sound therapy, plus an infrared sauna and cold plunge. Platinum membership includes cold plunge and sauna access." },
      { topic: "Scans & nutrition", weight: 3, keys: ["styku", "body scan", "3d scan", "composition", "nutrition", "meal plan", "diet"],
        a: "We offer the Styku 3D body composition scan with a progress report, and personalized meal plans at low cost for members. One meal plan is included with training package purchases." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "saturday", "sunday", "weekend"],
        a: "Mon–Fri 7am–9pm and Saturday 8am–5pm. For Sunday, please call (973) 826-9909." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "bloomfield ave", "phone", "call"],
        a: "We're at 554 Bloomfield Ave, Bloomfield, NJ 07003. Call (973) 826-9909." }
    ]
  },

  bts: {
    sampleTopic: "Free day pass",
    recentLeads: [["Dana Whitfield", "Website form · Free 3-day pass", "Booked"], ["Marcus Lowell", "Website chat · Platinum membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Soma Fitness Center! {asked}\n\nWe're at 554 Bloomfield Ave, open Mon–Fri 7am–9pm and Saturday 8am–5pm. Reply with a day that works and we'll have your free pass ready.\n\nSee you soon,\nSoma Fitness Center\n(973) 826-9909"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how Platinum and Silver compare.”"],
      ["Day 3", "“Want to try the gym first, {first}? Your 3-day pass is free.”"],
      ["Day 7", "“Want to try a class, {first}? Your first 2 sessions are a free trial.”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured or used a pass"], ["9", "new members"], ["$585", "in new monthly dues (9 × $65 Platinum)"]],
    cta: {
      title: "Want this running at Soma Fitness?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
