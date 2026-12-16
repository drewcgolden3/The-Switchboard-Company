/* Riverside Health & Fitness Center, 14 Riverside Plaza, 1892 Route 57,
   Hackettstown NJ 07840. Family-owned, 20,000+ sq ft multi-level gym.
   Facts come from riversidehfc.com (home, /about-us, /facility-amenities,
   /membership, /sports-training, /fitness-classes), checked 2026-12-16.
   Phone 908-850-8778, riversidefitnessnj@gmail.com. Online signup is the club's
   own portal: riversidehfc.thememberspot.com/signup/riverside-health-fitness.
   Hero is the club's own YouTube video (AEBK-AMbWlY, "RH&F 2017 Commercial"),
   embedded and played muted behind the headline by hero-video.js; the site's
   own stills are used for the poster and gallery. Logo from the site.
   Pitch angle: the membership tile shows price only and the sole signup link
   on the site is "Join Now »" in the header. */
window.CLUB = {
  slug: "riverside-hfc-nj",
  name: "Riverside Health & Fitness Center",
  shortName: "Riverside",
  monogram: "RHF",
  logo: "img/logo.png",
  contactPerson: "the Riverside front desk",
  website: "riversidehfc.com",
  signupUrl: "https://riversidehfc.thememberspot.com/signup/riverside-health-fitness",
  videoId: "AEBK-AMbWlY",

  colors: {
    ink: "#12213a",
    "ink-2": "#3f4b60",
    "ink-3": "#7e889a",
    paper: "#f7f8fa",
    soft: "#eaeef4",
    line: "#d9dfe8",
    accent: "#2f6db5",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Amenities", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Hackettstown, NJ · Family-owned · No contracts",
    title: "Your gym. Your family. All under one roof.",
    sub: "20,000 square feet across multiple levels, over 40 group classes a week, child care, and prices that are all published. Join online in a few minutes.",
    image: "img/hero.jpg",
    alt: "Free weights and strength equipment at Riverside Health & Fitness Center",
    position: "50% 50%",
    cta: "Join online",
    secondary: ["See memberships", "#pricing"],
    meta: "1892 Route 57, Hackettstown · 908-850-8778"
  },

  offer: {
    label: "Included with every membership",
    title: "All classes, one price.",
    sub: "Every group class is included in your membership, and Platinum and Civil/Senior members get a free 1-hour personal training session.",
    cta: "Join online"
  },

  services: {
    eyebrow: "Riverside Health & Fitness Center",
    title: "The area's family fitness facility.",
    sub: "Serving Hackettstown for over 25 years as a family owned and operated small business, with strength, cardio, classes, training and child care in one place.",
    items: [
      { title: "Strength & cardio", text: "More than 100 pieces of high-end strength equipment, a separate free weight room, and 75 cardio pieces across two levels, including a private cardio theater.", meta: "Included with membership" },
      { title: "Group classes", text: "Over 40 group fitness classes a week: Pilates, yoga, Zumba, barre, cycling on new Life Fitness IC6 bikes, HIIT and more.", meta: "All classes included" },
      { title: "The Underground", text: "A 6,000 sq ft open, self-ventilated training space with TRX cables, bands, kettlebells, medicine balls and free weights.", meta: "Included with membership" },
      { title: "Training & sports performance", text: "One-on-one and semi-private personal training, plus small-group sports training for young athletes at Riverside Sports Performance Center.", meta: "From $55 / session" },
      { title: "Child care", text: "A renovated babysitting room so parents can work out or take class while the kids have fun and stay active.", meta: "$6.50 / hour" }
    ],
    gallery: [
      ["img/studio.jpg", "The group fitness studio with its hardwood floor"],
      ["img/turf.jpg", "The Underground training space with heavy bags and turf"],
      ["img/weights.jpg", "A full rack of dumbbells on the gym floor"],
      ["img/cycling.jpg", "The cycling studio"],
      ["img/cardio.jpg", "Cardio equipment on the second level"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Family owned",
    title: "Clean, comfortable and friendly.",
    paragraphs: [
      "Riverside Health and Fitness Center is the area's only fitness facility that creates the ultimate wellness experience for the entire family, serving Hackettstown and the surrounding community for over 25 years.",
      "Experienced trainers work with everyone from first-timers to seasoned athletes. Riverside Sports Performance Center runs small-group sessions for middle and high school athletes focused on speed, agility and strength."
    ],
    chips: ["No yearly contracts", "Child care", "Sports performance", "Free towel service"],
    image: "img/kettlebells.jpg",
    alt: "Kettlebells and dumbbells racked at Riverside"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Pick a plan and join online.",
    sub: "All prices are published, all classes are included, and there are no hidden cleaning fees. 6.625% NJ sales tax is added to all rates.",
    groups: [
      { name: "Silver", note: "No contract · month-to-month · payments made in-house", rows: [["Per month", "$42.75"], ["All classes", "Included"]] },
      { name: "Platinum", note: "$50 annual fee · billed electronically on the 5th · 3 month written cancellation", rows: [["Per month", "$33"], ["All classes", "Included"], ["Free 1-hr personal training session", "Included"], ["Unlimited guest visits", "Included"]] },
      { name: "Civil / Senior", note: "Billed electronically on the 5th · 3 month written cancellation", rows: [["Per month", "$33"], ["All classes", "Included"], ["Free 1-hr personal training session", "Included"], ["Unlimited guest visits", "Included"]] }
    ],
    fine: "Add unlimited tanning to any gym membership for $49/month at Beach Body Tanning (one month cancellation notice). Child care is $6.50 per hour or $45 for 10 sessions, by reservation."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything under one roof.",
    items: [
      "20,000 sq ft, multi-level", "100+ strength pieces", "75 cardio pieces", "Private cardio theater", "Separate free weight room",
      "The Underground (6,000 sq ft)", "Life Fitness IC6 cycling", "Over 40 classes a week", "Renovated locker rooms with showers",
      "Executive locker facilities", "Free towel service", "Indoor turf", "Child care", "Tanning"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Join online any time, or tell us what you're interested in and we'll set up a tour.",
    formTitle: "Book a tour",
    interests: ["A tour", "Silver membership", "Platinum membership", "Civil/Senior membership", "Group classes", "Personal training", "Sports training", "Child care"],
    submit: "Send"
  },

  contact: {
    address: "14 Riverside Plaza, 1892 Route 57, Hackettstown, NJ 07840",
    phone: "908-850-8778",
    email: "riversidefitnessnj@gmail.com",
    hours: ["Mon–Fri 5:00am–10:00pm", "Sat 7:00am–8:00pm", "Sun 8:00am–6:00pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Riverside: memberships, classes, child care…",
    greeting: "Hi! I'm the Riverside Health & Fitness assistant. Ask me about memberships, classes, personal or sports training, child care or hours.",
    suggestions: ["How much is a membership?", "What are your hours?", "Do you have child care?", "How do I join?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Riverside front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to the Riverside front desk, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "rates", "contract", "sign up"],
        a: "Three memberships, all with every group class included:\n• Silver: $42.75/mo, no contract, month-to-month\n• Platinum: $33/mo plus a $50 annual fee\n• Civil/Senior: $33/mo\n\n6.625% NJ sales tax is added. You can join online any time with the Join online button.",
        follow: "Do you have child care?" },
      { topic: "Silver", weight: 3, keys: ["silver", "month to month", "month-to-month", "no contract"],
        a: "Silver is $42.75/mo with no contract. It's month-to-month, all classes are included, and payments are made in-house." },
      { topic: "Platinum", weight: 3, keys: ["platinum", "annual fee", "maintenance fee", "guest visits", "free personal training session"],
        a: "Platinum is $33/mo plus a $50 annual fee. It includes all classes, a free 1-hour personal training session and unlimited guest visits. Billing is electronic on the 5th of the month, with a 3 month written cancellation policy." },
      { topic: "Civil / Senior", weight: 3, keys: ["senior", "civil", "seniors", "discount", "military", "veteran", "police", "firefighter"],
        a: "Civil/Senior is $33/mo with all classes, a free 1-hour personal training session and unlimited guest visits. Billing is electronic on the 5th, with a 3 month written cancellation policy." },
      { topic: "How to join", weight: 3, keys: ["how do i join", "sign up online", "join online", "enroll", "get started", "start a membership"],
        a: "You can join online in a few minutes with the Join online button at the top of the page, or stop in and our friendly staff will get you set up." },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "yoga", "pilates", "zumba", "barre", "cycle", "cycling", "spin", "hiit", "group fitness"],
        a: "We offer over 40 group fitness classes a week, all included in your membership: Pilates, yoga, Zumba, Beyond Barre, cycling on new Life Fitness IC6 bikes, HIIT and more. The full weekly schedule is on the Class Schedule page." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "sunday", "saturday", "early", "late"],
        a: "Mon–Fri 5:00am to 10:00pm, Saturday 7:00am to 8:00pm, and Sunday 8:00am to 6:00pm." },
      { topic: "Child care", weight: 3, keys: ["child care", "childcare", "babysit", "kids", "daycare", "day care", "children"],
        a: "Yes. Child care is $6.50 per hour or $45 for 10 sessions, and reservations are required. We also run a kids gym." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "semi-private", "semi private"],
        a: "1-hour sessions are $85, or $650 for 10. 45-minute sessions are $70 ($550 for 10) and 30-minute sessions are $55 ($400 for 10). Semi-private is $550 for 5 sessions or $900 for 10. Platinum and Civil/Senior members get one free 1-hour session." },
      { topic: "Sports training", weight: 3, keys: ["sports training", "athlete", "young athlete", "rspc", "speed", "agility", "vertimax", "high school"],
        a: "Riverside Sports Performance Center runs small-group speed, agility and strength sessions for middle and high school athletes on indoor turf, with the V8 Vertimax system. I'll have the front desk send you the schedule and enrollment details. What's your name?",
        capture: true },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around"],
        a: "We'd love to show you around our 20,000 sq ft facility! Tell us when works and we'll set up a tour. What's your name?",
        capture: true },
      { topic: "Tanning", weight: 3, keys: ["tanning", "tan"],
        a: "Unlimited tanning can be added to any gym membership for $49/month at Beach Body Tanning, with a one month cancellation notice." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "route 57"],
        a: "We're at 14 Riverside Plaza, 1892 Route 57, Hackettstown, NJ 07840. Call 908-850-8778." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Dana Whitfield", "Website chat · Platinum membership", "Joined"], ["Marcus Reyes", "Website form · Sports training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Riverside Health & Fitness Center! {asked}\n\nAll classes are included in every membership, and you can join online any time or stop in for a tour. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nRiverside Health & Fitness Center\n908-850-8778"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Want a look around first? We'll set up a tour whenever works for you.”"],
      ["Day 7", "“All classes included, no hidden fees. Want us to get you set up?”"]
    ],
    report: [["36", "new enquiries"], ["15", "toured the gym"], ["9", "new members"], ["$297", "in new monthly dues (9 Platinum at $33)"]],
    cta: {
      title: "Want this running at Riverside?",
      text: "Right now the home page's membership tile reads “$33 per Month with a $50 per year maintenance fee, No Hidden Charges” with a “More Info »” link, and the only signup link on the membership page is the “Join Now »” button in the header. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they join.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
