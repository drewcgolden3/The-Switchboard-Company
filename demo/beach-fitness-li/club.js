/* Beach Fitness, 295 Montauk Highway, Speonk NY 11972 (eastern Long Island).
   Facts come from beachfitnessli.com (Squarespace): /, /about, /class-schedule
   (a schedule image titled for October 2026 that says "For the most up to date
   schedule please download the MindBody App!"), /personal-training, /join.
   Phone 631-801-6262, beachfitnesslongisland@gmail.com. Browser render on
   2026-12-11 confirmed NO form on any page; /join says "If you have any
   questions please email us!" and /personal-training says "please give us a
   call at 631-801-6262." Training prices are not published.
   Photos and logo are the club's own. No owner name is published. */
window.CLUB = {
  slug: "beach-fitness-li",
  name: "Beach Fitness",
  shortName: "Beach Fitness",
  monogram: "BF",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the Beach Fitness front desk",
  website: "beachfitnessli.com",

  colors: {
    ink: "#12303d", "ink-2": "#456270", "ink-3": "#8aa0aa",
    paper: "#fbf9f4", soft: "#eef2ef", line: "#dde5e3",
    accent: "#1e7f94", "accent-ink": "#ffffff"
  },
  fonts: { heading: "Outfit", body: "Inter", headingWeight: 700, headingTrack: "-0.02em" },

  nav: [["Classes", "#schedule"], ["Memberships", "#pricing"], ["The gym", "#services"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Speonk, Long Island · Open daily",
    title: "Get fit on your own terms.",
    sub: "A welcoming Long Island gym with Spin, Strength Lab, Zumba and Pilates Reformer. Start at whatever level you're at and set your own pace.",
    image: "img/hero.jpg",
    alt: "The Beach Fitness building on Montauk Highway in Speonk",
    position: "50% 40%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "295 Montauk Highway, Speonk · 631-801-6262"
  },

  offer: {
    label: "Try it first",
    title: "All-day pass: $20.",
    sub: "Come in for a day, take a class, and see if Beach Fitness feels like your place.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Beach Fitness",
    title: "Fun, supportive, and no judgment.",
    sub: "A community that is passionate, determined, and supportive, whether you're here for a day or committed to years.",
    items: [
      { title: "Group classes", text: "Spin, Strength Lab, Mat Pilates, Zumba and more, led by Beach Fitness instructors. All classes except Pilates Reformer are included with every membership.", meta: "Included with membership" },
      { title: "Pilates Reformer", text: "Reformer classes in a bright studio with a row of reformers by the windows.", meta: "$35 member · $45 non-member" },
      { title: "Personal training", text: "Experienced trainers build a tailor-made program around your individual goals and needs.", meta: "Call for details" },
      { title: "Cardio & strength floor", text: "Treadmills, ellipticals and Arc Trainers, plus free weights, dumbbells, kettlebells and a locker room.", meta: "Open daily" }
    ],
    gallery: [
      ["img/weights.jpg", "Dumbbell rack and benches on the Beach Fitness floor"],
      ["img/spin.jpg", "The spin room"],
      ["img/reformers.jpg", "Pilates reformers by the windows"],
      ["img/strength.jpg", "The strength floor"],
      ["img/studio.jpg", "The group fitness studio"]
    ]
  },

  schedule: {
    eyebrow: "Class schedule",
    title: "Classes through the week.",
    sub: "Spin, Strength Lab, Pilates and Zumba. The club's own schedule notes the most up to date version is in the MindBody app.",
    days: [
      { day: "Monday", classes: [["8:00am", "Spin", "Yale"], ["9:00am", "Strength Lab", "Karyn"], ["9:00am", "Pilates Reformer", "Sheryl"], ["7:00pm", "Zumba", "Cheryl"]] },
      { day: "Tuesday", classes: [["10:15am", "Mat Pilates", "Sheryl"], ["7:00pm", "Zumba", "Kinga"]] },
      { day: "Wednesday", classes: [["8:00am", "Spin", "Yale"], ["9:00am", "Pilates Reformer", "Sheryl"], ["9:00am", "Strength Lab", "Karyn"]] },
      { day: "Thursday", classes: [["10:15am", "Mat Pilates", "Sheryl"], ["7:00pm", "Zumba", "Cheryl"]] },
      { day: "Friday", classes: [["9:00am", "Pilates Reformer", "Sheryl"], ["10:00am", "Strength Plus", "Yale"]] },
      { day: "Saturday", classes: [["8:00am", "Spin", "Yale"], ["9:00am", "Zumba", "Kinga"]] }
    ]
  },

  about: null,

  pricing: {
    eyebrow: "Memberships",
    title: "Simple pricing.",
    sub: "Every membership includes all classes except Pilates Reformer.",
    groups: [
      { name: "Memberships", note: "All classes included except Pilates Reformer", rows: [["Monthly (year contract)", "$55"], ["Six months", "$405"], ["Year, paid in full", "$555"]] },
      { name: "Drop in", note: "No commitment", rows: [["All-day pass", "$20"]] },
      { name: "Pilates Reformer", note: "Priced per class", rows: [["Member", "$35"], ["Non-member", "$45"]] }
    ],
    fine: "Personal training pricing isn't published. Call or ask in chat and the team will follow up."
  },

  amenities: {
    eyebrow: "On the floor",
    title: "What's inside.",
    items: [
      "Battle ropes", "Dumbbells", "Kettlebells", "Free weights", "Jump boxes", "Step benches",
      "Yoga mats & blocks", "Ballet bar", "Locker room", "Treadmills", "Ellipticals", "Arc Trainers"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Leave your name. We'll take it from there.",
    sub: "Tell us what you're interested in and the Beach Fitness team will get back to you.",
    formTitle: "Plan your first visit",
    interests: ["All-day pass", "Membership", "Group classes", "Pilates Reformer", "Personal training"],
    submit: "Send"
  },

  contact: {
    address: "295 Montauk Highway, Speonk, NY 11972",
    phone: "631-801-6262",
    email: "beachfitnesslongisland@gmail.com",
    hours: ["Mon–Fri 6:30am – 8pm", "Saturday 7:30am – 3pm", "Sunday 8am – 3pm"]
  },

  chat: {
    tip: "Hi! Ask me about Beach Fitness: prices, classes, hours…",
    greeting: "Hi! I'm the Beach Fitness assistant. Ask me about memberships, classes, hours, or leave your name and I'll have the team reach out.",
    suggestions: ["How much is a membership?", "What classes do you have?", "Can I try it for a day?", "Tell me about personal training"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Beach Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Beach Fitness team, and you'll have an email from us in a minute. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "contract"],
        a: "Memberships:\n• $55 a month on a year contract\n• $405 for six months\n• $555 for a year paid in full\n\nAll classes are included except Pilates Reformer. Want to try it first? An all-day pass is $20.",
        follow: "Can I try it for a day?" },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "all day pass", "drop in", "drop-in", "one day", "visiting", "guest", "try it", "try out", "trial"],
        a: "An all-day pass is $20. Come in, work out, and take a class to see if it's the right fit." },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "schedule", "spin", "zumba", "strength lab", "strength plus", "mat pilates", "timetable"],
        a: "Group classes this week:\n• Spin: Mon & Wed 8:00am, Sat 8:00am\n• Strength Lab: Mon & Wed 9:00am\n• Strength Plus: Fri 10:00am\n• Mat Pilates: Tue & Thu 10:15am\n• Pilates Reformer: Mon, Wed & Fri 9:00am\n• Zumba: Mon, Tue & Thu 7:00pm, Sat 9:00am\n\nAll classes except Pilates Reformer are included with every membership. The club notes the most up to date schedule is in the MindBody app." },
      { topic: "Pilates Reformer", weight: 3, keys: ["reformer", "pilates"],
        a: "Pilates Reformer classes are $35 for members and $45 for non-members. They run Monday, Wednesday and Friday at 9:00am, and Mat Pilates is included with membership on Tuesday and Thursday at 10:15am." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "private", "consultation", "tailor"],
        a: "Yes. Our experienced trainers build a tailor-made program around your goals and needs. Pricing isn't posted, so I'll have the team reach out with details. What's your name?",
        capture: true },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "first visit", "first time", "new to"],
        a: "We'd love to have you in! Everyone is welcome, whatever level you're starting at. Tell us a good time and we'll set up your first visit. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "sunday", "saturday", "weekend", "weekday"],
        a: "We're open daily:\n• Monday to Friday: 6:30am to 8pm\n• Saturday: 7:30am to 3pm\n• Sunday: 8am to 3pm" },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machines", "treadmill", "cardio", "weights", "kettlebell", "locker", "battle rope"],
        a: "We have free weights, dumbbells, kettlebells, battle ropes, jump boxes and step benches, plus treadmills, ellipticals and Arc Trainers. There are also yoga mats and blocks, a ballet bar and a locker room." },
      { topic: "Beginners", weight: 3, keys: ["beginner", "never worked out", "out of shape", "intimidat", "nervous", "starting out", "level"],
        a: "You're welcome here. Beach Fitness is for everyone, regardless of what level they're starting at. It's all about your own journey, so you only have to live up to your own standards." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "montauk highway", "speonk", "parking", "long island"],
        a: "We're at 295 Montauk Highway in Speonk, NY 11972. You can call us at 631-801-6262." }
    ]
  },

  bts: {
    sampleTopic: "All-day pass",
    recentLeads: [["Dana Whitfield", "Website chat · Membership", "Joined"], ["Marcus Hale", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Beach Fitness! {asked}\n\nWe're open daily, memberships are $55 a month on a year contract, and an all-day pass is $20 if you'd like to try us first. Just reply with a time that works and we'll get you started.\n\nSee you soon,\nBeach Fitness\n631-801-6262"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Want to try us first? An all-day pass is $20.”"],
      ["Day 7", "“We'd love to see you. Want us to save you a spot in a class?”"]
    ],
    report: [["32", "new enquiries"], ["14", "came in for a visit"], ["7", "new members"], ["$385", "in new monthly dues (7 members × $55)"]],
    cta: {
      title: "Want this running at Beach Fitness?",
      text: "Right now there's no form on any page of the site. The Contact page says “If you have any questions please email us!” and Personal Training says “please give us a call at 631-801-6262.” Switchboard captures a name and email the moment someone asks, answers in seconds, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
