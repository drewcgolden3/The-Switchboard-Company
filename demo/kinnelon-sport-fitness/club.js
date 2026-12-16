/* Kinnelon Sport and Fitness Club, 1481 NJ-23 South, Butler (Kinnelon) NJ 07405.
   Phone (973) 291-6880, sales@kinnelonsportandfitnessclub.com.
   Facts come only from kinnelonsportandfitnessclub.com (/, /about, /classes,
   /contact, /events, /join) and its ABC Fitness online-join portal
   (onlinejoin.abcfitness.com/signup/plan?club=30896), checked 2026-12-16.
   Prices are NOT published (portal lists plan names only), so none are shown.
   Hours differ on the site: home-page footer says Mon-Thu 5AM-10:30PM, the
   contact page says 5:00 am - 11:00 pm; Fri 5AM-10PM, Sat-Sun 7AM-5PM agree.
   The chat flags that rather than guessing.
   Demo angle (Drew's observation): solid online signup already exists, so the
   club's own signup stays the primary action; add a modern presentation plus
   lead-capture chat and follow-up for visitors not ready to join.
   Photos are the club's own (facility, pool, studios). Logo from the site.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "kinnelon-sport-fitness",
  name: "Kinnelon Sport and Fitness Club",
  shortName: "Kinnelon Sport & Fitness",
  monogram: "KSF",
  logo: "img/logo.png",
  contactPerson: "the front desk",
  website: "kinnelonsportandfitnessclub.com",

  colors: {
    ink: "#0d1b26",
    "ink-2": "#3e4d5a",
    "ink-3": "#84909a",
    paper: "#f6f9fb",
    soft: "#e9f0f5",
    line: "#d6e0e8",
    accent: "#0b7db3",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["Facility", "#services"], ["Classes", "#amenities"], ["Join", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Butler, NJ · Indoor pool · Group fitness",
    title: "Fuel your passion. Elevate your game.",
    sub: "A full strength and cardio floor, group fitness, a cycling studio and an indoor pool, all under one roof on Route 23.",
    image: "img/hero.jpg",
    alt: "The strength floor at Kinnelon Sport and Fitness Club",
    position: "50% 50%",
    cta: "Join online",
    ctaUrl: "https://onlinejoin.abcfitness.com/signup/plan?club=30896",
    secondary: ["Not ready? Ask us anything", "#book"],
    meta: "1481 NJ-23 South, Butler · (973) 291-6880"
  },

  offer: {
    label: "Ready to join?",
    title: "Start your membership online.",
    sub: "Pick a plan, set up your profile and pay, all through the club's own online signup.",
    cta: "Start your membership",
    url: "https://onlinejoin.abcfitness.com/signup/plan?club=30896"
  },

  services: {
    eyebrow: "The facility",
    title: "Something for everyone.",
    sub: "Whether you want a new challenge or just want to get fit and have some fun, the team is here to support you from your first workout to your last.",
    items: [
      { title: "Strength and cardio floor", text: "A wide, open floor of machines, free weights and cardio equipment, so there's room to train your way.", meta: "Open early, 7 days" },
      { title: "Group fitness", text: "Classes for people of all fitness levels: spin, Zumba and yoga.", meta: "Spin · Zumba · Yoga" },
      { title: "Indoor pool", text: "Did you know we have a pool? Pool training is a low-impact option for building fitness.", meta: "Pool training" },
      { title: "Personal weight training", text: "Need an extra eye on your fitness journey? Personal training helps you tone and build with a plan.", meta: "Ask the front desk" }
    ],
    gallery: [
      ["img/hero.jpg", "The strength floor at Kinnelon Sport and Fitness Club"],
      ["img/pool.jpg", "Members in the indoor pool"],
      ["img/cycling.jpg", "The cycling studio"],
      ["img/yoga.jpg", "A yoga class in the studio"],
      ["img/cardio.jpg", "Cardio machines on the gym floor"]
    ]
  },

  schedule: null,

  about: null,

  pricing: {
    eyebrow: "Join online",
    title: "Pick the plan that fits.",
    sub: "Plans run through the club's own online signup. The front desk can walk you through the options.",
    groups: [
      { name: "Paid in full", note: "Pay once for your term", rows: [["1 month", "Online"], ["3 months", "Online"], ["6 months", "Online"], ["13 months", "Online"]] },
      { name: "Monthly", note: "Online month-to-month membership", rows: [["Payments due", "The 9th of each month"], ["Signup", "Online"]] },
      { name: "Reduced rates", note: "Visit the club to access these", rows: [["Emergency personnel", "In club"], ["Corporate partners", "In club"], ["Spouse", "In club"], ["Seniors", "In club"]] }
    ],
    fine: "Prices are shown when you start signup. Reduced rates are available in person at the club."
  },

  amenities: {
    eyebrow: "At the club",
    title: "Train every way you like.",
    items: [
      "Strength machines", "Free weights", "Cardio equipment", "Spin classes", "Zumba classes", "Yoga classes",
      "Pool training", "Personal weight training", "Group fitness", "Online signup", "Open 7 days", "Newsletter and specials"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Not ready to join yet?",
    title: "Ask us anything first.",
    sub: "Tell us what you're curious about and the front desk will get right back to you. Ready now? Join online any time.",
    formTitle: "Ask a question",
    interests: ["Membership options", "Spin / Zumba / Yoga", "Pool training", "Personal training", "Reduced rates", "A visit"],
    submit: "Send"
  },

  contact: {
    address: "1481 NJ-23 South, Butler, NJ 07405",
    phone: "(973) 291-6880",
    email: "sales@kinnelonsportandfitnessclub.com",
    hours: ["Mon–Thu: from 5am", "Fri: 5am–10pm", "Sat–Sun: 7am–5pm"]
  },

  chat: {
    tip: "Hi! Ask me about memberships, classes, the pool, hours…",
    greeting: "Hi! I'm the Kinnelon Sport and Fitness Club assistant. Ask me about joining, classes, the pool or hours. Ready to sign up? I can point you to online signup.",
    suggestions: ["How do I join?", "What classes do you offer?", "Do you have a pool?", "What are your hours?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to the front desk, and you'll have an email from us in a minute. Anything else I can help with?",
    faqs: [
      { topic: "Joining online", weight: 2, keys: ["join", "sign up", "signup", "become a member", "online join", "enroll", "membership"],
        a: "You can join online any time through the club's signup. Plans are paid in full for 1, 3, 6 or 13 months, or an online month-to-month membership with payments on the 9th of each month. The signup shows prices as you go.\n\nNot ready yet? I can have the front desk reach out. What's your name?",
        capture: true, follow: "Are there reduced rates?" },
      { topic: "Pricing", weight: 2, keys: ["price", "cost", "how much", "rates", "fee", "monthly", "per month"],
        a: "Prices are shown when you start the online signup, and the front desk can go over options too. I'll have them reach out with details. What's your name?",
        capture: true },
      { topic: "Reduced rates", weight: 3, keys: ["reduced", "discount", "senior", "seniors", "spouse", "emergency", "first responder", "corporate", "police", "firefighter", "couple"],
        a: "Reduced rates are available for emergency personnel, corporate partners, spouses and seniors. You'll need to visit the club to access them. Want the front desk to reach out first? What's your name?",
        capture: true },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "group fitness", "group class", "zumba", "yoga", "spin", "cycling"],
        a: "Group fitness includes spin, Zumba and yoga, for people of all fitness levels. Pool training is also available. I don't have the class times to hand, so I'll have the front desk send the current schedule. What's your name?",
        capture: true },
      { topic: "Pool", weight: 3, keys: ["pool", "swim", "swimming", "aquatic", "water"],
        a: "Yes, we have a pool! Pool training is a low-impact option for building fitness. Want details on using it? I'll have the front desk follow up. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "personal weight", "one on one", "1 on 1", "tone"],
        a: "We offer personal weight training if you'd like an extra eye on your fitness journey. I'll have the front desk reach out about getting started. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "weekend", "saturday", "sunday"],
        a: "We open at 5am Monday to Thursday and close in the evening (10:30pm or 11pm, I'll confirm which). Friday is 5am to 10pm, and Saturday and Sunday are 7am to 5pm.",
        follow: "Do you have a pool?" },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "visit", "come by", "stop by", "check it out", "see the gym", "try it", "day pass", "guest"],
        a: "We'd love to have you stop in! Tell us when works and the front desk will get back to you. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "route 23", "butler", "parking"],
        a: "We're at 1481 NJ-23 South, Butler, NJ 07405. You can also call (973) 291-6880." },
      { topic: "Contact", weight: 2, keys: ["phone", "call", "email", "contact", "talk to someone", "speak"],
        a: "You can call (973) 291-6880 or email sales@kinnelonsportandfitnessclub.com. Or leave your name and I'll have the front desk reach out. What's your name?",
        capture: true }
    ]
  },

  bts: {
    sampleTopic: "Membership options",
    recentLeads: [["Dana Whitfield", "Website chat · Pool training", "Joined"], ["Marcus Reyes", "Website form · Membership options", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Kinnelon Sport and Fitness Club! {asked}\n\nWhen you're ready, you can join online any time, or just reply with a time that works and we'll show you around. We're at 1481 NJ-23 South in Butler.\n\nSee you soon,\nKinnelon Sport and Fitness Club\n(973) 291-6880"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's a look at our classes and the pool.”"],
      ["Day 3", "“Want to see the club first? Reply and we'll set up a visit.”"],
      ["Day 7", "“Ready when you are, {first}. You can join online in a few steps.”"]
    ],
    report: [["38", "new enquiries"], ["17", "visited the club"], ["8", "new members"], ["2", "joined online straight from a follow-up"]],
    cta: {
      title: "Want this running at Kinnelon Sport & Fitness?",
      text: "The online signup already works, and that stays the main button. Right now, though, the Specials page reads “MORE GREAT EVENTS COMING SOON!” and the hours differ between pages (“5AM–10:30PM” on the home page, “5:00 am – 11:00 pm” on Contact). Switchboard adds lead capture and follow-up for visitors who aren't ready to join yet.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
