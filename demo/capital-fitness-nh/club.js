/* Capital Fitness Center, 113 South Main St, Concord NH 03301.
   24/7 self-serve gym with circuit training, personal training and online
   training. Owner/trainers on /about-us: Dustin Rose (Owner), Jason Demakis
   (No-BS Health & Fitness). Email capitalfitnessnh@gmail.com (mailto on
   /membership). Facts from capitalfitnessnh.com: /, /membership, /about-us,
   /personal-training, /circuit-training, /online-personal-training, /contact,
   checked 2026-12-08. Joining and the class timetable run through the Glofox
   app; door access through Kisi. No phone number is published. Photos are the
   club's own (/wp-content/uploads/2024/03 and the trainer photo from /about-us).
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "capital-fitness-nh",
  name: "Capital Fitness Center",
  shortName: "Capital Fitness",
  monogram: "CFC",
  logo: "img/logo.png",
  contactPerson: "Dustin",
  website: "capitalfitnessnh.com",

  colors: {
    ink: "#12202e",
    "ink-2": "#42505e",
    "ink-3": "#87929d",
    paper: "#f6f8fa",
    soft: "#e9eef3",
    line: "#d8e0e8",
    accent: "#2d7fd0",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Trainers", "#about"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Concord, NH · Open 24/7 · Self-serve fitness",
    title: "Your gym, any hour of the day.",
    sub: "A state-of-the-art 24-hour facility in downtown Concord, with circuit training, personal training and expert guidance from Dustin when you want it.",
    image: "img/hero.jpg",
    alt: "Dumbbell racks and benches on the floor at Capital Fitness Center",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "113 South Main St, Concord · 24-hour access"
  },

  offer: {
    label: "Start here",
    title: "Your first consultation and session are free.",
    sub: "Meet Dustin, talk through your goals, and try a first session with no payment needed.",
    cta: "Request a free consultation"
  },

  services: {
    eyebrow: "Capital Fitness Center",
    title: "Round-the-clock access, real coaching.",
    sub: "An inclusive, dynamic space for every age and fitness level, blending cardio and strength with resistance and circuit training.",
    items: [
      { title: "24/7 gym", text: "Self-serve access day and night with a door app, so you train when it fits your life.", meta: "From $49.99 / month" },
      { title: "Circuit training", text: "Small-group classes that blend strength and cardio, with short rests and a new workout each time.", meta: "From $50 / 4 weeks" },
      { title: "Personal training", text: "One-on-one or one-on-two sessions with a free consultation first. Sold in packages of 4, 8 or 12.", meta: "From $240 / 4 sessions" },
      { title: "Online training", text: "Programs delivered in the Trainerize app with trainer messaging and progress tracking, in person or via Zoom.", meta: "From $250 / 8 weeks" }
    ],
    gallery: [
      ["img/hero.jpg", "Dumbbells and benches on the strength floor"],
      ["img/desk.jpg", "The Capital Fitness Center front desk and sign"],
      ["img/cardio.jpg", "Cardio and strength equipment"],
      ["img/racks.jpg", "Squat racks and plates"],
      ["img/rig.jpg", "A functional training rig with medicine balls"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Your trainers",
    title: "Meet Dustin and Jason.",
    paragraphs: [
      "Owner and personal trainer Dustin Rose has 17 years of experience, specializing in resistance and circuit training programs for everyone from beginners to athletes, with a focus on trusting relationships where every client feels relaxed and comfortable.",
      "Jason Demakis, owner and operator of No-BS Health & Fitness, has trained since 2009 and been professionally certified since 2015. He specializes in full-body strength training and nutrition, with pre-hab and re-hab experience."
    ],
    chips: ["17 years' experience", "Circuit training", "Nutrition guidance"],
    image: "img/dustin.jpg",
    alt: "Dustin Rose, owner and personal trainer"
  },

  pricing: {
    eyebrow: "Memberships & training",
    title: "Simple plans, 24-hour access.",
    sub: "Monthly memberships are a 12-month commitment billed in monthly installments, or choose month-to-month.",
    groups: [
      { name: "12-month memberships", note: "24hr access · billed monthly", rows: [["Individual", "$49.99"], ["Individual + Spouse", "$79.98"], ["Military / Veteran", "$39.99"], ["First responders", "$39.99"], ["Seniors", "$39.99"]] },
      { name: "Flexible", note: "No commitment", rows: [["Month-to-month Standard", "$59.99"], ["SilverSneakers", "Free membership"]] },
      { name: "Circuit training", note: "4-week sessions · drop-ins $15", rows: [["1x week", "$50"], ["2x week", "$90"], ["3x week", "$120"]] },
      { name: "Personal training", note: "Free consultation first", rows: [["1 on 1, 4 sessions", "$240"], ["1 on 1, 8 sessions", "$440"], ["1 on 1, 12 sessions", "$600"], ["1 on 2, 4 sessions", "$400"], ["1 on 2, 8 sessions", "$720"], ["1 on 2, 12 sessions", "$960"]] }
    ],
    fine: "Military, first responder and senior rates need proper validation. SilverSneakers participants bring their 16-digit ID to an appointment (never send it by email). Online training: 8-week beginner program $250 total, or fully customized $300 per month (3-month commitment) or $375 per month."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything you need to train.",
    items: [
      "Open 24/7", "Free weights", "Squat racks", "Strength machines", "Cardio", "Circuit training",
      "Personal training", "Online training", "SilverSneakers", "Door access app", "Military & senior rates", "Free consultation"
    ]
  },

  quotes: {
    eyebrow: "From the club's site",
    title: "What clients say.",
    items: [
      ["Laid back style in a fun group dynamic. I feel and look better than I ever have! Very flexible scheduling. Check it out!", "Matt P."],
      ["Dustin is a fantastic trainer with a wealth of knowledge about fitness and nutrition. I highly recommend stopping by and meeting him.", "Joe C."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Request a free consultation",
    interests: ["Membership", "Free consultation", "Personal training", "Circuit training", "Online training", "SilverSneakers", "Military / first responder rate"],
    submit: "Send"
  },

  contact: {
    address: "113 South Main St, Concord, NH 03301",
    phone: null,
    email: "capitalfitnessnh@gmail.com",
    hours: ["Open 24/7 for members", "Staff typically available 6 AM to 11 AM, hours may vary"]
  },

  chat: {
    tip: "Hi! Ask me anything about Capital Fitness: memberships, training, SilverSneakers…",
    greeting: "Hi! I'm the Capital Fitness Center assistant. Ask me about memberships, circuit training, personal training, SilverSneakers or booking a free consultation.",
    suggestions: ["How much is a membership?", "Do you take SilverSneakers?", "How much is personal training?", "What are your hours?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Dustin get back to you directly.",
    done: "Got it, {first}! I've passed this to Dustin, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "contract"],
        a: "24hr memberships are a 12-month commitment, billed monthly:\n• Individual: $49.99\n• Individual + Spouse: $79.98\n• Military / Veteran: $39.99\n• First responders: $39.99\n• Seniors: $39.99\n\nPrefer no commitment? Month-to-month Standard is $59.99. Discounted rates need proper validation.",
        follow: "Do you take SilverSneakers?" },
      { topic: "Month-to-month", weight: 3, keys: ["month to month", "month-to-month", "no commitment", "no contract", "cancel"],
        a: "Yes. Month-to-month Standard is $59.99 with no commitment. The 12-month plans bill monthly and start at $49.99 for an individual." },
      { topic: "SilverSneakers", weight: 3, keys: ["silversneakers", "silver sneakers", "medicare", "insurance", "health plan"],
        a: "Yes, Capital Fitness Center is a SilverSneakers participating location. Eligible participants get a membership at no cost. Schedule an appointment by email and bring your 16-digit SilverSneakers ID (please don't send it by email, text or the website). Staff are typically available 6 AM to 11 AM, though hours may vary.",
        capture: true },
      { topic: "Military, first responder & senior", weight: 3, keys: ["military", "veteran", "first responder", "police", "firefighter", "senior", "discount"],
        a: "Military/Veteran, First Responder and Senior memberships are $39.99 a month on a 12-month contract, with proper validation. First responders and military provide proof of employment and a government ID to get the discounted enrollment link." },
      { topic: "Spouse plan", weight: 3, keys: ["spouse", "wife", "husband", "partner", "couple", "family"],
        a: "Individual + Spouse is $79.98 a month on the 12-month plan." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "1on1", "training package", "packages", "consultation"],
        a: "One-on-one personal training is sold in packages: 4 sessions $240, 8 sessions $440, 12 sessions $600. One-on-two: 4 for $400, 8 for $720, 12 for $960. Your initial consultation and first session are free.\n\nI'll have Dustin reach out to set it up. What's your name?",
        capture: true },
      { topic: "Circuit training", weight: 3, keys: ["circuit", "class", "classes", "group", "drop in", "drop-in", "hiit"],
        a: "Circuit training runs in 4-week sessions: 1x week $50, 2x week $90, 3x week $120. Drop-ins are $15. Classes are booked in the Glofox app timetable." },
      { topic: "Online training", weight: 3, keys: ["online", "zoom", "trainerize", "remote", "virtual", "beginner"],
        a: "Online training is delivered in the Trainerize app:\n• 8-week Beginner: $250 total ($125 monthly for 2 months), guided programming plus one private in-person session\n• Fully customized, 3-month commitment: $300 per month\n• Fully customized, month-to-month: $375 per month\n\nThe 30-minute consultation is free, in person or via Zoom." },
      { topic: "Hours & access", weight: 2, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "24hr", "late night", "early morning", "what time", "staff", "access", "kisi", "door"],
        a: "The gym is open 24/7 for members. Door access works through the Kisi app, and staff are typically available between 6 AM and 11 AM, though staffed hours may vary." },
      { topic: "How to join", weight: 2, keys: ["how do i join", "how to join", "glofox", "enroll", "register", "waiver"],
        a: "To join, download the Glofox app, search Capital Fitness Center, register an account, sign the waiver and terms, and choose your membership. You'll get an email from Kisi, the door system, and about 15 minutes after following its steps you'll have access." },
      { topic: "Free consultation", weight: 3, keys: ["free consult", "free session", "free first", "meet dustin", "tour", "visit", "look around", "stop by"],
        a: "Your initial consultation and first session are free. Tell us what works for you and Dustin will follow up. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "south main", "concord", "parking"],
        a: "We're at 113 South Main St, Concord, NH 03301." }
    ]
  },

  bts: {
    sampleTopic: "Free consultation",
    recentLeads: [["Melissa Grant", "Website chat · Individual membership", "Joined"], ["Jordan Pierce", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Capital Fitness Center! {asked}\n\nWe're open 24/7, memberships start at $49.99 a month, and your first consultation and session are free. Just reply with a time that works and we'll get you set up.\n\nSee you soon,\nCapital Fitness Center\n113 South Main St, Concord"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Your first consultation and session are free.”"],
      ["Day 3", "“Want to see the gym first? We'll set up a time that works for you.”"],
      ["Day 7", "“24/7 access from $49.99 a month. Want us to get you started?”"]
    ],
    report: [["34", "new enquiries"], ["14", "booked a consultation"], ["9", "new members"], ["$450", "in new monthly dues (9 Individual)"]],
    cta: {
      title: "Want this running at Capital Fitness?",
      text: "Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
