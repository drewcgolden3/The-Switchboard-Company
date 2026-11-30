/* Soules Sports & Fitness ("Soules Fitness 24/7"), 925 Pleasant St, Lee MA
   01238. Family-run 24/7 gym, Berkshire County. Founder & owner Justin
   Soules (/trainers). (413) 394-4906, soulesfitness@gmail.com.
   Facts come from soulesfitness.com (Wix): /, /about-us, /classes,
   /trainers, /pricing (prices are a screenshot image, read 2026-11-30),
   /thescoop, /golf, /contact-us, plus the GymMaster class calendar embedded
   on /classes (soulesfitness.gymmasteronline.com/portal/classcalendar),
   week of Nov 30 2026. Testimonials are the three on the home page.
   Photos are their own, from the site's home page gallery (the one
   88aac0_... image on the home page is stock and is not used).
   Not published: staffed hours, whether classes are included in a
   membership, golf tournament date. Pitch angles: home page "Get Started"
   goes to the member portal login screen; The Scoop still leads with the
   Summer Body program that "Starts MONDAY JUNE 15TH".
   Don't add claims that aren't on their site. */
window.CLUB = {
  slug: "soules-fitness",
  name: "Soules Sports & Fitness",
  shortName: "Soules",
  monogram: "SF",
  logo: null,
  logoName: true,
  contactPerson: "Justin",
  website: "soulesfitness.com",

  colors: {
    ink: "#141414",
    "ink-2": "#474747",
    "ink-3": "#8a8a8a",
    paper: "#f7f6f4",
    soft: "#eeeae6",
    line: "#dedad5",
    accent: "#c0161f",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 600, headingTrack: "0.005em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Classes", "#schedule"], ["Pricing", "#pricing"], ["Reviews", "#reviews"]],

  hero: {
    eyebrow: "Lee, MA · Berkshire County's 24-hour gym",
    title: "More than a gym. It's a community.",
    sub: "A family-run gym in Lee, open 24 hours a day, with new equipment, group classes for every level and personal trainers who know your name.",
    image: "img/hero.jpg",
    alt: "Cardio machines and the strength floor at Soules Sports & Fitness",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See pricing", "#pricing"],
    meta: "Open 24/7 · 925 Pleasant St, Lee · (413) 394-4906"
  },

  offer: {
    label: "Try it out",
    title: "Day pass $12. Week pass $30.",
    sub: "Come see the new equipment and the new classroom before you commit. Monthly memberships start at $45.",
    cta: "Plan my visit"
  },

  services: {
    eyebrow: "Soules Sports & Fitness",
    title: "Open gym, training and classes.",
    sub: "Since January 2016, a place where people build friendships, feel safe and supported, and get stronger together.",
    items: [
      { title: "Open 24/7", text: "Use any of the new equipment whenever it suits you: 16 cardio machines, 12 Matrix strength machines, a cable machine, squat racks, dumbbells, kettlebells and a stretch zone.", meta: "From $45/mo" },
      { title: "Group classes", text: "Bootcamp, Power, Elevate, Cardio Combat, Dance Fit, TRX Fusion, MetCon, Lifting 101 and more, in the new classroom.", meta: "Every level" },
      { title: "Senior fitness", text: "Weekday morning classes built for balance, bone density, strength and mobility, at your own pace.", meta: "10:30am weekdays" },
      { title: "Personal training", text: "Certified trainers for strength, weight loss, injury recovery and sport performance. Half-hour, 45-minute, hour and partner sessions.", meta: "From $45/session" }
    ],
    gallery: [
      ["img/rack.jpg", "Squat rack and plates on the strength floor"],
      ["img/airbikes.jpg", "Air bikes and spin bikes"],
      ["img/studio.jpg", "Medicine balls, mats and the stretch zone"],
      ["img/team.jpg", "A family in the strength area at Soules"],
      ["img/hero.jpg", "The cardio floor"]
    ]
  },

  schedule: {
    eyebrow: "Group classes",
    title: "Classes all week.",
    sub: "A typical week in the classroom. The live calendar is in the Soules member portal.",
    days: [
      { day: "Monday", classes: [["5:30am", "Bootcamp", "Josh"], ["9:00am", "Dance Fit", "Christine"], ["10:30am", "Senior Strength + Stretch = Balance", "Deaglán"], ["5:30pm", "MetCon", "Deaglán"]] },
      { day: "Tuesday", classes: [["6:00am", "Power", "Deaglán"], ["9:00am", "Cardio Combat", "Christine"], ["10:30am", "Senior 3 x 20", "Christine"], ["5:30pm", "Strength Training", "Michelle"]] },
      { day: "Wednesday", classes: [["9:00am", "TRX Fusion", "Deaglán"], ["10:30am", "Senior Strength + Stretch = Balance", "Justin"], ["5:30pm", "W.O.D.", "Deaglán"]] },
      { day: "Thursday", classes: [["6:00am", "Elevate", "Deaglán"], ["9:00am", "Mix It Up", "Michelle"], ["10:30am", "Senior Circuit", "Michelle"], ["5:30pm", "Bootcamp", "Ama"]] },
      { day: "Friday", classes: [["5:30am", "Lifting 101", "Josh"], ["9:00am", "H.I.I.T.", "Michelle"], ["10:30am", "Senior Strength + Stretch = Balance", "Josh"]] },
      { day: "Saturday", classes: [["8:00am", "Kettlebell Cross Training", "Justin"]] },
      { day: "Sunday", classes: [["9:00am", "Power", "Deaglán"]] }
    ]
  },

  about: {
    eyebrow: "Our gym's story",
    title: "From a basement gym in Becket.",
    paragraphs: [
      "Soules Sports & Fitness was started by Justin Soules, who grew up in Lee. After working at a community-center gym in the area, he went out on his own, training clients and small groups in his basement gym in Becket, and opened Soules in January 2016.",
      "It's still a family-run business with the same focus: helping the community be the healthiest version of themselves, with fun group classes, personalized training and an atmosphere that's welcoming, not intimidating."
    ],
    chips: ["Family-run", "Since 2016", "Open 24/7"],
    image: "img/family.jpg",
    alt: "The family behind Soules Sports & Fitness under the Soules banner"
  },

  pricing: {
    eyebrow: "Pricing",
    title: "Simple, local pricing.",
    sub: "Monthly, pay up front, or grab a pass.",
    groups: [
      { name: "Monthly", note: "Recurring", rows: [["Monthly", "$45/mo"], ["Student monthly", "$35/mo"], ["Family", "$45/mo + $30 per additional member"]] },
      { name: "Paid up front", note: "Membership terms", rows: [["3 months", "$165"], ["6 months", "$300"], ["1 year", "$500"], ["Student 3 months", "$120"], ["Family 3 months (3 people)", "$300"]] },
      { name: "Class packs & passes", note: "No long-term commitment", rows: [["Day pass", "$12"], ["Week pass", "$30"], ["10 pack", "$80"], ["20 pack", "$150"]] },
      { name: "Personal training", note: "Single · 5 sessions · 10 sessions", rows: [["Half hour", "$45 · $215 · $420"], ["45 minutes", "$60 · $290 · $570"], ["One hour", "$75 · $365 · $700"], ["Dual training, 1 hour", "$110 · $540 · $1,050"]] }
    ],
    fine: "For a student membership, email a photo of your student ID to soulesfitness@gmail.com."
  },

  amenities: {
    eyebrow: "On the floor",
    title: "Everything you need.",
    items: [
      "Open 24 hours", "16 cardio machines", "12 Matrix strength machines", "Cable machine", "Squat racks", "Dumbbells & kettlebells",
      "Stretch zone", "New classroom", "Senior fitness classes", "Personal training", "Family memberships", "Student rates"
    ]
  },

  quotes: {
    eyebrow: "Member testimonials",
    title: "What members say.",
    items: [
      ["I've been at Soules since they opened. From the great staff to the classes that accommodate all levels of fitness. It's a great gym, not intimidating and very welcoming.", "Nancy"],
      ["Wonderful trainers at Soules! You're always greeted with a friendly hello and the exercises are varied and suited to each person.", "Barbara"],
      ["I take the senior fitness classes. The instructors are fun, motivating, knowledgable and the atmosphere is so down to earth and so comfortable. It's a fantastic gym!", "Shelley"]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Day or week pass", "Monthly membership", "Family membership", "Student membership", "Personal training", "Group classes", "Senior fitness"],
    submit: "Send"
  },

  contact: {
    address: "925 Pleasant St, Lee, MA 01238",
    phone: "(413) 394-4906",
    email: "soulesfitness@gmail.com",
    hours: ["Open 24 hours a day, 7 days a week"]
  },

  chat: {
    tip: "Hi! Ask me anything about Soules: prices, classes, training…",
    greeting: "Hi! I'm the Soules Sports & Fitness assistant. Ask me about memberships, day passes, classes, personal training or anything else.",
    suggestions: ["How much is a membership?", "Are you really open 24/7?", "Do you have classes for seniors?", "How much is personal training?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Justin get back to you directly.",
    done: "Got it, {first}! I've passed this to Justin, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates"],
        a: "A membership is $45 a month (students $35). Prefer to pay up front? It's $165 for 3 months, $300 for 6 months or $500 for a year.\n\nYou also get access around the clock: we're open 24 hours a day.",
        follow: "Can I try it for a day?" },
      { topic: "Day & week passes", weight: 3, keys: ["day pass", "week pass", "drop in", "drop-in", "one day", "try it", "visiting", "class pack", "10 pack", "20 pack", "punch"],
        a: "A day pass is $12 and a week pass is $30. If you'd rather come in now and then, class packs are $80 for 10 or $150 for 20." },
      { topic: "24/7 access", weight: 3, keys: ["24/7", "24 7", "24 hour", "hours", "open", "close", "what time", "late night", "early morning", "weekend"],
        a: "We're open 24 hours a day, 7 days a week. Soules is Berkshire County's only 24-hour gym, so come in whenever it suits you." },
      { topic: "Family membership", weight: 3, keys: ["family", "household", "spouse", "wife", "husband", "partner", "kids"],
        a: "Family membership is $45 a month, plus $30 for each additional member. Or pay up front: a family 3-month membership is $300 for 3 people." },
      { topic: "Student membership", weight: 3, keys: ["student", "college", "high school", "student id"],
        a: "Students pay $35 a month, or $120 for 3 months. Just email a photo of your student ID to soulesfitness@gmail.com." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "pt session", "coach"],
        a: "Personal training is $45 for a half hour, $60 for 45 minutes or $75 for an hour, with savings on 5 and 10 session packs (10 hours is $700). Training with a partner is $110 an hour.\n\nWant me to have Justin match you with a trainer? What's your name?",
        capture: true },
      { topic: "Senior fitness", weight: 4, keys: ["senior", "seniors", "senior class", "senior classes", "my mom", "my mother", "my dad", "my father", "older", "retired", "balance", "mobility", "bone density", "arthritis"],
        a: "Yes! We run senior classes every weekday at 10:30am: Strength + Stretch = Balance, 3 x 20 and a senior circuit. They focus on balance, bone density, strength and mobility, and you work at your own pace." },
      { topic: "Group classes", weight: 2, keys: ["class", "classes", "bootcamp", "hiit", "trx", "dance", "cardio combat", "kettlebell", "metcon", "lifting 101", "schedule"],
        a: "We have classes most days in the new classroom: early-morning Bootcamp, Power, Elevate and Lifting 101, 9am Dance Fit, Cardio Combat, TRX Fusion and H.I.I.T., weekday senior classes at 10:30am, and 5:30pm MetCon, Strength Training and Bootcamp. Saturday is Kettlebell Cross Training at 8am.\n\nAsk me about a day, like \"what's on Tuesday?\"" },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machines", "squat rack", "dumbbell", "free weight", "cardio machine", "treadmill", "matrix"],
        a: "The floor has 16 cardio machines, 12 Matrix strength machines, a cable machine, squat racks, dumbbells and kettlebells, plus a stretch zone and a new classroom." },
      { topic: "Golf tournament", weight: 3, keys: ["golf", "tournament", "sponsor", "sponsorship", "tee sign"],
        a: "The Soules Golf Tournament is a 10am shotgun start with lunch to follow. Sponsorships are $300 (Bronze), $500 (Silver, one golfer included) and $1,000 (Gold, two golfers).\n\nWant me to have Justin send you the details? What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "pleasant st"],
        a: "We're at 925 Pleasant St in Lee. Call us at (413) 394-4906 or email soulesfitness@gmail.com." }
    ]
  },

  bts: {
    sampleTopic: "Monthly membership",
    recentLeads: [["Megan Callahan", "Website chat · Senior fitness", "Booked"], ["Tyler Brennan", "Website form · Personal training", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Soules Sports & Fitness! {asked}\n\nWe're open 24 hours a day at 925 Pleasant St in Lee. Memberships start at $45 a month, or grab a $12 day pass and see the gym for yourself. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nSoules Sports & Fitness\n(413) 394-4906"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“A $12 day pass is the easiest way to try us. When works for you?”"],
      ["Day 7", "“$45 a month, open 24/7. Want us to get you set up?”"]
    ],
    report: [["34", "new enquiries"], ["15", "came in for a visit"], ["8", "new members"], ["$360", "in new monthly dues"]],
    cta: {
      title: "Want this running at Soules?",
      text: "Right now the big “Get Started” button on your home page takes a new visitor straight to the member portal's sign-in screen, and The Scoop still leads with the Summer Body program that “Starts MONDAY JUNE 15TH”. Switchboard answers every question in seconds, day or night (fitting for a 24-hour gym), captures every lead and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
