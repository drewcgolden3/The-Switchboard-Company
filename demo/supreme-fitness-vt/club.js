/* Supreme Fitness, 1589 Putney Road, Brattleboro VT 05304. Phone 802-257-4944,
   carla@supremefitnessvt.com (mailto matches visible text on /contact).
   Owner Carla Grant (about page, owner since 2006). Facts come from
   supremefitnessvt.com (Squarespace): /, /membership, /amenities,
   /class-schedule, /our-facility, /functional-fitness-room, /contact,
   /about-us, /corporate-memberships, checked 2026-12-08.
   Pitch angles: the home page announcement bar "Get Started" link points to
   /membership-plans, which returns a 404; the class schedule page still
   lists "October 6, 13, 20, 26, November 3, 10" line-dance dates.
   Photos are the club's own, from its site. The site logo has a black
   background, so the name is set as a wordmark. Don't add claims that
   aren't in those sources. */
window.CLUB = {
  slug: "supreme-fitness-vt",
  name: "Supreme Fitness",
  shortName: "Supreme Fitness",
  monogram: "SF",
  logo: null,
  contactPerson: "Carla",
  website: "supremefitnessvt.com",

  colors: {
    ink: "#1b1d22",
    "ink-2": "#4a4d55",
    "ink-3": "#8a8d95",
    paper: "#f8f7f5",
    soft: "#efedea",
    line: "#e0ddd8",
    accent: "#c4202e",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Poppins", body: "Inter", headingWeight: 700, headingTrack: "-0.01em" },

  nav: [["Classes", "#schedule"], ["Memberships", "#pricing"], ["Amenities", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Brattleboro, VT · 24-hour member access",
    title: "Your gym. Your schedule.",
    sub: "A 15,000-square-foot gym with free weights, machines, cardio, a functional fitness room, saunas and a full class schedule. Members can train around the clock.",
    image: "img/hero.jpg",
    alt: "Free weights and machines on the floor at Supreme Fitness",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "1589 Putney Road, Brattleboro · 802-257-4944"
  },

  offer: {
    label: "Try it first",
    title: "Start with a free day pass.",
    sub: "Explore the whole facility on your own and see if it fits. New members also get a free session with a personal trainer.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Supreme Fitness",
    title: "Everything under one roof.",
    sub: "Free weights, machines, cardio, a functional fitness room, group classes and certified trainers, with staff on hand during regular hours.",
    items: [
      { title: "Gym floor", text: "Free weights, plate-loaded and pinned machines, dumbbells from 1 to 140 lbs, plus ellipticals, treadmills, Concept 2 rowers, a climbing wall and a stair mill.", meta: "Included in every membership" },
      { title: "Group classes", text: "Senior Strong, Fit Over 50, Indoor Cycle, TRX, Pilates, Body by Eric and Self Defense. Some classes are included with your membership.", meta: "Space is limited" },
      { title: "Personal training", text: "Four certified personal trainers. Stop by the front desk to set up an appointment.", meta: "From $65 / session" },
      { title: "Functional Fitness room", text: "Pull-up rig, barbells with bumper plates, rowers, air bikes, and strongman gear like tires, atlas stones and sleds.", meta: "$20 / month add-on" }
    ],
    gallery: [
      ["img/building.jpg", "The Supreme Fitness building on Putney Road"],
      ["img/dumbbells.jpg", "The dumbbell rack at Supreme Fitness"],
      ["img/functional.jpg", "The Functional Fitness room"],
      ["img/spin.jpg", "The indoor cycling studio"],
      ["img/sauna.jpg", "The sauna in the locker room"]
    ]
  },

  schedule: {
    eyebrow: "Classes",
    title: "Classes through the week.",
    sub: "Some classes are included with your membership, limited to space available. Please sign up ahead for Indoor Cycle.",
    days: [
      { day: "Monday", classes: [["6:00am", "Body by Eric", "Eric"], ["9:00am", "Senior Strong", "Carla"], ["5:15pm", "Indoor Cycle", "Natalie"]] },
      { day: "Tuesday", classes: [["10:00am", "Fit Over 50 (in-person and online)", "Carla"]] },
      { day: "Wednesday", classes: [["6:00am", "Body by Eric", "Eric"], ["5:15pm", "TRX", "Natalie"]] },
      { day: "Thursday", classes: [["10:00am", "Fit Over 50 (in-person and online)", "Carla"], ["5:00pm", "Self Defense", "Rocky"]] },
      { day: "Friday", classes: [["9:00am", "Senior Strong", "Carla"]] },
      { day: "Saturday", classes: [["8:30am", "Indoor Cycle", "Natalie"], ["9:30am", "Pilates", "Natalie"]] }
    ]
  },

  about: {
    eyebrow: "Meet the owner",
    title: "A clean, safe and friendly place to train.",
    paragraphs: [
      "Carla Grant has owned and operated Supreme Fitness since 2006. She has been a certified personal trainer since 1999, holds world records in APA-WPA powerlifting, and teaches Senior Strong and Fit Over 50 herself.",
      "The mission is simple: a clean, safe and friendly environment where a diverse group of members can pursue a variety of fitness goals, supported by staff who are sensitive to each member's needs."
    ],
    chips: ["Owner-run since 2006", "Four certified trainers", "15,000 sq ft"],
    image: "img/building.jpg",
    alt: "The Supreme Fitness building in Brattleboro"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Simple rates, pick your length.",
    sub: "Monthly is billed by EFT. Vermont sales tax (6%) and a 1% local tax are added to each membership.",
    groups: [
      { name: "Single membership", note: "Cardio, machines, free weights, locker rooms and saunas included", rows: [["Daily", "$15"], ["Weekly", "$35"], ["Monthly (EFT)", "$39.99"], ["3 months", "$160"], ["6 months", "$280"], ["Yearly", "$475"]] },
      { name: "Add-ons", note: "Optional", rows: [["Functional Fitness room", "$20 / month"], ["Functional Fitness daily", "$5 member · $15 walk-in"], ["Personal training", "$65 / session"], ["3 sessions", "$175"], ["10 sessions", "$500"]] },
      { name: "Family package", note: "3+ people living at the same residence", rows: [["First two people", "$39.99 each / month"], ["Each additional person", "Half price"]] }
    ],
    fine: "Family memberships must all begin and end on the same date. New members get a free personal training session to learn the equipment, scheduled in advance at the front desk."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "More than a gym floor.",
    items: [
      "24-hour member access", "Free weights", "Strength machines", "Cardio equipment", "Functional Fitness room", "Aerobics room",
      "Indoor cycling studio", "Boxing room", "Saunas", "Tanning", "Massage therapy", "Child care room", "Locker rooms", "Corporate memberships"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Free day pass", "Membership", "Personal training", "Classes", "Functional Fitness room", "Family package", "Tanning or massage"],
    submit: "Send"
  },

  contact: {
    address: "1589 Putney Road, Brattleboro, VT 05304",
    phone: "802-257-4944",
    email: "carla@supremefitnessvt.com",
    hours: ["Mon–Fri 5:00am–9:00pm", "Sat 7:00am–4:00pm · Sun 9:00am–4:00pm", "Members have 24-hour access"]
  },

  chat: {
    tip: "Hi! Ask me anything about Supreme Fitness: rates, classes, hours…",
    greeting: "Hi! I'm the Supreme Fitness assistant. Ask me about memberships, classes, personal training, hours or the free day pass.",
    suggestions: ["How much is a membership?", "What classes do you have?", "Can I get a free day pass?", "Do you have 24-hour access?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Carla get back to you directly.",
    done: "Got it, {first}! I've passed this to Carla, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "yearly", "weekly"],
        a: "Single membership rates:\n• Daily: $15\n• Weekly: $35\n• Monthly (EFT): $39.99\n• 3 months: $160\n• 6 months: $280\n• Yearly: $475\n\nVermont sales tax (6%) and a 1% local tax are added. Want to try first? Your first day pass is free.",
        follow: "Can I get a free day pass?" },
      { topic: "Free day pass", weight: 3, keys: ["day pass", "daypass", "free pass", "drop in", "drop-in", "one day", "visiting", "guest", "try it", "trial"],
        a: "Yes! Potential members are welcome to a free day pass to explore the facility on their own and see if it fits. Visiting? You can also grab a day pass in the Supreme Fitness app.",
        capture: true },
      { topic: "24-hour access", weight: 3, keys: ["24 hour", "24-hour", "24/7", "24 7", "around the clock", "after hours", "late night", "early morning", "app", "key fob", "get in"],
        a: "Members have 24-hour access. Scan the QR code on the membership page and add the Supreme Fitness app to your phone, then use it to get in, book classes and manage your membership. Staff are on hand during regular hours." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "sunday", "saturday", "holiday"],
        a: "Staffed hours:\n• Mon–Fri: 5:00am–9:00pm\n• Sat: 7:00am–4:00pm\n• Sun: 9:00am–4:00pm\n\nOpen most holidays (call 802-257-4944 for hours). Members also have 24-hour access." },
      { topic: "Class schedule", weight: 3, keys: ["class", "classes", "schedule", "senior strong", "fit over 50", "cycle", "cycling", "spin", "trx", "pilates", "body by eric", "self defense", "self-defense", "jujutsu"],
        a: "Weekly classes:\n• Mon: Body by Eric 6am, Senior Strong 9am, Indoor Cycle 5:15pm\n• Tue: Fit Over 50 10am (in-person or online)\n• Wed: Body by Eric 6am, TRX 5:15pm\n• Thu: Fit Over 50 10am, Self Defense 5pm\n• Fri: Senior Strong 9am\n• Sat: Indoor Cycle 8:30am, Pilates 9:30am\n\nSome classes are included with membership, space permitting." },
      { topic: "Class prices", weight: 3, keys: ["class price", "class cost", "non-member", "nonmember", "class fee", "cycle cost", "how much is class"],
        a: "Senior Strong is free for members and $12 for non-members. Indoor Cycle and Self Defense are $15 for members and $20 for non-members. Please sign up ahead for Indoor Cycle, since there are 15 bikes." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "training session", "coach"],
        a: "Four certified personal trainers are on staff. Sessions are $65 each, 3 for $175, or 10 for $500. New members also get a free introductory session.\n\nI'll have Carla reach out to set one up. What's your name?",
        capture: true },
      { topic: "Functional Fitness", weight: 3, keys: ["functional", "crossfit", "strongman", "pull up", "rig", "sled", "atlas stone"],
        a: "The Functional Fitness room has a large pull-up rig, barbells with bumper plates, rowers, air bikes and strongman gear. It's $20 a month on top of your membership, or $5 a session for members and $15 for walk-ins." },
      { topic: "Family package", weight: 3, keys: ["family", "spouse", "wife", "husband", "kids", "couple", "household"],
        a: "The family package is for 3 or more people living at the same residence: the first two pay the single monthly rate of $39.99 each, and each additional person is half price. All memberships must begin and end on the same date." },
      { topic: "Tanning, sauna, massage", weight: 3, keys: ["tanning", "tan", "sauna", "massage", "locker"],
        a: "Saunas and locker rooms are included with membership. Tanning is $9.35 for 1 session (a 20-minute bed), with packages for members and non-members. Massage therapy is $80 for 60 minutes or $45 for 30, by appointment." },
      { topic: "Child care", weight: 3, keys: ["child care", "childcare", "babysit", "kids room", "children"],
        a: "There's a child care room for children old enough to be unsupervised, with a viewing window, toys, books and a TV." },
      { topic: "Corporate", weight: 3, keys: ["corporate", "employer", "company", "workplace", "employee"],
        a: "Supreme Fitness offers discounts to employees of companies with a corporate contract, usually on year-long memberships. I'll have Carla get in touch. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "putney", "brattleboro", "parking"],
        a: "We're at 1589 Putney Road, Brattleboro, VT 05304. Call us at 802-257-4944." }
    ]
  },

  bts: {
    sampleTopic: "Free day pass",
    recentLeads: [["Melissa Grant", "Website chat · Membership", "Joined"], ["Jordan Pierce", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Supreme Fitness! {asked}\n\nA day pass is free if you'd like to look around first, and monthly membership is $39.99. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nSupreme Fitness\n802-257-4944"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Your free day pass is waiting. Come see the gym whenever works.”"],
      ["Day 7", "“Memberships start at $39.99 a month. Want us to get you set up?”"]
    ],
    report: [["36", "new enquiries"], ["15", "came in on a day pass"], ["9", "new members"], ["$360", "in new monthly dues (9 × $39.99)"]],
    cta: {
      title: "Want this running at Supreme Fitness?",
      text: "Right now, the banner on the home page says “Join, book classes & manage your membership online or on our app” with a “Get Started” link that goes to a page that doesn't load (/membership-plans returns a 404). Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
