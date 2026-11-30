/* North Shore 24 Fitness (NS24): two 24/7 clubs, Rowley (148 Newburyport
   Tpke, 978-948-7755) and Gloucester (6 Whistlestop Way, 978-283-8900). One
   membership covers both. Contact email on Facebook and the site's About
   link: info@simbolicompanies.com (Simboli Companies appears to own it).
   Facts come from northshore24.com (Wix), its Club Automation class list,
   the two class-schedule graphics on the site, the Rowley Google profile
   (4.6, 28 reviews) and Facebook, checked 2026-11-29.
   Membership pages are Wix pages with an embedded VFP lead form:
   Classic $39/mo (1-year commitment), Choice $49/mo incl. unlimited classes
   (4-month commitment). "Fill out your info and we will contact you!"
   Their Rowley Instagram bio quotes different (annual) prices; not used.
   They run Google Ads ("North Shore 24 | Gloucester") to the site.
   Pitch angles: no way to join online, both membership pages end in "we
   will contact you"; leftover "@wix" social feed on the home page; typo
   "FOR MORE INFO A THE CLASSIC MEMBERSHIP"; page slug
   "copy-of-membership-options". Staffed hours aren't published.
   Don't add claims that aren't on their site. */
window.CLUB = {
  slug: "north-shore-24-fitness",
  name: "North Shore 24 Fitness",
  shortName: "NS24",
  monogram: "NS24",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the NS24 team",
  website: "northshore24.com",

  colors: {
    ink: "#1f2b36",
    "ink-2": "#4f5d6a",
    "ink-3": "#8c98a3",
    paper: "#f6f7f8",
    soft: "#fdf1de",
    line: "#dde2e7",
    accent: "#e8931c",
    "accent-ink": "#1f2b36"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 800, headingTrack: "-0.01em", headingCase: "none" },

  nav: [["Memberships", "#pricing"], ["Classes", "#schedule"], ["Trainers", "#about"], ["Our clubs", "#book"]],

  hero: {
    eyebrow: "Rowley & Gloucester, MA",
    title: "Fitness that never stops.",
    sub: "Two immaculate, competitively priced clubs, open 24/7, 365 days a year for members. One membership gets you into both, plus certified personal trainers and group fitness classes.",
    image: "img/hero.jpg",
    alt: "The workout floor at North Shore 24 Fitness",
    position: "50% 55%",
    cta: "Join NS24",
    secondary: ["See memberships", "#pricing"],
    meta: "From $39 a month · Both clubs, one membership"
  },

  offer: {
    label: "Best value",
    title: "Choice Membership: $49 a month with unlimited classes.",
    sub: "24-hour access to both clubs, every group fitness class, complimentary Wi-Fi and free parking.",
    cta: "Ask about Choice"
  },

  services: {
    eyebrow: "North Shore 24 Fitness",
    title: "A community committed to staying active.",
    sub: "Work out on your schedule at whichever club is most convenient, with trainers and classes to keep you moving.",
    items: [
      { title: "Open 24/7", text: "Both clubs are open 24 hours a day, 365 days a year for members, so you can train whenever it fits.", meta: "Rowley & Gloucester" },
      { title: "Personal training", text: "Work one-on-one with our certified personal trainers to build a plan around your goals.", meta: "Certified trainers" },
      { title: "Group fitness", text: "Cycle, TRX, Barre Fusion, yoga, Core Elements, circuit training and more, every day of the week.", meta: "Unlimited with Choice" },
      { title: "Corporate rates", text: "Bring your team in for a visit and ask about corporate memberships for your company.", meta: "Now available" }
    ],
    gallery: [
      ["img/floor.jpg", "Strength machines on the workout floor"],
      ["img/trainer-1.jpg", "An NS24 trainer on the gym floor"],
      ["img/trainer-2.jpg", "An NS24 trainer"],
      ["img/trainer-3.jpg", "An NS24 trainer at the club"],
      ["img/floor-2.jpg", "Cardio and strength equipment at NS24"]
    ]
  },

  schedule: {
    eyebrow: "Group fitness",
    title: "Classes at both clubs, all week.",
    sub: "Unlimited classes are included with the Choice Membership.",
    days: [
      { day: "Sunday", classes: [["9:00am", "TRX", "Gloucester · Ken"], ["10:00am", "Cycle", "Rowley · Elizabeth"], ["10:15am", "Barre Fusion", "Gloucester · Wendy"]] },
      { day: "Monday", classes: [["6:00am", "Core Elements", "Gloucester · Tara"], ["9:00am", "Curls & Crunches", "Gloucester · Kate"], ["6:00pm", "Core Elements", "Rowley · Tara"]] },
      { day: "Tuesday", classes: [["9:00am", "Circuit Training", "Rowley"], ["6:00pm", "Power Yoga", "Rowley · Ali"], ["6:00pm", "Power Hour Vinyasa", "Gloucester · Ashley"]] },
      { day: "Wednesday", classes: [["9:00am", "Total Body Burn", "Rowley · Tara"], ["9:00am", "TRX", "Gloucester · Ken"], ["6:00pm", "Circuit Training", "Rowley · Tara"]] },
      { day: "Thursday", classes: [["9:00am", "Hatha Yoga Flow", "Rowley · Ashley"]] },
      { day: "Friday", classes: [["9:00am", "Core Elements", "Rowley · Tara"], ["9:00am", "Core Elements", "Gloucester · Kate"], ["10:00am", "Circuit Training", "Rowley · Tara"]] },
      { day: "Saturday", classes: [["9:00am", "Circuit Training (biweekly)", "Rowley · Jen"]] }
    ]
  },

  about: {
    eyebrow: "Our trainers",
    title: "Certified trainers at both clubs.",
    paragraphs: [
      "Whether you're just starting out or working toward a new goal, our certified personal trainers will build a plan around you and keep you accountable.",
      "Our Gloucester team includes Tara Faria, Ron DeSisto, Ken Olson and Kate Caputo, and our instructors teach group classes at both clubs every week."
    ],
    chips: ["Certified trainers", "Rowley & Gloucester", "Group classes"],
    image: "img/trainer-4.jpg",
    alt: "An NS24 trainer on the gym floor"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Two ways to join.",
    sub: "Every membership includes 24/7 access to both Rowley and Gloucester.",
    groups: [
      { name: "Classic Membership", note: "1-year commitment", rows: [["Monthly", "$39"], ["24-hour access", "Both clubs"], ["Equipment", "State of the art"], ["Wi-Fi & parking", "Free"]] },
      { name: "Choice Membership", note: "Best value · 4-month commitment", rows: [["Monthly", "$49"], ["Group fitness classes", "Unlimited"], ["24-hour access", "Both clubs"], ["Wi-Fi & parking", "Free"]] }
    ],
    fine: "Corporate rates are available. Ask us about bringing your team."
  },

  amenities: {
    eyebrow: "At the clubs",
    title: "Everything you need, any hour.",
    items: [
      "24/7 access", "Two locations", "State-of-the-art equipment", "Certified personal trainers",
      "Group fitness classes", "TRX", "Cycle", "Yoga & Barre",
      "Complimentary Wi-Fi", "Free parking", "Corporate rates", "One membership, two clubs"
    ]
  },

  quotes: {
    eyebrow: "Rowley · 4.6 on Google",
    title: "What members say.",
    items: [
      ["Such friendly staff, a good array of equipment, and great trainers.", "Google review"],
      ["We were very impressed with the staff, the cleanliness, and the quality of machines.", "Lauren P."],
      ["Open 24 hours. I work all kinds of different shifts and like having a local and affordable gym with nice equipment that I can go to when it suits my time.", "Jaime J."]
    ]
  },

  book: {
    eyebrow: "Join NS24",
    title: "Let's get moving.",
    sub: "Tell us which club and which membership you're interested in, and we'll get you started.",
    formTitle: "Join NS24",
    interests: ["Classic Membership ($39)", "Choice Membership ($49)", "Personal training", "Group fitness classes", "Corporate rates", "A tour of the club"],
    submit: "Send"
  },

  contact: {
    address: "Rowley: 148 Newburyport Tpke · Gloucester: 6 Whistlestop Way",
    phone: "Rowley 978-948-7755 · Gloucester 978-283-8900",
    email: "info@simbolicompanies.com",
    hours: ["Open 24/7, 365 days a year for members"]
  },

  chat: {
    tip: "Hi! Ask me anything about NS24: memberships, classes, both clubs…",
    greeting: "Hi! I'm the North Shore 24 Fitness assistant. Ask me about memberships, group classes, personal training, or our Rowley and Gloucester clubs.",
    suggestions: ["How much is a membership?", "What's the difference between Classic and Choice?", "What classes are on Tuesday?", "Can I use both clubs?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the NS24 team get back to you directly.",
    done: "Got it, {first}! I've passed this to the NS24 team, and you'll have an email from us in a minute. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up"],
        a: "We have two memberships, and both include 24/7 access to Rowley and Gloucester:\n\n• Classic: $39/month with a 1-year commitment\n• Choice: $49/month with unlimited group classes and a 4-month commitment (our best value)\n\nWant us to get you started? What's your name?",
        capture: true },
      { topic: "Classic vs Choice", weight: 3, keys: ["classic", "choice", "difference", "which membership", "compare"],
        a: "Classic is $39/month with a 1-year commitment: 24-hour access to both clubs, state-of-the-art equipment, free Wi-Fi and parking. Choice is $49/month with a 4-month commitment and adds unlimited group fitness classes, so it's our best value if you like classes." },
      { topic: "Contract", weight: 2, keys: ["contract", "commitment", "cancel", "month to month", "how long"],
        a: "The Classic Membership has a 1-year commitment, and the Choice Membership has a 4-month commitment. The NS24 team can walk you through the details when you sign up." },
      { topic: "Both clubs", weight: 2, keys: ["both", "rowley", "gloucester", "location", "which club", "other club"],
        a: "One membership gets you into both clubs: Rowley at 148 Newburyport Tpke (978-948-7755) and Gloucester at 6 Whistlestop Way (978-283-8900). Work out wherever is most convenient." },
      { topic: "24/7", weight: 2, keys: ["24/7", "24 7", "24 hour", "24-hour", "hour", "open", "late", "night", "early", "close", "what time", "3am", "4am", "5am", "midnight"],
        a: "Both clubs are open 24 hours a day, 7 days a week, 365 days a year for members." },
      { topic: "Classes", keys: ["class", "group", "trx", "yoga", "barre", "cycle", "spin", "circuit", "core", "schedule"],
        a: "We run group classes at both clubs every day: TRX, Cycle, Barre Fusion, Power Yoga, Hatha Yoga Flow, Vinyasa, Core Elements, Curls & Crunches, Total Body Burn and Circuit Training. They're unlimited with the Choice Membership. Ask me about a day, like “What's on Tuesday?”" },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "coach", "one on one", "1 on 1"],
        a: "Our certified personal trainers work one-on-one with you on a plan built around your goals, at either club. I'll have the NS24 team connect you with a trainer. What's your name?",
        capture: true },
      { topic: "Corporate", weight: 2, keys: ["corporate", "company", "employee", "coworker", "my team"],
        a: "We now offer corporate rates, so bring your team in for a visit! I'll have the NS24 team send you the details. What's your name?",
        capture: true },
      { topic: "Amenities", keys: ["wifi", "wi-fi", "parking", "equipment", "machines", "weights", "cardio"],
        a: "Both clubs have state-of-the-art equipment, complimentary Wi-Fi and free parking. One Rowley member says it's well lit and feels safe, even late at night." }
    ]
  },

  bts: {
    sampleTopic: "Membership pricing",
    recentLeads: [["Danielle Russo", "Website chat · Choice Membership", "Joined"], ["Mark Sullivan", "Website form · Corporate rates", "Tour booked"]],
    reply: {
      subject: "Welcome to NS24, {first}!",
      body: "Hi {first},\n\nThanks for your interest in North Shore 24 Fitness! {asked}\n\nOne membership gets you 24/7 access to both Rowley and Gloucester: Classic is $39/month, and Choice is $49/month with unlimited group classes.\n\nSee you soon,\nNorth Shore 24 Fitness\nRowley 978-948-7755 · Gloucester 978-283-8900"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule at both clubs.”"],
      ["Day 3", "“Choice members get unlimited classes for $49 a month. Want to try one this week?”"],
      ["Day 7", "“Both clubs are open 24/7. Want us to get your membership started?”"]
    ],
    report: [["52", "new enquiries"], ["21", "toured or tried a class"], ["12", "new members"], ["$528", "in new monthly dues"]],
    cta: {
      title: "Want this running at NS24?",
      text: "Right now, both membership pages on northshore24.com end in “Fill out your info and we will contact you!” Anyone ready to join at 10pm, including people clicking your Google ads, has to wait for a call back. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they join.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
