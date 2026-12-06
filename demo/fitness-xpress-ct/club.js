/* Fitness Xpress, 1020 S. Main Street, Cheshire CT 06410. Single location
   (the online sign-up portal lists only this one). 24/7 gym with staffed
   hours, tanning, locker rooms and R3 Fitness coaching.
   Phone (203) 271-0400, info@fitnessxpressct.com.
   Facts come from fitnessxpressct.com (/, /training.html, /contact.html),
   the sign-up portal fitnessxpressct.thememberspot.com (both plans are
   "12 Month" memberships), the Facebook page (FitnessXpressCheshire) and the
   Google profile (4.1, 83 reviews), checked 2026-12-05.
   Prices: Individual $29.99/mo, Family $49.99/mo (2 adults, or 2 parents and
   up to 4 children ages 12-23). The Family plan also lists access to Physique
   Plus Fitness Center and unlimited classes (Cycle, Les Mills, Zumba,
   Bootcamp); no class schedule or class location is published, so the chat
   hands class questions to the team. No enrollment fee, PT or R3 prices are
   published. Photos are the club's own, from the site gallery (only the
   teal-trim main floor shots; the orange-trim turf/R3 shots weren't used
   because their location isn't stated). No owner or manager named by the club.
   Pitch angles: classes listed on the Family plan with no schedule anywhere
   on the site; staffed hours end at 8pm weekdays, noon Sunday.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "fitness-xpress-ct",
  name: "Fitness Xpress",
  shortName: "Fitness Xpress",
  monogram: "FX",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the front desk",
  website: "fitnessxpressct.com",

  colors: {
    ink: "#1c1a1b",
    "ink-2": "#4a4748",
    "ink-3": "#8a8788",
    paper: "#f6f7f6",
    soft: "#e9eeea",
    line: "#d9dfdb",
    accent: "#02a04c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Open Sans", headingWeight: 800, headingTrack: "-0.02em", headingCase: "none" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Amenities", "#amenities"], ["Reviews", "#reviews"]],

  hero: {
    eyebrow: "Cheshire, CT · Open 24/7",
    title: "Your gym, any hour you want it.",
    sub: "A huge selection of free weights and machines, top-of-the-line cardio with your own personal TV, full locker rooms, free tanning and fitness coaching. Memberships from $29.99 a month.",
    image: "img/hero.jpg",
    alt: "The main training floor at Fitness Xpress in Cheshire",
    position: "50% 55%",
    cta: "Ask about joining",
    secondary: ["See memberships", "#pricing"],
    meta: "1020 S. Main Street, Cheshire · (203) 271-0400"
  },

  offer: null,

  services: {
    eyebrow: "Inside Fitness Xpress",
    title: "No waiting. No time limits.",
    sub: "With this much equipment, our members never wait for what they need, and you'll never have to sign up for a machine or watch the clock on one.",
    items: [
      { title: "Weights & resistance", text: "A vast collection of dumbbells, barbells and free weights, weight machines for every major muscle group, TRX suspension training, medicine balls and battle ropes.", meta: "Huge selection" },
      { title: "Complete cardio", text: "Treadmills, step machines, ellipticals, and recumbent and upright bikes. Track progress, choose a training mode and watch your own TV, surf the web or YouTube.", meta: "Personal TV on every machine" },
      { title: "Full locker rooms", text: "Plenty of showers, restrooms, lockers and a changing room, cleaned and sanitized throughout the day.", meta: "Cleaned all day" },
      { title: "R3 Fitness coaching", text: "From the \"out of shape\" to the \"weekend warrior\", R3 Fitness coaching gets results without beating up your body. Every membership includes a free R3 Fitness Body Blueprint.", meta: "Body Blueprint included" }
    ],
    gallery: [
      ["img/weights.jpg", "Free weights and benches at Fitness Xpress"],
      ["img/treadmills.jpg", "A row of treadmills by the front windows"],
      ["img/cables.jpg", "Cable and functional trainer stations"],
      ["img/stairs.jpg", "Stair climbers"],
      ["img/bikes.jpg", "Recumbent and upright bikes"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Open around the clock",
    title: "Staffed all day. Open all night.",
    paragraphs: [
      "Our team is at the front desk Monday to Friday 5am–8pm, Saturday 7:30am–4pm and Sunday 8am–12pm.",
      "Outside those hours, members 18 and over get in any time with their key card, 24 hours a day, 7 days a week."
    ],
    chips: ["24/7 key-card access", "Free tanning", "High-speed Wi-Fi"],
    image: "img/desk.jpg",
    alt: "The front desk at Fitness Xpress"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Two simple plans.",
    sub: "Both include 24/7 club access, free tanning and a free R3 Fitness Body Blueprint. Both are 12-month memberships.",
    groups: [
      { name: "Individual", note: "Easy upgrade or freeze", rows: [["Per month", "$29.99"], ["Access", "24/7, Fitness Xpress"], ["Tanning", "Free"], ["R3 Body Blueprint", "Free"]] },
      { name: "Family", note: "2 adults, or 2 parents & up to 4 children ages 12–23", rows: [["Per month", "$49.99"], ["Access", "24/7, plus Physique Plus Fitness Center"], ["Classes", "Unlimited: Cycle, Les Mills, Zumba, Bootcamp"], ["Tanning", "Free"]] }
    ],
    fine: "You can join online through our sign-up page. Unstaffed 24/7 access is for members over 18 with a key card."
  },

  amenities: {
    eyebrow: "Everything included",
    title: "More than a gym floor.",
    items: [
      "24/7 key-card access", "Free weights & barbells", "Weight machines", "TRX suspension training",
      "Battle ropes & medicine balls", "Treadmills & ellipticals", "Step machines & bikes", "Personal cable TV",
      "High-speed Wi-Fi", "Free tanning", "Full locker rooms & showers", "R3 Fitness coaching"
    ]
  },

  quotes: {
    eyebrow: "Google reviews",
    title: "What members say.",
    items: [
      ["Great facility with lots of machines and even better management. Definitely recommend picking this 24/7 location as your gym!", "Alexander O."],
      ["Awesome gym! Went here for months and never had an issue, lovely atmosphere, great machines, I was always able to get my workouts in without being interrupted or having to interrupt others!", "Lucielle E."]
    ]
  },

  book: {
    eyebrow: "Get started",
    title: "Come see the gym.",
    sub: "Tell us what you're interested in and we'll get right back to you with everything you need to start.",
    formTitle: "Ask about joining",
    interests: ["Individual membership", "Family membership", "R3 Fitness coaching", "14 Day Metabolic Reboot", "A tour of the gym", "Classes"],
    submit: "Send"
  },

  contact: {
    address: "1020 S. Main Street, Cheshire, CT 06410",
    phone: "(203) 271-0400",
    email: "info@fitnessxpressct.com",
    hours: ["Members 18+: 24/7 with key card", "Staffed Mon–Fri 5am–8pm", "Sat 7:30am–4pm · Sun 8am–12pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Fitness Xpress: prices, 24/7 access, family plans…",
    greeting: "Hi! I'm the Fitness Xpress assistant. Ask me about memberships, the family plan, 24/7 access, R3 coaching, tanning or anything else.",
    suggestions: ["How much is a membership?", "What's in the family plan?", "Are you really open 24/7?", "Do you have tanning?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Fitness Xpress team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Fitness Xpress team, and you'll have an email from us in a minute. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "contract"],
        a: "We have two plans:\n• Individual: $29.99 a month, with 24/7 access, free tanning, a free R3 Fitness Body Blueprint, and easy upgrades or freezes\n• Family: $49.99 a month for 2 adults (or 2 parents and up to 4 children ages 12–23), adding access to Physique Plus Fitness Center and unlimited classes\n\nBoth are 12-month memberships, and you can join online.",
        follow: "What's in the family plan?" },
      { topic: "Family membership", weight: 3, keys: ["family", "household", "spouse", "wife", "husband", "partner", "kids", "children", "my son", "my daughter", "teen"],
        a: "The Family Membership is $49.99 a month and covers 2 adults, or 2 parents and up to 4 children ages 12–23. It includes 24/7 club access, access to Physique Plus Fitness Center, unlimited Cycle, Les Mills, Zumba and Bootcamp classes, free tanning and a free R3 Fitness Body Blueprint." },
      { topic: "24/7 access", weight: 3, keys: ["24/7", "24 7", "24 hour", "24-hour", "all night", "late night", "overnight", "key card", "keycard", "anytime", "around the clock", "midnight", "1am", "2am", "3am", "4am", "11pm", "after 8", "after hours", "middle of the night"],
        a: "Yes! Members 18 and over can get in 24 hours a day, 7 days a week with their key card. Our staff are here Monday to Friday 5am–8pm, Saturday 7:30am–4pm and Sunday 8am–12pm." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "staffed", "front desk", "sunday", "saturday"],
        a: "Members have 24/7 access with a key card (18 and over). The club is staffed Monday to Friday 5am–8pm, Saturday 7:30am–4pm and Sunday 8am–12pm." },
      { topic: "Classes", weight: 3, keys: ["class", "zumba", "les mills", "cycle", "spin", "bootcamp", "boot camp", "group fitness"],
        a: "Unlimited Cycle, Les Mills, Zumba and Bootcamp classes come with the Family Membership ($49.99 a month). I'll have the team send you the current class schedule. What's your name?",
        capture: true },
      { topic: "Tanning", weight: 3, keys: ["tanning", "tan bed", "tanning bed", "sunbed"],
        a: "Tanning is free! Free tanning bed access is included with both the Individual ($29.99/mo) and Family ($49.99/mo) memberships." },
      { topic: "R3 Fitness coaching", weight: 3, keys: ["r3", "coaching", "personal train", "trainer", "coach", "blueprint", "one on one"],
        a: "R3 Fitness coaching works with everyone from the \"out of shape\" to the \"weekend warrior\", for better results in less time without beating up your body. Every membership includes a free R3 Fitness Body Blueprint.\n\nI'll have a coach reach out to set yours up. What's your name?",
        capture: true },
      { topic: "14 Day Metabolic Reboot", weight: 3, keys: ["metabolic", "reboot", "14 day", "14-day", "lose weight", "weight loss", "fat loss", "lose fat"],
        a: "Our 14 Day Metabolic Reboot is a simple, follow-along, day-by-day plan to melt away unwanted fat and jumpstart your journey. Want the details? I'll have the team send them over. What's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "treadmill", "elliptical", "stair", "bike", "weights", "dumbbell", "barbell", "machine", "trx", "battle rope", "cardio", "squat"],
        a: "Strength: a vast collection of dumbbells, barbells and free weights, machines for every major muscle group, TRX suspension training, medicine balls and battle ropes.\n\nCardio: treadmills, step machines, ellipticals, and recumbent and upright bikes, each with your own TV, web and YouTube. You'll never have to sign up for a machine or worry about a time limit." },
      { topic: "Locker rooms", weight: 2, keys: ["locker", "shower", "changing", "bathroom", "restroom", "wifi", "wi-fi"],
        a: "Our full locker rooms have plenty of showers, restrooms, lockers and a changing room, and we clean and sanitize them throughout the day. There's high-speed Wi-Fi throughout the club too." },
      { topic: "Freeze or upgrade", weight: 2, keys: ["freeze", "pause", "upgrade", "cancel"],
        a: "The Individual Membership comes with easy upgrades or freezes. For anything about changing or cancelling your membership, I'll have the front desk get back to you. What's your name?",
        capture: true },
      { topic: "Tour", weight: 2, keys: ["tour", "look around", "stop by", "come by", "see the gym", "visit"],
        a: "Of course! Stop by during staffed hours (Mon–Fri 5am–8pm, Sat 7:30am–4pm, Sun 8am–12pm) and we'll show you around. Want us to expect you? What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "main street", "cheshire"],
        a: "We're at 1020 S. Main Street in Cheshire, CT. Call us any time during staffed hours at (203) 271-0400." }
    ]
  },

  bts: {
    sampleTopic: "Family membership",
    recentLeads: [["Brian Kowalski", "Website chat · 24/7 access", "Joined"], ["Melissa Tran", "Website form · Family membership", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Fitness Xpress! {asked}\n\nMemberships start at $29.99 a month with 24/7 access and free tanning, and our Family plan is $49.99 a month. Stop by any time we're staffed (Mon–Fri 5am–8pm, Sat 7:30am–4pm, Sun 8am–12pm) and we'll show you around.\n\nSee you soon,\nFitness Xpress\n(203) 271-0400"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's what $29.99 a month gets you.”"],
      ["Day 3", "“Free tanning and a free R3 Body Blueprint come with every membership.”"],
      ["Day 7", "“Want to see the gym? Stop by any weekday 5am–8pm and we'll show you around.”"]
    ],
    report: [["36", "new enquiries"], ["14", "answered outside staffed hours"], ["8", "new members"], ["$300", "in new monthly dues"]],
    cta: {
      title: "Want this running at Fitness Xpress?",
      text: "Your home page lists “Unlimited Classes: Cycle, Les Mills, Zumba, Bootcamp” on the Family plan, but there's no class schedule anywhere on the site. And members can get in 24/7, while the front desk is staffed until 8pm on weekdays and noon on Sundays, so late-night questions wait. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
