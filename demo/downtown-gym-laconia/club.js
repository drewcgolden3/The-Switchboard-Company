/* The Downtown Gym & Wellness Center, 171 Fair Street, Laconia NH 03246.
   Group fitness, personal training, small group PT, Rock Steady Boxing.
   Owner (about page, signed): Janine "JP" Page. Phone (603) 581-9392,
   info@downtowngymlaconia.com (mailto on /smallgrouppt and /join-our-team).
   Facts from downtowngymlaconia.com (Wix): /price, /schedule (gym hours),
   /group-fitness, /groupfit, /classdescriptions, /smallgrouppt,
   /personaltraining, /rocksteadyboxing, /jump-start-fitness, /about-us,
   /join-now, checked 2026-12-08. Class bookings run through Momence; the
   class timetable is not published as text, so schedule is omitted.
   Photos are from the club's own site. White-on-black logo not used. */
window.CLUB = {
  slug: "downtown-gym-laconia",
  name: "The Downtown Gym & Wellness Center",
  shortName: "The Downtown Gym",
  monogram: "DG",
  logo: null,
  contactPerson: "the Downtown Gym team",
  website: "downtowngymlaconia.com",

  colors: {
    ink: "#1d2333",
    "ink-2": "#4a5063",
    "ink-3": "#8a8fa0",
    paper: "#f8f7f5",
    soft: "#eeedf0",
    line: "#dedde3",
    accent: "#8f0000",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["What we offer", "#services"], ["Pricing", "#pricing"], ["Amenities", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Laconia, NH · Voted Best Gym/Fitness Center of the Lakes Region",
    title: "Where you train, for life.",
    sub: "Group fitness, personal training and small group training in downtown Laconia, in a gym built so everyone feels like they belong.",
    image: "img/hero.jpg",
    alt: "Members in a group fitness class at The Downtown Gym",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See pricing", "#pricing"],
    meta: "171 Fair Street, Laconia · (603) 581-9392"
  },

  offer: {
    label: "Jump start your fitness",
    title: "Try us for 28 days for $199.",
    sub: "Work with a coach to pick the right plan to keep you fit and feeling fabulous.",
    cta: "Ask about Jump Start"
  },

  services: {
    eyebrow: "What we offer",
    title: "Options for everyone.",
    sub: "From one-on-one training to group classes, with new options added based on member feedback.",
    items: [
      { title: "Group fitness", text: "Les Mills BODYPUMP, BODYCOMBAT, Piloxing, Yoga, Pilates, Barre, Zumba, Cycle, Box & Burn and more, booked through Momence.", meta: "Premium from $99" },
      { title: "Personal training", text: "One-on-one training built around your goals, health history and likes. Your trainer starts with an assessment to set a baseline.", meta: "$80 / session" },
      { title: "Small group personal training", text: "Two to five people per session: personal coaching and form correction with the energy of a group.", meta: "From $40 / person" },
      { title: "Rock Steady Boxing", text: "A non-contact boxing program adapted for people with Parkinson's, led by certified coaches after a skills assessment.", meta: "Call to schedule an assessment" }
    ],
    gallery: [
      ["img/hero.jpg", "A group fitness class at The Downtown Gym"],
      ["img/studio.jpg", "Members stretching in the studio"],
      ["img/coaching.jpg", "A trainer coaching a member on the gym floor"],
      ["img/floor.jpg", "The training floor with turf, stability balls and racks"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "About us",
    title: "A gym where everyone belongs.",
    paragraphs: [
      "\"My vision for the Downtown Gym and Wellness Center has always been to create something very different: a place where everyone truly feels like they belong.\" Owner Janine \"JP\" Page.",
      "Beyond group fitness, the gym adds wellness programs and presentations, social events and more, so there is always something for everyone."
    ],
    chips: ["Voted Best Gym of the Lakes Region", "Les Mills classes", "Rock Steady Boxing"],
    image: "img/coaching.jpg",
    alt: "A trainer working with a member at The Downtown Gym"
  },

  pricing: {
    eyebrow: "Pricing",
    title: "Clear pricing, no guesswork.",
    sub: "Memberships and training as published by the gym.",
    groups: [
      { name: "Group fit memberships", note: "Per 28 days", rows: [["Premium: up to 15 classes + open gym", "$99"], ["Premium Plus: up to 20 conditioning classes + 3 Bootcamp + open gym", "$149"]] },
      { name: "Training", note: "Small group has an 8-week commitment", rows: [["Personal training", "$80 / session"], ["Small group of 2", "$64 / person / session"], ["Small group of 3", "$48 / person / session"], ["Small group of 4", "$40 / person / session"]] },
      { name: "Bootcamp & passes", note: "Bootcamp: 4-week sessions, up to 10 per group", rows: [["Bootcamp: 8 sessions + open gym + Premium", "$249"], ["Jump Start: 28 days with a coach", "$199"], ["10-class punch card (does not expire)", "$200"], ["20-class punch card (does not expire)", "$350"]] }
    ],
    fine: "Premium Plus classes are conditioning group fit classes. Punch cards do not expire. Ask the front desk to help you pick the right plan."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything under one roof.",
    items: [
      "Group fitness", "BODYPUMP", "BODYCOMBAT", "Cycling studio", "Yoga & Pilates", "Barre", "Zumba", "Personal training",
      "Small group training", "Rock Steady Boxing", "Open gym", "Special programs & events"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and someone from the gym will be in touch.",
    formTitle: "Plan your first visit",
    interests: ["Jump Start (28 days)", "Premium membership", "Group fitness", "Personal training", "Small group training", "Bootcamp", "Rock Steady Boxing"],
    submit: "Send"
  },

  contact: {
    address: "171 Fair Street, Laconia, NH 03246",
    phone: "(603) 581-9392",
    email: "info@downtowngymlaconia.com",
    hours: ["Mon-Thu: 6am-1pm and 4pm-6pm", "Fri: 6am-1pm", "Sat: 7am-11am", "Sun: 9am-10am"]
  },

  chat: {
    tip: "Hi! Ask me anything about The Downtown Gym: pricing, classes, hours…",
    greeting: "Hi! I'm The Downtown Gym assistant. Ask me about memberships, pricing, classes, personal training or hours.",
    suggestions: ["How much is a membership?", "What are your hours?", "How much is personal training?", "Do you have a trial?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Downtown Gym team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "pricing", "rates", "sign up", "premium"],
        a: "Group fit memberships are billed per 28 days:\n• Premium: $99, up to 15 classes plus open gym\n• Premium Plus: $149, up to 20 conditioning classes plus 3 Bootcamp classes and open gym\n\nPunch cards are also available, and Jump Start gets you 28 days with a coach for $199.",
        follow: "Do you have a trial?" },
      { topic: "Jump Start trial", weight: 3, keys: ["jump start", "jumpstart", "trial", "try it", "try out", "try us", "28 day", "new to", "beginner", "just starting"],
        a: "Jump Start Your Fitness is 28 days for $199. You work with a coach to pick the right plan for you.",
        follow: "How much is a membership?" },
      { topic: "Punch cards", weight: 3, keys: ["punch", "punch card", "drop in", "drop-in", "single class", "10 class", "20 class"],
        a: "Group fit punch cards: 10 classes for $200 or 20 classes for $350. They do not expire." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "personal training", "trainer", "one on one", "1 on 1", "private training", "assessment"],
        a: "One-on-one personal training is $80 per session. Your first meeting is a chance to talk goals, health and exercise history, and your trainer may run assessments to set a baseline.\n\nI'll have the team reach out to set up a first session. What's your name?",
        capture: true },
      { topic: "Small group training", weight: 3, keys: ["small group", "sgpt", "semi-private", "semi private", "group of 2", "group of 3", "group of 4", "with a friend"],
        a: "Small Group Personal Training is 2 to 5 people per session, with an 8-week commitment:\n• Group of 2: $64 per person per session\n• Group of 3: $48 per person per session\n• Group of 4: $40 per person per session" },
      { topic: "Bootcamp", weight: 3, keys: ["bootcamp", "boot camp"],
        a: "Bootcamp runs in 4-week sessions with up to 10 per group. It's $249 for 8 sessions (2 workouts per week), and includes open gym and a Premium Membership." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "opening", "holiday", "holidays"],
        a: "Gym hours:\n• Mon-Thu: 6am-1pm and 4pm-6pm\n• Fri: 6am-1pm\n• Sat: 7am-11am\n• Sun: 9am-10am\n\nThe gym is closed New Year's Eve, New Year's Day, Memorial Day, Independence Day, Labor Day, Columbus Day, Thanksgiving break, Christmas Day and the day after Christmas." },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "group fitness", "group fit", "bodypump", "body pump", "piloxing", "yoga", "pilates", "barre", "zumba", "cycle", "cycling", "spin", "boxing class", "bodycombat", "schedule"],
        a: "Group classes run 7 days a week and include Les Mills BODYPUMP and BODYCOMBAT, Piloxing, Yoga, Pilates, Barre, Zumba, Cycle, Box & Burn and more. Class signup is through Momence, and a Momence account is required." },
      { topic: "Rock Steady Boxing", weight: 3, keys: ["rock steady", "parkinson", "parkinsons", "parkinson's"],
        a: "Rock Steady Boxing is a non-contact program adapted for people with Parkinson's. Classes are Mon & Fri 1:30pm, Tue & Thu 10am, and Wed 10am (virtual voice class). Please call (603) 581-9392 to set up an assessment before your first class.",
        capture: true },
      { topic: "Special programs", weight: 3, keys: ["pickleball", "tai chi", "self defense", "line dancing", "golf", "ski", "mommy", "nutrition", "special program"],
        a: "Special programs include Bootcamp, Golf Workshop, Line Dancing, Mommy & Me, Nutrition Coaching, Pickleball, Self Defense, Ski Strong Bootcamp, Tai Chi, Total Body Transformation and more. I'll have the team share what's running now. What's your name?",
        capture: true },
      { topic: "Joining", weight: 2, keys: ["register", "registration", "tour", "stop in", "come in", "visit", "get started", "start"],
        a: "You can stop in at 171 Fair Street, call (603) 581-9392, or leave your details here and someone will be in touch. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "fair street", "laconia", "parking"],
        a: "We're at 171 Fair Street, Laconia, NH 03246. Call us at (603) 581-9392." }
    ]
  },

  bts: {
    sampleTopic: "Jump Start",
    recentLeads: [["Dana Whitfield", "Website chat · Jump Start", "Joined"], ["Marcus Bell", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in The Downtown Gym! {asked}\n\nA Premium Membership is $99 per 28 days, and Jump Start gets you 28 days with a coach for $199. Just reply with a time that works and we'll get you set up.\n\nSee you soon,\nThe Downtown Gym\n(603) 581-9392"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here are our class options this week.”"],
      ["Day 3", "“Want to start with a coach? Jump Start is 28 days for $199.”"],
      ["Day 7", "“We'd love to see you. Want us to get you set up?”"]
    ],
    report: [["34", "new enquiries"], ["14", "stopped in or tried a class"], ["8", "new members"], ["$942", "in new dues every 28 days (5 Premium, 3 Premium Plus)"]],
    cta: {
      title: "Want this running at The Downtown Gym?",
      text: "Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in, without adding work for the front desk.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
