/* Elm City Fitness, 1125 Dixwell Avenue, Hamden CT 06514 (on the Hamden/New Haven line).
   Functional fitness gym, est. 2009. Owner & Head Coach Joe Kusnitz (coaches page).
   Phone 203-537-9282, joe@elmcityfitness.com. Facts come from elmcityfitness.com
   (Squarespace): /, /ecfmembership, /contactus, /classschedule (schedule image),
   /coaches-at-ecf, /equipment, /ecfsauna, /events, checked 2026-12-06.
   Photos are from the club's own site. Logo is white-on-black so the monogram is used.
   Pitch angles: the footer on every page shows the Squarespace placeholder
   the events page still lists 2024 events. (Squarespace footer "needs a storage option" text is in the HTML but NOT visible on the rendered page; don't use.) */
window.CLUB = {
  slug: "elm-city-fitness",
  name: "Elm City Fitness",
  shortName: "ECF",
  monogram: "ECF",
  logo: null,
  contactPerson: "Joe",
  website: "elmcityfitness.com",

  colors: {
    ink: "#141414",
    "ink-2": "#464646",
    "ink-3": "#878787",
    paper: "#f7f6f3",
    soft: "#ecebe6",
    line: "#dcdad3",
    accent: "#e8801f",
    "accent-ink": "#141414"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["Classes", "#schedule"], ["Memberships", "#pricing"], ["Equipment", "#services"], ["Coaches", "#about"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Hamden, CT · Functional fitness since 2009",
    title: "Home of the Average Joe.",
    sub: "A coached, community-first gym on the Hamden/New Haven line. Classes seven days a week, Olympic lifting, strongman gear, and a sauna. Your first intro class is free.",
    image: "img/hero.jpg",
    alt: "Elm City Fitness members after a group workout",
    position: "50% 40%",
    cta: "Book a free intro class",
    secondary: ["See memberships", "#pricing"],
    meta: "1125 Dixwell Avenue, Hamden · 203-537-9282"
  },

  offer: {
    label: "Start here",
    title: "Your intro class is free.",
    sub: "A coach walks you through a class and answers your questions. No experience needed. Intro sessions are by appointment.",
    cta: "Book an intro class"
  },

  services: {
    eyebrow: "Elm City Fitness",
    title: "Endurance, Olympic lifting, and strongman.",
    sub: "A wide range of equipment and skilled coaching, so you have everything you need to build strength and endurance and have fun doing it.",
    items: [
      { title: "Coached classes", text: "Daily strength and conditioning with coaches who keep classes fun, safe and progressive. Classes run 7 days a week.", meta: "Free intro class" },
      { title: "Lifting and strongman", text: "Olympic bars and bumper plates, racks, trap bars, yokes, prowlers, kegs, logs and stones.", meta: "Plus kettlebells and GHDs" },
      { title: "Cardio and the canal trail", text: "Ski ergs, rowers and Assault bikes, and team runs on the Farmington Canal Trail right behind the gym.", meta: "" },
      { title: "Sauna", text: "Unlimited with an Unlimited membership, a $50 monthly add-on for limited members, or $15 per session.", meta: "$15 / session" }
    ],
    gallery: [
      ["img/deadlift.jpg", "A member deadlifting at Elm City Fitness"],
      ["img/class.jpg", "A group class on the turf"],
      ["img/kettlebell.jpg", "Members in a kettlebell class"],
      ["img/barbell.jpg", "The ECF community around a barbell"],
      ["img/sauna.jpg", "Members in the ECF sauna"]
    ]
  },

  schedule: {
    eyebrow: "Weekly class schedule",
    title: "Classes seven days a week.",
    sub: "Early mornings, after-work evenings and weekend classes. Open gym is available any time the doors are open.",
    days: [
      { day: "Monday", classes: [["5:30am", "Coached class", ""], ["4:30pm", "Coached class", ""], ["5:30pm", "Coached class", ""]] },
      { day: "Tuesday", classes: [["5:30am", "Endurance workout", ""], ["4:30pm", "Coached class", ""], ["5:30pm", "Coached class", ""]] },
      { day: "Wednesday", classes: [["5:30am", "Coached class", ""], ["4:30pm", "Strongman", ""], ["5:30pm", "Coached class", ""]] },
      { day: "Thursday", classes: [["5:30am", "Endurance workout", ""], ["4:30pm", "Coached class", ""], ["5:30pm", "Coached class", ""]] },
      { day: "Friday", classes: [["5:30am", "Coached class", ""], ["4:30pm", "Coached class", ""], ["5:30pm", "Coached class", ""]] },
      { day: "Saturday", classes: [["8:00am", "Coached class", ""], ["9:00am", "Coached class", ""]] },
      { day: "Sunday", classes: [["8:00am", "Coached class", ""], ["9:00am", "Coached class", ""]] }
    ]
  },

  about: {
    eyebrow: "Our coaches",
    title: "Doing this since 2009.",
    paragraphs: [
      "Elm City Fitness calls itself New Haven's oldest functional fitness center. The mission since 2009 is to be a catalyst for lifestyle change, with a daily strength and conditioning program for all athletes.",
      "Owner and Head Coach Joe Kusnitz leads a team of coaches with different backgrounds and interests, each hosting fun, safe and progressive classes for the community."
    ],
    chips: ["Since 2009", "Free intro class", "Open gym", "Sauna"],
    image: "img/barbell.jpg",
    alt: "Elm City Fitness coaches and members"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Unlimited or flexible.",
    sub: "Prices are plus tax. Drop-ins are always welcome.",
    groups: [
      { name: "Monthly memberships", note: "Plus tax, monthly recurring", rows: [["Unlimited classes (includes sauna)", "$200"], ["3 classes per week", "$150"], ["Full membership with key access", "$250"]] },
      { name: "Drop-in and punch card", note: "Pre-pay ahead of time", rows: [["Daily class drop-in", "$20"], ["5-session punch card", "$75"]] },
      { name: "Training and sauna", note: "", rows: [["Personal training", "$80 / hour"], ["Sauna add-on (limited members)", "$50 / month"], ["Single-use sauna", "$15 / session"]] }
    ],
    fine: "Prices as published on the ECF membership page. Key access members can use the sauna outside class hours with the $50 monthly sauna add-on."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything under one roof.",
    items: [
      "Coached classes", "Open gym", "Olympic bars and plates", "Strongman equipment", "Kettlebells and dumbbells", "Pull-up rigs",
      "GHDs", "Ski ergs and rowers", "Assault bikes", "Sauna", "Personal training", "Farmington Canal Trail runs"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Getting started",
    title: "Try a free class.",
    sub: "Tell us what you're interested in and a member of the team will reach out to set up your intro class.",
    formTitle: "Book an intro class",
    interests: ["Free intro class", "Unlimited membership", "3 classes per week", "Key access", "Personal training", "Sauna", "Drop-in"],
    submit: "Send"
  },

  contact: {
    address: "1125 Dixwell Avenue, Hamden, CT 06514",
    phone: "203-537-9282",
    email: "joe@elmcityfitness.com",
    hours: ["Classes 7 days a week", "Open gym any time the doors are open"]
  },

  chat: {
    tip: "Hi! Ask me anything about ECF: classes, prices, the sauna…",
    greeting: "Hi! I'm the Elm City Fitness assistant. Ask me about membership prices, class times, the sauna or booking a free intro class.",
    suggestions: ["How much is a membership?", "When are classes?", "Do you have a sauna?", "How do I try a class?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Joe get back to you directly.",
    done: "Got it, {first}! I've passed this to Joe, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates"],
        a: "Monthly memberships (plus tax, recurring):\n• Unlimited classes: $200 (sauna included)\n• 3 classes per week: $150\n• Full membership with key access: $250\n\nPrefer to try it first? Your intro class is free, and drop-ins are $20.",
        follow: "How do I try a class?" },
      { topic: "Free intro class", weight: 3, keys: ["intro", "free class", "first class", "try a class", "try it", "get started", "getting started", "beginner", "no experience", "new to"],
        a: "Your first intro class is free. A coach walks you through a class and answers your questions, and no experience is needed. Intro classes are by appointment: 5:30am or 5:30pm Mon-Fri, Saturday 9am or Sunday 8am.\n\nWhat's your name? I'll have Joe reach out to set it up.",
        capture: true },
      { topic: "Class schedule", weight: 3, keys: ["class time", "classes", "schedule", "what time", "when are", "morning class", "evening class", "weekend"],
        a: "Classes run 7 days a week:\n• Mon-Fri mornings: 5:30-6:30am\n• Mon-Fri afternoons: 4:30-5:30pm and 5:30-6:30pm (the 4:30 class on Wednesday is Strongman)\n• Tue & Thu 5:30am is an Endurance workout\n• Sat & Sun: 8-9am and 9-10am\n\nOpen gym is available any time the doors are open." },
      { topic: "Drop-ins and punch card", weight: 3, keys: ["drop in", "drop-in", "dropin", "punch", "single class", "one class", "visiting", "just visiting"],
        a: "A daily class drop-in is $20, and a 5-session punch card is $75. Drop-ins are always welcome, and pre-paying ahead of time saves you time at the gym." },
      { topic: "Sauna", weight: 3, keys: ["sauna", "recovery", "steam"],
        a: "The sauna is on during class times: 5:30-7:00am and 4:30-7:00pm Mon-Fri, and 8-10am Sat & Sun. It's included with the Unlimited membership, $50 per month for limited members, or $15 per session. Key-access members can use it outside class hours with the $50 add-on." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "pt"],
        a: "Personal training is $80 per hour. I'll have Joe reach out to set up a session. What's your name?",
        capture: true },
      { topic: "Key access", weight: 3, keys: ["key access", "24 hour", "24/7", "after hours", "key"],
        a: "The Full Monthly Membership with Key Access is $250 plus tax, monthly recurring. Key members can also use the sauna outside class hours with the $50 monthly sauna add-on." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "barbell", "kettlebell", "rower", "rowing", "strongman", "olympic", "weights", "bikes", "assault"],
        a: "We have Olympic bars and bumper plates, racks, trap bars, kettlebells, dumbbells, GHDs and pull-up rigs, plus ski ergs, rowers and Assault bikes. For strongman: prowlers, yokes, kegs, logs, stones and tires." },
      { topic: "Coaches", weight: 2, keys: ["coach", "owner", "who runs", "joe"],
        a: "Joe Kusnitz is the owner and head coach. Our coaches have different backgrounds and interests, and each hosts fun, safe and progressive classes. You can meet them on the Coaches page of our site." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "dixwell", "hamden", "parking", "new haven"],
        a: "We're at 1125 Dixwell Avenue in Hamden, CT, right on the Hamden/New Haven line. Call us at 203-537-9282." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "open gym"],
        a: "Classes run 7 days a week, and open gym is available any time the doors are open. Check in with the coach of the day to have solo space assigned." }
    ]
  },

  bts: {
    sampleTopic: "Free intro class",
    recentLeads: [["Dana Whitfield", "Website chat · Free intro class", "Joined"], ["Marcus Bell", "Website form · Unlimited membership", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Elm City Fitness! {asked}\n\nYour first intro class is free, and classes run 7 days a week. Just reply with a morning or evening that works and we'll get you set up.\n\nSee you soon,\nElm City Fitness\n203-537-9282"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Your first intro class is free. Want us to save you a spot?”"],
      ["Day 7", "“Unlimited classes are $200 a month and include the sauna. Want us to get you started?”"]
    ],
    report: [["24", "new enquiries"], ["11", "came to an intro class"], ["6", "new members"], ["$1,100", "in new dues per month (4 Unlimited, 2 at 3x/week)"]],
    cta: {
      title: "Want this running at Elm City Fitness?",
      text: "Right now, the events page still lists “12 Days of Fit-Mas” and “#Rowvember” from 2024. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come to a class.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
