/* Beach Hill Fitness, 395 Beach Hill Rd., West Glover, VT 05875.
   Small community gym: main gym space, upstairs gym space and a studio space.
   Facts come from beachhillfitness.com (WordPress): /, /hours, /rates, /beach-hill-fitness-rules,
   /application, /contact, checked 2026-12-08. Contact page lists Nate Gordon,
   (802) 525-6226, beachhillfitness@gmail.com. Photos and logo are from the club's own home page.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "beach-hill-fitness",
  name: "Beach Hill Fitness",
  shortName: "Beach Hill",
  monogram: "BHF",
  logo: "img/logo.jpg",
  contactPerson: "Nate",
  website: "beachhillfitness.com",

  colors: {
    ink: "#16231b", "ink-2": "#46524b", "ink-3": "#87918b",
    paper: "#f7f6f2", soft: "#eceae3", line: "#dfddd4",
    accent: "#2c7341", "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.025em" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Amenities", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "West Glover, VT · Get strong to live long",
    title: "Get strong to live long.",
    sub: "A friendly Northeast Kingdom gym on Beach Hill Road, with a main gym, an upstairs gym, and a studio space for classes.",
    image: "img/hero.jpg",
    alt: "The main gym space at Beach Hill Fitness",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "395 Beach Hill Rd., West Glover · (802) 525-6226"
  },

  offer: {
    label: "Try it first",
    title: "A day pass is $8.",
    sub: "Come see the gym, try the equipment and meet the place before you join.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Beach Hill Fitness",
    title: "Three spaces to train in.",
    sub: "Weights and cardio in the main gym, more equipment and a heavy bag upstairs, and an open studio space.",
    items: [
      { title: "Main gym space", text: "Racks, benches, dumbbells and cardio machines in a bright, wood-lined room.", meta: "Members only" },
      { title: "Upstairs gym space", text: "More machines, a rowing machine and a heavy bag in the upstairs room.", meta: "Members only" },
      { title: "Studio space", text: "An open hardwood room with stability balls and suspension straps.", meta: "Classes run here" },
      { title: "Personal training", text: "70-minute sessions with packages from 10 to 100 sessions. The 50- and 100-session packages include a free membership.", meta: "$35 per session" }
    ],
    gallery: [
      ["img/hero.jpg", "The main gym space"],
      ["img/main2.jpg", "Dumbbells, kettlebells and cardio in the main gym"],
      ["img/upstairs1.jpg", "The upstairs gym space with a heavy bag"],
      ["img/studio1.jpg", "The studio space with stability balls"],
      ["img/upstairs2.jpg", "Boxing gloves and machines upstairs"]
    ]
  },

  schedule: null,

  about: null,

  pricing: {
    eyebrow: "Memberships",
    title: "Simple rates for every household.",
    sub: "Five membership types, from a month to a full year.",
    groups: [
      { name: "Single", note: "Adults", rows: [["1 month", "$35"], ["3 months", "$100"], ["6 months", "$185"], ["1 year", "$350"]] },
      { name: "Couple", note: "Two adults", rows: [["1 month", "$55"], ["3 months", "$150"], ["6 months", "$285"], ["1 year", "$500"]] },
      { name: "Family", note: "Up to five family members in one household", rows: [["1 month", "$65"], ["3 months", "$165"], ["6 months", "$315"], ["1 year", "$550"]] },
      { name: "Senior (65+)", note: "Ages 65 and over", rows: [["1 month", "$30"], ["3 months", "$85"], ["6 months", "$165"], ["1 year", "$300"]] },
      { name: "Student (25 and under)", note: "Valid student ID", rows: [["1 month", "$15"], ["3 months", "$35"], ["6 months", "$50"], ["1 year", "$75"]] },
      { name: "Day pass & training", note: "", rows: [["1 day", "$8"], ["Personal training, 70 min", "$35"], ["10 sessions", "$335"], ["25 sessions", "$825"]] }
    ],
    fine: "50% of a membership plan or personal training package is due at signup, with the remainder due by the end of 30 days. Family plans cover up to five family members in the same household (young adults 25 and under, parents 65 and over)."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "What's inside.",
    items: [
      "Main gym space", "Upstairs gym space", "Studio space", "Free weights", "Dumbbells & kettlebells", "Cardio machines",
      "Rowing machine", "Heavy bag", "Suspension straps", "Stability balls", "Personal training", "Senior & student rates"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Day pass", "Single membership", "Couple or family", "Senior or student", "Personal training"],
    submit: "Send"
  },

  contact: {
    address: "395 Beach Hill Rd., West Glover, VT 05875",
    phone: "(802) 525-6226",
    email: "beachhillfitness@gmail.com",
    hours: ["Mon–Fri 6:00am–8:30pm", "Sat 6:30am–6:30pm", "Sun 10:00am–4:00pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Beach Hill Fitness: rates, hours, training…",
    greeting: "Hi! I'm the Beach Hill Fitness assistant. Ask me about memberships, day passes, hours or personal training.",
    suggestions: ["How much is a membership?", "What are your hours?", "How much is personal training?", "Can I get a day pass?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Nate get back to you directly.",
    done: "Got it, {first}! I've passed this to Nate, and you'll have an email from us in a minute. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "rates", "sign up", "single"],
        a: "A single membership is $35 for 1 month, $100 for 3 months, $185 for 6 months or $350 for a year. Couple, family, senior and student rates are lower per person. Want the full list? Just ask about any of them.",
        follow: "Can I get a day pass?" },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "1 day", "visiting", "guest", "try it"],
        a: "A 1-day pass is $8." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "sunday", "saturday", "weekend"],
        a: "Gym hours:\n• Mon–Fri 6:00am–8:30pm\n• Saturday 6:30am–6:30pm\n• Sunday 10:00am–4:00pm" },
      { topic: "Office hours", weight: 3, keys: ["office hours", "office", "stop by the office", "front desk"],
        a: "Office hours are Mon & Wed 8:00am–6:00pm, Tue 8:00am–3:00pm, Thu & Fri 4:00pm–6:00pm, and weekends by request. Call (802) 525-6226." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "session"],
        a: "Personal training is $35 for a 70-minute session. Packages: 10 sessions $335, 25 sessions $825, 50 sessions $1,650 (free membership included) and 100 sessions $3,200 (free membership included).\n\nI'll have Nate reach out to set one up. What's your name?",
        capture: true },
      { topic: "Family plan", weight: 3, keys: ["family", "spouse", "wife", "husband", "kids", "household"],
        a: "A family plan is $65 for 1 month, $165 for 3 months, $315 for 6 months or $550 for a year. It covers up to five family members living in the same household (young adults 25 and under, parents 65 and over)." },
      { topic: "Couple", weight: 3, keys: ["couple", "partner", "two of us"],
        a: "A couple membership is $55 for 1 month, $150 for 3 months, $285 for 6 months or $500 for a year." },
      { topic: "Senior", weight: 3, keys: ["senior", "65", "retired", "older"],
        a: "Seniors (65 and over) pay $30 for 1 month, $85 for 3 months, $165 for 6 months or $300 for a year." },
      { topic: "Student", weight: 3, keys: ["student", "college", "teen", "under 25", "school"],
        a: "Students 25 and under with a valid student ID pay $15 for 1 month, $35 for 3 months, $50 for 6 months or $75 for a year." },
      { topic: "Payment", weight: 3, keys: ["deposit", "due at signup", "payment plan", "pay in", "when do i pay"],
        a: "50% of a membership plan or personal training package is due at signup. The remainder is due by the end of 30 days." },
      { topic: "Age rule", weight: 3, keys: ["under 16", "age limit", "how old", "minor", "children", "bring my kid"],
        a: "People under the age of 16 must be accompanied by an adult." },
      { topic: "Gym rules", weight: 3, keys: ["rules", "shoes", "wear", "attire", "food", "cell phone", "phone", "camera"],
        a: "A few of the posted rules: closed-toe shoes in the fitness area, no food in the fitness area, no cell phone calls in the fitness area, no cameras or video equipment in the building, and outside shoes stay in the mudroom. Please wipe down equipment after use." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "glover", "parking"],
        a: "We're at 395 Beach Hill Rd., West Glover, VT 05875. Call us at (802) 525-6226." }
    ]
  },

  bts: {
    sampleTopic: "Day pass",
    recentLeads: [["Mike Donovan", "Website form · Single membership", "Booked"], ["Erin Walsh", "Website chat · Personal training", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Beach Hill Fitness! {asked}\n\nA day pass is $8 and single memberships start at $35 a month if you'd like to try us first. We're open Mon–Fri 6:00am–8:30pm, Saturday 6:30am–6:30pm and Sunday 10:00am–4:00pm at 395 Beach Hill Rd., West Glover.\n\nSee you soon,\nBeach Hill Fitness\n(802) 525-6226"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's hours and rates.”"],
      ["Day 3", "“Your first visit is easy: a day pass is $8. Here's what to bring.”"],
      ["Day 7", "“We'd love to see you. Want us to save you a spot?”"]
    ],
    report: [["30", "new enquiries"], ["12", "came in for a visit"], ["6", "new members"], ["$2,100", "in new membership revenue (6 yearly single memberships)"]],
    cta: {
      title: "Want this running at Beach Hill?",
      text: "Switchboard works with the site you have, or comes with a new one like this. Every enquiry answered, followed up and tracked, without adding work for the front desk.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
