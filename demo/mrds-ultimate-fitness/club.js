/* Mr. D's Ultimate Fitness, 322 W Main St, Patchogue NY 11772.
   Facts come only from mrds-ultimatefitness.com (home, /about-us/, /contact-us/),
   checked 2026-12-11. The site writes the name "Mr Ds Ultimate Fitness".
   Published: membership prices, a "FREE 3-DAY PASS" banner, phone, email,
   address. NOT published: hours, class schedule, trainer names, pass terms,
   signup fees, amenities. The site's contact form asks only for Name and
   Message (plus a consent checkbox), so leads arrive with no email or phone.
   Photos are the four images on the club's own site (the logo there is a
   placeholder, so it is not used). Don't add claims beyond those sources. */
window.CLUB = {
  slug: "mrds-ultimate-fitness",
  name: "Mr. D's Ultimate Fitness",
  shortName: "Mr. D's",
  monogram: "MD",
  logo: null,
  contactPerson: "the Mr. D's team",
  website: "mrds-ultimatefitness.com",

  colors: {
    ink: "#151515", "ink-2": "#4b4546", "ink-3": "#8b8586",
    paper: "#f8f8f8", soft: "#efecec", line: "#e0dcdc",
    accent: "#900c0e", "accent-ink": "#ffffff"
  },
  fonts: { heading: "Bebas Neue", body: "Inter", headingWeight: 400, headingTrack: "0.02em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Patchogue, NY · Free 3-day pass",
    title: "Transform your life.",
    sub: "A top-notch fitness center with experienced trainers, personalized programs for every level, and membership options for all.",
    image: "img/hero.jpg", alt: "A member training with dumbbells at Mr. D's Ultimate Fitness", position: "50% 40%",
    cta: "Get your free 3-day pass",
    secondary: ["See memberships", "#pricing"],
    meta: "322 W Main St, Patchogue · (631) 654-4967"
  },

  offer: {
    label: "Try it first",
    title: "Free 3-day pass.",
    sub: "Come train for three days and see if Mr. D's fits. Leave your name and an email or phone number and we'll get your pass set up.",
    cta: "Claim my pass"
  },

  services: {
    eyebrow: "Mr. D's Ultimate Fitness",
    title: "Reach your full potential.",
    sub: "A welcoming environment where everyone is supported on their fitness journey.",
    items: [
      { title: "Personalized programs", text: "Experienced trainers build programs that fit all fitness levels.", meta: "All levels" },
      { title: "Welcoming community", text: "A community committed to health and wellness, built on a supportive environment for everyone.", meta: "Everyone welcome" },
      { title: "Flexible memberships", text: "Pick month-to-month with no contract, or save with a one-year contract.", meta: "From $39.99 / month" }
    ],
    gallery: [
      ["img/hero.jpg", "A member training at the dumbbell rack"],
      ["img/barbell.jpg", "A barbell on the gym floor"],
      ["img/boxjump.jpg", "A member doing box jumps with a coach"],
      ["img/kettlebell.jpg", "A kettlebell and dumbbells"]
    ]
  },

  schedule: null,
  about: null,

  pricing: {
    eyebrow: "Memberships",
    title: "Contract or no contract.",
    sub: "Both one-year contract and non-contract options are available.",
    groups: [
      { name: "Non-contract", note: "Pay for the time you want", rows: [["1 month", "$49.99"], ["3 months", "$129.99"], ["6 months", "$249.99"], ["1 year", "$479.99"]] },
      { name: "1-year contract", note: "Lowest monthly price", rows: [["Per month", "$39.99"]] }
    ],
    fine: null
  },

  amenities: null,
  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Leave your name and an email or phone number and we'll get back to you about your free 3-day pass or a membership.",
    formTitle: "Get your free 3-day pass",
    interests: ["Free 3-day pass", "Non-contract membership", "1-year contract", "Personal training", "A tour"],
    submit: "Send"
  },

  contact: {
    address: "322 W Main St, Patchogue, NY 11772",
    phone: "(631) 654-4967",
    email: "mrdsultimatefitness@gmail.com",
    hours: ["Call or email for hours"]
  },

  chat: {
    tip: "Hi! Ask me anything about Mr. D's: memberships, the free pass…",
    greeting: "Hi! I'm the Mr. D's Ultimate Fitness assistant. Ask me about memberships, the free 3-day pass, personal training or where we are.",
    suggestions: ["How much is a membership?", "Is there a free pass?", "Do you offer personal training?", "Where are you located?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Mr. D's team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Mr. D's team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates"],
        a: "There are two ways to join:\n• 1-year contract: $39.99 a month\n• Non-contract: 1 month $49.99, 3 months $129.99, 6 months $249.99, 1 year $479.99\n\nWant to try it first? There's a free 3-day pass.",
        follow: "Is there a free pass?" },
      { topic: "Free 3-day pass", weight: 3, keys: ["free pass", "3-day", "3 day", "three day", "free trial", "trial", "try it", "day pass", "free"],
        a: "Yes, we offer a free 3-day pass so you can try Mr. D's before you join. I'll have the team set yours up. What's your name?",
        capture: true },
      { topic: "No-contract options", weight: 3, keys: ["contract", "no contract", "non-contract", "non contract", "cancel", "commitment", "month to month", "month-to-month"],
        a: "You choose. Non-contract memberships run 1 month ($49.99), 3 months ($129.99), 6 months ($249.99) or 1 year ($479.99). The 1-year contract is $39.99 a month." },
      { topic: "One-year contract", weight: 3, keys: ["1 year", "one year", "yearly", "annual", "cheapest", "best deal", "lowest"],
        a: "The 1-year contract is the lowest monthly price at $39.99 a month. Paying up front without a contract for a year is $479.99." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "coach", "one on one", "1 on 1", "program", "personalized"],
        a: "Our experienced trainers build personalized programs for all fitness levels. Training pricing isn't posted, so I'll have the team reach out. What's your name?",
        capture: true },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit"],
        a: "We'd love to show you around! Tell us when works and we'll set it up. What's your name?",
        capture: true },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "direction", "main st", "patchogue", "parking"],
        a: "We're at 322 W Main St in Patchogue, NY 11772. Call us at (631) 654-4967." },
      { topic: "Contact", weight: 2, keys: ["phone", "call", "email", "contact", "reach", "text"],
        a: "You can call (631) 654-4967 or email mrdsultimatefitness@gmail.com. Or leave your name and an email or phone number here and we'll reach out.",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "24/7", "late"],
        a: "I don't have our hours posted here, so I'll have the team confirm them for you. What's your name?",
        capture: true },
      { topic: "Who it's for", weight: 2, keys: ["beginner", "new to", "never", "level", "experience", "all levels", "newbie"],
        a: "Everyone is welcome. Our trainers write personalized programs for all fitness levels, in a supportive community." }
    ]
  },

  bts: {
    sampleTopic: "Free 3-day pass",
    recentLeads: [["Melissa Grant", "Website chat · Free 3-day pass", "Joined"], ["Jordan Pierce", "Website form · 1-year contract", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Mr. D's Ultimate Fitness! {asked}\n\nMemberships start at $39.99 a month on the 1-year contract, or choose a non-contract option from $49.99 for one month. Reply with a time that works and we'll get your free 3-day pass started.\n\nSee you soon,\nMr. D's Ultimate Fitness\n(631) 654-4967"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Your free 3-day pass is waiting.”"],
      ["Day 3", "“Want a look around first? We'll set up a visit whenever works for you.”"],
      ["Day 7", "“Memberships start at $39.99 a month. Want us to get you set up?”"]
    ],
    report: [["40", "new enquiries"], ["16", "used a free 3-day pass"], ["7", "new members"], ["$280", "in new monthly dues (7 members on the $39.99 plan)"]],
    cta: {
      title: "Want this running at Mr. D's?",
      text: "Right now, the “Get Started Now” button leads to a contact form that asks only for “Name” and “Message”, with no email or phone number, so there's no way to reach people who fill it out. Switchboard captures a name plus email or phone on every enquiry, answers in seconds, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
