/* Always Fit Athletic Club, 181 Central Street, Woodsville NH 03785.
   Family-owned fitness and racquetball center. Phone 603-747-8006,
   info@alwaysfitathletic.com (plain text on the site, no mailto link).
   No owner or manager is named on the club's own site.
   Facts come from alwaysfitathletic.com (/, /About-Us.html, /Memberships.html,
   /Personal-Training.html, /Fitness-Classes.html incl. the class schedule
   image, /Contact-Us.html) and the club's own Virtuagym web shop
   (alwaysfitathletic.virtuagym.com), checked 2026-12-08. Photos are from the
   club's own site. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "always-fit-athletic",
  name: "Always Fit Athletic Club",
  shortName: "Always Fit",
  monogram: "AF",
  logo: "img/logo.png",
  contactPerson: "the Always Fit team",
  website: "alwaysfitathletic.com",

  colors: {
    ink: "#2b2b2d",
    "ink-2": "#4d4d4f",
    "ink-3": "#8c8c8f",
    paper: "#f8f8f4",
    soft: "#eef0e6",
    line: "#dfe1d5",
    accent: "#a6ce39",
    "accent-ink": "#232325"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 800, headingTrack: "0", headingCase: "uppercase" },

  nav: [["The club", "#services"], ["Classes", "#schedule"], ["Memberships", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Woodsville, NH · Family owned",
    title: "Always Fit. It's a way of life.",
    sub: "A family-owned fitness and racquetball center in Woodsville, with group classes, personal training, and a friendly community.",
    image: "img/hero.jpg",
    alt: "The Always Fit Athletic Club building on Central Street in Woodsville",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "181 Central Street, Woodsville · 603-747-8006"
  },

  offer: null,

  services: {
    eyebrow: "Always Fit Athletic Club",
    title: "Everything you need to stay fit.",
    sub: "Cardio, strength, group classes and court sports under one roof, serving the greater Woodsville area.",
    items: [
      { title: "Cardio and strength", text: "Treadmills, ellipticals, arc trainers, upright and recumbent bikes, stepmills, rowers, selectorized circuit training and free weights.", meta: "Open 7 days" },
      { title: "Group classes", text: "AF45 functional group training, Spin and Spin & Pump, taught by certified instructors.", meta: "Free for members" },
      { title: "Personal training", text: "NASM-certified coach Alex Oakes offers in-person and online coaching, with strength and nutrition support.", meta: "Call to get started" },
      { title: "Court sports and more", text: "Racquetball, basketball, wallyball and badminton, plus tanning and a sauna.", meta: "Racquetball center" }
    ],
    gallery: [
      ["img/cardio.jpg", "Treadmills on the cardio floor"],
      ["img/weights.jpg", "Dumbbell racks and benches"],
      ["img/spin.jpg", "Spin bikes in the class room"],
      ["img/machines.jpg", "Selectorized strength machines"],
      ["img/stepmill.jpg", "A stepmill on the cardio floor"]
    ]
  },

  schedule: {
    eyebrow: "Group classes",
    title: "Spin, AF45 and more.",
    sub: "AF45 is 45 minutes of functional group training. Classes are free for members. Schedule is subject to change.",
    days: [
      { day: "Monday", classes: [["5:00am", "AF45", "Chey"]] },
      { day: "Tuesday", classes: [["6:00am", "AF45", "Louisa"]] },
      { day: "Wednesday", classes: [["5:00am", "AF45", "Chey"], ["6:00pm", "Spin", "Janeen"]] },
      { day: "Thursday", classes: [["6:00am", "AF45", "Louisa"], ["6:00pm", "Spin", "Janeen"]] },
      { day: "Friday", classes: [["5:00am", "AF45", "Chey"]] },
      { day: "Saturday", classes: [["8:15am", "Spin & Pump", "Janeen"]] }
    ]
  },

  about: {
    eyebrow: "Our instructors",
    title: "Certified, local and welcoming.",
    paragraphs: [
      "Louisa Noble and Cheyenne Dunnells teach AF45 and hold NASM personal training and group training certifications. Janeen Nemes has taught spin for 20 years, and Bree Swart is an American Sports and Fitness Pilates instructor.",
      "Alex Oakes is a NASM-certified coach who lost over 130 pounds naturally and helps members build strength, body composition and consistency."
    ],
    chips: ["NASM-certified", "Family owned", "Spin family"],
    image: "img/court.jpg",
    alt: "The group class room at Always Fit"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Memberships for every age.",
    sub: "Each includes gym access and select classes. New members: stop in to get started.",
    groups: [
      { name: "Adult (23-59)", note: "Gym access and select classes", rows: [["1 month", "$65"], ["3 month", "$60/mo"], ["6 month", "$55/mo"], ["Adult recurring", "$60/mo"]] },
      { name: "Senior (60+)", note: "Gym access and select classes", rows: [["1 month", "$55"], ["3 month", "$50/mo"], ["6 month", "$45/mo"], ["12 month", "$40/mo"]] },
      { name: "Young Adult (18-22)", note: "Gym access and select classes", rows: [["1 month", "$50"], ["3 month", "$48/mo"], ["6 month", "$45/mo"], ["12 month", "$40/mo"]] },
      { name: "Family and more", note: "Family: 2 adults and up to 2 kids under 18", rows: [["Family, 1 month", "$150"], ["Junior Plus (12-17), 1 month", "$45"], ["First responder / military", "from $50/mo"], ["36-visit punch card, adult", "$180"]] }
    ],
    fine: "Video on demand is not included in memberships. Family members are added in person at the gym. Punch cards expire after 6 months."
  },

  amenities: {
    eyebrow: "At the club",
    title: "Under one roof.",
    items: [
      "Cardio equipment", "Free weights", "Circuit training", "Group classes", "Spin", "Personal training",
      "Racquetball", "Basketball", "Wallyball", "Badminton", "Tanning", "Sauna"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Membership", "Group classes", "Personal training", "Family membership", "Racquetball", "Tanning"],
    submit: "Send"
  },

  contact: {
    address: "181 Central Street, Woodsville, NH 03785",
    phone: "603-747-8006",
    email: "info@alwaysfitathletic.com",
    hours: ["Mon-Thu 5am-9pm", "Fri 5am-8pm", "Sat & Sun 8am-1pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Always Fit: memberships, classes, hours…",
    greeting: "Hi! I'm the Always Fit Athletic Club assistant. Ask me about memberships, classes, personal training, hours or anything else.",
    suggestions: ["How much is a membership?", "What are your hours?", "What classes do you have?", "Do you offer personal training?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Always Fit team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Always Fit team, and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "adult"],
        a: "Adult memberships (ages 23-59) are $65 for 1 month, $60/mo on a 3-month term, $55/mo on 6 months, or $60/mo recurring. All include gym access and select classes. Seniors, young adults, juniors, families and first responders have their own rates.\n\nNew members: please stop in to get started.",
        follow: "Do you have senior memberships?" },
      { topic: "Senior membership", weight: 6, keys: ["senior", "60+", "over 60", "retired"],
        a: "Senior memberships (age 60+) are $55 for 1 month, $50/mo on 3 months, $45/mo on 6 months, and $40/mo on 12 months. They include gym access and select member-included classes." },
      { topic: "Young adult and junior", weight: 6, keys: ["young adult", "college", "student", "teen", "junior", "kid", "child", "youth"],
        a: "Young adult memberships (ages 18-22) start at $50 for 1 month, down to $40/mo on 12 months. Junior Plus (ages 12-17) is $45 for 1 month, down to $35/mo on 12 months; for ages 12-13 a parent must be present. Under-18s need a parent or guardian to sign a consent form." },
      { topic: "Family membership", weight: 6, keys: ["family", "spouse", "wife", "husband", "couple", "kids"],
        a: "The Family membership covers 2 adults and up to 2 kids under 18 for $150 for 1 month, with lower monthly rates on longer terms. Each additional kid is $10. Family members are added in person at the gym." },
      { topic: "First responder and military", weight: 6, keys: ["military", "veteran", "first responder", "police", "firefighter", "discount", "special needs"],
        a: "First responder and military memberships are $50 for 1 month or $45/mo recurring. There's also a special needs membership at $55 for 1 month or $50/mo recurring." },
      { topic: "Punch card", weight: 6, keys: ["punch card", "punch", "visits", "36 visit"],
        a: "A 36-visit punch card is $180 for adults (23-59), $165 for seniors, $135 for young adults and $150 for military or first responders. Punch cards expire after 6 months." },
      { topic: "Class schedule", weight: 3, keys: ["class", "classes", "schedule", "af45", "spin", "pilates", "pump", "group fitness", "group class"],
        a: "Group classes:\n• Mon 5am: AF45 with Chey\n• Tue 6am: AF45 with Louisa\n• Wed 5am AF45 with Chey, 6pm Spin with Janeen\n• Thu 6am AF45 with Louisa, 6pm Spin with Janeen\n• Fri 5am: AF45 with Chey\n• Sat 8:15am: Spin & Pump with Janeen\n\nClasses are free for members and the schedule is subject to change." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "coach", "one on one", "1 on 1", "nutrition", "alex"],
        a: "Alex Oakes is a NASM-certified coach who offers in-person and online coaching, with strength, body composition and nutrition support. I can have the team reach out to set it up. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "weekend", "sunday", "saturday"],
        a: "We're open Mon-Thu 5am-9pm, Fri 5am-8pm, and Sat & Sun 8am-1pm." },
      { topic: "Age rules", weight: 3, keys: ["age", "how old", "age requirement", "under 18", "weight room", "minor"],
        a: "Due to insurance rules: 12 and under may use the basketball court with a parent or guardian; 13-14 may use all fitness areas except the weight room with a parent or guardian; 15-16 may use the fitness areas, and the weight room with a parent or guardian; 17 and older can use the whole facility. Anyone under 18 needs a signed parent or guardian consent form." },
      { topic: "Court sports and amenities", weight: 3, keys: ["racquetball", "basketball", "wallyball", "badminton", "sauna", "tanning", "amenities", "equipment", "court"],
        a: "Besides the fitness floor we have racquetball, basketball, wallyball and badminton, plus tanning and a sauna." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "visit", "check it out", "try it", "trial"],
        a: "New members are asked to stop in to get started. Tell us when you'd like to come by and we'll be ready for you. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "central street", "woodsville", "phone", "call"],
        a: "We're at 181 Central Street, Woodsville, NH 03785. Call 603-747-8006 or email info@alwaysfitathletic.com." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Dana Whitfield", "Website chat · Adult membership", "Joined"], ["Marcus Bell", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Always Fit Athletic Club! {asked}\n\nWe're open Mon-Thu 5am-9pm, Fri 5am-8pm and weekends 8am-1pm. Stop in at 181 Central Street and we'll get you started.\n\nSee you soon,\nAlways Fit Athletic Club\n603-747-8006"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Your first visit is easy: stop in at 181 Central Street and we'll get you started.”"],
      ["Day 7", "“We'd love to see you. Want us to save you a spot?”"]
    ],
    report: [["40", "new enquiries"], ["16", "came in for a visit"], ["7", "new members"], ["$420", "in new monthly dues (7 adult memberships at $60/mo)"]],
    cta: {
      title: "Want this running at Always Fit?",
      text: "Switchboard works with the site you have, or comes with a new one like this. Every enquiry answered, followed up and tracked, without adding work for the front desk.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
