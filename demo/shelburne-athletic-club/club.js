/* Shelburne Athletic Club, 166 Athletic Drive, Shelburne VT 05482.
   Health club (cardio/weight floor, group fitness, Reformer Pilates, personal
   training, locker-room saunas) next to the separate Shelburne Field House.
   Facts come from shelburneathletic.com: /, /health-club/membership/,
   /health-club/classes/, /personal-training/, /pilates-at-sfh/, /contact-us/,
   checked 2026-12-11. Phone (802) 985-4410, info@shelburneathletic.com.
   General Manager Rayne Herzog (on /personal-training/ and /contact-us/).
   Class times live in a monthly downloadable spreadsheet, so no schedule
   is shown here. Photos are from the club's own /gallery/ page.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "shelburne-athletic-club",
  name: "Shelburne Athletic Club",
  shortName: "SAC",
  monogram: "SAC",
  logo: "img/logo.png",
  contactPerson: "Rayne and the front desk",
  website: "shelburneathletic.com",

  colors: {
    ink: "#16243a",
    "ink-2": "#4a5568",
    "ink-3": "#8590a0",
    paper: "#f8f9fb",
    soft: "#edf0f5",
    line: "#dde2ea",
    accent: "#255999",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 800, headingTrack: "-0.01em" },

  nav: [["The club", "#services"], ["Memberships", "#pricing"], ["Amenities", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Shelburne, VT · More than a gym",
    title: "Fitness and fun for all ages.",
    sub: "A full health club in Shelburne with a cardio and weight floor, group classes, Reformer Pilates, personal training and locker-room saunas.",
    image: "img/hero.jpg",
    alt: "The strength floor at Shelburne Athletic Club",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "166 Athletic Drive, Shelburne · (802) 985-4410"
  },

  offer: {
    label: "Try it first",
    title: "Day passes are $15.",
    sub: "Come in for a day, or start with the 2-month introductory membership for $140 (one-time offer for new members).",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Shelburne Athletic Club",
    title: "Everything a health club should be.",
    sub: "Cardio and weight equipment, classes, trainers and saunas under one roof, with a friendly front desk to help you find the right fit.",
    items: [
      { title: "Cardio & weight floor", text: "Full use of the cardio and weight equipment, with up to 17 weight machines on the strength circuit and 10 cardio options.", meta: "Included in every membership" },
      { title: "Group classes", text: "Most classes are included in your membership. Reformer Pilates is the exception, and CrossFit has its own membership.", meta: "CrossFit Breathe is free for members" },
      { title: "Personal training", text: "Certified trainers, with a free Welcome Session for new full-time members and a 3-session intro package.", meta: "3 sessions for $149" },
      { title: "Locker-room saunas", text: "Day-use lockers, showers and saunas in the locker rooms. The outdoor Nordic Spa sauna and cold plunge is an optional add-on.", meta: "Included with membership" }
    ],
    gallery: [
      ["img/entrance.jpg", "A pup posing with a member at the Shelburne Athletic Club entrance"],
      ["img/cardio.jpg", "Rows of treadmills on the cardio floor"],
      ["img/spin.jpg", "A spin class riding under purple lights"],
      ["img/studio.jpg", "A group fitness class in the studio"],
      ["img/sauna.jpg", "The cedar sauna"],
      ["img/reformer.jpg", "A Pilates reformer"]
    ]
  },

  schedule: null,

  about: null,

  pricing: {
    eyebrow: "Memberships",
    title: "Simple rates, plenty of options.",
    sub: "Prices plus tax. Monthly auto-billing is available, or prepay for a year to save more.",
    groups: [
      { name: "Full-time", note: "Best for 2+ workouts a week and a one-year commitment", rows: [["Individual", "$72 / mo"], ["Corporate / additional family", "$67 / mo"], ["Senior / student / military", "$62 / mo"], ["Individual, one year prepaid", "$780"]] },
      { name: "Short-term", note: "Individual rates", rows: [["Day pass", "$15"], ["One week", "$40"], ["One month", "$90"], ["Six months", "$500"], ["10 punch pass", "$130"]] },
      { name: "Senior / student / military", note: "Short-term rates", rows: [["Day pass", "$15"], ["One week", "$40"], ["One month", "$80"], ["Six months", "$440"], ["10 punch pass", "$130"]] }
    ],
    fine: "Intro membership: $140 for 2 months, one-time for new members. Full-time membership adds towel service and an introductory session with a trainer. Students 13-17 need a parental waiver, and 13-15 a weight room orientation. Nordic Spa access is a separate add-on."
  },

  amenities: {
    eyebrow: "At the club",
    title: "What's included.",
    items: [
      "Cardio equipment", "Weight equipment", "Group classes", "Reformer Pilates", "Personal training",
      "Day-use lockers", "Showers", "Locker-room saunas", "Nordic Spa add-on", "Punch passes", "Short-term memberships", "Senior, student & military rates"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll help you find the right membership.",
    formTitle: "Plan your first visit",
    interests: ["Day pass", "Full-time membership", "Short-term membership", "Personal training", "Group classes", "Reformer Pilates"],
    submit: "Send"
  },

  contact: {
    address: "166 Athletic Drive, Shelburne, VT 05482",
    phone: "(802) 985-4410",
    email: "info@shelburneathletic.com",
    hours: ["Mon to Thu: 5:30am to 8:00pm", "Fri: 5:30am to 7:00pm", "Sat & Sun: 7:00am to 3:00pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about SAC: prices, classes, hours…",
    greeting: "Hi! I'm the Shelburne Athletic Club assistant. Ask me about memberships, day passes, classes, personal training or hours.",
    suggestions: ["How much is a membership?", "What are your hours?", "Can I get a day pass?", "How much is personal training?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Rayne or the front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to Rayne and the front desk, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates"],
        a: "Full-time membership is $72/month for an individual, $67 for corporate or additional family members, and $62 for seniors, students and military (plus tax). Prepaying a year is $780, $732 or $672. Want to try it first? A day pass is $15.",
        follow: "Can I get a day pass?" },
      { topic: "Day pass & short-term", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "visiting", "guest", "short term", "short-term", "one week", "punch", "traveling", "passing through"],
        a: "Short-term options (individual): day pass $15, one week $40, one month $90, six months $500, or a 10 punch pass for $130 (good for six months). Seniors, students and military pay $80 for a month and $440 for six months." },
      { topic: "Intro membership", weight: 3, keys: ["intro", "introductory", "2 month", "two month", "try out", "new member", "first time", "trial"],
        a: "New members can try a 2-month introductory membership for $140, with all the perks of full-time membership. It's a one-time offer." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "weekend", "sunday", "saturday"],
        a: "We're open Monday to Thursday 5:30am to 8:00pm, Friday 5:30am to 7:00pm, and Saturday and Sunday 7:00am to 3:00pm." },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "group fitness", "schedule", "yoga", "cross fit", "crossfit"],
        a: "Most classes are included in your membership. Reformer Pilates is the exception, and CrossFit classes need a separate membership (CrossFit Breathe is free for members). The current schedule is posted on our classes page, or ask the front desk." },
      { topic: "Pilates", weight: 3, keys: ["pilates", "reformer"],
        a: "We offer Reformer Pilates at four levels: Intro Reformer, Reformer I, II and III. Reformer classes aren't included in the membership price. I'll have the front desk follow up with details. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "consultation", "welcome session", "orientation"],
        a: "Every trainer offers an intro package of 3 sessions for $149. New full-time members get a free Welcome Session, there's a free 30-minute trainer consultation, and a cardio/weight room orientation is $35.\n\nI'll have the team set you up. What's your name?",
        capture: true },
      { topic: "Saunas & spa", weight: 3, keys: ["sauna", "spa", "cold plunge", "nordic", "locker", "shower", "towel"],
        a: "Locker-room saunas, showers and day-use lockers come with your membership. The outdoor Nordic Spa sauna and cold plunge is a separate add-on, and full-time members get towel service." },
      { topic: "Discounts", weight: 3, keys: ["student", "senior", "military", "discount", "family", "corporate", "teen", "waiver", "under 18"],
        a: "Seniors, students and military get $62/month. Corporate and additional family members pay $67/month. Students 13-17 need a parental waiver, and 13-15 need a weight room orientation." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "show me around"],
        a: "We'd love to show you around. Our front desk staff can help you pick the right option. Tell us when works and we'll set it up. What's your name?",
        capture: true },
      { topic: "Field House", weight: 3, keys: ["field house", "fieldhouse", "turf", "soccer", "lacrosse", "field rental", "rent a field"],
        a: "The Shelburne Field House next door has two indoor turf fields, each 36 by 74 yards, for leagues, clinics and events. It has its own pages and contact form on our site, so I'll have someone follow up if you tell me your name.",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "athletic drive", "phone", "call"],
        a: "We're at 166 Athletic Drive in Shelburne, VT 05482. Call us at (802) 985-4410." }
    ]
  },

  bts: {
    sampleTopic: "Day pass",
    recentLeads: [["Melissa Grant", "Website chat · Full-time membership", "Joined"], ["Jordan Pierce", "Website form · Reformer Pilates", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Shelburne Athletic Club! {asked}\n\nFull-time memberships start at $62/month, a day pass is $15 if you'd like to try us first, and we're open 5:30am on weekdays. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nShelburne Athletic Club\n(802) 985-4410"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this month's class schedule.”"],
      ["Day 3", "“Want a look around first? A day pass is $15, or try the 2-month intro for $140.”"],
      ["Day 7", "“Memberships start at $62/month. Want us to get you set up?”"]
    ],
    report: [["36", "new enquiries"], ["15", "came in for a visit"], ["7", "new members"], ["$504", "in new monthly dues (7 × $72 individual)"]],
    cta: {
      title: "Want this running at SAC?",
      text: "Right now the class schedule is a “PRINT GROUP FITNESS & PILATES SCHEDULE” link, and picking a membership starts with “Come in and talk to our front desk staff”. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
