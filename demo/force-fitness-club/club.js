/* Force Fitness Club, 63-03 Fresh Pond Road, Ridgewood (Queens), NY 11385.
   24/7 gym, group classes, FitCamp (CrossFit-style coached training).
   Facts come from forcefitnessclub.com (WordPress): /, /about-us/, /class-schedule/,
   /force-fitcamp/, /contact-us/, checked 2026-12-12. Holiday popup (Popup Maker #3225,
   auto-opens on the home page) reads: "HO HO HOLY GAINS! ... ONLY $25 TO JOIN (Normally $65)
   NO MEMBERSHIP DUES UNTIL JANUARY 4! 24/7 GYM ACCESS". Phone (718) 497-9090,
   info@forcefitnessclub.com. 3-day pass signup is an external portal
   (clubs.healthclubsystems.com). Photos are the club's own site images. Owner not named. */
window.CLUB = {
  slug: "force-fitness-club",
  name: "Force Fitness Club",
  shortName: "Force",
  monogram: "FFC",
  logo: "img/logo.png",
  contactPerson: "the Force team",
  website: "forcefitnessclub.com",

  colors: {
    ink: "#111111", "ink-2": "#4a4a4a", "ink-3": "#8a8a8a",
    paper: "#f6f5f1", soft: "#ebe9e2", line: "#dad7cd",
    accent: "#f6d500", "accent-ink": "#111111"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "0.005em", headingCase: "uppercase" },

  nav: [["Holiday deal", "#about"], ["Classes", "#schedule"], ["Memberships", "#pricing"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Ridgewood, Queens · Open 24/7 · Free parking",
    title: "This isn't just a gym. This is Force.",
    sub: "12,000 sq ft of strength and cardio, coach-led classes and FitCamp, and a crew that shows up. Since 2008.",
    image: "img/hero.jpg",
    alt: "Members mid push-up on kettlebells in a Force Fitness FitCamp session",
    position: "50% 40%",
    cta: "Get your free 3-day pass",
    secondary: ["Holiday deal", "#about"],
    meta: "63-03 Fresh Pond Road, Ridgewood · (718) 497-9090"
  },

  offer: {
    label: "Holiday special",
    title: "$25 to join (normally $65). No dues until January 4.",
    sub: "24/7 gym access. Santa's giving you the gift of fitness this holiday season.",
    cta: "Claim the holiday deal"
  },

  services: {
    eyebrow: "Inside Force",
    title: "Lift. Sweat. Repeat.",
    sub: "Pick your access and switch it up anytime.",
    items: [
      { title: "24/7 gym", text: "Strength and cardio, any time, day or night.", meta: "From $9/week" },
      { title: "Group classes", text: "ForceFit, Yoga, Pump & Pedal, Bootcamp and more.", meta: "Unlimited with Tier 2" },
      { title: "FitCamp", text: "Coach-led, CrossFit-style training scaled to you.", meta: "Unlimited with Tier 2" },
      { title: "Personal training", text: "One-on-one programs, plus Force Fit+ virtual coaching.", meta: "See front desk" }
    ],
    gallery: [
      ["img/spin.jpg", "A member on a spin bike at Force Fitness Club"],
      ["img/dance.jpg", "Members leaping in a high-energy group class"],
      ["img/floor.jpg", "The strength and cardio floor at Force"],
      ["img/group.jpg", "A FitCamp group with kettlebells and med balls"]
    ]
  },

  schedule: {
    eyebrow: "Class schedule",
    title: "Classes all week.",
    sub: "Sign-in sheet for classes opens 45 minutes before class at the front desk.",
    days: [
      { day: "Sunday", classes: [["8:00am", "BootCamp Blitz", "Eszter"], ["9:00am", "Power Hour", "Eszter"]] },
      { day: "Monday", classes: [["6:00am", "Sunrise Sculpt", "Eszter"], ["7:00am", "Power Hour", "Eszter"], ["6:30pm", "Core Power", "Kirlos"], ["6:30pm", "ForceFit", "Jay"], ["7:00pm", "Bootcamp", "Kirlos"]] },
      { day: "Tuesday", classes: [["6:00am", "Sunrise Sculpt", "Eszter"], ["7:00am", "BootCamp Blitz", "Eszter"], ["6:30pm", "ForceFit", "Jay"], ["7:15pm", "Pump & Pedal", "Jay"], ["7:30pm", "Yoga", "Silvana"]] },
      { day: "Wednesday", classes: [["7:00am", "Total Body Pump", "Eszter"], ["8:00am", "Cardio Strength", "Iudith"], ["6:30pm", "ForceFit", "Jay"], ["7:15pm", "Pump & Pedal", "Jay"]] },
      { day: "Thursday", classes: [["6:00am", "Sunrise Sculpt", "Eszter"], ["7:00am", "Total Body Pump", "Eszter"], ["6:30pm", "ForceFit", "Jay"]] },
      { day: "Saturday", classes: [["8:00am", "ForceFit", "Jay"], ["9:00am", "ForceFit", "Jay"]] }
    ]
  },

  about: {
    eyebrow: "Holiday special",
    title: "Ho ho holy gains!",
    paragraphs: [
      "Santa's giving you the gift of fitness this holiday season. Join for $25 instead of $65, with no membership dues until January 4 and 24/7 gym access.",
      "Eat the cookies. Enjoy the holidays. Lift something heavy."
    ],
    chips: ["$25 to join", "Normally $65", "No dues until Jan 4", "24/7 access"],
    image: "img/holiday.jpg",
    alt: "Force Fitness Club's muscular Santa holiday special graphic"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Two tiers. Open 24/7.",
    sub: "Transparent fees. Every plan includes 24-hour access to the club.",
    groups: [
      { name: "Tier 1: 24/7 Gym", note: "Cardio and strength facility", rows: [["Per week", "$9"], ["24-hour access", "Included"]] },
      { name: "Tier 2: All-Access", note: "Group Fitness + FitCamp", rows: [["Per week", "$19"], ["24-hour access", "Included"], ["Unlimited classes", "Included"], ["FitCamp", "Included"]] },
      { name: "Try or save", note: "Ask the front desk for details", rows: [["Trial", "Free 3-day pass"], ["FDNY, NYPD, military, BOE", "15% off"], ["Families of 3 or more", "15% off"]] }
    ],
    fine: "Add-ons: personal training and Force Fit+ virtual coaching. Private personal and group training are available, see the front desk for details."
  },

  amenities: null,
  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're after and we'll set up your free 3-day pass or a look around.",
    formTitle: "Get your free 3-day pass",
    interests: ["Free 3-day pass", "Holiday special", "Tier 1 membership", "Tier 2 membership", "FitCamp", "Personal training", "Group classes"],
    submit: "Send"
  },

  contact: {
    address: "63-03 Fresh Pond Road, Ridgewood, NY 11385",
    phone: "(718) 497-9090",
    email: "info@forcefitnessclub.com",
    hours: ["Open 24/7 for members (code access)", "Front desk: Mon-Fri 9am-1pm, 3pm-10pm; Sat-Sun 9am-8pm", "Free parking 7 days a week"]
  },

  chat: {
    tip: "Hi! Ask me anything about Force: holiday deal, prices, classes…",
    greeting: "Hi! I'm the Force Fitness Club assistant. Ask me about the holiday special, memberships, classes, hours or the free 3-day pass.",
    suggestions: ["What's the holiday special?", "How much is a membership?", "When are classes?", "Can I try it first?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Force team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Force team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Holiday special", weight: 3, keys: ["holiday", "special", "santa", "promo", "promotion", "christmas", "january", "$25", "25 to join", "deal", "sale"],
        a: "The holiday special is $25 to join (normally $65), with no membership dues until January 4 and 24/7 gym access. Want me to have the team set you up?",
        capture: true },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "weekly", "per week", "monthly", "sign up", "rates", "fee"],
        a: "Two tiers, both with 24-hour access:\n• Tier 1, 24/7 Gym: $9/week\n• Tier 2, All-Access: $19/week, with unlimited classes (ForceFit, Yoga, BootCamp, Power Hour, FitCamp and more)\n\nRight now joining is $25 instead of $65, with no dues until January 4.",
        follow: "What's the holiday special?" },
      { topic: "Free 3-day pass", weight: 3, keys: ["free pass", "3-day", "3 day", "three day", "trial", "try it", "try out", "day pass", "guest", "free trial", "try first"],
        a: "You can grab a free 3-day pass and see the difference, no strings. Tell me your name and I'll have the team follow up, or ask for it at the front desk.",
        capture: true },
      { topic: "Class schedule", weight: 3, keys: ["class", "classes", "schedule", "yoga", "spin", "bootcamp", "boot camp", "forcefit", "power hour", "sculpt", "pump", "pedal", "core"],
        a: "Classes run through the week, including ForceFit, BootCamp Blitz, Power Hour, Sunrise Sculpt, Total Body Pump, Pump & Pedal, Core Power and Yoga. Sign-in sheets open 45 minutes before class at the front desk. Ask me about a specific day for exact times." },
      { topic: "Yoga", weight: 4, keys: ["yoga"],
        a: "Yoga is on Tuesdays, 7:30pm to 8:30pm with Silvana. Yoga is included with Tier 2 ($19/week)." },
      { topic: "FitCamp", weight: 3, keys: ["fitcamp", "fit camp", "crossfit", "coached", "results program"],
        a: "FitCamp is our coach-led, CrossFit-style group training, scaled to your level. It's included with Tier 2 ($19/week) along with unlimited classes." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "private training", "virtual", "force fit+", "coaching"],
        a: "Personal training, private and group training, and Force Fit+ virtual coaching are available as add-ons. Details are set with the front desk.\n\nI'll have the team reach out. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "late night", "early morning", "what time", "front desk"],
        a: "The club is open 24/7 for members using their code. The front desk is staffed Mon-Fri 9am-1pm and 3pm-10pm, and Sat-Sun 9am-8pm." },
      { topic: "Discounts", weight: 3, keys: ["discount", "military", "veteran", "fdny", "nypd", "police", "firefighter", "teacher", "boe", "family", "families", "student"],
        a: "There's 15% off for FDNY, NYPD, military, BOE and families of 3 or more. Check with the front desk for details." },
      { topic: "Parking", weight: 2, keys: ["parking", "park", "car"],
        a: "Free parking is available 7 days a week." },
      { topic: "Cancel", weight: 3, keys: ["cancel", "cancellation", "quit", "end my membership"],
        a: "Cancellations are handled through the Cancellation page on the site. Our team can point you to it, just ask at the front desk or call (718) 497-9090." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "fresh pond", "ridgewood", "queens", "maspeth", "glendale", "middle village"],
        a: "We're at 63-03 Fresh Pond Road in Ridgewood, NY 11385, serving Ridgewood, Middle Village, Maspeth, Glendale and neighborhoods in Queens and Brooklyn. Call (718) 497-9090." }
    ]
  },

  bts: {
    sampleTopic: "Free 3-day pass",
    recentLeads: [["Dana Whitfield", "Website chat · Holiday special", "Joined"], ["Marcus Lowell", "Website form · Free 3-day pass", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Force Fitness Club! {asked}\n\nWe're open 24/7, memberships start at $9/week, and right now joining is $25 (normally $65) with no dues until January 4. Reply with a time and we'll have your free 3-day pass ready.\n\nSee you soon,\nForce Fitness Club\n(718) 497-9090"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Your free 3-day pass is ready when you are.”"],
      ["Day 3", "“Here's this week's class schedule, {first}. Pick one and we'll see you there.”"],
      ["Day 7", "“The holiday special ends soon. Want us to get you set up?”"]
    ],
    report: [["40", "new enquiries"], ["18", "used a free 3-day pass"], ["9", "new members"], ["$111", "in new weekly dues (6 Tier 1, 3 Tier 2)"]],
    cta: {
      title: "Want this running at Force?",
      text: "Your holiday special is a great offer, but the footer still reads “© 2023”, and the “Today's Class Schedule” box on the home page says “No upcoming events for today”. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
