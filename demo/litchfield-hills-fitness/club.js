/* Litchfield Hills Fitness, 599 Bantam Rd, Litchfield CT 06759.
   Family-owned club (formerly Litchfield Athletic Club, in the community since 1997).
   Owners Peter and Doris Bergamo; manager Valerie Miele (litchfieldhills.fit/classes.html
   and /litchfield-hills-fitness.html). Phone (860) 567-3510 (header and footer on every
   page); the Contact page lists (860) 393-0116. Hours from the site header, checked 2026-12-06.
   Facts come from litchfieldhills.fit: /, /litchfield-hills-fitness.html, /strength-training.html
   (Membership), /classes.html, /promote-fitness.html (Personal Training), /testimonials.html,
   /contact.html, and the Home gym-tour captions. Joining, class schedule and packages run through
   litchfieldhillsfitness.thememberspot.com; its Packages page (rendered in a browser) lists personal
   training and sauna session prices; membership rates are not published. Photos are the club's own (home page gym tour). No email is published.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "litchfield-hills-fitness",
  name: "Litchfield Hills Fitness",
  shortName: "Litchfield Hills",
  monogram: "LH",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "Peter and Valerie",
  contactPlural: true,
  website: "litchfieldhills.fit",

  colors: {
    ink: "#18241d",
    "ink-2": "#44524a",
    "ink-3": "#85908a",
    paper: "#f8f9f6",
    soft: "#edf1ea",
    line: "#dce3d9",
    accent: "#4f9a3c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 800, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The club", "#services"], ["Membership", "#pricing"], ["Team", "#about"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Litchfield, CT · Family-owned since 1997",
    title: "No one cares for you like we do.",
    sub: "Litchfield County's family-owned fitness club, with group classes included in every membership, personal training and small group programs.",
    image: "img/hero.jpg",
    alt: "A group fitness class at Litchfield Hills Fitness",
    position: "50% 55%",
    cta: "Book a visit",
    secondary: ["See membership", "#pricing"],
    meta: "599 Bantam Rd, Litchfield · (860) 567-3510"
  },

  offer: null,

  services: {
    eyebrow: "Litchfield Hills Fitness",
    title: "Everything you need, under one roof.",
    sub: "Cardio deck, strength floor, a 12-station circuit, functional studio, cycling room and classes, taught by experienced instructors.",
    items: [
      { title: "Group fitness", text: "Aerobic fitness, strength, cycling, yoga and more, taught by experienced instructors every day and included in your membership.", meta: "Included in membership" },
      { title: "Personal training", text: "Individual goals and measurable results, recorded as you progress. Book a time with a trainer, with a body composition scan in your evaluation.", meta: "Book an evaluation" },
      { title: "Small group training", text: "Programs run by a certified personal trainer and adjusted to your abilities. A social, motivating and affordable way to stay consistent.", meta: "Certified trainers" },
      { title: "Fresh Start assessment", text: "A one-hour assessment with a SmarTTrain trainer: measurable goals, an InBody 570 body composition analysis and a Functional Movement Screen.", meta: "One-hour assessment" }
    ],
    gallery: [
      ["img/cardio.jpg", "The cardio deck with ceiling-to-floor windows"],
      ["img/floor.jpg", "The strength floor at Litchfield Hills Fitness"],
      ["img/strive.jpg", "The Strive Smart Strength circuit"],
      ["img/functional.jpg", "The functional training studio"],
      ["img/weights.jpg", "The weight room"],
      ["img/sauna.jpg", "A private sauna in the locker room"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Meet the team",
    title: "Locally owned, and it shows.",
    paragraphs: [
      "Owners Peter and Doris Bergamo have run the club, formerly the Litchfield Athletic Club, since 1997. Peter is a NASM certified personal trainer, corrective exercise specialist and weight loss specialist who trains seniors for optimum performance.",
      "Manager Valerie Miele is a NASM certified personal trainer with experience in one-on-one, group and class settings. The club also helps members prepare for the Litchfield Road Race and the Susan G. Komen Race for the Cure."
    ],
    chips: ["Family-owned", "NASM certified trainers", "Fit Pit outdoor area"],
    image: "img/weights.jpg",
    alt: "The weight room at Litchfield Hills Fitness"
  },

  pricing: {
    eyebrow: "Membership",
    title: "Flexible plans, no enrollment fees.",
    sub: "Week, monthly or annual rates for singles, couples and youth.",
    groups: [
      { name: "How you pay", note: "No enrollment or maintenance fees", rows: [["Automatic bank withdrawal", "Available"], ["Pay in full up front", "Discounted"], ["Rates", "Week, monthly or annual"]] },
      { name: "Who it's for", note: "Special pricing for service members", rows: [["Single members", "Available"], ["Couples", "Available"], ["Youth", "Available"], ["Active military & first responders", "Special pricing"]] },
      { name: "Included", note: "With every membership", rows: [["Fitness classes", "Included"], ["Group cycling", "Included"], ["Strive Smart Strength circuit", "Included"], ["Functional training studio", "Included"], ["Outdoor boot camp & yoga", "Included"]] },
      { name: "Personal training", note: "1-hour sessions, packages in the member portal", rows: [["1 session", "$99"], ["8 sessions", "$720 ($90 each)"], ["12 sessions", "$1,020 ($85 each)"], ["24 sessions", "$1,800 ($75 each)"], ["48 sessions", "$3,312 ($69 each)"]] },
      { name: "Private sauna", note: "1-hour sessions", rows: [["1 session", "$18"], ["3 sessions", "$50"], ["5 sessions", "$75"], ["12 sessions", "$144"]] }
    ],
    fine: "Membership rates are set up with our team. Personal training and sauna packages are sold through the club's member portal; 16-session training package is $1,280 ($80 each)."
  },

  amenities: {
    eyebrow: "At the club",
    title: "Built for every kind of workout.",
    items: [
      "Cardio deck", "Precor & StairMaster", "Free weights", "Hammer Strength racks", "Strive circuit", "Functional studio",
      "TRX & kettlebells", "Cycling room", "Group fitness room", "Private saunas", "Locker rooms with showers", "Fit Pit (spring to fall)"
    ]
  },

  quotes: {
    eyebrow: "From the club's own site",
    title: "What members say.",
    items: [
      ["Great Place to work out. The staff and members are friendly and motivational. Always clean. Exceptional trainers. Great classes. New equipment. Highly recommended.", "Amy"],
      ["Super staff, experienced training staff, the GM is the warmest, kindest person! Can't recommend having this club enough!", "Sandra"]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll set up a visit, a trainer evaluation or a membership walkthrough.",
    formTitle: "Book a visit",
    interests: ["A visit", "Membership", "Personal training", "Small group training", "Fresh Start assessment", "Group classes", "Strive circuit tutorial", "Military / first responder pricing"],
    submit: "Send"
  },

  contact: {
    address: "599 Bantam Rd, Litchfield, CT 06759",
    phone: "(860) 567-3510",
    email: null,
    hours: ["Mon–Thu 5:30am–8pm", "Fri 5:30am–7pm", "Sat 8am–2pm · Sun 8am–1pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Litchfield Hills Fitness: hours, classes, training…",
    greeting: "Hi! I'm the Litchfield Hills Fitness assistant. Ask me about memberships, classes, personal training, hours or booking a visit.",
    suggestions: ["What are your hours?", "How much is a membership?", "Are classes included?", "Do you offer personal training?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Peter or Valerie get back to you directly.",
    done: "Got it, {first}! I've passed this to Peter and Valerie, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "rates", "sign up", "fee", "fees"],
        a: "Memberships come in week, monthly or annual rates for singles, couples and youth, with no enrollment or maintenance fees. You can pay by automatic bank withdrawal or pay in full up front for a discount. Exact rates are set up with our team, so I'll have someone send them over. What's your name?",
        capture: true },
      { topic: "Military & first responders", weight: 3, keys: ["military", "veteran", "first responder", "police", "firefighter", "discount", "deal"],
        a: "Yes, we offer special pricing for active military members and first responders. I'll have Peter or Valerie reach out with the details. What's your name?",
        capture: true },
      { topic: "Hours", weight: 3, keys: ["hours", "open", "close", "what time", "weekend", "sunday", "saturday", "early morning"],
        a: "Our hours are:\n• Mon–Thu: 5:30am–8pm\n• Fri: 5:30am–7pm\n• Sat: 8am–2pm\n• Sun: 8am–1pm" },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "group fitness", "yoga", "cycling", "spin", "zumba", "schedule", "boot camp", "bootcamp"],
        a: "Group fitness classes are taught by experienced instructors every day and are included in your membership. They cover aerobic fitness, strength, group cycling, yoga and more, plus an outdoor boot camp. I'll have the team send you this week's class schedule. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "evaluation", "body composition", "coach"],
        a: "A 1-hour personal training session is $99, and packages bring it down: 8 sessions $720, 12 for $1,020, 16 for $1,280, 24 for $1,800 or 48 for $3,312. You can also book a time with a trainer, and the evaluation includes an InBody body composition scan. I'll have someone reach out to set one up. What's your name?",
        capture: true },
      { topic: "Small group training", weight: 3, keys: ["small group", "semi-private", "semi private", "group training"],
        a: "Small Group Training programs are run by a certified personal trainer and adjusted to each person's abilities. It's an affordable way to stay consistent, and the group makes it fun. Want me to have someone follow up with details? What's your name?",
        capture: true },
      { topic: "Fresh Start assessment", weight: 3, keys: ["fresh start", "inbody", "assessment", "body scan", "fms", "movement screen", "baseline"],
        a: "Fresh Start is a one-hour assessment with a SmarTTrain trainer: you set measurable goals, get an InBody 570 body composition analysis, and finish with a portion of the Functional Movement Screen. It gives you a baseline to build a customized training plan." },
      { topic: "Strive circuit", weight: 3, keys: ["strive", "circuit", "machines", "smart strength", "30 minutes", "30 minute"],
        a: "Our Strive Smart Strength circuit is 12 stations and gives you a total body workout in about 30 minutes. You can schedule a free circuit tutorial to learn it. Want me to set one up? What's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "cardio", "treadmill", "weights", "free weights", "dumbbell", "squat", "smith", "hammer strength", "trx", "kettlebell"],
        a: "We have a cardio deck with Precor and StairMaster equipment, a weight room with dumbbells up to 100lbs, Hammer Strength squat racks, a Smith machine and more, plus a functional studio with TRX, kettlebells, battle ropes and plyo boxes." },
      { topic: "Locker rooms & sauna", weight: 3, keys: ["sauna", "locker", "shower", "steam", "changing"],
        a: "Private 1-hour sauna sessions are $18, or $50 for 3, $75 for 5 and $144 for 12. Both the men's and women's locker rooms have showers, private saunas, restrooms and lockers, available to all members and guests." },
      { topic: "Fit Pit", weight: 3, keys: ["fit pit", "outdoor", "outside", "obstacle"],
        a: "The Fit Pit is our outdoor workout area with challenging obstacles and equipment for cardio or strength training. It's open spring through fall." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "visit", "see the gym", "try it", "trial", "guest"],
        a: "We'd love to show you around! Tell us when works and we'll set up a visit. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "bantam", "litchfield"],
        a: "We're at 599 Bantam Rd in Litchfield, CT 06759, serving Litchfield County. Call us at (860) 567-3510." }
    ]
  },

  bts: {
    sampleTopic: "Visit",
    recentLeads: [["Dana Whitfield", "Website chat · Membership", "Joined"], ["Marcus Hale", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Litchfield Hills Fitness! {asked}\n\nMemberships come in week, monthly or annual rates with no enrollment fees, and group classes are included. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nLitchfield Hills Fitness\n(860) 567-3510"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's what's included with every membership.”"],
      ["Day 3", "“Want a look around first? We'll set up a visit whenever works for you.”"],
      ["Day 7", "“Group classes included, no enrollment fees. Want us to get you set up?”"]
    ],
    report: [["34", "new enquiries"], ["14", "visited or booked an evaluation"], ["8", "new members"], ["6", "personal training evaluations booked"]],
    cta: {
      title: "Want this running at Litchfield Hills?",
      text: "Right now, the site lists two different phone numbers, (860) 567-3510 in the header and (860) 393-0116 on the Contact page, and the home page form says “we\u2019ll get back to you shortly”. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
