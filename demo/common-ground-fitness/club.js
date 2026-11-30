/* Common Ground Fitness Center, 369 Federal Street, Suite B, Greenfield MA
   01301. 413-775-9944, info@commongroundfitness.com. Open to members 24/7.
   Co-owner Nadya Beaudoin (named "co-owner of Common Ground" on
   /copy-of-fitness-classes). The Greenfield Recorder (2023-24) names
   Nadya Beaudoin and Jamie Roberts as co-owners; the site lists Jamie only
   as an instructor, so alerts go to Nadya.
   Facts come from commongroundfitness.com (Wix): /, /services-3,
   /fitness-classes, /copy-of-fitness-classes, /hyrox-training,
   /fittogether, /nutrition, /mixedmartialarts, /getstarted,
   /termsandconditions, and prices from their GymMaster sign-up portal
   (commongroundfitness.gymmasteronline.com/portal/signup/1, /10, /16, /19,
   /26), checked 2026-11-30. Black Friday / Cyber Monday specials
   (signup/21) are deliberately left out because they expire.
   Pitch angles: the home page still shows a "Flash sale July 1st-5th"
   button (links to /250strong, "Offer valid July 1-5"); the social icons
   under the free-consultation form on /getstarted link to Wix's own
   Facebook/Twitter/Instagram/LinkedIn. Photos: the club's own uploads
   (hero = group class, members, HYROX) plus frames from their own
   "Take a Virtual Tour" video on the home page. The home hero video and
   the consultation pop-up photo are Wix stock - don't use them.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "common-ground-fitness",
  name: "Common Ground Fitness Center",
  shortName: "Common Ground",
  monogram: "CG",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "Nadya",
  website: "commongroundfitness.com",

  colors: {
    ink: "#161616",
    "ink-2": "#4b4b4b",
    "ink-3": "#8c8c8c",
    paper: "#f6f5f3",
    soft: "#ecebe8",
    line: "#dcdad6",
    accent: "#ae2a2c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 800, headingTrack: "0.02em", headingCase: "uppercase" },

  nav: [["Gym", "#services"], ["Coaching", "#about"], ["Memberships", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Greenfield, MA · Open to members 24/7",
    title: "Do fitness better. Do it together.",
    sub: "Greenfield's premier fitness facility: 24/7 open gym, coach-led HYROX and small group training, cycle, barre, TRX, yoga and more, plus personal training, Pilates, nutrition coaching and MMA.",
    image: "img/hero.jpg",
    alt: "A coach-led group class on the floor at Common Ground",
    position: "50% 55%",
    cta: "Book a free consultation",
    secondary: ["See memberships", "#pricing"],
    meta: "369 Federal Street, Suite B, Greenfield · 413-775-9944"
  },

  offer: {
    label: "New here?",
    title: "Your first fitness class is free.",
    sub: "Try cycle, barre, TRX, PiYo, yoga or cardio strength circuit on us. Not sure where to start? Book a free consultation and in-person tour with one of our fitness experts.",
    cta: "Claim my free class"
  },

  services: {
    eyebrow: "Common Ground",
    title: "Everything under one roof.",
    sub: "You don't have to already be fit to get started. You just need a place where you feel comfortable, supported and encouraged every step of the way.",
    items: [
      { title: "24/7 open gym", text: "Cardio, racks, dumbbells, kettlebells, a turf lane and a full cycle studio, open to members around the clock.", meta: "From $40/mo" },
      { title: "HYROX training", text: "Coach-led small group sessions that mix running and rowing with sled pushes, lunges, carries and wall balls. About eight people per session, all fitness levels.", meta: "From $119/mo" },
      { title: "Fitness classes", text: "Cycle, TRX, PiYo, yoga, cardio strength circuit, cardio boxing, barre, flexibility & flow and more. Hardcore members take regular classes free.", meta: "First class free" },
      { title: "Coaching", text: "1:1 personal training, private Pilates, small group training (max four people), Nourish & Thrive nutrition coaching and mixed martial arts.", meta: "Free consultation" }
    ],
    gallery: [
      ["img/spin.jpg", "The cycle studio against Common Ground's red wall"],
      ["img/turf.jpg", "The turf lane for sled pushes and carries"],
      ["img/rack.jpg", "Squat rack and bench"],
      ["img/dumbbells.jpg", "Dumbbells, kettlebells and stability balls"],
      ["img/cardio.jpg", "Ellipticals and cardio equipment"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Meet the coaches",
    title: "We meet you where you are.",
    paragraphs: [
      "Co-owner Nadya Beaudoin brings a background in psychology, dance, personal training and Pilates. She specializes in weight loss, strength, functional fitness and helping busy adults build routines that actually fit their lives, and offers private Pilates sessions.",
      "Julia Watson is a NASM Certified Personal Trainer with a Kinesiology degree from UMass Amherst and over 20 years of experience. Kelly Garappolo, a certified nutrition coach, runs Nourish & Thrive: education-based coaching with no meal plans, no food shaming and no quick fixes."
    ],
    chips: ["Free consultation", "1:1 & small group", "Private Pilates", "Nutrition coaching"],
    image: "img/members.jpg",
    alt: "Two Common Ground members celebrating in the cycle studio"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Train your way.",
    sub: "Every basic membership includes 24/7 gym access, with no signup fee.",
    groups: [
      { name: "Basic memberships", note: "24/7 access · no signup fee", rows: [["Core (25% off regular classes)", "$40/mo"], ["Hardcore (regular classes free)", "$50/mo"], ["Core · 3 months paid in full", "$115"], ["Hardcore · 3 months paid in full", "$145"], ["Core · 12 months paid in full", "$440"], ["Hardcore · 12 months paid in full", "$550"]] },
      { name: "HYROX training", note: "Coach-led, max 8 per session · 3-month commitment on Unlimited & All Access", rows: [["Basic · 4 sessions a month", "$119/mo"], ["Elite · 8 sessions a month", "$179/mo"], ["Unlimited + 24/7 gym", "$219/mo"], ["All Access + 24/7 gym + regular classes", "$249/mo"]] },
      { name: "Programs & classes", note: "Pay as you go", rows: [["Fit Together · 12 weeks", "$249 or $89/mo × 3"], ["4 personal training sessions (55 min)", "$348"], ["Nourish & Thrive nutrition coaching", "$179"], ["Class pack · 5 / 10 classes", "$80 / $150"], ["MMA · per class", "$18"]] }
    ],
    fine: "Small group training (max four people) is a members' add-on from $149/mo with a 3-month initial commitment. Recurring memberships renew automatically; cancel in writing at least 30 days before your next billing date. Paid-in-full memberships are non-refundable and non-transferable."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Built for every kind of workout.",
    items: [
      "24/7 member access", "Cycle studio", "Turf lane", "Squat racks", "Dumbbells & kettlebells", "Treadmills & ellipticals",
      "TRX", "Heavy bags", "HYROX small groups", "Private Pilates", "Nutrition coaching", "Mixed martial arts"
    ]
  },

  quotes: {
    eyebrow: "Member stories",
    title: "More than a number.",
    items: [
      ["After deciding to make that commitment to my fitness goals, I am down 20lbs. But it's about so much more than that number. I feel strong, confident, and capable.", "Rachel R."]
    ]
  },

  book: {
    eyebrow: "Get started",
    title: "Come see Common Ground.",
    sub: "Tell us what you're interested in and we'll set up your free consultation and in-person tour, or save you a spot in your first free class.",
    formTitle: "Book a free consultation",
    interests: ["Free first class", "Basic membership", "HYROX training", "Personal training", "Private Pilates", "Fit Together program", "Nutrition coaching", "Mixed martial arts"],
    submit: "Send"
  },

  contact: {
    address: "369 Federal Street, Suite B, Greenfield, MA 01301",
    phone: "413-775-9944",
    email: "info@commongroundfitness.com",
    hours: ["Open to members 24 hours a day, 7 days a week"]
  },

  chat: {
    tip: "Hi! Ask me anything about Common Ground: prices, HYROX, classes…",
    greeting: "Hi! I'm the Common Ground Fitness assistant. Ask me about memberships, HYROX, classes, personal training, nutrition coaching or MMA.",
    suggestions: ["How much is a membership?", "What is HYROX training?", "Is my first class free?", "Do you have personal training?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Nadya get back to you directly.",
    done: "Got it, {first}! I've passed this to Nadya, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates"],
        a: "Both basic memberships include 24/7 gym access with no signup fee:\n• Core: $40 a month, plus 25% off regular fitness classes\n• Hardcore: $50 a month, with all regular fitness classes included\n\nPrefer to pay up front? Core is $115 for 3 months or $440 for a year; Hardcore is $145 or $550.",
        follow: "Is my first class free?" },
      { topic: "Free first class", weight: 3, keys: ["free", "first class", "trial", "try it", "try a class", "try out", "guest"],
        a: "Yes! New customers get their first fitness class free. Choose from cycle, barre, TRX, PiYo, yoga, cardio strength circuit and more.\n\nWant me to have Nadya save you a spot? What's your name?",
        capture: true },
      { topic: "HYROX training", weight: 3, keys: ["hyrox", "sled", "wall ball", "race", "endurance", "functional"],
        a: "Our HYROX sessions are coach-led small groups (about eight people) mixing running and rowing with sled pushes and pulls, lunges, farmer's carries and wall balls. No racing experience needed, and you don't need a Common Ground membership.\n• Basic, 4 sessions a month: $119/mo\n• Elite, 8 a month: $179/mo\n• Unlimited + 24/7 gym: $219/mo\n• All Access (plus regular classes): $249/mo\n\nDrop-ins and 4-session packs are available too." },
      { topic: "Fitness classes", weight: 2, keys: ["class", "cycle", "spin", "barre", "trx", "piyo", "yoga", "cardio boxing", "circuit", "schedule"],
        a: "We run cycle, TRX, PiYo, yoga, cardio strength circuit, cardio boxing, barre, flexibility & flow, gentle yoga and more. Hardcore members ($50/mo) take regular classes free, Core members get 25% off, or buy a class pack: 5 for $80, 10 for $150. You book through the member portal, which has the live schedule.\n\nYour first class is free!" },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "one on one", "1 on 1", "1:1", "pt session", "pilates"],
        a: "Four private 55-minute personal training sessions are $348, and they start with a free consultation to set your goals and plan. We also offer private Pilates with co-owner Nadya for core strength, posture, balance and flexibility.\n\nI'll have Nadya reach out to set up your free consultation. What's your name?",
        capture: true },
      { topic: "Small group training", weight: 3, keys: ["small group", "group training", "semi private", "semi-private"],
        a: "Small group training caps each session at four people, with strength, conditioning and finisher circuits, on weekday evenings and weekend mornings. It's a members' add-on: $149/mo for once a week, $289 for twice or $399 for three times, with a 3-month initial commitment." },
      { topic: "Fit Together program", weight: 3, keys: ["fit together", "12 week", "12-week", "beginner", "accountability", "program"],
        a: "Fit Together is our 12-week program for beginners and busy adults: coach-led weekly group classes, 24/7 gym access, simple nutrition guidance, regular check-ins and accountability. It's $249 paid in full, $89 a month for three months, or $49 every two weeks. Spots are limited.\n\nWant me to have Nadya hold you a spot? What's your name?",
        capture: true },
      { topic: "Nutrition coaching", weight: 3, keys: ["nutrition", "diet", "macro", "meal", "weight loss", "protein", "nourish"],
        a: "Nourish & Thrive is 1:1 nutrition coaching with Kelly Garappolo, a certified nutrition coach: a discovery session, a 10-day food observation period and a personalized strategy session. It's $179 and includes two 55-minute sessions. No meal plans, no food shaming, and you don't need to be a gym member." },
      { topic: "Mixed martial arts", weight: 3, keys: ["mma", "martial art", "grappling", "wrestling", "jiu", "self defense", "self-defense", "fight"],
        a: "Our MMA classes with Jeremy Reipold cover striking, wrestling and ground fighting, for beginners and up. Jeremy is a NAGA New England champion and founder of Team Ravenous. Classes are $18 each, or save with packs: 5 for $80, 10 for $150, up to 50 for $600. Private sessions are available too." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "late night", "early morning", "what time"],
        a: "The gym is open to members 24 hours a day, 7 days a week. Class and HYROX times are on the live schedule in the member portal." },
      { topic: "Cancel or freeze", weight: 2, keys: ["cancel", "freeze", "pause", "contract", "commitment"],
        a: "Monthly memberships renew automatically; to cancel, give written notice at least 30 days before your next billing date. HYROX Unlimited and All Access, Fit Together and small group training have a 3-month initial commitment. Questions about holds? Call 413-775-9944." },
      { topic: "Tour", weight: 2, keys: ["tour", "consultation", "look around", "come by", "stop by", "visit", "see the gym"],
        a: "We'd love to show you around! Book a free consultation and in-person tour: one of our fitness experts will go over your goals and help you find the right path.\n\nWhat's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "greenfield", "federal"],
        a: "We're at 369 Federal Street, Suite B, in Greenfield. Call us at 413-775-9944 or email info@commongroundfitness.com." }
    ]
  },

  bts: {
    sampleTopic: "Free first class",
    recentLeads: [["Megan Doyle", "Website chat · HYROX training", "Booked"], ["Tom Kowalski", "Website form · Fit Together program", "Joined"]],
    reply: {
      subject: "Your free first class, {first}",
      body: "Hi {first},\n\nThanks for your interest in Common Ground Fitness Center! {asked}\n\nYour first fitness class is free, and we're happy to set up a free consultation and tour too. Memberships start at $40 a month with 24/7 access. Just reply with a day that works.\n\nSee you soon,\nCommon Ground Fitness Center\n413-775-9944"
    },
    followups: [
      ["Day 1", "“Ready for your free first class, {first}? Cycle, barre, TRX or yoga — your pick.”"],
      ["Day 3", "“Curious about HYROX? Small groups, all fitness levels, no race required.”"],
      ["Day 7", "“24/7 access from $40 a month. Want us to get you set up?”"]
    ],
    report: [["36", "new enquiries"], ["17", "took a free class or toured"], ["8", "new members"], ["$400", "in new monthly dues"]],
    cta: {
      title: "Want this running at Common Ground?",
      text: "Right now, your home page still shows a “Flash sale July 1st–5th” button, leading to a summer offer that ended months ago. And the social icons under your free-consultation form link to Wix's own Facebook, Instagram and Twitter pages instead of yours. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
