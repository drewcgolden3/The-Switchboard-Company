/* Patriot Fitness 24/7, 351 Miracle Mile, STE 1, Lebanon NH 03766 (site says
   "West Lebanon" in its email address). Independently owned; owner Sean Kuit,
   club manager Kevin Noyes (about page). Phone 603-443-1175,
   WestLebanon@patriotfitness247.com. Facts from patriotfitness247.com:
   /, /memberships, /personal-group-training, /faq-gym-policies, /contact,
   /about, checked 2026-12-08. Joining runs through patriotfitness247.thememberspot.com.
   Photos are the club's own (hero, group, pullups, floor, team). Logo is
   white-only so the wordmark is used. No class timetable is published. */
window.CLUB = {
  slug: "patriot-fitness",
  name: "Patriot Fitness 24/7",
  shortName: "Patriot Fitness",
  monogram: "PF",
  logo: null,
  contactPerson: "Sean and Kevin",
  contactPlural: true,
  website: "patriotfitness247.com",

  colors: {
    ink: "#14213d",
    "ink-2": "#424c66",
    "ink-3": "#8890a3",
    paper: "#f8f7f4",
    soft: "#edebe6",
    line: "#dedbd3",
    accent: "#b3202f",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Anton", body: "Inter", headingWeight: 400, headingTrack: "0.02em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Team", "#about"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Lebanon, NH · Open 24/7 for members",
    title: "Train strong. Live free.",
    sub: "An independently owned gym for the Upper Valley, with certified coaches, group training and a free fitness consultation with every membership.",
    image: "img/hero.jpg",
    alt: "A member training on the floor at Patriot Fitness 24/7",
    position: "50% 40%",
    cta: "Book a tour",
    secondary: ["See memberships", "#pricing"],
    meta: "351 Miracle Mile, STE 1, Lebanon · 603-443-1175"
  },

  offer: {
    label: "Try it first",
    title: "Day passes are $10.",
    sub: "Come lift, look around and meet the team. New to group training? Your first session is free.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Patriot Fitness 24/7",
    title: "More than a gym. A community.",
    sub: "Cardio, free weights, circuit machines, Olympic and power platforms and a studio room, with member-only 24-hour access seven days a week.",
    items: [
      { title: "24/7 gym floor", text: "Treadmills, ellipticals, stair steppers, barbells, plates, dumbbells up to 100 lbs, racks, benches, cable and circuit machines, and lifting platforms.", meta: "Annual from $20 bi-weekly" },
      { title: "Group training", text: "TEAMS group training with coaches who push you and a room full of members who do too.", meta: "First session free" },
      { title: "Personal training", text: "One-on-one coaching with certified trainers and personalized programs.", meta: "From $40 per session" },
      { title: "Nutrition coaching", text: "Nutrition coaching from certified coaches, starting with an introductory 30-minute session.", meta: "Intro session $40" }
    ],
    gallery: [
      ["img/group.jpg", "Members and a coach in the studio room"],
      ["img/pullups.jpg", "A member doing pull-ups on the rack"],
      ["img/floor.jpg", "The gym floor at Patriot Fitness"],
      ["img/team.jpg", "The Patriot Fitness team"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Meet the team",
    title: "Independent, local, proud.",
    paragraphs: [
      "Owner Sean Kuit took up training after a health scare, lost 80 pounds working with a coach at this gym, and later bought it. He is proud to own an independent club where the details matter.",
      "Club manager Kevin Noyes has been with the team for five years. Personal trainers Tara Ebejer (NASM, 30+ years) and Denise Bloom (ACE, 20+ years) lead the coaching."
    ],
    chips: ["Certified trainers", "Nutrition-certified coaches", "Free fitness consultation"],
    image: "img/team.jpg",
    alt: "The Patriot Fitness team in front of the flag"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Pick your term. Open 24/7.",
    sub: "Bi-weekly billing. Every membership includes a free fitness consultation. Other packages are available on request.",
    groups: [
      { name: "Membership", note: "Bi-weekly · EFT/ACH or card", rows: [["Annual (12 months)", "$20 ACH / $25 card"], ["Semi-annual (6 months)", "$27.50 ACH / $32.50 card"], ["Quarterly (12 weeks)", "$32.50 ACH / $37.50 card"], ["One month", "$65 paid in full"]] },
      { name: "With unlimited TEAMS group", note: "24 scheduled sessions a month · bi-weekly", rows: [["Annual (12 months)", "$38"], ["Quarterly (12 weeks)", "$45"], ["One month", "$50"]] },
      { name: "Training & passes", note: "Personal training billed bi-weekly", rows: [["Day pass or guest pass", "$10"], ["Personal training, 1 hour", "$85 single"], ["Group add-on to a membership", "$35"], ["Nutrition intro (30 min)", "$40"]] }
    ],
    fine: "The site notes no enrollment or key security fees for a limited time, and a free key with membership. Active & Fit, Silver Sneakers and Renew Active are accepted. Ask the club about other terms and paid-in-full options."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything under one roof.",
    items: [
      "24-hour member access", "Cardio machines", "Free weights", "Dumbbells to 100 lbs", "Circuit and cable machines", "Olympic lift platform",
      "Studio room", "Private bathrooms with showers", "Personal training", "Group training", "Nutrition coaching", "Evolt 360 body scan"
    ]
  },

  quotes: {
    eyebrow: "From members",
    title: "What members say.",
    items: [
      ["Wide variety of equipment, well maintained, and a great work out community. Plenty of cardio options so you're never waiting on a machine.", "Merilee P."],
      ["Patriot Fitness is an amazing gym! You are definitely treated like family here! The trainers are extremely knowledgeable!", "Tom M."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll set up a tour, a consultation or your first visit.",
    formTitle: "Book a tour",
    interests: ["A tour", "Membership", "Group training", "Day pass", "Personal training", "Nutrition coaching", "Free consultation"],
    submit: "Send"
  },

  contact: {
    address: "351 Miracle Mile, STE 1, Lebanon, NH 03766",
    phone: "603-443-1175",
    email: "WestLebanon@patriotfitness247.com",
    hours: ["Staffed: Mon–Thu 8am–6pm, Fri 8am–5pm, Sat 9am–12pm", "Members: 24/7 access"]
  },

  chat: {
    tip: "Hi! Ask me anything about Patriot Fitness: prices, training, hours…",
    greeting: "Hi! I'm the Patriot Fitness assistant. Ask me about memberships, day passes, personal or group training, staffed hours or booking a tour.",
    suggestions: ["How much is a membership?", "Do you have day passes?", "How much is personal training?", "What are the staffed hours?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Sean or Kevin get back to you directly.",
    done: "Got it, {first}! I've passed this to Sean and Kevin, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "bi-weekly", "biweekly", "sign up", "rates", "annual", "quarterly"],
        a: "Memberships are billed bi-weekly with 24/7 access:\n• Annual (12 months): $20 by ACH or $25 by card\n• Semi-annual (6 months): $27.50 / $32.50\n• Quarterly (12 weeks): $32.50 / $37.50\n• One month: $65 paid in full\n\nEvery membership includes a free fitness consultation. Want to try it first? A day pass is $10.",
        follow: "Do you have day passes?" },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "guest pass", "one day", "visiting", "guest", "try it"],
        a: "A day pass, or a guest pass when you come with a member, is $10. Guests sign in at the office and pay the guest fee." },
      { topic: "Staffed hours", weight: 3, keys: ["staffed", "hours", "front desk", "what time", "office hours", "sunday", "saturday"],
        a: "The front desk is staffed Mon–Thu 8am–6pm, Fri 8am–5pm and Sat 9am–12pm, and not staffed on Sunday. Hours are subject to change. Call or email to set up an appointment outside those hours." },
      { topic: "24/7 access", weight: 3, keys: ["24/7", "24 7", "24 hour", "24-hour", "after hours", "late night", "early morning", "open", "key", "keys", "barcode"],
        a: "Yes, members get 24-hour access seven days a week. The key is free when you join at the gym or online, and you scan your barcode key at the door when you enter." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "personal training", "coach", "coaching", "per session"],
        a: "One-hour personal training is $85 for a single session, $75 each at 1 a week, $60 each at 2 a week and $55 each at 3 a week. A 30-minute session is $40. Custom packages are available, and sessions need 24 hours' cancellation notice.\n\nI can have Sean or Kevin reach out to set one up. What's your name?",
        capture: true },
      { topic: "Group training", weight: 3, keys: ["group", "teams", "class", "classes", "unlimited group", "private group", "semi-private"],
        a: "TEAMS group training is $99 a month unlimited ($49.50 bi-weekly), or $35 added to your membership. Single sessions are $10 for members and $15 for non-members, and your first session is free. Private groups are $50 each for 2–3 people and $40 each for 4–5." },
      { topic: "Nutrition", weight: 3, keys: ["nutrition", "diet", "meal plan", "macros", "weight loss", "lose weight", "evolt", "body scan"],
        a: "Nutrition coaching starts with a 30-minute intro session for $40, then 4 weekly sessions for $160 total, billed $80 bi-weekly. The free fitness consultation with a membership also includes nutrition suggestions and an Evolt 360 body scan." },
      { topic: "Free consultation", weight: 3, keys: ["consultation", "fitness program", "30 day", "30-day", "new member", "getting started", "beginner"],
        a: "Every membership includes a free Fitness Consultation: a chat with a personal trainer, a demo of basic exercise principles, nutrition suggestions, an Evolt 360 body scan and a free basic 30-day workout program." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around"],
        a: "We'd love to show you around! Tell us when works and we'll set up a tour. What's your name?",
        capture: true },
      { topic: "Senior programs", weight: 3, keys: ["silver sneakers", "renew active", "active & fit", "active and fit", "insurance", "senior"],
        a: "Yes, we participate in Active & Fit, Silver Sneakers and Renew Active." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "dumbbell", "dumbbells", "weights", "racks", "platform", "cardio", "treadmill", "shower", "bathroom"],
        a: "We have cardio (treadmills, ellipticals, stair steppers), free weights with dumbbells up to 100 lbs, racks, benches, circuit and cable machines, Olympic and power lifting platforms, a studio room and private bathrooms with showers." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "miracle mile", "lebanon", "phone"],
        a: "We're at 351 Miracle Mile, STE 1, Lebanon, NH 03766. Call us at 603-443-1175." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Melissa Grant", "Website chat · Annual membership", "Joined"], ["Jordan Pierce", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Patriot Fitness 24/7! {asked}\n\nMembers get 24-hour access, annual memberships start at $20 bi-weekly, and a day pass is $10 if you'd like to try us first. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nPatriot Fitness 24/7\n603-443-1175"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Every membership includes a free fitness consultation.”"],
      ["Day 3", "“Want a look around first? We'll set up a tour whenever works for you.”"],
      ["Day 7", "“Open 24/7 for members, with a $10 day pass to try us. Want us to get you set up?”"]
    ],
    report: [["36", "new enquiries"], ["15", "toured or bought a day pass"], ["9", "new members"], ["$225", "in new dues every 2 weeks (9 annual plans, card)"]],
    cta: {
      title: "Want this running at Patriot Fitness?",
      text: "Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in, including when the front desk isn't staffed.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
