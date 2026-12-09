/* LTM Fitness, Lovering Place, 255 Daniel Webster Highway, Meredith NH.
   Liz Littell's personal training + small group fitness studio (opened
   Dec 2022). Owner: Liz Littell (about page: "I opened my own business").
   Liz@LTMFitness.com (mailto matches visible text), text/call 603-455-2900.
   Hours: "By Appointment". Facts come from ltmfitness.com (Wix): /,
   /class-schedule, /personaltraining, /about-liz, /contact-me,
   /view-the-facility, checked 2026-12-08. No prices are published.
   Class sign-up is by email or text to reserve a place. Photos are from
   the site's own facility page and about page. Don't add other claims. */
window.CLUB = {
  slug: "ltm-fitness",
  name: "LTM Fitness",
  shortName: "LTM",
  monogram: "LTM",
  logo: "img/logo.png",
  contactPerson: "Liz",
  website: "ltmfitness.com",

  colors: {
    ink: "#1d2438",
    "ink-2": "#4a5168",
    "ink-3": "#8a90a3",
    paper: "#f8f7f4",
    soft: "#eceae5",
    line: "#dfddd7",
    accent: "#3f58b0",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["Training", "#services"], ["Classes", "#schedule"], ["About Liz", "#about"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Meredith, NH · Live. Train. Move.",
    title: "Strong, stable and moving, for life.",
    sub: "Personal training and small, personalized classes in Meredith, all taught by Liz Littell. Workouts built around you, so you can keep doing the things you love.",
    image: "img/hero.jpg",
    alt: "The LTM Fitness studio floor in Meredith",
    position: "50% 55%",
    cta: "Ask Liz about a class",
    secondary: ["See the classes", "#schedule"],
    meta: "By appointment · 255 Daniel Webster Highway, Meredith"
  },

  offer: null,

  services: {
    eyebrow: "LTM Fitness",
    title: "Individual training takes individual planning.",
    sub: "Liz is a personal trainer and behavior health coach with 20 years of experience. Every workout is designed for the person doing it.",
    items: [
      { title: "Personal training", text: "Time spent on your health needs: strength, mobility and the habits behind them. Some clients come once a month, others up to three times a week. It's a conversation.", meta: "By appointment" },
      { title: "Small group classes", text: "Cardiostrength, Bootcamp and Pure Strength through the week, all taught by Liz, with options offered so you stay within your abilities.", meta: "Email or text to reserve" },
      { title: "Youth and 45+", text: "Liz has a knack for teaching teens proper lifting, and years of experience with the 45 and older group: gentle, proper challenge while respecting injuries.", meta: "Kids Class is seasonal (ages 10-13)" },
      { title: "Behavior health coaching", text: "Personal trainer and behavior health coach certifications together, for the habits that need coaching as much as the workouts.", meta: "With Liz" }
    ],
    gallery: [
      ["img/hero.jpg", "The LTM Fitness studio with TRX, bands and weights"],
      ["img/weights.jpg", "Dumbbells, kettlebells and equipment at LTM Fitness"],
      ["img/cardio.jpg", "Rower, treadmill and cardio equipment"],
      ["img/rack.jpg", "Squat rack and TRX straps"],
      ["img/spin.jpg", "The spin bikes at LTM Fitness"]
    ]
  },

  schedule: {
    eyebrow: "Class schedule",
    title: "Small classes, all taught by Liz.",
    sub: "Email or text Liz to reserve your place. Unless listed differently, expect 50 minutes of work plus warm-up and cool-down.",
    days: [
      { day: "Monday", classes: [["9:00am", "Cardiostrength", ""]] },
      { day: "Tuesday", classes: [["5:30pm", "Bootcamp", ""]] },
      { day: "Wednesday", classes: [["9:00am", "Pure Strength", ""]] },
      { day: "Thursday", classes: [["9:00am", "Cardiostrength", ""]] }
    ]
  },

  about: {
    eyebrow: "About Liz",
    title: "Live. Train. Move.",
    paragraphs: [
      "Originally from upstate New York, Liz Littell fell in love with the lakes and mountains of New Hampshire. After 20 years of teaching classes and training people, she opened LTM Fitness in December 2022.",
      "\"It is my belief each client is more than a person or member of a club.\" LTM stands for Live, Train, Move, and the letters are also Liz, Trevor and Max."
    ],
    chips: ["Personal trainer", "Behavior health coach", "Group fitness"],
    image: "img/liz.jpg",
    alt: "Liz Littell"
  },

  pricing: null,

  amenities: {
    eyebrow: "In the studio",
    title: "Tools for every kind of strength.",
    items: [
      "TRX suspension", "Free weights", "Bands and balls", "Spin bikes", "Rower", "Squat rack",
      "Step platforms", "Personal training", "Small group classes", "Kids Class (seasonal)"
    ]
  },

  book: {
    eyebrow: "Get in touch",
    title: "Reserve a class or ask a question.",
    sub: "Tell Liz what you're looking for and she'll get back to you by email or text.",
    formTitle: "Contact Liz",
    interests: ["A class", "Personal training", "Kids Class", "Spin", "Just a question"],
    submit: "Send"
  },

  contact: {
    address: "Lovering Place, 255 Daniel Webster Highway, Meredith, NH",
    phone: "603-455-2900",
    email: "Liz@LTMFitness.com",
    hours: ["By appointment"]
  },

  chat: {
    tip: "Hi! Ask me about classes, training, or where to find us.",
    greeting: "Hi! I'm the LTM Fitness assistant. Ask me about classes, personal training, the studio or how to reserve a spot.",
    suggestions: ["When are classes?", "What is Pure Strength?", "Where are you located?", "How do I sign up for a class?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Liz get back to you directly.",
    done: "Thanks, {first}! I've passed this to Liz, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Class schedule", weight: 3, keys: ["class schedule", "classes", "schedule", "what days", "when are", "class times", "group fitness", "group class"],
        a: "Classes are small and all taught by Liz:\n• Monday 9:00am: Cardiostrength\n• Tuesday 5:30pm: Bootcamp\n• Wednesday 9:00am: Pure Strength\n• Thursday 9:00am: Cardiostrength\n\nEmail or text Liz to reserve your place." },
      { topic: "Signing up for a class", weight: 3, keys: ["sign up", "signup", "reserve", "register", "join a class", "join class", "book a class", "spot", "join"],
        a: "To join a class, email Liz@LTMFitness.com or text 603-455-2900 to reserve your place.\n\nWant me to pass your details to Liz? What's your name?",
        capture: true },
      { topic: "Pure Strength", weight: 3, keys: ["pure strength"],
        a: "Pure Strength is strength training at its best: weights, bands, balls, and whatever tools will help build strength. It's on Wednesdays at 9:00am." },
      { topic: "Cardiostrength", weight: 3, keys: ["cardiostrength", "cardio strength"],
        a: "Cardio Strength is different from bootcamp because there are no stations. Your heart rate is affected by the compound moves and the nonstop attitude of the class. It's Mondays and Thursdays at 9:00am." },
      { topic: "Bootcamp", weight: 3, keys: ["bootcamp", "boot camp", "interval", "stations"],
        a: "Bootcamp is a group favorite: an interval class choreographed with stations. It challenges your strength and cardio while staying within your abilities, since options are always offered. It's Tuesdays at 5:30pm." },
      { topic: "Spin and TRX", weight: 3, keys: ["spin", "bike", "cycling", "trx", "suspension"],
        a: "Spin is a low-impact, high-intensity guided ride focused on intervals, strength and heart rate, and the bikes have a monitor showing cadence and intensity. TRX classes use the TRX suspension system, with a cardio version that adds elements to raise your heart rate. Email or text Liz to ask which are running." },
      { topic: "Kids Class", weight: 3, keys: ["kids", "kid", "child", "teen", "youth", "10-13", "son", "daughter"],
        a: "There's a seasonal Kids Class for 10-13-year-olds with basic strength training and challenging cardio. Liz also works with teens one-on-one, teaching proper lifting.\n\nWant Liz to follow up about it? What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "private", "training session", "how often", "coach"],
        a: "Personal training is time spent on your specific health needs. How often to come is individual: some clients come once a month, some twice a month, others up to three times a week. Liz is a personal trainer and behavior health coach.\n\nI'll have Liz reach out. What's your name?",
        capture: true },
      { topic: "Over 45 and injuries", weight: 3, keys: ["45", "older", "senior", "injury", "injuries", "surgery", "recovering", "knee", "back pain"],
        a: "Liz has great experience with the 45 and older group: maintaining fitness with gentle, proper challenge while respecting injuries. She also works with clients preparing for or recovering from surgery.\n\nI'll have Liz reach out. What's your name?",
        capture: true },
      { topic: "Pricing", weight: 2, keys: ["price", "cost", "how much", "rates", "fee", "membership", "pay"],
        a: "Prices aren't published, so I won't guess. I'll have Liz get back to you with details. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time"],
        a: "Hours are by appointment. Classes are Monday, Wednesday and Thursday at 9:00am and Tuesday at 5:30pm. Email or text Liz to set something up." },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "directions", "meredith", "lovering", "daniel webster"],
        a: "We're at Lovering Place, 255 Daniel Webster Highway in Meredith, NH. You can reach Liz at 603-455-2900 or Liz@LTMFitness.com." },
      { topic: "About Liz", weight: 2, keys: ["liz", "owner", "who runs", "who teaches", "instructor", "ltm stand", "what does ltm"],
        a: "Liz Littell opened LTM Fitness in December 2022 after 20 years in the business. She teaches every class. LTM stands for Live, Train, Move, and the letters are also Liz, Trevor and Max." }
    ]
  },

  bts: {
    sampleTopic: "Signing up for a class",
    recentLeads: [["Dana Whitfield", "Website chat · Cardiostrength class", "Booked"], ["Ross Calloway", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in LTM Fitness! {asked}\n\nClasses are Monday, Wednesday and Thursday mornings and Tuesday evening, all small and all taught by Liz. Just reply with the class you'd like and we'll reserve your place.\n\nSee you soon,\nLiz\nLTM Fitness\n603-455-2900"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Want to start with a personal training session? Liz will build a plan around you.”"],
      ["Day 7", "“Small classes fill up. Want us to save you a spot, {first}?”"]
    ],
    report: [["18", "new enquiries"], ["11", "booked a class or session"], ["6", "new regulars"], ["3", "personal training clients"]],
    cta: {
      title: "Want this running at LTM Fitness?",
      text: "Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in, so Liz can stay focused on her clients.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
