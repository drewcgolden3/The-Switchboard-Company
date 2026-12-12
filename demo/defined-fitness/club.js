/* Defined Health and Fitness, 5720 Route 25A, Wading River NY 11792.
   Inside the East Wind hotel complex per the home-page description. Phone 631-886-1518,
   email definedfitness22@gmail.com (trainer mailto links on /trainers).
   Facts come from mydefinedfitness.com (GoDaddy site): /, /memberships,
   /trainers, /classes, /contact-us, checked 2026-12-11. Joining and class
   booking run through Gymdesk (defined-health-and-fitness.gymdesk.com).
   The weekly class schedule is a PDF/Gymdesk widget, so no schedule is listed here.
   Pitch angles (curl-visible): home page hours "BASIC ACCESS: 6:00am-9:00pm" /
   "VIP ACCESS: 4:30am-Midnight" vs the "Open today 08:00 am – 05:00 pm" widget;
   /classes still shows template placeholder "Add a description about this category".
   The home-page hero video is a 720x1280 portrait Vimeo clip, so it is NOT used
   here; photos are the club's own images. */
window.CLUB = {
  slug: "defined-fitness",
  name: "Defined Health and Fitness",
  shortName: "Defined",
  monogram: "DHF",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the Defined team",
  website: "mydefinedfitness.com",

  colors: {
    ink: "#0e1a1f", "ink-2": "#3d4f56", "ink-3": "#84949a",
    paper: "#f6f8f9", soft: "#e9eff1", line: "#d8e1e4",
    accent: "#27bde0", "accent-ink": "#0b1a20"
  },
  fonts: { heading: "Archivo", body: "Montserrat", headingWeight: 800, headingTrack: "0.005em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Trainers", "#about"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Wading River, NY · Where strength meets community",
    title: "Let's destroy excuses.",
    sub: "Strength training, group classes, personal coaching and nutrition guidance in a welcoming, high-energy gym in Wading River.",
    image: "img/hero.jpg",
    alt: "Members training on the Defined turf floor",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "5720 Route 25A, Wading River · 631-886-1518"
  },

  offer: {
    label: "Try it first",
    title: "Free day trial.",
    sub: "Mention our website for a free day trial and come see the gym for yourself.",
    cta: "Ask about a free day"
  },

  services: {
    eyebrow: "Defined Health and Fitness",
    title: "Everything you need to succeed.",
    sub: "From strength training and group classes to personal coaching, in a welcoming, high-energy environment.",
    items: [
      { title: "Strength training", text: "A gym built for lifting, with door access control for all members during unstaffed hours and holidays.", meta: "Basic and VIP access" },
      { title: "Group classes", text: "Reserve your spot online, since class space is limited. Weekly schedule available on the club's site.", meta: "$3 members · $10 non-members" },
      { title: "Personal training", text: "Eight certified trainers, from athletic performance and strength to a licensed cardiac nurse who trains.", meta: "Email a trainer to start" },
      { title: "Speed & strength performance", text: "Session packages for athletes in grades 7 through college, from 4 to 16 sessions.", meta: "From $180 / 4 sessions" }
    ],
    gallery: [
      ["img/training.jpg", "Two members training on the turf"],
      ["img/floor.jpg", "The Defined logo on the turf floor"],
      ["img/community.jpg", "The Defined community after a class"],
      ["img/member.jpg", "A member in the gym"],
      ["img/strength.jpg", "A member on a strength machine"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Meet the trainers",
    title: "A team that meets you where you are.",
    paragraphs: [
      "Janel Schwarz has trained clients and taught group classes for more than 13 years. Alexandra Giordano holds a B.S. in Exercise Science, is a NASM Certified Personal Trainer, and has coached athletes at Army West Point and Bryant University.",
      "Jesse Swenk brings 12 years as a trainer and private gym owner, and Peggy Ramirez is a licensed cardiac nurse, medical massage therapist and personal trainer with over 25 years in fitness. Donna, Carsen, Lorecy, Lexi and Frank round out the team."
    ],
    chips: ["8 trainers", "Strength & performance", "Group classes", "Nutrition guidance"],
    image: "img/member.jpg",
    alt: "A member training at Defined"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Simple plans. Pick your access.",
    sub: "One-year contract pricing gives you a locked-in rate for the year; month to month is more flexible.",
    groups: [
      { name: "One-year contract", note: "Discounted, locked-in rate for a year", rows: [["Defined VIP (24/7 access)", "$45/mo"], ["Defined Membership", "$35/mo"], ["Students, Seniors 65+, Heroes", "$25/mo"]] },
      { name: "Month to month", note: "Rate is subject to change", rows: [["Defined VIP (24/7 access)", "$55/mo"], ["Defined Membership", "$45/mo"], ["Students, Seniors 65+, Heroes", "$35/mo"]] },
      { name: "Classes & performance", note: "Group classes and athlete packages", rows: [["Class, members", "$3"], ["Class, non-members", "$10"], ["Speed & strength: 4 sessions", "$180"], ["Speed & strength: 8 sessions", "$320"], ["Speed & strength: 12 sessions", "$450"], ["Speed & strength: 16 sessions", "$580"]] }
    ],
    fine: "Students: enrolled in high school, college undergraduate or graduate studies. Heroes: police, fire, US military or hospital employees. All rates are subject to change at any time without prior notice."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Built for every kind of workout.",
    items: ["Strength training", "Group classes", "Personal training", "Nutrition guidance", "Speed & strength for athletes", "Door access during unstaffed hours", "Online class booking", "Student, senior & hero rates"]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get back to you.",
    formTitle: "Plan your first visit",
    interests: ["Free day trial", "Membership", "Personal training", "Group classes", "Speed & strength"],
    submit: "Send"
  },

  contact: {
    address: "5720 Route 25A, Wading River, NY 11792",
    phone: "631-886-1518",
    email: "definedfitness22@gmail.com",
    hours: ["Basic access: 6:00am-9:00pm", "VIP access: 4:30am-Midnight"]
  },

  chat: {
    tip: "Hi! Ask me anything about Defined: memberships, classes, hours…",
    greeting: "Hi! I'm the Defined Health and Fitness assistant. Ask me about memberships, classes, trainers, or hours.",
    suggestions: ["How much is a membership?", "What are your hours?", "How much are classes?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Defined team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Defined team, and you'll have an email from us in a minute. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", weight: 1, keys: ["price", "cost", "how much", "membership", "join", "rates", "$"], a: "On a one-year contract, Defined VIP (24/7 access) is $45/mo and the Defined Membership is $35/mo. Month to month it's $55/mo for VIP and $45/mo for the standard membership. Rates are subject to change.", follow: "Are there student or senior rates?" },
      { topic: "Student, senior and hero rates", weight: 3, keys: ["student", "senior", "hero", "heroes", "military", "police", "fire", "discount", "65"], a: "Students, Seniors (65+) and Heroes (police, fire, US military, hospital employees) are $25/mo on a one-year contract or $35/mo month to month. Students means anyone enrolled in high school, college undergraduate or graduate studies." },
      { topic: "VIP vs standard access", weight: 3, keys: ["vip", "24/7", "basic", "early", "late", "access"], a: "Basic access hours are 6:00am-9:00pm and VIP access is 4:30am-midnight. Door access control is available for all members during unstaffed hours and holidays." },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "when"], a: "Basic access is 6:00am-9:00pm and VIP access is 4:30am-midnight. Door access control is available for all members during unstaffed hours and holidays.", follow: "What's the difference between Basic and VIP?" },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "yoga", "pilates", "reserve", "book a class", "schedule"], a: "Group classes are $3 per class for members and $10 for non-members. Space is limited, so you reserve your spot online through the Classes page, where the weekly schedule is also posted.", follow: "Can I try the gym for a day?" },
      { topic: "Free day trial", weight: 3, keys: ["trial", "free day", "try", "day pass", "guest"], a: "Yes! Mention the website and you can get a free day trial. Want me to have the team set up your visit?", capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "trainers", "coach", "training"], a: "Defined has eight trainers, including Janel Schwarz (13+ years), Alexandra Giordano (NASM-certified, B.S. in Exercise Science), Jesse Swenk and Peggy Ramirez (licensed cardiac nurse). Training prices aren't posted online, so I'll have the team follow up with you.", capture: true },
      { topic: "Speed and strength for athletes", weight: 3, keys: ["speed", "athlete", "performance", "sport", "agility", "teen", "student athlete"], a: "The Speed & Strength Performance program is for grades 7th through college: Foundation $180 (4 sessions), Performance $320 (8), Elite $450 (12) and Pro $580 (16).", capture: true },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "directions", "find you", "wading river"], a: "We're at 5720 Route 25A, Wading River, NY 11792. Our new gym is in the East Wind hotel in Wading River." },
      { topic: "Contact", weight: 2, keys: ["phone", "call", "email", "contact", "reach"], a: "You can call 631-886-1518 or email definedfitness22@gmail.com." },
      { topic: "Joining online", weight: 3, keys: ["sign up", "signup", "enroll", "online", "skip the line", "contract", "cancel"], a: "You can join online from the Memberships page to skip the line. One-year contracts lock in a discounted rate; month-to-month is the flexible option. For cancellation questions, I'll have the team reply.", capture: true }
    ]
  },

  bts: {
    sampleTopic: "Free day trial",
    recentLeads: [["Mike Donovan", "Website form · Free day trial", "Booked"], ["Erin Walsh", "Website chat · Personal training", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Defined Health and Fitness! {asked}\n\nThe best next step is to stop by 5720 Route 25A in Wading River. Mention our website for a free day trial, or call us at 631-886-1518.\n\nSee you soon,\nDefined Health and Fitness\n631-886-1518"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's how our memberships work.”"],
      ["Day 3", "“Your first visit is easy: here's what to bring.”"],
      ["Day 7", "“We'd love to see you. Want us to save you a spot?”"]
    ],
    report: [["40", "new enquiries"], ["16", "came in for a visit"], ["7", "new members"], ["$315", "in new monthly membership revenue (7 × $45)"]],
    cta: {
      title: "Want this running at Defined?",
      text: "Your home page lists hours of \"BASIC ACCESS: 6:00am-9:00pm\" while the hours box beside it says \"Open today 08:00 am – 05:00 pm\". Switchboard keeps every answer consistent and every enquiry followed up, without adding work for the front desk.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
