/* Capital City Sports & Fitness (also listed as Health Club of Concord),
   10 Garvins Falls Rd., Concord, NH 03301. (603) 224-7787, info@capitalcitysportsandfitness.com.
   70,000 sq ft multi-sport facility: 24/7 fitness gym, pools, courts, leagues, group fitness,
   personal training. General Manager Joe Williams (/staff/), Fitness Director Sadie.
   All facts from capitalcitysportsandfitness.com: /, /memberships/, /hours/, /fitness-gym/,
   /group-classes/, /personal-training/, /nutrition-coaching/, /aquatics/, /staff/ (checked 2026-12-09).
   Photos and logo are the club's own. Class schedule lives in the club's customer portal,
   so no schedule section here. Don't add claims that aren't in those pages. */
window.CLUB = {
  slug: "capital-city-sports-fitness",
  name: "Capital City Sports & Fitness",
  shortName: "Capital City",
  monogram: "CCSF",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the CCSF team",
  website: "capitalcitysportsandfitness.com",

  colors: {
    ink: "#16171a",
    "ink-2": "#44464d",
    "ink-3": "#8a8c93",
    paper: "#f8f7f5",
    soft: "#eeecea",
    line: "#dedbd8",
    accent: "#c8202f",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Barlow Condensed", body: "Inter", headingWeight: 700, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["Fitness", "#services"], ["Memberships", "#pricing"], ["Amenities", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Concord, NH · 70,000 sq ft · 24/7 fitness center",
    title: "More than a gym.",
    sub: "Fitness, sports, swimming and community under one roof, with a newly renovated 24/7 fitness center for members.",
    image: "img/hero.jpg",
    alt: "The 24/7 fitness center at Capital City Sports & Fitness",
    position: "50% 50%",
    cta: "Schedule a tour",
    secondary: ["See memberships", "#pricing"],
    meta: "10 Garvins Falls Rd., Concord · (603) 224-7787"
  },

  offer: {
    label: "Try it first",
    title: "Day passes are $15.",
    sub: "Day and guest passes are $15 a day. Tell us when you'd like to come in and we'll set it up.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Fitness & training",
    title: "Train any hour. Play all year.",
    sub: "A recently renovated fitness center with new Precor equipment, a turf training area, group classes and certified personal trainers.",
    items: [
      { title: "24/7 fitness gym", text: "New Precor cardio and strength equipment, a 75' turf training area, studio space and a dedicated 24/7 member entrance.", meta: "Fitness-Only from $49 / month" },
      { title: "Group fitness", text: "HIIT, cardio kickboxing, yoga, Tai Chi, LIIT and aqua aerobics. Most classes are free for members.", meta: "Free for members" },
      { title: "Personal training", text: "One-on-one coaching in 30 or 60 minute sessions with certified trainers Sadie, Pasha and Tiff.", meta: "$30 half hour · $50 hour" },
      { title: "Pools, courts & leagues", text: "Indoor pool, seasonal outdoor pool, basketball, volleyball, pickleball, tennis and racquetball with All-Access.", meta: "All-Access memberships" }
    ],
    gallery: [
      ["img/hero.jpg", "The fitness center floor at Capital City Sports & Fitness"],
      ["img/cardio.jpg", "New Precor treadmills and cardio equipment"],
      ["img/turf.jpg", "The 75 foot turf training area"],
      ["img/strength.jpg", "Plates and racks in the strength area"],
      ["img/kickboxing.jpg", "A cardio kickboxing group class"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Personal training",
    title: "Coaching built around you.",
    paragraphs: [
      "Work with a certified personal trainer in 30 or 60 minute sessions tailored to your fitness level, experience and goals. Sadie is the Fitness Director and a nationally certified trainer, Pasha is a certified trainer and nutrition coach, and Tiff is an NASM certified trainer and sports nutrition coach.",
      "Nutrition coaching is also available: sustainable habits, no fad diets, and a plan most clients can follow on their own after the first session."
    ],
    chips: ["Certified trainers", "Nutrition coaching", "Free consultation"],
    image: "img/training.jpg",
    alt: "A trainer coaching a member through a push-up"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Fitness-Only or All-Access.",
    sub: "Monthly memberships. All require a one-time $40 enrollment fee.",
    groups: [
      { name: "Fitness-Only", note: "24/7 gym access · $40 one-time enrollment", rows: [["Per month", "$49"], ["24/7 fitness center", "Included"], ["Pools, courts, classes", "Not included"]] },
      { name: "All-Access", note: "Fitness center, pools, courts and more", rows: [["Youth (18 and under)", "$55"], ["Senior (62 and over)", "$59"], ["Adult", "$74"], ["Couple (two adults)", "$124"], ["Family (qualifying household)", "$179"]] },
      { name: "Passes & training", note: "Day passes are arranged by contacting the club", rows: [["Day or guest pass", "$15 / day"], ["Personal training, half hour", "$30"], ["Personal training, full hour", "$50"]] }
    ],
    fine: "All memberships require a one-time $40 enrollment fee. Amenities are subject to operating hours, availability, facility schedules and age restrictions. Certain programs, lessons, leagues and court reservations may require additional fees."
  },

  amenities: {
    eyebrow: "Under one roof",
    title: "Everything in one building.",
    items: [
      "24/7 fitness center", "Precor cardio", "Strength equipment", "Free weights", "Turf training area", "Studio space",
      "Indoor pool", "Seasonal outdoor pool", "Basketball & volleyball", "Pickleball & tennis", "Racquetball", "Group fitness"
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll set up a tour, a consultation or a day pass.",
    formTitle: "Schedule a tour",
    interests: ["A tour", "Fitness-Only membership", "All-Access membership", "Day pass", "Personal training", "Nutrition coaching", "Group classes", "Swim lessons"],
    submit: "Send"
  },

  contact: {
    address: "10 Garvins Falls Rd., Concord, NH 03301",
    phone: "(603) 224-7787",
    email: "info@capitalcitysportsandfitness.com",
    hours: ["Fitness gym: 24/7 for members", "Facility: Mon–Fri 7am–9pm · Sat 8am–7pm · Sun 9am–6pm"]
  },

  chat: {
    tip: "Hi! Ask me about memberships, day passes, training, hours…",
    greeting: "Hi! I'm the Capital City Sports & Fitness assistant. Ask me about memberships, day passes, personal training, group classes, hours or booking a tour.",
    suggestions: ["How much is a membership?", "What are your hours?", "How much is personal training?", "Can I get a day pass?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the team get back to you directly.",
    done: "Got it, {first}! I've passed this to the team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "enrollment", "enroll"],
        a: "There are two kinds of membership, billed monthly:\n• Fitness-Only: $49, with 24/7 gym access\n• All-Access: Youth $55, Senior $59, Adult $74, Couple $124, Family $179\n\nAll memberships have a one-time $40 enrollment fee. Want to try it first? A day pass is $15.",
        follow: "What's included with All-Access?" },
      { topic: "Fitness-Only membership", weight: 3, keys: ["fitness-only", "fitness only", "gym only", "just the gym", "gym membership", "24/7 membership"],
        a: "Fitness-Only is $49 a month with 24/7 access to the fitness center: cardio, strength machines, free weights and functional training areas. It doesn't include the pools, sports courts, or group fitness and aquatics classes. There's a one-time $40 enrollment fee." },
      { topic: "All-Access", weight: 3, keys: ["all-access", "all access", "included", "what's included", "whats included", "pool access", "courts"],
        a: "All-Access includes the 24/7 fitness center, indoor and seasonal outdoor pools and splash pad, basketball and volleyball courts, indoor pickleball and tennis, racquetball, and group fitness. Prices: Youth $55, Senior $59, Adult $74, Couple $124, Family $179 a month, plus a one-time $40 enrollment fee. Some programs, leagues and court reservations may cost extra." },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "guest pass", "drop in", "drop-in", "one day", "visiting", "guest", "try it"],
        a: "Day and guest passes are $15 a day. I can pass your details to the team to arrange it. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "consultation", "sadie", "pasha", "tiff", "coaching"],
        a: "One-on-one personal training is $30 for a half hour or $50 for a full hour with a certified trainer (Sadie, Pasha or Tiff), and the first consultation is free. I'll have the team reach out to set one up. What's your name?",
        capture: true },
      { topic: "Nutrition coaching", weight: 3, keys: ["nutrition", "diet", "meal plan", "macros", "weight loss", "lose weight"],
        a: "Yes, we offer nutrition coaching focused on sustainable habits, with no fad diets or extreme rules. I'll have the team reach out about a consultation. What's your name?",
        capture: true },
      { topic: "Group classes", weight: 3, keys: ["group class", "group fitness", "classes", "class", "yoga", "hiit", "kickboxing", "tai chi", "liit", "aqua"],
        a: "Group fitness includes HIIT, cardio kickboxing, yoga, Tai Chi, LIIT (low impact) and aqua aerobics. Most classes are free for members and available to non-members for a small per-class cost. You can reserve a spot in advance or drop in when there's space. The schedule is in our customer portal and app." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around"],
        a: "We'd love to show you around! Tell us when works and we'll set up a free tour. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "late night", "early morning", "what time"],
        a: "The fitness gym is accessible 24/7 for members, through a separate entrance for off-hours. Facility hours are Mon–Fri 7am–9pm, Saturday 8am–7pm and Sunday 9am–6pm." },
      { topic: "Gym equipment", weight: 2, keys: ["equipment", "precor", "treadmill", "turf", "weights", "machines", "cardio", "squat", "leg press"],
        a: "The fitness center has new Precor treadmills, ellipticals, bikes, stair climbers and rowers, plus leg press, squat and smith machines, racks, benches and dumbbells, a 75' turf training area and studio space." },
      { topic: "Pools & swim", weight: 3, keys: ["pool", "swim", "lap", "lifeguard", "splash"],
        a: "There's an indoor pool with lap swimming, swim lessons and aquatics classes, plus a seasonal outdoor pool and splash pad. Swim lessons run in rotating sessions, and private lessons are available by email." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "garvins", "concord"],
        a: "We're at 10 Garvins Falls Rd., Concord, NH 03301. Call us at (603) 224-7787." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Melissa Grant", "Website chat · All-Access Family", "Joined"], ["Jordan Pierce", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Capital City Sports & Fitness! {asked}\n\nFitness-Only memberships start at $49 a month with 24/7 access, and a day pass is $15 if you'd like to try us first. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nCapital City Sports & Fitness\n(603) 224-7787"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's a look at what's included with each membership.”"],
      ["Day 3", "“Want a look around first? We'll set up a tour whenever works for you.”"],
      ["Day 7", "“Fitness-Only from $49 a month, All-Access from $74. Want us to get you set up?”"]
    ],
    report: [["36", "new enquiries"], ["15", "toured or bought a day pass"], ["9", "new members"], ["$666", "in new monthly dues (4 Fitness-Only, 3 Adult, 2 Couple)"]],
    cta: {
      title: "Want this running at Capital City?",
      text: "Switchboard answers every question about memberships, day passes and training in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
