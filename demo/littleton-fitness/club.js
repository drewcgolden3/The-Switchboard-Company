/* Littleton Fitness, 566 Meadow Street, Littleton NH 03561 (just off Exit 42, I-93).
   24/7 gym with personal training, nutrition coaching, on-site physical therapy
   (Envision Rehab & Performance) and massage therapy. Owner/founder Mari Myers
   (about page). Phone (603) 991-7394, littletonfitness603@gmail.com.
   Facts come from littletonfitness.com: /, /about, /become-a-member, /visitors,
   /services, /personal-training, /facility, /contact, /physical-therapy,
   /massage-therapy, checked 2026-12-08. Joining runs through GymMaster
   (littletonfitness.gymmasteronline.com) with app-based door access.
   Photos are from the club's own site. Don't add claims that aren't in
   those sources. */
window.CLUB = {
  slug: "littleton-fitness",
  name: "Littleton Fitness",
  shortName: "Littleton Fitness",
  monogram: "LF",
  logo: "img/logo.png",
  logoName: false,
  contactPerson: "Mari",
  website: "littletonfitness.com",

  colors: {
    ink: "#1b2a44",
    "ink-2": "#4b566b",
    "ink-3": "#8a93a3",
    paper: "#f7f5f1",
    soft: "#ece8e1",
    line: "#ddd8cf",
    accent: "#1f3150",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Pricing", "#pricing"], ["Team", "#about"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Littleton, NH · Open daily 24/7",
    title: "Where Littleton comes to train.",
    sub: "A welcoming 24/7 gym with modern equipment, expert coaching, on-site physical therapy and a community that meets you where you are.",
    image: "img/hero.jpg",
    alt: "The turf area and strength floor at Littleton Fitness",
    position: "50% 50%",
    cta: "Plan your visit",
    secondary: ["See pricing", "#pricing"],
    meta: "566 Meadow Street, Littleton · (603) 991-7394"
  },

  offer: {
    label: "Just visiting?",
    title: "Day pass $20. Week pass $35.",
    sub: "Full 24/7 gym access with no membership required. Sign up online, download the app and walk in.",
    cta: "Ask about a visitor pass"
  },

  services: {
    eyebrow: "Littleton Fitness",
    title: "Everything you need to train well.",
    sub: "Free weights, machines, a cardio room and turf, plus coaching, nutrition, physical therapy and massage under one roof.",
    items: [
      { title: "Strength & cardio", text: "Free weights and Olympic platforms, machines for every major muscle group, power racks, a turf area for sleds and mobility, and the Cardio Cave.", meta: "24/7 access" },
      { title: "Personal training", text: "One-on-one and small-group coaching for every level, with personalized plans, movement assessments and ongoing goal tracking.", meta: "Stetson, Kim and Rilee" },
      { title: "Nutrition coaching", text: "Real-world nutrition and lifestyle coaching with owner Mari Myers, with weekly check-ins and no crash diets.", meta: "$200 / month" },
      { title: "Physical therapy", text: "On-site care from Dr. Lance Berry, PT, DPT of Envision Rehab & Performance. Gym use is included during your appointments.", meta: "Request an appointment" },
      { title: "Massage therapy", text: "One-on-one sessions with licensed massage therapist Alyssa MacLeod, tailored to your body and goals.", meta: "Book online" }
    ],
    gallery: [
      ["img/machines.jpg", "Strength machines and racks on the gym floor"],
      ["img/cardio.jpg", "The Cardio Cave at Littleton Fitness"],
      ["img/racks.jpg", "Power racks"],
      ["img/dumbbells.jpg", "Dumbbell rack and benches"],
      ["img/lounge.jpg", "The LF Lounge seating area"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Meet the owner",
    title: "Built by a coach, not a corporation.",
    paragraphs: [
      "Mari Myers is the founder of Littleton Fitness, with a background in gymnastics, CrossFit, bodybuilding and endurance sports. She built the gym for people who want to feel strong, capable and seen.",
      "The training team includes Stetson Clement (personal trainer and HYROX coach), Kim De Lutis (personal trainer, instructor and coach) and Rilee (HYROX coach)."
    ],
    chips: ["24/7 access", "All ages and abilities", "No intimidation"],
    image: "img/mari.jpg",
    alt: "Mari Myers on the turf at Littleton Fitness"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Simple pricing. Open 24/7.",
    sub: "No sign-up fees. Every membership includes instant gym access through the GymMaster app.",
    groups: [
      { name: "Memberships", note: "No sign-up fees", rows: [["Monthly Auto Pay", "$40 / month"], ["One-Month Paid in Full", "$45"]] },
      { name: "Visitor passes", note: "No membership required", rows: [["Day pass", "$20"], ["Week pass", "$35"]] },
      { name: "Coaching", note: "Limited availability", rows: [["Nutrition & lifestyle coaching", "$200 / month"], ["Weekly check-ins", "Included"]] }
    ],
    fine: "Monthly Auto Pay auto-renews with a 3-month minimum; a $10 early cancellation fee applies if you cancel before 3 months, and you can cancel anytime after. One-Month Paid in Full is a one-time payment for 30 days with no auto renewal. A day pass covers one calendar day; a week pass covers 7 days."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "What you'll find inside.",
    items: [
      "Open 24/7", "Free weights & barbells", "Smith machines & power racks", "Weight machines", "Cardio Cave",
      "Peloton bikes", "Turf area", "Private posing room", "LF Lounge", "Showers", "Lockers for rent", "Free sweat towels"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get back to you.",
    formTitle: "Plan your visit",
    interests: ["Monthly membership", "Day or week pass", "Personal training", "Nutrition coaching", "Physical therapy", "Massage therapy", "A tour"],
    submit: "Send"
  },

  contact: {
    address: "566 Meadow Street, Littleton, NH 03561",
    phone: "(603) 991-7394",
    email: "littletonfitness603@gmail.com",
    hours: ["Open daily 24/7", "Just off Exit 42 on I-93"]
  },

  chat: {
    tip: "Hi! Ask me anything about Littleton Fitness: prices, passes, training…",
    greeting: "Hi! I'm the Littleton Fitness assistant. Ask me about memberships, visitor passes, personal training, nutrition coaching or getting in at any hour.",
    suggestions: ["How much is a membership?", "Do you have a day pass?", "How do I get in at night?", "Is there physical therapy?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Mari get back to you directly.",
    done: "Got it, {first}! I've passed this to Mari, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "auto pay"],
        a: "There are two ways to join, both with no sign-up fee and 24/7 access:\n• Monthly Auto Pay: $40 a month (our most popular), with a 3-month minimum\n• One-Month Paid in Full: $45 for 30 days, no auto renewal\n\nWant to try it first? Day pass is $20 and week pass is $35.",
        follow: "Do you have a day pass?" },
      { topic: "Contract & cancelling", weight: 3, keys: ["contract", "cancel", "cancellation", "minimum", "commitment", "commit", "fee", "sign-up fee", "signup fee", "enrollment"],
        a: "There are no sign-up fees. Monthly Auto Pay has a 3-month minimum, and a $10 early cancellation fee applies if you cancel before 3 months. After that you can cancel anytime. One-Month Paid in Full ($45) is a one-time payment with no auto renewal." },
      { topic: "Visitor passes", weight: 3, keys: ["day pass", "daypass", "week pass", "visitor", "visiting", "drop in", "drop-in", "one day", "passing through", "guest", "try it", "trial"],
        a: "No membership needed to visit:\n• Day pass: $20, full access for one calendar day\n• Week pass: $35, unlimited access for 7 days\n\nBoth are one-time purchases, and you sign up online and walk in with the app." },
      { topic: "Hours & access", weight: 3, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "late night", "after hours", "get in", "night", "early morning", "what time", "door", "unlock", "key fob"],
        a: "We're open daily, 24/7. Once you sign up through GymMaster and download the member app, tap \"Check In\", hold your phone 1 to 2 feet from the door scanner and the door unlocks by Bluetooth. No waiting, no paperwork, no staff approval." },
      { topic: "Getting started", weight: 2, keys: ["app", "gymmaster", "start", "get started", "how do i join", "how to join", "download"],
        a: "It only takes a few minutes: tap Become a Member, pick your plan and create your account in GymMaster, then download the GymMaster Member App and log in with the same email and password. You can walk in and train the same day." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "coach", "coaching", "one on one", "1 on 1", "hyrox", "small group", "stetson", "kim", "rilee"],
        a: "We offer one-on-one and small-group coaching for every level, with personalized plans, movement assessments and goal tracking. Trainers include Stetson Clement (personal trainer and HYROX coach), Kim De Lutis (personal trainer, instructor and coach) and Rilee (HYROX coach). Training prices aren't posted.\n\nI'll have Mari point you to the right coach. What's your name?",
        capture: true },
      { topic: "Nutrition coaching", weight: 3, keys: ["nutrition", "diet", "meal", "macros", "weight loss", "lose weight", "lifestyle coaching", "eating"],
        a: "Owner Mari Myers offers nutrition and lifestyle coaching for $200 a month with weekly check-ins. Availability is limited, so the first step is a consultation to see if it's a good fit.\n\nWant me to have Mari reach out? What's your name?",
        capture: true },
      { topic: "Physical therapy", weight: 3, keys: ["physical therapy", "physio", "pt ", "injury", "pain", "rehab", "berry", "envision", "dry needling", "sciatica", "post-surgical", "surgery"],
        a: "Yes. Dr. Lance Berry, PT, DPT, sees patients on site through Envision Rehab & Performance, with dry needling, manual therapy, balance and fall prevention, and running and gait analysis. During your scheduled appointments, gym use is included and no membership is required. To train on your own between sessions you'll need a regular membership.\n\nI can pass your details along. What's your name?",
        capture: true },
      { topic: "Massage therapy", weight: 3, keys: ["massage", "alyssa", "macleod", "sore", "soreness", "recovery"],
        a: "Licensed massage therapist Alyssa MacLeod offers one-on-one sessions tailored to your body and goals, from performance and mobility to pain relief and stress. You can book online, or I can have Mari pass along your details. What's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machines", "free weights", "dumbbell", "barbell", "squat", "rack", "cardio", "treadmill", "peloton", "turf", "sled", "posing", "kettlebell", "rower", "stairmaster"],
        a: "The floor has free weights and Olympic platforms, barbells and bumper plates, Smith machines and power racks, machines for every major muscle group, and a turf area for sleds and mobility. The Cardio Cave has treadmills, ellipticals, stair climbers, bikes, rowers, a SkiErg and Peloton bikes with a free Peloton membership included. There's also a private posing room." },
      { topic: "Showers & lockers", weight: 3, keys: ["shower", "locker", "restroom", "bathroom", "towel", "changing", "water bottle"],
        a: "There are three unisex restrooms in the back, including two shower stalls, plus water bottle refill stations. Lockers are available to rent, and sweat towels are free in the entryway." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "virtual tour"],
        a: "We'd love to show you around. There's also a virtual tour of the gym on our site. Tell us when works and we'll get back to you. What's your name?",
        capture: true },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "direction", "parking", "meadow", "exit 42", "i-93", "find you"],
        a: "We're at 566 Meadow Street in Littleton, NH 03561, just off Exit 42 on I-93, with plenty of free parking out front. Look for the doorway with signage on the glass. Call or text (603) 991-7394." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Dana Whitcomb", "Website chat · Monthly membership", "Joined"], ["Colby Reyes", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Littleton Fitness! {asked}\n\nWe're open 24/7, memberships are $40 a month with no sign-up fee, and a $20 day pass lets you try us first. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nLittleton Fitness\n(603) 991-7394"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's how to get in any hour with the app.”"],
      ["Day 3", "“Want a look around first? A day pass is $20, no membership needed.”"],
      ["Day 7", "“Open 24/7 from $40 a month. Want us to get you set up?”"]
    ],
    report: [["36", "new enquiries"], ["15", "toured or bought a pass"], ["8", "new members"], ["$320", "in new monthly dues (8 × $40)"]],
    cta: {
      title: "Want this running at Littleton Fitness?",
      text: "Switchboard works with the site you have, or comes with a new one like this. Every enquiry answered in seconds, day or night, followed up and tracked, without adding work for Mari.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
