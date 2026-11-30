/* Triumph Barbell, 663 Lawrence St, Lowell MA 01852. 24/7 private
   powerlifting and bodybuilding gym, opened about a year ago (Triumph
   Barbell LLC, 2025). triumphbarbell@gmail.com, Instagram @triumph_barbell.
   No phone number published. Owner not named anywhere public, so alerts go
   to "the Triumph team".
   Facts come from triumph-barbell.com (one-page Squarespace site), their
   Google Business Profile (5.0, 59 reviews) and their Instagram captions,
   checked 2026-11-29. NOTE: triumphbarbell.com (no hyphen) is a DIFFERENT
   business (tanning/apparel, 2016) - don't use it.
   Pitch angles: the Google profile doesn't link the website (its website
   field is ironkeyentry.com, the door-access portal) and has no phone; the
   site's "Become a Member" button (3x) goes to /membership-registration,
   which is a 404; personal training inquiries go through the membership
   sign-up portal. Photos are their own pro shoot from the Google profile
   and site. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "triumph-barbell",
  name: "Triumph Barbell",
  shortName: "Triumph",
  monogram: "TB",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the Triumph team",
  website: "triumph-barbell.com",

  colors: {
    ink: "#0e0e0e",
    "ink-2": "#4a4a4a",
    "ink-3": "#8a8a8a",
    paper: "#f6f6f4",
    soft: "#ebebe8",
    line: "#dcdcd8",
    accent: "#0e0e0e",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Coaching", "#about"], ["Pricing", "#pricing"], ["Reviews", "#reviews"]],

  hero: {
    eyebrow: "Lowell, MA · 5.0 on Google (59 reviews)",
    title: "Lowell's 24/7 powerlifting gym.",
    sub: "A private training facility for lifters and strength athletes of all levels, with competition-standard powerlifting equipment, bodybuilding machines and free weights. No contracts.",
    image: "img/hero.jpg",
    alt: "Rows of powerlifting racks at Triumph Barbell",
    position: "50% 50%",
    cta: "Become a member",
    secondary: ["See pricing", "#pricing"],
    meta: "663 Lawrence St, Lowell · About 10 minutes from UMass Lowell"
  },

  offer: {
    label: "Try it first",
    title: "Day passes from $15.",
    sub: "Full access with a unique entry code emailed to you. Come in, lift, and see why lifters call it the best powerlifting gym around.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Triumph Barbell",
    title: "Built for strength.",
    sub: "Clean, well-maintained, and stocked with the equipment serious lifters look for, in a welcoming, supportive community.",
    items: [
      { title: "Powerlifting", text: "Competition-standard powerlifting equipment, with plenty of combo racks so you're not waiting to squat, bench or pull.", meta: "Competition standard" },
      { title: "Bodybuilding", text: "Plate-loaded and cable machines, free weights and general strength equipment, plus cardio.", meta: "Machines & free weights" },
      { title: "Personal training", text: "One-on-one, hour-long sessions with experienced, knowledgeable trainers. Gym membership included.", meta: "From $350/mo" },
      { title: "Programming", text: "Customized training plans built around your goals, experience and schedule, with monthly, weekly or daily check-ins.", meta: "From $150/mo" }
    ],
    gallery: [
      ["img/racks.jpg", "Powerlifting racks and platforms"],
      ["img/machines.jpg", "Plate-loaded machines"],
      ["img/cables.jpg", "Cable machines and the strength floor"],
      ["img/training.jpg", "Members training at Triumph Barbell"],
      ["img/community.jpg", "The Triumph Barbell community"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Coaching",
    title: "Hands-on support for your strength journey.",
    paragraphs: [
      "Personal training at Triumph is one-on-one, hour-long sessions with experienced, knowledgeable trainers who guide you through every lift.",
      "Prefer to train on your own? Individualized programming gives you a customized plan built around your goals, experience and schedule, with monthly, weekly or daily communication so you make steady, sustainable progress. Gym membership is included with both."
    ],
    chips: ["1:1 sessions", "Custom programming", "Membership included"],
    image: "img/members.jpg",
    alt: "Triumph Barbell members on the gym floor"
  },

  pricing: {
    eyebrow: "Pricing",
    title: "No contracts. Open 24/7.",
    sub: "Pick how you want to train. Every option includes full 24/7 access.",
    groups: [
      { name: "Membership & day passes", note: "No contracts", rows: [["Monthly membership", "$65/mo"], ["Student membership", "$55/mo"], ["1-day pass", "$15"], ["3-day pass", "$40"], ["5-day pass", "$60"], ["10-day pass", "$110"]] },
      { name: "Personal training", note: "1-hour, 1:1 sessions · membership included", rows: [["1x a week", "$350/mo"], ["2x a week", "$610/mo"], ["3x a week", "$830/mo"]] },
      { name: "Individualized programming", note: "Membership included", rows: [["Monthly communication", "$150/mo"], ["Weekly communication", "$225/mo"], ["Daily communication", "$300/mo"]] }
    ],
    fine: "Cancellations need 30 days' notice. Memberships can be frozen at no cost for up to six months to keep your current rate."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything a lifter needs.",
    items: [
      "24/7 access", "Competition-standard equipment", "Combo racks", "Bodybuilding machines",
      "Free weights", "Cardio equipment", "Self check-in with entry code", "Protein snacks & energy drinks",
      "Personal training", "Custom programming", "No contracts", "Student pricing"
    ]
  },

  quotes: {
    eyebrow: "5.0 on Google · 59 reviews",
    title: "What lifters say.",
    items: [
      ["The best powerlifting gym literally ever! Amazing equipment and the BEST people.", "Maxine M."],
      ["This gym has everything that a bodybuilder needs. Everything is state-of-the-art and all the equipment is clean.", "Carlos G."],
      ["Just a very solid gym overall. All the equipment is well maintained and functional.", "N. S."]
    ]
  },

  book: {
    eyebrow: "Get started",
    title: "Become a member.",
    sub: "Tell us how you want to train and we'll get you set up, or come in for a tour first.",
    formTitle: "Become a member",
    interests: ["Monthly membership", "Student membership", "Day pass", "Personal training", "Individualized programming", "A tour of the gym"],
    submit: "Send"
  },

  contact: {
    address: "663 Lawrence St, Lowell, MA 01852",
    phone: "",
    email: "triumphbarbell@gmail.com",
    hours: ["Open 24/7", "Instagram: @triumph_barbell"]
  },

  chat: {
    tip: "Hi! Ask me anything about Triumph: prices, day passes, training…",
    greeting: "Hi! I'm the Triumph Barbell assistant. Ask me about memberships, day passes, personal training, programming, or the equipment.",
    suggestions: ["How much is a membership?", "Do you have day passes?", "How much is personal training?", "How many racks do you have?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Triumph team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Triumph team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "contract", "sign up"],
        a: "Memberships are $65 a month, or $55 a month for students, with no contracts. You get full 24/7 access after a one-time registration.\n\nWant to try it first? Day passes start at $15.",
        follow: "Do you have day passes?" },
      { topic: "Student membership", weight: 3, keys: ["student", "umass", "college", "uml"],
        a: "Students get the same 24/7 access for $55 a month, no contract. We're about 10 minutes from the UMass Lowell campus." },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "guest", "visit", "try it", "one day", "passing through"],
        a: "Day passes are $15 for 1 day, $40 for 3 days, $60 for 5 days or $110 for 10 days. You get a unique entry code by email for quick, self-guided check-in, and returning guests can check in without re-entering their info." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "coach", "one on one", "1 on 1", "session"],
        a: "Personal training is one-on-one, hour-long sessions with an experienced trainer: $350/month for once a week, $610 for twice, or $830 for three times. Gym membership is included.\n\nI'll have the Triumph team set up a consultation. What's your name?",
        capture: true },
      { topic: "Programming", weight: 2, keys: ["programming", "program", "online", "plan", "remote", "check in", "check-in"],
        a: "Individualized programming gets you a customized plan built around your goals, experience and schedule: $150/month with monthly communication, $225 weekly or $300 daily. Gym membership is included.\n\nI'll have the Triumph team reach out about a consultation. What's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "rack", "platform", "bench", "deadlift", "squat", "powerlifting", "machine", "dumbbell", "barbell", "plates", "cardio", "bodybuilding"],
        a: "We have competition-standard powerlifting equipment with plenty of combo racks, bodybuilding machines, cardio equipment, general strength equipment and free weights. Reviewers call it the best powerlifting gym around." },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "24/7", "24 7", "24 hour", "late", "early", "weekend"],
        a: "We're open 24/7. Members and day-pass guests check in with their own entry code, any time." },
      { topic: "Cancel or freeze", weight: 2, keys: ["cancel", "freeze", "pause", "hold"],
        a: "Cancellations need 30 days' notice. You can freeze your membership for free for up to six months and keep your current rate." },
      { topic: "Tour", weight: 2, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym"],
        a: "We'd love to show you around! Tell us when you'd like to come by and we'll set up a free tour. What's your name?",
        capture: true },
      { topic: "Snacks", weight: 2, keys: ["snack", "drink", "protein bar", "energy drink", "water"],
        a: "We've got protein snacks, energy drinks and water right by the entrance." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "lowell", "lawrence"],
        a: "We're at 663 Lawrence St in Lowell, about 10 minutes from the UMass Lowell campus." }
    ]
  },

  bts: {
    sampleTopic: "Day pass",
    recentLeads: [["Jake Morales", "Website chat · Student membership", "Joined"], ["Priya Nair", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Triumph Barbell! {asked}\n\nMemberships are $65 a month ($55 for students) with no contracts and 24/7 access, and day passes start at $15 if you want to try us out first.\n\nSee you on the platform,\nTriumph Barbell\ntriumphbarbell@gmail.com"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Grab a $15 day pass and come lift.”"],
      ["Day 3", "“Want to see the racks first? We'll set up a free tour whenever works for you.”"],
      ["Day 7", "“$65 a month, no contract, open 24/7. Want us to get you set up?”"]
    ],
    report: [["41", "new enquiries"], ["17", "bought a day pass or toured"], ["10", "new members"], ["$650", "in new monthly dues"]],
    cta: {
      title: "Want this running at Triumph?",
      text: "Right now, the Google profile with your 5.0 rating doesn't link to your website or list a phone number, and the “Become a Member” button on your site leads to a page that doesn't exist. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
