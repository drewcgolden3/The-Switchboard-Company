/* Fitness Unbound, 2000 Memorial Drive 5 ste, Saint Johnsbury VT 05819
   (address from the club's own Mindbody portal, studio 185613).
   24-hour gym. Facts come from fitnessunbound.com (rendered page: hero line,
   "Never miss a day" equipment section) and its Mindbody sign-up portal
   (services: Open Gym, Spinning), checked 2026-12-08. The site publishes no
   prices, phone or email. Photos are the club's own (equipment floor and
   cardio shots from its home page; machines/floor are crops of those two).
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "fitness-unbound",
  name: "Fitness Unbound",
  shortName: "Fitness Unbound",
  monogram: "FU",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the Fitness Unbound team",
  website: "fitnessunbound.com",

  colors: {
    ink: "#1b2233", "ink-2": "#4a5266", "ink-3": "#8a90a0",
    paper: "#f7f7f4", soft: "#eceef2", line: "#dcdfe6",
    accent: "#2f55a4", "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 800, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Amenities", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "St. Johnsbury, VT · Open 24 hours",
    title: "Stop waiting. Start lifting.",
    sub: "A safe, clean, convenient and professional 24-hour gym in St. Johnsbury, with new machines, free weights and showers, open whenever your schedule allows.",
    image: "img/hero.jpg",
    alt: "Plate-loaded strength machines on the Fitness Unbound floor",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See what's inside", "#services"],
    meta: "Open 24 hours · 2000 Memorial Drive, St. Johnsbury"
  },

  offer: null,

  services: {
    eyebrow: "What can you accomplish with 24 hour access?",
    title: "Everything you need, any hour.",
    sub: "Cardio, lifting stations, free weights and showers, in a clean space with trainers on hand.",
    items: [
      { title: "Cardio", text: "22 pieces of cardio equipment: ellipticals, treadmills, recumbent and upright bikes and stair climbers. 13 of them have cable television.", meta: "22 machines" },
      { title: "Lifting stations", text: "A full range of selectorized, plate-loaded and cable resistance machines, plus 2 flat benches, an incline and decline bench and a squat rack.", meta: "Machines + racks" },
      { title: "Free weights", text: "Urethane-coated dumbbells from 5 to 100 lbs in 5 lb steps, and fixed-weight barbells from 20 to 110 lbs in 10 lb steps.", meta: "5–100 lb dumbbells" },
      { title: "Changing rooms & showers", text: "4 unisex bathrooms, all with showers, 2 of them handicap accessible.", meta: "4 showers" }
    ],
    gallery: [
      ["img/hero.jpg", "Plate-loaded strength machines at Fitness Unbound"],
      ["img/cardio.jpg", "A member on the cardio equipment"],
      ["img/machines.jpg", "Strength machines up close"],
      ["img/floor.jpg", "The cardio area at Fitness Unbound"]
    ]
  },

  schedule: null,
  about: null,
  pricing: null,

  amenities: {
    eyebrow: "At the gym",
    title: "Open 24 hours, stocked for every workout.",
    items: [
      "Open 24 hours", "22 cardio machines", "Cable TV on 13 cardio machines", "Selectorized machines",
      "Plate-loaded machines", "Cable machines", "Squat rack", "Flat, incline and decline benches",
      "Dumbbells 5–100 lbs", "Barbells 20–110 lbs", "Showers", "Spinning"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Membership", "Open gym", "Spinning", "A look around"],
    submit: "Send"
  },

  contact: {
    address: "2000 Memorial Drive 5 ste, Saint Johnsbury, VT 05819",
    phone: "",
    email: "",
    hours: ["Open 24 hours"]
  },

  chat: {
    tip: "Hi! Ask me anything about Fitness Unbound: equipment, hours, joining…",
    greeting: "Hi! I'm the Fitness Unbound assistant. Ask me about our equipment, hours, showers or how to join.",
    suggestions: ["What are your hours?", "What equipment do you have?", "Do you have showers?", "How do I sign up?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Fitness Unbound team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Fitness Unbound team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "late night", "early morning", "what time", "overnight"],
        a: "We're open 24 hours, so you can work out whenever your schedule allows." },
      { topic: "Cardio", weight: 3, keys: ["cardio", "treadmill", "elliptical", "bike", "stair", "tv", "television"],
        a: "We have 22 pieces of cardio equipment: ellipticals, treadmills, recumbent and upright bikes and stair climbers. 13 of them have cable television." },
      { topic: "Lifting equipment", weight: 3, keys: ["equipment", "machine", "squat", "bench", "rack", "cable", "lifting", "weights room", "what do you have"],
        a: "For lifting we have a full range of selectorized, plate-loaded and cable resistance machines, along with 2 flat benches, an incline bench, a decline bench and a squat rack." },
      { topic: "Free weights", weight: 3, keys: ["free weight", "dumbbell", "dumbell", "barbell", "plates"],
        a: "Free weights: urethane-coated dumbbells from 5 to 100 lbs in 5 lb increments, and fixed-weight barbells from 20 to 110 lbs in 10 lb increments." },
      { topic: "Showers & changing", weight: 3, keys: ["shower", "locker room", "changing", "bathroom", "restroom", "handicap", "accessible", "wheelchair"],
        a: "Yes. We have 4 unisex bathrooms, all with showers, and 2 of them are handicap accessible." },
      { topic: "Spinning", weight: 3, keys: ["spin", "spinning", "cycling class"],
        a: "Spinning is listed in our online sign-up. I'll have the team send you the current details. What's your name?",
        capture: true },
      { topic: "Joining & pricing", weight: 2, keys: ["sign up", "signup", "join", "membership", "member", "price", "cost", "how much", "rates", "monthly", "per month", "day pass", "trial"],
        a: "Membership and open gym sign-up run through our online portal, and I don't want to quote a price I can't confirm. I'll have the team send you current pricing and the sign-up link. What's your name?",
        capture: true },
      { topic: "Trainers", weight: 3, keys: ["trainer", "personal train", "coach", "staff", "help", "beginner"],
        a: "Our trainers are happy to answer questions, and the gym is a judgment-free space for beginners and seasoned lifters alike. I'll have the team reach out about training. What's your name?",
        capture: true },
      { topic: "Look around", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit"],
        a: "We'd love to show you around! Tell us when works and we'll set it up. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "memorial drive", "st johnsbury", "st. johnsbury", "parking"],
        a: "We're at 2000 Memorial Drive 5 ste, Saint Johnsbury, VT 05819." }
    ]
  },

  bts: {
    sampleTopic: "Membership",
    recentLeads: [["Mike Donovan", "Website form · Membership", "Booked"], ["Erin Walsh", "Website chat · Spinning", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Fitness Unbound! {asked}\n\nWe're open 24 hours at 2000 Memorial Drive in St. Johnsbury. Reply with a time that works and we'll show you around and get you set up.\n\nSee you soon,\nFitness Unbound"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's what's inside the gym.”"],
      ["Day 3", "“Want a look around first? We're open 24 hours.”"],
      ["Day 7", "“We'd love to see you. Want us to get you set up?”"]
    ],
    report: [["30", "new enquiries"], ["12", "came in for a visit"], ["6", "new members"], ["Tracked", "every lead from first message to membership"]],
    cta: {
      title: "Want this running at Fitness Unbound?",
      text: "Switchboard works with the site you have, or comes with a new one like this. Every enquiry answered in seconds, day or night, followed up and tracked, without adding work for your team.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
