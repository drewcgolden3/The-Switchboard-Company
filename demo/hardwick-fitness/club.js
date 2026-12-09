/* Hardwick Fitness, 54 School Circle, East Hardwick, VT 05836. (802) 917-3504,
   hardwickfitness@email.com (mailto matches visible text). Facts from
   hardwickfitness.com home page and its /store/p/ product pages, checked 2026-12-08.
   24/7 keycode access, no staffed hours; enrollment is a 30-minute in-person
   appointment booked at hardwick-fitness.square.site. No owner named on the site.
   Photos are the club's own (KLT photography credit on its site). */
window.CLUB = {
  slug: "hardwick-fitness",
  name: "Hardwick Fitness",
  shortName: "Hardwick Fitness",
  monogram: "HF",
  logo: "img/logo.png",
  contactPerson: "the Hardwick Fitness team",
  website: "hardwickfitness.com",

  colors: {
    ink: "#1a1a1a", "ink-2": "#4a4a48", "ink-3": "#8a8a85",
    paper: "#f8f6f1", soft: "#edeae2", line: "#dedad0",
    accent: "#2f3a2c", "accent-ink": "#ffffff"
  },
  fonts: { heading: "Cormorant Garamond", body: "Poppins", headingWeight: 700, headingTrack: "0em" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Amenities", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "East Hardwick, VT · Open 24/7",
    title: "Your gym, any hour.",
    sub: "A fleet of cardio machines, lots of weights, showers, wifi and lockers, all yours around the clock with a personal keycode.",
    image: "img/hero.jpg", alt: "A member lifting at the squat rack at Hardwick Fitness", position: "50% 55%",
    cta: "Book an enrollment appointment",
    secondary: ["See memberships", "#pricing"],
    meta: "Open 24/7 · 54 School Circle, East Hardwick"
  },

  offer: null,

  services: {
    eyebrow: "Hardwick Fitness", title: "Everything you need to train.",
    sub: "Because the gym is open 24/7, there are no regular staffed hours. Members get a unique keycode, and enrollment is a short in-person appointment.",
    items: [
      { title: "24/7 keycode access", text: "Every member gets a unique keycode, so you can train early, late or whenever it fits your day.", meta: "Open 24/7" },
      { title: "Cardio and weights", text: "A fleet of cardio machines and lots of weights, available to members around the clock.", meta: "Included" },
      { title: "Showers and lockers", text: "Showers, lockers and wifi are part of every membership.", meta: "Included" },
      { title: "Easy enrollment", text: "Book a 30 minute in-person appointment online and we'll get you set up with a membership.", meta: "Book online" }
    ],
    gallery: [
      ["img/floor.jpg", "Members training in front of the mirror at Hardwick Fitness"],
      ["img/cable.jpg", "A member on the cable station"],
      ["img/rack.jpg", "The pull-up and dip station"],
      ["img/squat.jpg", "A member squatting on the gym floor"],
      ["img/legpress.jpg", "A member on the leg press"],
      ["img/pulldown.jpg", "A member on the lat pulldown"]
    ]
  },

  schedule: null,
  about: null,

  pricing: {
    eyebrow: "Memberships", title: "Simple, month to month.",
    sub: "No long term commitment on the monthly membership. All memberships include 24/7 access.",
    groups: [
      { name: "Memberships", note: "24/7 keycode access", rows: [["Monthly membership", "$45 / month"], ["3 months", "$120"], ["Couples", "$65 / month"]] },
      { name: "Student", note: "Bring a valid student ID", rows: [["Student membership", "$35 / month"]] }
    ],
    fine: "Monthly membership is month to month with no long term commitment. The 3 month option renews every 3 months."
  },

  amenities: {
    eyebrow: "At the gym", title: "What's included.",
    items: ["Open 24/7", "Keycode access", "Cardio machines", "Free weights", "Showers", "Lockers", "Wifi", "Month to month", "Couples rate", "Student rate"]
  },

  quotes: {
    eyebrow: "From the Hardwick Fitness site", title: "What members say.",
    items: [
      ["Great spot for when I'm home for the summer! This gym has everything I need!", "Silas Lowenthal"],
      ["Great gym at an affordable price!! Been coming here for years! Highly recommend :)", "Josh Marsh"]
    ]
  },

  book: {
    eyebrow: "Get started", title: "Book your enrollment.",
    sub: "Tell us what you're interested in and we'll help you set up an in-person enrollment appointment.",
    formTitle: "Plan your first visit",
    interests: ["Monthly membership", "3 month membership", "Couples membership", "Student membership", "Enrollment appointment"],
    submit: "Send"
  },

  contact: {
    address: "54 School Circle, East Hardwick, VT 05836",
    phone: "(802) 917-3504",
    email: "hardwickfitness@email.com",
    hours: ["Open 24/7 with a member keycode", "Enrollment by appointment"]
  },

  chat: {
    tip: "Hi! Ask me anything about Hardwick Fitness: prices, hours, enrolling…",
    greeting: "Hi! I'm the Hardwick Fitness assistant. Ask me about memberships, hours, student and couples rates, or how to get set up.",
    suggestions: ["How much is a membership?", "What are your hours?", "Do you have a student rate?", "How do I sign up?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Hardwick Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Hardwick Fitness team, and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "rates", "fee"],
        a: "Memberships at Hardwick Fitness:\n• Monthly: $45/month, month to month with no long term commitment\n• 3 months: $120\n• Couples: $65/month\n• Student: $35/month with a valid student ID\n\nAll include 24/7 access.", follow: "How do I sign up?" },
      { topic: "Student rate", weight: 3, keys: ["student", "college", "school id", "student id"],
        a: "Students pay $35/month. Just bring a valid student ID." },
      { topic: "Couples rate", weight: 3, keys: ["couple", "couples", "spouse", "partner", "wife", "husband", "workout buddy", "work out buddy"],
        a: "The couples membership is $65/month for two, a discounted rate for you and your workout buddy." },
      { topic: "3 month deal", weight: 3, keys: ["3 month", "three month", "3 months", "three months", "quarterly", "everyday deal"],
        a: "The 3 month option is $120, an everyday deal for new and returning members. Renew every 3 months and save." },
      { topic: "No commitment", weight: 3, keys: ["commitment", "contract", "cancel", "month to month", "month-to-month", "seasonal", "summer", "snowbird"],
        a: "The monthly membership is $45 with no long term commitment. You pay month to month, which suits anyone just starting out or seasonal residents." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "late night", "early morning", "what time", "staffed"],
        a: "Hardwick Fitness is open 24/7 for members, using a unique keycode. There aren't regular staffed hours, but we're available by appointment to get you set up." },
      { topic: "Signing up", weight: 3, keys: ["sign up", "signup", "enroll", "enrollment", "appointment", "get started", "get set up", "keycode", "key code", "book"],
        a: "To join, book a 30 minute in-person enrollment appointment online. We'll get you set up with a membership and your keycode.\n\nWant the team to reach out to set a time? What's your name?", capture: true },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "try it", "visit"],
        a: "We'd love to show you around. The enrollment appointment is the best way to see the gym in person. What's your name?", capture: true },
      { topic: "Equipment and amenities", weight: 2, keys: ["equipment", "cardio", "weights", "machines", "shower", "locker", "wifi", "wi-fi", "amenities", "treadmill"],
        a: "There's a fleet of cardio machines, lots of weights, showers, wifi and lockers, all available to members 24/7." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "school circle", "east hardwick", "vermont"],
        a: "We're at 54 School Circle, East Hardwick, VT 05836. Call us at (802) 917-3504." },
      { topic: "Contact", weight: 2, keys: ["phone", "call", "email", "contact", "reach"],
        a: "You can call (802) 917-3504 or email hardwickfitness@email.com." }
    ]
  },

  bts: {
    sampleTopic: "Signing up",
    recentLeads: [["Melissa Grant", "Website chat · Monthly membership", "Joined"], ["Jordan Pierce", "Website form · Enrollment appointment", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Hardwick Fitness! {asked}\n\nWe're open 24/7 for members, and memberships start at $35/month for students and $45/month for everyone else. The easiest next step is to book a 30 minute in-person enrollment appointment and we'll get you set up.\n\nSee you soon,\nHardwick Fitness\n(802) 917-3504"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Memberships are month to month, no long term commitment.”"],
      ["Day 3", "“Ready to get started? Book a 30 minute enrollment appointment and we'll set up your keycode.”"],
      ["Day 7", "“Open 24/7 from $35/month. Want us to hold an appointment time for you?”"]
    ],
    report: [["40", "new enquiries"], ["16", "booked an enrollment"], ["7", "new members"], ["$315", "in new monthly dues (7 members × $45)"]],
    cta: {
      title: "Want this running at Hardwick Fitness?",
      text: "Switchboard works with the site you have, or comes with a new one like this. Every enquiry answered in seconds, day or night, followed up and tracked, without adding work for you.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
