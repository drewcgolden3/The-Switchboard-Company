/* Sparta Athletic Campus (site title: "Sparta Athletic Club"), 115 S Sparta Ave,
   Sparta, NJ 07871. Phone 973.729.9141 (ext 1 fitness & reformer, 2 tennis,
   3 fieldhouse). info@spartaathleticcampus.com (fitness, reformer, tennis),
   rochelle@spartaathleticcampus.com (fieldhouse). Facts from
   spartaathleticcampus.com: /, /about, /join, /contact-us, /fitness-center,
   /group-fitness, /personal-training-2 (2026 rates image), /reformer-pilates,
   /tennis-club, /tennis-programs, /pickleball, /fieldhouse-rentals,
   /personal-trainers. Checked 2026-12-12. Class schedule is a JS widget
   (not captured), so schedule is null. Photos are the club's own site images. */
window.CLUB = {
  slug: "sparta-athletic-club",
  name: "Sparta Athletic Campus",
  shortName: "SAC",
  monogram: "SAC",
  logo: null,
  logoName: true,
  contactPerson: "the front desk",
  website: "spartaathleticcampus.com",

  colors: {
    ink: "#0f2430",
    "ink-2": "#44596a",
    "ink-3": "#869aa8",
    paper: "#f6f8f9",
    soft: "#e9eff2",
    line: "#d6e0e5",
    accent: "#0a87ab",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 800, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The campus", "#services"], ["Memberships", "#pricing"], ["Amenities", "#amenities"], ["Request info", "#book"]],

  hero: {
    eyebrow: "Sparta, NJ · 30-acre athletic campus",
    title: "Fitness, tennis, Pilates and turf. One campus.",
    sub: "Sussex County's wellness hub: a full fitness center, 5 indoor tennis courts, a Reformer Pilates studio and an indoor turf field.",
    image: "img/hero.jpg",
    alt: "Indoor tennis courts at Sparta Athletic Campus",
    position: "50% 55%",
    cta: "Request a tour",
    secondary: ["See memberships", "#pricing"],
    meta: "115 S Sparta Ave, Sparta · 973.729.9141"
  },

  offer: {
    label: "Not ready to join?",
    title: "Try the fitness center for a day: $15.",
    sub: "One Day Passes cover the weight room or group fitness classes (if space is available), for ages 16 and up. Tell us when you'd like to come and we'll get back to you.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Sparta Athletic Campus",
    title: "Everything on one 30-acre campus.",
    sub: "Train, play and recover in one place, with certified instructors, trainers and tennis pros.",
    items: [
      { title: "Fitness center", text: "Cardio and strength equipment, free weights, squat racks, TRX and functional gear, with trainers on hand to help.", meta: "From $60/month" },
      { title: "Group fitness", text: "40+ classes a week: Cycle, Barre, Lift & Sculpt, Zumba, Yoga, Mat Pilates, Senior classes and more.", meta: "Included with membership" },
      { title: "Reformer Pilates", text: "A dedicated studio with 30+ classes a week for every level, mornings, evenings and weekends.", meta: "$22.50–$40 per class" },
      { title: "Tennis club", text: "5 indoor courts for lessons, drills, leagues, teams and youth programs from age 4, plus court rentals.", meta: "Call for court times" },
      { title: "Personal training", text: "Certified trainers build a plan around your goals, private, semi-private or group.", meta: "From $55 / session" },
      { title: "The Fieldhouse", text: "A full-size indoor turf field that splits into sections for teams, leagues, parties and events.", meta: "From $185 / hour" }
    ],
    gallery: [
      ["img/hero.jpg", "Indoor tennis courts"],
      ["img/weights.jpg", "Dumbbell racks in the fitness center"],
      ["img/fieldhouse.jpg", "The indoor turf Fieldhouse"],
      ["img/cardio.jpg", "Members on the cardio equipment"],
      ["img/pilates.jpg", "A Reformer Pilates class"]
    ]
  },

  schedule: null,

  about: null,

  pricing: {
    eyebrow: "Memberships",
    title: "Unlimited fitness memberships.",
    sub: "No-commitment memberships with a one-time $50 enrollment fee.",
    groups: [
      { name: "Individual (18+)", note: "$50 enrollment fee", rows: [["Monthly", "$75/mo"], ["Paid in full for 1 year", "$825"]] },
      { name: "Two adults", note: "Same residence · ONE $50 enrollment fee", rows: [["Monthly", "$120/mo"], ["Paid in full for 1 year", "$1,320"]] },
      { name: "Senior (65+)", note: "$50 enrollment fee", rows: [["Monthly", "$60/mo"]] },
      { name: "Family", note: "2 adults + unlimited dependents under 26 · $50 enrollment fee", rows: [["Monthly", "$200/mo"]] },
      { name: "Day pass & Pilates", note: "No membership needed for a day pass", rows: [["One Day Pass (16+)", "$15"], ["Reformer Pilates, single class", "$40"], ["Reformer Pilates, 16-class package", "$22.50 / class"]] },
      { name: "Personal training (2026)", note: "Per session · packages expire 6 months from purchase", rows: [["Member, 30 / 60 min", "$55 / $90"], ["Senior, 30 / 60 min", "$50 / $85"], ["Non-member, 30 / 60 min", "$60 / $110"]] }
    ],
    fine: "The enrollment fee includes an optional 30-minute orientation with a personal trainer (required under 18). Memberships start at age 14; under 16 needs an active parent member. Reformer Pilates packages of 4, 8 and 16 classes have a 2 month expiration. Prices from the club's website."
  },

  amenities: {
    eyebrow: "On campus",
    title: "Built for every kind of workout.",
    items: [
      "30-acre campus", "Fitness center", "40+ group classes a week", "Cycle room", "Rowing room", "Circuit training room",
      "Reformer Pilates studio", "5 indoor tennis courts", "Indoor & outdoor pickleball", "Indoor turf field", "Locker rooms with showers & saunas", "WiFi and TVs"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Request information",
    title: "Tell us what you're after. We'll reach out.",
    sub: "Leave your name and number and the right person at Sparta Athletic Campus will get back to you about a tour, a membership or a day pass.",
    formTitle: "Request a tour or more info",
    interests: ["A tour", "Individual membership", "Two-adult membership", "Family membership", "Senior membership", "Day pass", "Personal training", "Reformer Pilates", "Tennis lessons or programs", "Fieldhouse rental"],
    submit: "Send"
  },

  contact: {
    address: "115 S Sparta Ave, Sparta, NJ 07871",
    phone: "973.729.9141",
    email: "info@spartaathleticcampus.com",
    hours: ["Mon–Thu: 5:00am–10:00pm", "Fri: 5:00am–9:00pm", "Sat: 7:00am–5:00pm", "Sun: 7:00am–3:00pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Sparta Athletic Campus: memberships, classes, tennis…",
    greeting: "Hi! I'm the Sparta Athletic Campus assistant. Ask me about memberships, day passes, classes, tennis, Pilates, the Fieldhouse, or booking a tour.",
    suggestions: ["How much is a membership?", "Can I get a day pass?", "How much is personal training?", "Can I book a tour?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to the front desk, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "enroll"],
        a: "Unlimited fitness memberships:\n• Individual (18+): $75/month or $825 paid for a year\n• Two adults, same residence: $120/month or $1,320 for a year\n• Senior (65+): $60/month\n• Family (2 adults + unlimited dependents under 26): $200/month\n\nAll have a one-time $50 enrollment fee (one fee for two adults).",
        follow: "Can I get a day pass?" },
      { topic: "Family & senior", weight: 3, keys: ["family", "senior", "65", "kids", "spouse", "couple", "two adults", "wife", "husband", "dependents"],
        a: "Family is $200/month for 2 adults and unlimited dependents under 26. Two adults at the same residence is $120/month, and Senior (65+) is $60/month. Each has a $50 enrollment fee (just one for two adults)." },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "visiting", "guest", "try it", "just one day"],
        a: "A One Day Pass is $15, for ages 16 and up. It covers the weight room or group fitness classes (if space is available).\n\nWant us to set one up? What's your name?",
        capture: true },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit"],
        a: "We'd love to show you around! Our athletic campus is open 7 days a week. Tell us when works and we'll set up a tour. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "sunday", "saturday", "weekend"],
        a: "Hours:\n• Mon–Thu: 5:00am–10:00pm\n• Fri: 5:00am–9:00pm\n• Sat: 7:00am–5:00pm\n• Sun: 7:00am–3:00pm" },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "semi-private", "semi private", "pt "],
        a: "2026 personal training rates (per session, 30 / 60 min):\n• Members: $55 / $90\n• Seniors: $50 / $85\n• Non-members: $60 / $110\n\n5 and 10 session packages are available and expire 6 months from purchase. Want a trainer to reach out? What's your name?",
        capture: true },
      { topic: "Reformer Pilates", weight: 3, keys: ["pilates", "reformer"],
        a: "Our Reformer Pilates studio runs 30+ classes a week, mornings, evenings and weekends, for all levels. Single class is $40; packages bring it to $30 (4), $25 (8) or $22.50 (16) per class, with a 2 month expiration." },
      { topic: "Group fitness", weight: 3, keys: ["group fitness", "classes", "class", "yoga", "zumba", "cycle", "spin", "barre", "schedule", "cardio tennis"],
        a: "We run 40+ group fitness classes a week, including Cycle, Barre, Lift & Sculpt, Circuit Training, Rowing, TRX, Zumba, Yoga, Mat Pilates, Step and Senior classes. Cardio Tennis is on the schedule too, included in all fitness memberships.\n\nOnce you're a member we set you up with our mobile app to sign up for classes." },
      { topic: "Tennis", weight: 3, keys: ["tennis", "court", "lesson", "drill", "league", "junior", "youth"],
        a: "Our tennis club has 5 indoor courts, with lessons (private, semi-private or group), weekly drills, leagues, teams and youth programs from age 4 through high school. Court rentals start at 30 minutes; call 973.729.9141 (ext. 2) to reserve.\n\nWant someone from tennis to follow up? What's your name?",
        capture: true },
      { topic: "Pickleball", weight: 3, keys: ["pickleball"],
        a: "We offer pickleball year round on both indoor and outdoor courts: open play for various skill levels, clinics and drills with certified instructors, and court rentals." },
      { topic: "Fieldhouse", weight: 3, keys: ["fieldhouse", "field house", "turf", "field rental", "birthday party", "lacrosse", "soccer"],
        a: "The Fieldhouse is a full-size indoor turf field (90 x 166 ft). Rentals: Full field $385/hour, two-thirds $325, half $275, one-third $185. It's also available for parties and events.\n\nWant the Fieldhouse team to reach out? What's your name?",
        capture: true },
      { topic: "Age", weight: 3, keys: ["how old", "age limit", "under 18", "teen", "minimum age", "14", "16"],
        a: "Memberships start at age 14. Under 16 needs an active parent member, and under 18 needs an orientation session with a personal trainer. One Day Passes are for ages 16 and up." },
      { topic: "Enrollment fee", weight: 3, keys: ["enrollment", "enrolment", "signup fee", "sign up fee", "initial fee"],
        a: "Every membership has a one-time $50 enrollment fee, which includes an optional 30-minute orientation with a personal trainer (required if you're under 18)." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "sparta ave", "sparta"],
        a: "We're at 115 S Sparta Ave, Sparta, NJ 07871 on a 30-acre campus. Call 973.729.9141." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Dana Whitfield", "Website chat · Family membership", "Joined"], ["Marcus Lowell", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Sparta Athletic Campus! {asked}\n\nMemberships start at $60/month, and a One Day Pass is $15 if you'd like to try us first. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nSparta Athletic Campus\n973.729.9141"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's what a membership includes.”"],
      ["Day 3", "“Want a look around first? We'll set up a tour whenever works for you.”"],
      ["Day 7", "“Memberships start at $60/month. Want us to get you set up?”"]
    ],
    report: [["48", "new enquiries"], ["21", "toured or bought a day pass"], ["12", "new members"], ["$1,020", "in new monthly dues (9 Individual, 3 Family)"]],
    cta: {
      title: "Want this running at Sparta Athletic Campus?",
      text: "Right now, a prospect asking about tennis court time reads “Call our club for more information or to reserve,” and every “Request More Information” button on the Join page lands on the same general contact page. Switchboard answers every question in seconds, day or night, captures every lead with the right department, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
