/* Albany Strength (the site footer says "Albany Strength XXXL"), 527 Central Ave, Albany NY 12206.
   Facts come from the one-page site https://www.albany-strength.com/, checked 2026-12-21:
   plans and prices, hours, equipment copy, supplement & merch store and brand logos.
   Phone (518) 433-1703. No email, form, booking or online checkout on the site.
   Not published: PT, classes, 24-hour access, age rules, joining terms. Don't add them.
   Photos and logo are the club's own. */
window.CLUB = {
  slug: "albany-strength",
  name: "Albany Strength",
  shortName: "Albany Strength",
  monogram: "AS",
  logo: "img/logo.png",
  contactPerson: "the Albany Strength team",
  website: "albany-strength.com",

  colors: {
    ink: "#141414",
    "ink-2": "#4a4a46",
    "ink-3": "#8b8a83",
    paper: "#f8f7f2",
    soft: "#efede4",
    line: "#e0ded2",
    accent: "#141414",
    "accent-ink": "#ffe11f"
  },
  fonts: { heading: "Oswald", body: "Poppins", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Central Ave, Albany · Open 365",
    title: "Serious training. Straightforward plans.",
    sub: "Free weights, power racks, plate-loaded machines and lifting platforms.",
    image: "img/hero.jpg",
    alt: "Dumbbell racks and flat benches at Albany Strength",
    position: "50% 55%",
    cta: "Ask about joining",
    secondary: ["See plans", "#pricing"],
    meta: "527 Central Ave, Albany · Mon–Fri 5am–10pm, Sat 7am–7pm, Sun 7am–5pm · (518) 433-1703"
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
    formTitle: "Ask about joining"
  },

  book: {
    eyebrow: "Ask about joining",
    title: "Come train with us.",
    sub: "Tell us which plan you're looking at. Not ready to join? Pick \"Just keeping in touch\".",
    formTitle: "Ask about joining",
    interests: ["A day pass", "1 month", "3 or 6 months", "1 year", "Supplements or merch", "Just keeping in touch"],
    submit: "Send my request"
  },

  contact: {
    address: "527 Central Ave, Albany, NY 12206",
    phone: "(518) 433-1703",
    email: "",
    hours: ["Mon–Fri 5am–10pm", "Saturday 7am–7pm", "Sunday 7am–5pm", "Open 365"]
  },

  chat: {
    tip: "Hi! Ask me about Albany Strength: plans, hours, equipment, supplements…",
    greeting: "Hi! I'm the Albany Strength assistant. Ask me about plans and prices, hours, equipment or the supplement store.",
    suggestions: ["How much is a day pass?", "What are your hours?", "What equipment do you have?", "Do you sell supplements?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Albany Strength team get back to you. What's your name?",
    done: "Got it, {first}! I've passed this to the Albany Strength team. Anything else I can help with?",
    faqs: [
      { topic: "Day pass", weight: 3, keys: ["day pass", "drop in", "drop-in", "dropin", "one day", "single visit", "visiting", "just one workout"],
        a: "A day pass is $5." },
      { topic: "Membership prices", weight: 2, keys: ["price", "prices", "cost", "how much", "membership", "plans", "rates", "monthly", "per month", "1 month"],
        a: "Our plans:\n• Day pass: $5\n• 1 month: $39\n• 3 months: $89\n• 6 months: $139\n• 1 year: $199" },
      { topic: "Longer plans", weight: 3, keys: ["year", "annual", "12 month", "6 month", "3 month", "six month", "three month", "best deal", "best value", "save"],
        a: "3 months is $89, 6 months is $139 and 1 year is $199. Month by month is $39." },
      { topic: "Joining", weight: 3, keys: ["join", "sign up", "signup", "sign-up", "become a member", "get started", "enroll"],
        a: "Plans run from 1 month ($39) to 1 year ($199). I can have the team follow up with you about joining. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "what time", "open", "close", "closing", "weekend", "saturday", "sunday", "holiday"],
        a: "Monday–Friday 5am–10pm, Saturday 7am–7pm, Sunday 7am–5pm. Open 365 days a year." },
      { topic: "24-hour access", weight: 3, keys: ["24 hour", "24-hour", "24/7", "24 7", "overnight", "all night"],
        a: "We're open 365 days a year but not around the clock: Monday–Friday 5am–10pm, Saturday 7am–7pm, Sunday 7am–5pm." },
      { topic: "Equipment", weight: 3, keys: ["equipment", "rack", "platform", "free weight", "dumbbell", "barbell", "plate loaded", "plate-loaded", "machines", "deadlift", "squat", "powerlift", "olympic"],
        a: "Free weights, power racks, plate-loaded machines and dedicated lifting platforms, with open floor space. It's a no-frills gym built for strength training." },
      { topic: "Supplements & merch", weight: 3, keys: ["supplement", "protein", "pre-workout", "preworkout", "pre workout", "creatine", "merch", "apparel", "shirt", "hoodie", "store", "shop"],
        a: "Yes. Our in-gym Supplement & Merch Store has protein, pre-workouts, strength gear and Albany Strength apparel. For a specific product, call (518) 433-1703 or leave your name and the team will check." },
      { topic: "Brands", weight: 3, keys: ["brand", "1st phorm", "redcon", "optimum", "ryse", "gaspari", "bucked up", "transparent labs", "alpha lion", "animal", "rule 1", "panda"],
        a: "Brands on our shelf list include 1st Phorm, Optimum Nutrition, Redcon1, Ryse, Bucked Up, Transparent Labs, Alpha Lion, Animal, Rule 1, Gaspari and more. Call (518) 433-1703 to check a specific product." },
      { topic: "Personal training & classes", weight: 3, keys: ["personal train", "trainer", "coach", "class", "classes", "lesson"],
        a: "I don't have details on coaching or classes, so I'd rather have the team answer. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "located", "direction", "central ave"],
        a: "527 Central Ave, Albany, NY 12206. Phone (518) 433-1703." }
    ]
  },

  bts: {
    sampleTopic: "A day pass",
    recentLeads: [["Dana Whitfield", "Website form · 1 year", "Joined"], ["Marcus Lowell", "Website chat · A day pass", "Visited"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Albany Strength! {asked}\n\nWe're at 527 Central Ave, open Mon–Fri 5am–10pm, Saturday 7am–7pm and Sunday 7am–5pm. A day pass is $5 if you want to try the floor first.\n\nSee you soon,\nAlbany Strength\n(518) 433-1703"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Plans start at $39 for 1 month, and a day pass is $5.”"],
      ["Day 3", "“Want to try the gym first, {first}? Come in on a $5 day pass.”"],
      ["Day 7", "“Still thinking it over, {first}? A year is $199. Any questions we can answer?”"]
    ],
    report: [["38", "new enquiries"], ["17", "came in"], ["9", "new members"], ["$1,791", "in new memberships (9 × 1 year)"]],
    cta: {
      title: "Want this running at Albany Strength?",
      text: "Switchboard answers questions, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
