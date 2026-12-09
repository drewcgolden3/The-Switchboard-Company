/* Greater Rock Fitness (Greater Rock Fitness LLC), 1 Hospital Ct, Bellows Falls, VT 05101.
   Sources, checked 2026-12-08: the club's Facebook page (intro, About, phone
   (802) 591-0910, grockfitness1@gmail.com, "Always open", photos it posted) and
   its GymMaster member portal grockfitness.gymmasteronline.com/portal
   (/signup membership list, /casual_form booking). Portal prices are listed
   as a base amount "plus tax"; the displayed amounts below are base + tax
   (e.g. $51.89 + $3.11 = $55). No class schedule is published, so none is shown.
   No owner or staff names published. No logo file; wordmark used.
   Photos are the club's own Facebook posts. */
window.CLUB = {
  slug: "greater-rock-fitness",
  name: "Greater Rock Fitness",
  shortName: "Greater Rock",
  monogram: "GRF",
  logo: null,
  logoName: true,
  contactPerson: "the Greater Rock team",
  website: "grockfitness.gymmasteronline.com",

  colors: {
    ink: "#17181a",
    "ink-2": "#4a4c50",
    "ink-3": "#8b8d92",
    paper: "#f7f5f2",
    soft: "#eeebe6",
    line: "#dfdbd4",
    accent: "#e8651a",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Amenities", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Bellows Falls, VT · Open 24/7",
    title: "Your gym. Always open.",
    sub: "A full-service fitness center in Bellows Falls with cardio machines, free weights, group classes, locker rooms and an infrared sauna.",
    image: "img/hero.jpg",
    alt: "The gym floor at Greater Rock Fitness with cardio machines and racks",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "1 Hospital Ct, Bellows Falls · (802) 591-0910"
  },

  offer: null,

  services: {
    eyebrow: "Greater Rock Fitness",
    title: "A full-service fitness center.",
    sub: "Train on your schedule with 24/7 access to the main gym, plus group classes and personal training.",
    items: [
      { title: "24/7 gym access", text: "Full access to the main gym facility around the clock on every membership.", meta: "From $42.45 / month" },
      { title: "Cardio & free weights", text: "Cardiovascular machines and free weights for every kind of workout.", meta: "Included" },
      { title: "Group classes", text: "Group classes including spin. Members book through the member portal.", meta: "Spin 10-class card $85" },
      { title: "Showers, lockers & infrared sauna", text: "Showers and locker rooms, plus an infrared sauna to finish your session.", meta: "At the gym" }
    ],
    gallery: [
      ["img/hero.jpg", "The gym floor at Greater Rock Fitness"],
      ["img/floor.jpg", "Racks, benches and machines on the strength floor"],
      ["img/lifting.jpg", "A member deadlifting at Greater Rock Fitness"],
      ["img/members.jpg", "Members together at a group workout"]
    ]
  },

  schedule: null,
  about: null,

  pricing: {
    eyebrow: "Memberships",
    title: "Simple memberships. Open 24/7.",
    sub: "All gym memberships include full access to the main gym facility, 24/7. Prices shown include tax.",
    groups: [
      { name: "Monthly", note: "Billed monthly", rows: [["Monthly Membership", "$55"], ["Military, first responders, medical personnel, teachers", "$45"], ["High school, college & seniors (62+)", "$45"]] },
      { name: "Longer terms", note: "Billed up front", rows: [["6 Month Membership", "$288"], ["1 Year Membership", "$456"]] },
      { name: "Family & classes", note: "Family members must be 14 or older", rows: [["Family plan (up to 4)", "$55 first + $30 each added"], ["Spin 10-class card (non-members)", "$85"]] }
    ],
    fine: "Prices are as listed in the member portal (base price plus tax). Discounted memberships need proper ID to validate the discount when your key fob is set up."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything you need to train.",
    items: [
      "Open 24/7", "Cardio machines", "Free weights", "Group classes", "Spin classes", "Showers",
      "Locker rooms", "Infrared sauna", "Personal training", "Student discounts", "First responder & medical discounts", "Teacher discounts"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and the team will get back to you.",
    formTitle: "Ask about joining",
    interests: ["Monthly membership", "Family plan", "Student or senior", "Military, first responder, medical or teacher", "Spin classes", "Personal training", "A visit"],
    submit: "Send"
  },

  contact: {
    address: "1 Hospital Ct, Bellows Falls, VT 05101",
    phone: "(802) 591-0910",
    email: "grockfitness1@gmail.com",
    hours: ["Open 24/7"]
  },

  chat: {
    tip: "Hi! Ask me about memberships, hours, classes…",
    greeting: "Hi! I'm the Greater Rock Fitness assistant. Ask me about memberships, discounts, the family plan, spin classes or hours.",
    suggestions: ["How much is a membership?", "Do you have a family plan?", "Are you open 24/7?", "Is there a student discount?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Greater Rock team and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "full access"],
        a: "A Monthly Membership is $55 (listed as $51.89 plus $3.11 tax) with full 24/7 access to the main gym. There are also 6 Month ($288) and 1 Year ($456) memberships, and discounted monthly rates at $45.",
        follow: "Do you have a family plan?" },
      { topic: "Longer memberships", weight: 3, keys: ["6 month", "six month", "1 year", "one year", "yearly", "annual", "half year", "half yearly"],
        a: "A 6 Month Membership is $288 and a 1 Year Membership is $456, both with full 24/7 access to the main gym (prices include tax)." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "late night", "early morning", "what time", "always open"],
        a: "We're open 24/7. Every membership includes full access to the main gym around the clock." },
      { topic: "Family plan", weight: 3, keys: ["family", "spouse", "wife", "husband", "kids", "couple", "household"],
        a: "The family plan covers up to 4 family members for unlimited visits: $55 for the first member and $30 for each additional member (14 or older), billed monthly." },
      { topic: "Student & senior discount", weight: 3, keys: ["student", "senior", "college", "high school", "62", "elderly", "discount"],
        a: "High school and college students and seniors (62 and up) get a discounted Monthly Membership at $45 (listed as $42.45 plus $2.55 tax), with full 24/7 access." },
      { topic: "Military & first responder discount", weight: 3, keys: ["military", "veteran", "first responder", "police", "firefighter", "nurse", "medical", "teacher", "teachers", "ems"],
        a: "Military, first responders, medical personnel and teachers get a discounted Monthly Membership at $45 (listed as $42.45 plus $2.55 tax). Bring proper ID so the discount can be validated when your key fob is set up." },
      { topic: "Spin classes", weight: 3, keys: ["spin", "spin class", "punch card", "class pass", "10 class", "classes", "group class", "group fitness"],
        a: "We offer group classes including spin. Non-members can buy a book of 10 spin classes for $85. Members book classes through the member portal.\n\nI can have the team send you details on the class times. What's your name?",
        capture: true },
      { topic: "Amenities", weight: 3, keys: ["sauna", "infrared", "shower", "locker", "locker room", "amenities", "cardio", "free weights", "equipment"],
        a: "The gym has cardiovascular machines, free weights, group classes, showers and locker rooms, and an infrared sauna, all open 24/7." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "coaching", "consultation"],
        a: "Personal training sessions can be booked through the member portal. Pricing isn't published, so I'll have the team reach out. What's your name?",
        capture: true },
      { topic: "Visit", weight: 3, keys: ["tour", "visit", "look around", "come by", "stop by", "check it out", "see the gym", "try it", "day pass", "guest"],
        a: "We'd love to have you stop by. Tell us when works and the team will get back to you. What's your name?",
        capture: true },
      { topic: "Location & contact", keys: ["where", "address", "location", "direction", "hospital", "bellows falls", "phone", "call", "email"],
        a: "We're at 1 Hospital Ct in Bellows Falls, VT 05101. Call (802) 591-0910 or email grockfitness1@gmail.com." }
    ]
  },

  bts: {
    sampleTopic: "Visit",
    recentLeads: [["Erin Walsh", "Website chat · Monthly membership", "Joined"], ["Marcus Hale", "Website form · Family plan", "Toured"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Greater Rock Fitness! {asked}\n\nWe're open 24/7 and a Monthly Membership is $55 with full access to the main gym. Just reply with a time that works and we'll get you set up.\n\nSee you soon,\nGreater Rock Fitness\n(802) 591-0910"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? We're open 24/7 whenever you're ready.”"],
      ["Day 3", "“Want to stop by first? Just reply with a time and we'll show you around.”"],
      ["Day 7", "“Memberships start at $45 a month for students, seniors and first responders. Want us to get you set up?”"]
    ],
    report: [["24", "new enquiries"], ["10", "stopped by"], ["7", "new members"], ["$385", "in new monthly dues"]],
    cta: {
      title: "Want this running at Greater Rock?",
      text: "Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
