/* Northampton Athletic Club (NAC), 306 King Street, Northampton MA 01060.
   Family-owned full-service club (logo: "Since 1982"). Owners Perry & Judy
   Messer (nohoac.com/nac-staff). (413) 585-8500, info@nohoac.com.
   Sister club: Hampshire Athletic Club, 90 Gatehouse Rd, Amherst
   (hampshireac.com) - same owners per its /hac-staff page; NAC's Gold
   membership covers both clubs.
   Facts come from nohoac.com (WordPress; curl gets a Cloudflare 520, so it
   was read in a browser): /, /rates, /the-club, /services,
   /class-schedule-descriptions (The Events Calendar, no instructors listed),
   /contact, /nac-staff, /personal-trainers, /affiliates, plus the Google
   Business Profile (4.6, 101 reviews), checked 2026-11-30.
   Joining is through ABC's joinmyhealthclub.com/510685.
   Not published: personal training prices, Elite Athlete Training prices,
   party package prices.
   Pitch angles: the site's "Join Now" page (joinmyhealthclub.com/510685)
   shows the template placeholder "This is your Marketing Text"; the contact
   form asks only name/email/subject/message, and the rates page says "Stop
   by the club for a tour!" with no way to book one online; footer Facebook
   and Instagram icons link to facebook.com / instagram.com, not NAC's pages.
   Photos are their own pro shoot from the site (NAC logo on the court floor).
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "northampton-athletic-club",
  name: "Northampton Athletic Club",
  shortName: "NAC",
  monogram: "NAC",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the NAC front desk",
  website: "nohoac.com",

  colors: {
    ink: "#0d1433",
    "ink-2": "#454b63",
    "ink-3": "#868aa0",
    paper: "#f7f7f4",
    soft: "#ecece6",
    line: "#dcdcd4",
    accent: "#0a1a6b",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.01em", headingCase: "uppercase" },

  nav: [["The club", "#services"], ["Classes", "#schedule"], ["Rates", "#pricing"], ["Reviews", "#quotes"]],

  hero: {
    eyebrow: "Northampton, MA · Best of Northampton 2026 Gold winner",
    title: "Northampton's all-in-one club.",
    sub: "Two floors of free weights, 50+ cardio machines, a 40-foot rock wall, steam and sauna, and 20+ group classes a week, all included with memberships from $49 a month. Plus a basketball court and child care.",
    image: "img/hero.jpg",
    alt: "The two-level weight floor at Northampton Athletic Club",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See rates", "#pricing"],
    meta: "306 King Street, Northampton · (413) 585-8500"
  },

  offer: {
    label: "Try it first",
    title: "Day passes are $15.",
    sub: "Come lift, climb, or take a class and see the club for yourself. A 5-visit pass is $60, or stop by the front desk for a tour.",
    cta: "Plan my visit"
  },

  services: {
    eyebrow: "The club",
    title: "More than a gym.",
    sub: "Members get things that cost extra at other health clubs: group classes, the rock wall, steam and sauna, and daily towel and locker service.",
    items: [
      { title: "Weight training", text: "Two full floors of free weights and machines from Hammer Strength, Cybex, Icarian and Ivanko, with new stations added all the time, like the Pendulum Squat and Nautilus Inspiration line.", meta: "Two full floors" },
      { title: "The Rockwall", text: "A 40-foot indoor climbing wall with top-rope stations from low-angle slab to overhung prow, plus a bouldering cave. Free for members.", meta: "Included with membership" },
      { title: "Group fitness", text: "Yoga, Pilates, Step, Zumba, HIIT, Barre, Boot Camp, Cycle and more in a bright studio with a sprung maple floor. Every class is included.", meta: "20+ classes a week" },
      { title: "Child care", text: "The Clubhouse has a ball pit, slides and a play loft, with CPR/First Aid certified staff watching your kids while you work out.", meta: "$5 per child" }
    ],
    gallery: [
      ["img/rockwall.jpg", "The 40-foot indoor rock wall"],
      ["img/cycle.jpg", "A cycle class in the aerobics studio"],
      ["img/yoga.jpg", "A full yoga class on the maple floor"],
      ["img/court.jpg", "The full-size basketball court"],
      ["img/weights.jpg", "Dumbbell racks on the weight floor"]
    ]
  },

  schedule: {
    eyebrow: "Group fitness",
    title: "A class every day.",
    sub: "All group fitness classes are included with your membership. Classes are in the aerobics studio, and Boot Camp is on the basketball court.",
    dayNote: "All group fitness classes are included with your membership.",
    days: [
      { day: "Monday", classes: [["8:00am", "Step"], ["10:30am", "Hatha Yoga"], ["12:00pm", "Classic Pilates"], ["4:00pm", "HIIT & Sculpt"], ["6:00pm", "Boot Camp"]] },
      { day: "Tuesday", classes: [["8:00am", "Pure Strength"], ["9:30am", "Total Body Sculpt"], ["12:00pm", "Vinyasa Flow Yoga"], ["5:15pm", "Zumba"], ["6:30pm", "Hatha Flow Yoga"]] },
      { day: "Wednesday", classes: [["8:00am", "Step"], ["9:15am", "Strength & Stretch"], ["10:30am", "Classic Pilates"], ["12:00pm", "MELT Method"], ["4:00pm", "Circuit Challenge"], ["6:00pm", "Boot Camp"]] },
      { day: "Thursday", classes: [["9:30am", "HIIT & Sculpt"], ["12:00pm", "Flexible Strength"], ["5:15pm", "Gentle Yoga"], ["6:30pm", "Hatha Flow Yoga"]] },
      { day: "Friday", classes: [["8:00am", "Pure Strength"], ["9:00am", "Barre"], ["10:30am", "Classic Pilates"], ["12:00pm", "Strength & Stretch"], ["4:00pm", "HIIT & Sculpt"], ["5:30pm", "Zumba"], ["6:00pm", "Boot Camp Strength"]] },
      { day: "Saturday", classes: [["8:00am", "Step"], ["10:30am", "Hatha Flow Yoga"]] },
      { day: "Sunday", classes: [["8:30am", "Cycle"], ["10:30am", "Gentle Yoga"]] }
    ]
  },

  about: {
    eyebrow: "Getting started",
    title: "Trainers who show you how.",
    paragraphs: [
      "Every NAC member gets two free orientation sessions covering the resistance equipment, the cardio machines and a basic Nautilus program. Need a refresher, something new, or have new goals? Our staff trainers are here to help.",
      "For high school athletes, Elite Athlete Training brings personalized strength and conditioning and sport-specific drills to get the competitive edge on and off the field."
    ],
    chips: ["2 free orientations", "Personal training", "Elite Athlete Training"],
    image: "img/athletes.jpg",
    alt: "Athletes training on the functional rig"
  },

  pricing: {
    eyebrow: "Rates",
    title: "Memberships from $49 a month.",
    sub: "Group classes, the rock wall, steam and sauna, and daily small towel and locker service are included.",
    groups: [
      { name: "Individual", note: "Monthly EFT or paid in full", rows: [["Monthly EFT", "$49/mo"], ["1 month", "$69"], ["3 months", "$187"], ["6 months", "$357"], ["12 months", "$527"], ["5-visit pass", "$60"], ["Day pass", "$15"]] },
      { name: "Family", note: "Monthly EFT or 12 months", rows: [["First member", "$49/mo · $527/yr"], ["Each additional", "$30/mo · $337/yr"], ["Youth add-on (12 & under)", "$19/mo · $157/yr"]] },
      { name: "Gold: NAC + Hampshire AC", note: "Adds our sister club in Amherst", rows: [["First member", "$67/mo · $627/yr"], ["Each additional", "$47/mo · $437/yr"], ["Youth add-on", "$29/mo · $257/yr"]] },
      { name: "Youth (12 & under)", note: "Basketball court and rock wall only", rows: [["Monthly EFT", "$19/mo"], ["1 month", "$27"], ["3 months", "$67"], ["6 months", "$97"], ["12 months", "$157"]] }
    ],
    fine: "One-time $25 processing fee to set up EFT memberships. 10% discount for students, seniors and military. Add-ons: large towel $2/day or $5/mo; pickleball court reservations $5/mo. Many health insurers offer gym reimbursements, and we'll provide the paperwork."
  },

  amenities: {
    eyebrow: "At the club",
    title: "Everything under one roof.",
    items: [
      "40-foot rock wall & bouldering cave", "Two floors of free weights", "50+ cardio machines", "Full-size basketball court",
      "Pickleball reservations", "Aerobics studio, sprung maple floor", "Cycle classes", "Steam room & dry sauna",
      "Free small towels & locker keys", "Child care in The Clubhouse", "Tanning (18+)", "Massage therapy on the mezzanine"
    ]
  },

  quotes: {
    eyebrow: "4.6 on Google · 101 reviews",
    title: "What members say.",
    items: [
      ["Great locally owned gym, phenomenal staff, great classes and modern equipment. They really care what the member has to say about the facility.", "Michael D."],
      ["The equipment is plentiful and well maintained. The staff is extremely friendly. Very cool that they have a rock climbing wall.", "Rami S."],
      ["This is a really great gym with an awesome staff. Always super clean.", "Andre B."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see the club.",
    sub: "Tell us what you're interested in and we'll get right back to you, or set up a tour when it suits you.",
    formTitle: "Plan your first visit",
    interests: ["A tour of the club", "Day pass", "Individual membership", "Family membership", "Gold (NAC + HAC)", "Personal training", "Elite Athlete Training", "Birthday party or group event"],
    submit: "Send"
  },

  contact: {
    address: "306 King Street, Northampton, MA 01060",
    phone: "(413) 585-8500",
    email: "info@nohoac.com",
    hours: ["Mon–Thu 5am–9pm", "Fri 5am–8pm", "Sat & Sun 7am–5pm", "Child care: Mon–Fri 3:45–7pm, Sat 9am–1pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about NAC: rates, classes, the rock wall…",
    greeting: "Hi! I'm the Northampton Athletic Club assistant. Ask me about memberships, day passes, classes, the rock wall, child care, or anything else.",
    suggestions: ["How much is a membership?", "Do you have day passes?", "Is the rock wall included?", "Do you have child care?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the NAC front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to the NAC front desk, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "member", "join", "how much", "price", "cost", "rates", "monthly", "sign up"],
        a: "Individual memberships are $49 a month by EFT, or $69 for 1 month, $187 for 3, $357 for 6 and $527 for 12 months. There's a one-time $25 processing fee for EFT.\n\nGroup classes, the rock wall, steam and sauna, and daily towel and locker service are all included.",
        follow: "Do you have day passes?" },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "guest", "visit pass", "punch", "try it", "one day", "passing through"],
        a: "A day pass is $15, and a 5-visit pass is $60. Want to see the club first? Stop by for a tour." },
      { topic: "Family membership", weight: 3, keys: ["family", "spouse", "wife", "husband", "partner", "couple", "additional member", "kids membership"],
        a: "Family memberships are $49 a month for the first member, $30 for each additional member, and $19 for each youth add-on (12 and under). Paid yearly, it's $527, $337 and $157." },
      { topic: "Gold membership", weight: 3, keys: ["gold", "hampshire", "amherst", "both clubs", "sister club"],
        a: "Gold adds our sister club, Hampshire Athletic Club in Amherst, with its indoor pool, hot tub, two indoor tennis courts, machines, free weights and classes. It's $67 a month for the first member, $47 for each additional and $29 per youth add-on ($627, $437 and $257 a year)." },
      { topic: "Pool & tennis", weight: 3, keys: ["pool", "swim", "lap", "hot tub", "jacuzzi", "tennis"],
        a: "The indoor pool, hot tub and two indoor tennis courts are at our sister club, Hampshire Athletic Club in Amherst. A Gold membership ($67 a month) gets you into both clubs." },
      { topic: "Discounts", weight: 3, keys: ["student", "senior", "military", "veteran", "discount", "insurance", "reimburse"],
        a: "Students, seniors and military get 10% off. Many health insurers also reimburse gym memberships, so check with your provider and we'll give you the paperwork." },
      { topic: "Rock wall", weight: 3, keys: ["rock", "climb", "boulder", "rockwall", "belay", "top rope"],
        a: "The NAC Rockwall is a 40-foot indoor climbing facility with top-rope stations from low-angle slab to an overhung prow, plus a bouldering cave. It's free for members, and first-timers are welcome." },
      { topic: "Child care", weight: 3, keys: ["child care", "childcare", "babysit", "kids", "clubhouse", "my son", "my daughter", "toddler"],
        a: "The Clubhouse is our child care room, with a ball pit, slides and a play loft, and CPR/First Aid certified staff. It's open Monday–Friday 3:45–7pm and Saturday 9am–1pm (closed Sunday), and costs $5 for one child and $4 for each additional child." },
      { topic: "Classes", weight: 2, keys: ["class", "schedule", "yoga", "pilates", "zumba", "spin", "cycle", "barre", "boot camp", "bootcamp", "hiit", "step"],
        a: "We run 20+ classes a week: Yoga, Pilates, Step, Zumba, HIIT & Sculpt, Barre, Pure Strength, MELT, Boot Camp, Cycle and more. All group fitness classes are included with your membership. Ask me about any day, like \"what's on Tuesday?\"" },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "one on one", "1 on 1", "orientation", "program"],
        a: "Every member gets two free orientation sessions on the equipment and a basic Nautilus program. Beyond that, our staff trainers can help with a refresher, something new or new goals.\n\nI'll have the NAC front desk connect you with a trainer. What's your name?",
        capture: true },
      { topic: "Elite Athlete Training", weight: 3, keys: ["athlete", "high school", "sport", "conditioning", "elite", "team"],
        a: "Elite Athlete Training is our performance program for high school athletes: personalized strength and conditioning plus sport-specific drills. I'll have the front desk get you the details. What's your name?",
        capture: true },
      { topic: "Parties & events", weight: 3, keys: ["birthday", "party", "parties", "team building", "corporate", "outing", "event"],
        a: "The Rockwall makes a great birthday party, and we'll help you pick a package that suits your child. We also run team-building outings for companies and groups. I'll have the front desk reach out. What's your name?",
        capture: true },
      { topic: "Tour", weight: 2, keys: ["tour", "look around", "come by", "stop by", "see the club", "check it out"],
        a: "We'd love to show you around! Tell us when works and we'll have someone ready for you. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hour", "hours on", "open on", "open", "close", "what time", "early", "late", "weekend", "holiday"],
        a: "We're open Monday–Thursday 5am–9pm, Friday 5am–8pm, and Saturday and Sunday 7am–5pm. The sauna, steam room and showers close 30 minutes before the club does." },
      { topic: "Amenities", weight: 2, keys: ["sauna", "steam", "towel", "locker", "shower", "tanning", "basketball", "pickleball", "court"],
        a: "Each locker room has a steam room and dry sauna, and small towels, locker keys and padlocks are free. Large towels are $2 a day or $5 a month. There's also a full-size basketball court (pickleball reservations are $5 a month, booked 24 hours ahead) and tanning for 18+." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "weights", "dumbbell", "machine", "squat", "rack", "cardio", "treadmill", "hammer strength", "nautilus"],
        a: "Two full floors of free weights and machines from Hammer Strength, Cybex, Icarian and Ivanko, plus 50+ cardio machines in three areas. Recent additions include a Pendulum Squat, Belt Squat, Iso-Lateral T-Bar Row and Nautilus Inspiration machines." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "king st", "king street"],
        a: "We're at 306 King Street in Northampton. Questions? Call the front desk at (413) 585-8500." }
    ]
  },

  bts: {
    sampleTopic: "Day pass",
    recentLeads: [["Laura Brennan", "Website chat · Family membership", "Toured"], ["Kevin Ortiz", "Website form · Rock wall party", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Northampton Athletic Club! {asked}\n\nMemberships start at $49 a month with classes, the rock wall, steam and sauna included, and a day pass is $15 if you'd like to try us first. We're open Mon–Thu 5am–9pm, Fri 5am–8pm and weekends 7am–5pm.\n\nSee you soon,\nNorthampton Athletic Club\n(413) 585-8500"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? A $15 day pass gets you the weights, classes and the rock wall.”"],
      ["Day 3", "“Want to see the rock wall and the weight floors first? Stop by for a tour.”"],
      ["Day 7", "“$49 a month with every class included. Want us to get you set up?”"]
    ],
    report: [["42", "new enquiries"], ["18", "toured or bought a day pass"], ["9", "new members"], ["$441", "in new monthly dues (9 × $49)"]],
    cta: {
      title: "Want this running at NAC?",
      text: "Right now, the “Join Now” page on your site shows the placeholder “This is your Marketing Text”, and the contact form only asks for a name, email and message, with no way to book the tour your rates page suggests. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
