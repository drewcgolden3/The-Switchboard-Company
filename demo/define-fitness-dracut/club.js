/* Define Fitness (sign: "Define Wellness"), 1934 Lakeview Ave, 1st Floor,
   Building 7, Dracut MA 01826. Single location. Locally owned; legal name
   Tristan Sara Corp. d/b/a Define Fitness (site footer). No owner named on the
   site, Facebook or Google. Phone (978) 677-2167, email
   definefitness@definefitnessdracut.com (contact page, JS-cloaked; also on
   Facebook). Facebook: facebook.com/ajdefinefitness (100% recommend, 25
   reviews). Instagram: definefitnessdracut. Google: "Define Fitness (24 Hr
   facility)", 4.5 with 63 reviews, owner replies to reviews (claimed).
   Facts come from definefitnessdracut.com (Joomla/YOOtheme): /en/schedule
   (prices, offer, staffed hours, class schedule + descriptions), /en/join/
   memberships (one-year term, annual fee, 30-day notice), /en/about,
   /en/facility, /en/contact, checked 2026-11-30. Online sign-up is Zenoti.
   Omitted on purpose: "Walking Club meets through November" (stale), the
   footer's Yoga / Muscle Pump labels (not on the current schedule), the
   7-year-old review mentioning an infrared sauna, and any PT pricing (none
   published). Pitch angles: the five footer class links on every page go to
   /hours-membership/class-schedule, a 404; the contact page has no form, and
   the special offer on the schedule page says "stop by or call us".
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "define-fitness-dracut",
  name: "Define Fitness",
  shortName: "Define",
  monogram: "DF",
  logo: "img/logo.png",
  logoName: true,
  logoWide: true,
  contactPerson: "the front desk",
  website: "definefitnessdracut.com",

  colors: {
    ink: "#151719",
    "ink-2": "#4a4f56",
    "ink-3": "#8b9098",
    paper: "#f6f7f9",
    soft: "#e9eef4",
    line: "#dce1e8",
    accent: "#3d6b9e",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Poppins", body: "Inter", headingWeight: 700, headingTrack: "-0.01em", headingCase: "uppercase" },

  nav: [["Facility", "#services"], ["Classes", "#schedule"], ["Memberships", "#pricing"], ["Reviews", "#quotes"]],

  hero: {
    eyebrow: "Dracut, MA · 24-hour gym · 4.5 on Google",
    title: "Define your success.",
    sub: "Dracut's locally owned wellness center: a full workout floor, a spin studio, a group fitness and yoga studio, turf training and a recovery room, with classes seven days a week. Clean. Affordable. Local.",
    image: "img/hero.jpg",
    alt: "The cardio floor at Define Fitness in Dracut",
    position: "50% 55%",
    cta: "Claim your free trial",
    secondary: ["See memberships", "#pricing"],
    meta: "1934 Lakeview Ave, Bldg 7, Dracut · (978) 677-2167"
  },

  offer: {
    label: "Special offer",
    title: "Your first visit is on us.",
    sub: "Choose a complimentary personal training session, one free visit to our recovery room, or a 3-day free trial of the facility.",
    cta: "Claim my offer"
  },

  services: {
    eyebrow: "Inside our facility",
    title: "Everything you need under one roof.",
    sub: "You define the way you want to move, whether that's the treadmill, the free weights, or finding your rhythm in Synergy, Kickboxing or Yoga. We provide a fun, spotlessly clean and safe space where every fitness level feels welcome.",
    items: [
      { title: "Workout floor", text: "A wide selection of premium cardio and strength-training equipment, from treadmills and bikes to racks and free weights.", meta: "Fully equipped" },
      { title: "Spin studio", text: "A dedicated, high-energy space for indoor cycling, with Spin 60, Pedal Power and Spin & Sculpt on the schedule.", meta: "Indoor cycling" },
      { title: "Group fitness & yoga studio", text: "A spacious room built for everything from high-intensity workouts to mindful recovery.", meta: "Classes 7 days" },
      { title: "Turf & recovery", text: "A padded, turf-lined zone for functional movement and small group training, plus a recovery room and cool-down space.", meta: "Train & recover" }
    ],
    gallery: [
      ["img/turf.jpg", "The turf training area and free weights"],
      ["img/spin.jpg", "The spin studio"],
      ["img/studio.jpg", "The group fitness and yoga studio"],
      ["img/weights.jpg", "Dumbbell racks and the weight room"],
      ["img/recovery.jpg", "The recovery room"]
    ]
  },

  schedule: {
    eyebrow: "Group classes",
    title: "Find your class.",
    sub: "Classes run seven days a week and are included in both standard plans.",
    dayNote: "Classes are included in both standard plans: $39.99/mo for regular access, or $49.99/mo for 24/7 access.",
    days: [
      { day: "Monday", classes: [["5:15am", "Move It - Lift It", "Lisa"], ["8:00am", "Total Body Blast", "Amy"], ["9:00am", "Cardio Burst HIIT", "Melinda"], ["4:00pm", "Total Body Blast", "Amy"], ["6:00pm", "HIIT Happens", "Adam"]] },
      { day: "Tuesday", classes: [["5:30am", "Build & Burn", "Renee"], ["8:00am", "3 Pillars", "Luis"], ["12:00pm", "Lunch Crunch: Lower Body", "Lisa"], ["5:00pm", "Work It Circuit", "Jayden"], ["6:00pm", "Pedal Power", "Andrea"]] },
      { day: "Wednesday", classes: [["5:15am", "Work It Circuit", "Lisa"], ["8:00am", "Full Body Blitz", "Rich"], ["9:05am", "Spin 60", "Rich"], ["5:00pm", "Total Body Circuit", "Rich"], ["6:00pm", "Werk It!", "Jen"]] },
      { day: "Thursday", classes: [["5:30am", "Spin & Sculpt", "Renee"], ["8:00am", "Kickboxing Circuit", "Katie"], ["9:00am", "Core Fusion & Stretching", "Melinda"], ["12:00pm", "Lunch Crunch: Upper Body", "Lisa"], ["5:00pm", "Total Body Blast", "Marlene"]] },
      { day: "Friday", classes: [["5:30am", "Pump & Sculpt", "Jenn"], ["8:00am", "Friday Flex", "Andrea"], ["9:00am", "Spin 60", "Rachel"], ["5:30pm", "Mystery Friday Fun Class", "Lisa"]] },
      { day: "Saturday", classes: [["7:30am", "Spin", "Renee"], ["8:00am", "Endure, Strength, Flow", "Rachel"], ["9:00am", "HIIT Happens", "Adam"]] },
      { day: "Sunday", classes: [["8:00am", "Spin", "Melinda"], ["8:00am", "Stability Ball", "Lisa"]] }
    ]
  },

  about: {
    eyebrow: "Welcome to Define",
    title: "True wellness is personal.",
    paragraphs: [
      "More than just a gym, we're Dracut's premier, locally owned wellness destination. We've built a supportive community where you define the way you want to move, and we provide the tools to help you succeed.",
      "Finding balance is like a recipe: the right blend of strength, cardio, classes and recovery produces the greatest success. That's why everything is under one roof, from the workout floor and spin studio to the turf and the recovery room."
    ],
    chips: ["Locally owned", "24-hour access", "All fitness levels"],
    image: "img/floor.jpg",
    alt: "Strength equipment and the cardio floor at Define Fitness"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Clean. Affordable. Local.",
    sub: "Both standard plans include classes. Choose regular staffed-hours access or round-the-clock 24/7 entry.",
    groups: [
      { name: "Standard plans", note: "One-year commitment, classes included", rows: [["Regular access & classes", "$39.99/mo"], ["24/7 access & classes", "$49.99/mo"]] },
      { name: "Getting started", note: "Fees", rows: [["Initial downpayment", "$19"], ["Annual maintenance fee", "$39 (billed in February)"]] },
      { name: "Try it first", note: "Special offer", rows: [["Personal training session", "Complimentary"], ["Recovery room visit", "One free visit"], ["Facility trial", "3 days free"]] }
    ],
    fine: "Rates reflect a one-year commitment, then your membership moves to a flexible month-to-month plan. After your initial term, cancel anytime with 30-day written notice at the front desk or by email. 24/7 members get a Brivo pass for after-hours entry. Other membership types are available."
  },

  amenities: {
    eyebrow: "The facility",
    title: "Built for every way you move.",
    items: [
      "24-hour access (qualifying members)", "Premium cardio equipment", "Strength machines & free weights", "Spin studio",
      "Group fitness & yoga studio", "Padded turf training area", "Recovery room", "Cool-down space",
      "Modern locker rooms", "Personal training", "Classes 7 days a week", "Join online"
    ]
  },

  quotes: {
    eyebrow: "4.5 on Google · 63 reviews",
    title: "What members say.",
    items: [
      ["Love this gym! Everyone is so friendly and it is super clean.", "Samantha B."],
      ["I signed up here when they first opened and its by far the best gym I have ever gone to. Extremely clean and always adding new equipment. I fell inlove with their spin classes.", "Marie R."],
      ["Love this gym, it's small but everyone is friendly and I look forward to my gym sessions. There's a decent variety of equipment and it never feels like people are fighting over stuff.", "Rachel L."]
    ]
  },

  book: {
    eyebrow: "Get started",
    title: "Claim your free first visit.",
    sub: "Pick a free personal training session, a recovery room visit or a 3-day trial, and we'll get you set up.",
    formTitle: "Claim your offer",
    interests: ["3-day free trial", "Free personal training session", "Free recovery room visit", "Membership", "24/7 access", "Group classes"],
    submit: "Send"
  },

  contact: {
    address: "1934 Lakeview Ave, 1st Floor, Building 7, Dracut, MA 01826",
    phone: "(978) 677-2167",
    email: "definefitness@definefitnessdracut.com",
    hours: ["24/7 for 24/7 members", "Staffed Mon–Fri 4:30am–7pm", "Staffed Sat–Sun 7am–1pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Define: prices, classes, 24/7 access…",
    greeting: "Hi! I'm the Define Fitness assistant. Ask me about memberships, 24/7 access, classes, the recovery room, or our free trial offer.",
    suggestions: ["How much is a membership?", "Are you open 24 hours?", "Can I try it for free?", "What's on Saturday?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to the front desk, and you'll have an email from us in a minute. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "member", "how much", "price", "cost", "rates", "monthly", "join", "sign up"],
        a: "Our standard plans both include classes:\n• Regular access & classes: $39.99/mo\n• 24/7 access & classes: $49.99/mo\n\nRates reflect a one-year commitment, then you move to month-to-month. There's a $19 initial downpayment and a $39 annual maintenance fee, billed each February.",
        follow: "Can I try it for free?" },
      { topic: "Free trial", weight: 3, keys: ["trial", "for free", "free visit", "try it", "try out", "first visit", "day pass", "guest", "special offer"],
        a: "Yes! New visitors can choose a complimentary personal training session, one free visit to our recovery room, or a 3-day free trial of the facility. I'll have the front desk set it up. What's your name?",
        capture: true },
      { topic: "24/7 access", weight: 3, keys: ["24 hour", "24/7", "24 7", "late night", "overnight", "after hours", "brivo", "midnight"],
        a: "Yes, Define is a 24-hour facility for qualifying members. The 24/7 access & classes plan is $49.99/mo. If you join online, email us and we'll send your Brivo pass for after-hours entry.\n\nWith standard access, doors are unlocked and the desk is staffed Mon–Fri 4:30am–7pm and Sat–Sun 7am–1pm." },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "staffed", "front desk", "weekend", "sunday", "early"],
        a: "The front desk is staffed and doors are unlocked Monday–Friday 4:30am–7pm and Saturday–Sunday 7am–1pm. Members on the 24/7 plan ($49.99/mo) can get in any time." },
      { topic: "Contract & cancelling", weight: 3, keys: ["contract", "commitment", "cancel", "month to month", "annual fee", "maintenance fee", "freeze", "one year"],
        a: "New memberships start with a one-year commitment, then move to a flexible month-to-month plan. After your initial term you can cancel anytime with 30-day written notice, at the front desk or by email (we can't process cancellations by phone or through the portal). A $39 annual maintenance fee is billed each February." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "one on one", "1 on 1", "training plan", "coach"],
        a: "We offer personal training with individual training plans, and new visitors can claim a complimentary personal training session. I'll have the front desk set that up and share current rates. What's your name?",
        capture: true },
      { topic: "Classes", weight: 2, keys: ["class", "schedule", "spin", "hiit", "kickbox", "synergy", "pilates", "cycling", "bootcamp"],
        a: "We run classes seven days a week, from 5:15am Move It - Lift It to Spin 60, HIIT Happens, Kickboxing Circuit, Lunch Crunch at noon and Sunday Stability Ball. The first Monday of every month, the 8am class is Pilates.\n\nClasses are included in both standard plans. Ask me about any day, like \"what's on Tuesday?\"" },
      { topic: "Beginners", weight: 2, keys: ["beginner", "new to", "out of shape", "never been", "nervous", "all levels", "intimidat"],
        a: "All fitness levels are welcome here. Total Body Blast is open to every level, Move It - Lift It is low-impact strength, and Spin 60 works for all levels. HIIT Happens is our advanced class, so save that one for later!" },
      { topic: "Recovery room", weight: 3, keys: ["recovery", "massage", "cool down", "wellness", "relax", "sore"],
        a: "Our wellness area includes a recovery room and cool-down space. New visitors can claim one free visit to the recovery room. Want me to set that up? What's your name?",
        capture: true },
      { topic: "Facility", weight: 2, keys: ["equipment", "facility", "turf", "weights", "dumbbell", "machine", "treadmill", "locker", "studio"],
        a: "Everything's under one roof: a fully equipped workout floor with premium cardio and strength equipment, a spin studio, a group fitness and yoga studio, a padded turf area for functional training, a recovery room and modern locker rooms." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "lakeview", "dracut"],
        a: "We're at 1934 Lakeview Ave, 1st Floor, Building 7, in Dracut. Call us at (978) 677-2167 or email definefitness@definefitnessdracut.com." }
    ]
  },

  bts: {
    sampleTopic: "Free trial",
    recentLeads: [["Kelly Morin", "Website chat · 3-day free trial", "Trial started"], ["Dan Pelletier", "Website form · 24/7 access", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Define Fitness! {asked}\n\nThe easiest way to start is our special offer: a complimentary personal training session, a free recovery room visit, or a 3-day free trial. Memberships with classes start at $39.99/mo, and 24/7 access is $49.99/mo.\n\nThe desk is staffed Mon–Fri 4:30am–7pm and Sat–Sun 7am–1pm.\n\nSee you soon,\nDefine Fitness\n(978) 677-2167"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Your 3-day free trial is ready when you are.”"],
      ["Day 3", "“Try a class on us: Spin 60, Total Body Blast or HIIT Happens.”"],
      ["Day 7", "“Want us to book your free personal training session this week?”"]
    ],
    report: [["38", "new enquiries"], ["17", "started a free trial"], ["9", "new members"], ["$360+", "in new monthly membership revenue (9 × $39.99)"]],
    cta: {
      title: "Want this running at Define?",
      text: "Right now, the five class links in your site footer (Spin, Synergy, Yoga, Muscle Pump, Kickboxing) all lead to a \"Page not found\" page, and the special offer on your schedule page asks people to stop by or call to claim it. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
