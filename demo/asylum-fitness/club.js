/* Asylum Fitness, 280 Wilbraham St, Palmer MA 01069. Family owned and
   operated gym, est. 1984 (per the logo). (413) 283-3955,
   gary@asylumfitness.net (site footer + Facebook About). Owner not named
   beyond "Gary" in the email address; Google reviews mention "the owner".
   Facts come from asylumfitness.net (one-page Network Solutions builder),
   the Facebook page (facebook.com/AsylumFitnessGym) and the Google Business
   Profile (4.6, 102 reviews), checked 2026-11-30.
   Hours are the new hours the site lists "starting November 14th 2026".
   The "Pay as you go" plan lists a $49 set-up fee and 30-day notice but NO
   monthly price anywhere on the site, so the demo never quotes one.
   The 10% military & senior discount sits beside the $39.95 plan on the site.
   Skipped on purpose: the holiday first-responder/Baystate Health offer
   (expires Dec 20 2026).
   Pitch angles: the footer email shows GARY@ASYLUMFITNESS.NET but the link
   opens mailto:info@mydomain.com (template placeholder); the browser tab
   title is "Crossfit Single-Page"; the "Book a tour" form only takes name,
   email and comments, no phone. Photos are from the Google Business Profile
   (the gym's sign with the AF logo confirms the location); the site's own
   photos are stock. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "asylum-fitness",
  name: "Asylum Fitness",
  shortName: "Asylum",
  monogram: "AF",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "Gary",
  website: "asylumfitness.net",

  colors: {
    ink: "#121212",
    "ink-2": "#4a4a4a",
    "ink-3": "#8a8a8a",
    paper: "#f6f5f3",
    soft: "#ebe9e5",
    line: "#dcd9d3",
    accent: "#c1121f",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Fira Sans", headingWeight: 800, headingTrack: "-0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Reviews", "#reviews"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Palmer, MA · Family owned since 1984",
    title: "It's not just a gym. It's a lifestyle.",
    sub: "A clean, friendly, family-run gym with the largest free weight floor in the area, over 50 pieces of cardio, and a free session with a staff trainer for every member. Memberships as low as $1 a day.",
    image: "img/hero.jpg",
    alt: "The free weight floor at Asylum Fitness, with racks, benches and dumbbells",
    position: "50% 55%",
    cta: "Book a tour",
    secondary: ["See memberships", "#pricing"],
    meta: "280 Wilbraham St, Palmer · Opens 4:30am weekdays"
  },

  offer: {
    label: "Try it first",
    title: "Day passes are $15.",
    sub: "Come in for a workout before you join. Training with a member? It's just $10 for the day.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Why Asylum Fitness",
    title: "Clean. Friendly. Affordable.",
    sub: "Unlike the big corporate gyms, we're family owned and operated, always looking out for our members' best interests and helping them reach their goals.",
    items: [
      { title: "Advanced training", text: "The largest free weight floor in the area: multiple cable machines, power racks, plate-loaded Hammer Strength, dumbbells and more.", meta: "Free weights" },
      { title: "Cardio", text: "Over 50 pieces of cardio equipment to choose from, to help raise your energy and lower your stress.", meta: "50+ machines" },
      { title: "Circuit training", text: "Works every major and minor muscle group, and one of the most time-efficient workouts there is. Results in as little as 30 minutes a day, 3 days a week.", meta: "30 min a day" },
      { title: "Staff support", text: "New to the gym or need a refresher? Our staff trainers build the right routine for you, with a free staff training session for all members.", meta: "Free for members" }
    ],
    gallery: [
      ["img/cardio.jpg", "The cardio floor under the Never Give Up wall"],
      ["img/dumbbells.jpg", "Rows of Rogue dumbbells"],
      ["img/stairs.jpg", "Stair climbers on the cardio floor"],
      ["img/treadmills.jpg", "A row of treadmills"],
      ["img/desk.jpg", "The front desk"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Since 1984",
    title: "Family owned. Never give up.",
    paragraphs: [
      "Asylum Fitness has been part of Palmer since 1984, and it's still family owned and operated. We keep the facility maintained to the highest standards so every workout is comfortable and enjoyable.",
      "Your health shouldn't take a back seat because of cost, so we keep our prices low: memberships work out to as little as $1 a day, with HMO reimbursement available and 10% off for military and senior citizens."
    ],
    chips: ["Family owned", "Est. 1984", "HMO reimbursement", "Military & senior discount"],
    image: "img/sign.jpg",
    alt: "The Asylum Fitness sign on Wilbraham St, lit up at night"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "As low as $1 a day.",
    sub: "Monthly or pre-paid, with HMO reimbursement available on monthly plans.",
    groups: [
      { name: "Commit to Be Fit", note: "12-month minimum · monthly EFT", rows: [["Monthly membership", "$39.95/mo"], ["One-time set-up fee", "$10"], ["Military & senior citizens", "10% off"], ["Guest workouts", "33% off"]] },
      { name: "Pay as you go", note: "30-day cancellation notice · monthly EFT", rows: [["One-time set-up fee", "$49"], ["Guest workouts", "33% off"]] },
      { name: "Pre-paid & guests", note: "Pay once, no monthly billing", rows: [["1 month", "$70"], ["3 months", "$160"], ["1 year (+ 30 days free)", "$480"], ["Daily guest", "$15"], ["Daily guest with a member", "$10"]] }
    ],
    fine: "Monthly plans bill on the 1st or 15th, your choice. HMO reimbursement available on monthly plans."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything you need.",
    items: [
      "Largest free weight floor in the area", "50+ cardio machines", "Power racks", "Plate-loaded Hammer Strength",
      "Cable machines", "Dumbbells", "Circuit training", "Free staff training session",
      "Cybex, Life Fitness, Matrix & Rogue", "Opens 4:30am weekdays", "Open 7 days", "Family owned since 1984"
    ]
  },

  quotes: {
    eyebrow: "4.6 on Google · 102 reviews",
    title: "What members say.",
    items: [
      ["Awesome family owned place. They are super clean and extremely friendly and welcoming! Been going there for 12 years!", "Nadine"],
      ["Awesome facilities. Awesome owner. Awesome atmosphere. Respectful gym goers. All around pleasant experience.", "Tony"],
      ["Extremely nice and welcoming staff. Great price and program. Extremely clean, and up to date equipment and facilities.", "Kirklan"]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Book a tour today.",
    sub: "Tell us what you're interested in and we'll get right back to you, or just stop by 280 Wilbraham St.",
    formTitle: "Book a tour",
    interests: ["A tour of the gym", "Commit to Be Fit ($39.95/mo)", "Pay as you go", "Pre-paid membership", "Day pass", "Staff training session"],
    submit: "Send"
  },

  contact: {
    address: "280 Wilbraham St, Palmer, MA 01069",
    phone: "(413) 283-3955",
    email: "gary@asylumfitness.net",
    hours: ["Mon–Thu 4:30am–9pm", "Fri 4:30am–8pm", "Sat 7am–4pm", "Sun 7am–2pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Asylum: prices, hours, day passes…",
    greeting: "Hi! I'm the Asylum Fitness assistant. Ask me about memberships, day passes, hours, equipment, or booking a tour.",
    suggestions: ["How much is a membership?", "What are your hours?", "Can I bring a guest?", "Do you take HMO reimbursement?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Gary get back to you directly.",
    done: "Got it, {first}! I've passed this to Gary, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up"],
        a: "Our Commit to Be Fit membership is $39.95 a month with a $10 one-time set-up fee and a 12-month minimum. Prefer to pay up front? Pre-paid memberships are $70 for 1 month, $160 for 3 months, or $480 for a year plus 30 days free.\n\nThere's also a Pay as you go monthly plan ($49 set-up, 30-day cancellation notice). I can have Gary send you the details.",
        follow: "Can I try it for a day?" },
      { topic: "Pay as you go", weight: 3, keys: ["pay as you go", "no contract", "contract", "commitment", "month to month", "month-to-month", "cancel"],
        a: "Commit to Be Fit is $39.95 a month with a 12-month minimum. If you'd rather not commit, Pay as you go has a $49 one-time set-up fee and just a 30-day cancellation notice. Pre-paid memberships ($70 for a month) have no monthly billing at all.\n\nWant Gary to send you the Pay as you go rate? What's your name?",
        capture: true },
      { topic: "Pre-paid memberships", weight: 3, keys: ["pre-paid", "prepaid", "pay up front", "upfront", "annual", "full year", "3 month", "three month"],
        a: "Pre-paid memberships are $70 for 1 month, $160 for 3 months, or $480 for a full year, and the year comes with 30 extra days free." },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "try it", "visit", "passing through", "daily"],
        a: "A day pass is $15. If you're coming in with a member, it's just $10 for the day." },
      { topic: "Guests", weight: 3, keys: ["guest", "friend", "bring someone", "workout buddy", "partner"],
        a: "Guests are $15 a day, or $10 when they work out with a member. Monthly members also get 33% off guest workouts." },
      { topic: "Discounts", weight: 3, keys: ["military", "veteran", "senior", "discount", "older"],
        a: "We offer a 10% military and senior citizen discount, listed with our $39.95 a month Commit to Be Fit membership. Stop by or ask Gary and we'll get you set up." },
      { topic: "HMO reimbursement", weight: 3, keys: ["hmo", "insurance", "reimburse", "health plan", "blue cross", "harvard pilgrim", "tufts"],
        a: "Yes, HMO reimbursement is available on both monthly membership plans (Commit to Be Fit and Pay as you go). Just ask us for the details when you sign up." },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "early", "late", "weekend", "saturday", "sunday", "morning"],
        a: "We're open Monday to Thursday 4:30am–9pm, Friday 4:30am–8pm, Saturday 7am–4pm and Sunday 7am–2pm." },
      { topic: "Personal training", weight: 2, keys: ["trainer", "training", "personal train", "routine", "beginner", "new to the gym", "help me", "program"],
        a: "Every member gets a free session with one of our staff trainers, who'll build the right routine for you, whether you're new to the gym or need a refresher.\n\nI'll have Gary set that up. What's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "free weight", "dumbbell", "rack", "hammer strength", "cable", "cardio", "treadmill", "machine", "squat", "bench"],
        a: "We have the largest free weight floor in the area: multiple cable machines, power racks, plate-loaded Hammer Strength, dumbbells and more. Plus over 50 pieces of cardio, with equipment from Cybex, Life Fitness, Matrix, Rogue and Hammer Strength." },
      { topic: "Tour", weight: 2, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym"],
        a: "We'd love to show you around! Tell us when works for you and we'll set up a tour. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "palmer", "wilbraham"],
        a: "We're at 280 Wilbraham St in Palmer, MA. Call us at (413) 283-3955 if you need directions." }
    ]
  },

  bts: {
    sampleTopic: "Day pass",
    recentLeads: [["Kevin Brodeur", "Website chat · HMO reimbursement", "Joined"], ["Alyssa Grant", "Website form · Tour", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Asylum Fitness! {asked}\n\nMemberships start at $39.95 a month, day passes are $15, and every member gets a free session with a staff trainer. Come by any time: we open at 4:30am on weekdays and 7am on weekends.\n\nNever give up,\nAsylum Fitness\n(413) 283-3955"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Come try a workout on a $15 day pass.”"],
      ["Day 3", "“Want a look around first? We'll set up a tour whenever works for you.”"],
      ["Day 7", "“$39.95 a month plus a free session with a staff trainer. Want us to get you started?”"]
    ],
    report: [["38", "new enquiries"], ["16", "toured or bought a day pass"], ["9", "new members"], ["$360", "in new monthly dues"]],
    cta: {
      title: "Want this running at Asylum?",
      text: "Right now, the GARY@ASYLUMFITNESS.NET link at the bottom of your site opens an email to info@mydomain.com, a template placeholder, and the Pay as you go plan doesn't show a monthly price. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
