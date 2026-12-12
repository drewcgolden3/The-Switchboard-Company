/* Limitless Fitness, 157-05 Crossbay Blvd, Howard Beach (Queens), NY 11414.
   Facts come from limitlessfitnessnyc.com (Wix, JS-rendered), read in a browser
   2026-12-12: /, /about, /ammenities (photos only), /coaching, /group-x-classes,
   /memberships, /contact-us. Phone (718) 845-2743, info@limitlessfitnessnyc.com.
   Joining runs through Club Automation (limitlesshb.clubautomation.com).
   The home page opens with a dark close-up of someone's shoes on a machine;
   this demo uses the Amenities-page facility photos instead.
   Photos: club's own, from the Amenities and Coaching pages. No logo file
   works on a light page (it is white lettering on black), so a monogram is used.
   Pitch angles (all verbatim in the page HTML): "Membership Ammenites",
   the footer Facebook icon linking to facebook.com/wix, and a Group X page
   with a sign-up link but no class times. Don't add claims beyond these sources. */
window.CLUB = {
  slug: "limitless-fitness-nyc",
  name: "Limitless Fitness",
  shortName: "Limitless",
  monogram: "LF",
  logo: null,
  contactPerson: "the Limitless team",
  website: "limitlessfitnessnyc.com",

  colors: {
    ink: "#0b1120",
    "ink-2": "#3d4658",
    "ink-3": "#80889a",
    paper: "#f6f7fa",
    soft: "#e9ecf3",
    line: "#d8dce6",
    accent: "#1f5eff",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 800, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The club", "#services"], ["Coaching", "#about"], ["Memberships", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Howard Beach, Queens · 24 hours Mon–Fri",
    title: "Live your life limitless.",
    sub: "A full strength floor, cardio, cycle studio and coaching in Howard Beach, with 24-hour access on weekdays and free parking. Fitness is for everyone.",
    image: "img/hero.jpg",
    alt: "The strength and cardio floor at Limitless Fitness in Howard Beach",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "157-05 Crossbay Blvd, Howard Beach · (718) 845-2743"
  },

  offer: null,

  services: {
    eyebrow: "Limitless Fitness",
    title: "Everybody's gym.",
    sub: "A community of people from all walks of life, united by a shared commitment to wellness. Whether you're just starting out or an experienced athlete, there's room for you.",
    items: [
      { title: "24-hour access", text: "Train on your schedule: 24 hours Monday through Friday (opens Monday 5:00am, closes Friday 11pm), and 7am to 10pm on weekends.", meta: "Included" },
      { title: "Group X classes", text: "Energetic classes that combine music, movement and motivation, for beginners and seasoned pros alike. Includes Limitless Cycle.", meta: "Included with membership" },
      { title: "Live Limitless coaching", text: "A complimentary coaching program for members to talk through and chase your goals, with personalized support.", meta: "Free for members" },
      { title: "Small group training", text: "A fun, supportive setting with personalized attention, whether you want to sharpen your skills or try something new.", meta: "Ask for details" }
    ],
    gallery: [
      ["img/weights.jpg", "Plate racks and free weights at Limitless Fitness"],
      ["img/cycle.jpg", "The cycle studio at Limitless Fitness"],
      ["img/cardio.jpg", "A row of treadmills and cardio machines"],
      ["img/bench.jpg", "Benches and barbells on the strength floor"],
      ["img/hero.jpg", "The strength and cardio floor at Limitless Fitness"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Live Limitless coaching",
    title: "Coaching that's built into the club.",
    paragraphs: [
      "Live Limitless Coaching is a complimentary program available exclusively to members, with personalized support to help you discuss and smash your goals.",
      "Want more? The Intro Pack is three 30-minute coaching sessions for $119, and small group training brings personal attention to a group setting. We believe in supporting the healthy lifestyle of every member and building a supportive community that prioritizes wellness."
    ],
    chips: ["Free for members", "Intro Pack $119", "Small group training"],
    image: "img/coach.jpg",
    alt: "A Limitless coach working with a member"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Two ways to join.",
    sub: "Both include unlimited access to the club and everything below.",
    groups: [
      { name: "Year commitment", note: "12-month membership", rows: [["Membership", "$64.99"], ["24-hour access", "Included"], ["Group X classes", "Included"], ["Live Limitless coaching", "Included"]] },
      { name: "Non-commitment", note: "No long-term contract · 30-day written notice to cancel", rows: [["Membership", "$74.99"], ["24-hour access", "Included"], ["Group X classes", "Included"], ["Live Limitless coaching", "Included"]] },
      { name: "Every membership includes", note: "Per the Memberships page", rows: [["Free parking", "Included"], ["Limitless Fitness app", "Included"], ["Chef & nutrition consultation", "Included"], ["Boxing training", "Included"]] }
    ],
    fine: "12-month commitments can only be cancelled early with proof of relocation more than 25 miles from the club or written proof of disability from a licensed physician. Joining runs through the club's online member portal."
  },

  amenities: {
    eyebrow: "At the club",
    title: "Everything under one roof.",
    items: [
      "24-hour weekday access", "Strength floor", "Cardio", "Cycle studio", "Group X classes",
      "Live Limitless coaching", "Small group training", "Boxing training", "Free parking",
      "Limitless Fitness app", "Chef consultation", "Nutrition consultation"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["A tour", "Year commitment", "Non-commitment", "Group X classes", "Limitless Cycle", "Coaching Intro Pack", "Small group training"],
    submit: "Send"
  },

  contact: {
    address: "157-05 Crossbay Blvd, Howard Beach, NY 11414",
    phone: "(718) 845-2743",
    email: "info@limitlessfitnessnyc.com",
    hours: ["Monday–Friday: 24 hours (opens Monday 5:00am, closes Friday 11pm)", "Saturday & Sunday: 7am–10pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Limitless: prices, hours, classes…",
    greeting: "Hi! I'm the Limitless Fitness assistant. Ask me about memberships, hours, classes, coaching or booking a visit.",
    suggestions: ["How much is a membership?", "What are your hours?", "Do you have group classes?", "Tell me about coaching"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Limitless team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Limitless team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "fee"],
        a: "There are two memberships:\n• Year commitment (12 months): $64.99\n• Non-commitment: $74.99, no long-term contract\n\nBoth include 24-hour access, Group X classes, Live Limitless coaching and free parking. You can join online through our member portal.",
        follow: "What are your hours?" },
      { topic: "Year commitment", weight: 3, keys: ["year commitment", "12 month", "12-month", "annual", "yearly", "one year", "commitment"],
        a: "The year commitment is a 12-month membership at $64.99 with unlimited access to the club and expert training support. Early cancellation needs proof of relocation more than 25 miles away or written proof of disability from a licensed physician." },
      { topic: "No contract", weight: 3, keys: ["no contract", "non-commitment", "non commitment", "noncommitment", "flexible", "month to month", "month-to-month", "no commitment"],
        a: "The Non-Commitment membership is $74.99 with unlimited gym access and no long-term contract. It needs 30 days' written notice to cancel." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24 hour", "24/7", "24 7", "late night", "early morning", "what time", "weekend", "saturday", "sunday"],
        a: "Monday through Friday we're open 24 hours (the week opens Monday at 5:00am and closes Friday at 11pm). On Saturday and Sunday we're open 7am to 10pm." },
      { topic: "Group X classes", weight: 3, keys: ["group x", "classes", "class", "group fitness", "group class", "zumba", "instructor"],
        a: "Our Group X department runs energetic classes that combine music, movement and motivation, for beginners and seasoned pros. All classes are included with your membership.\n\nI can have the team send you the current class times. What's your name?",
        capture: true },
      { topic: "Cycle", weight: 3, keys: ["cycle", "cycling", "spin", "spinning", "bike class", "limitless cycle"],
        a: "Limitless Cycle is our cycling community, and it's part of Group X, so it's included with your membership. You sign up for rides through the club's online portal." },
      { topic: "Coaching", weight: 3, keys: ["coach", "coaching", "personal train", "trainer", "intro pack", "one on one", "1 on 1", "goals"],
        a: "Live Limitless Coaching is complimentary for members, with personalized support for your goals. If you'd like more, the Intro Pack is three 30-minute coaching sessions for $119.\n\nI can have a coach reach out. What's your name?",
        capture: true },
      { topic: "Small group training", weight: 3, keys: ["small group", "semi-private", "semi private", "group training"],
        a: "Small group training is a fun, supportive setting with personalized attention. Pricing isn't published, so I'll have the team reach out with details. What's your name?",
        capture: true },
      { topic: "Included perks", weight: 2, keys: ["included", "amenities", "what's included", "whats included", "perks", "app", "boxing", "nutrition", "chef", "parking"],
        a: "Every membership includes 24-hour access (weekdays), Group X classes, Live Limitless coaching, the Limitless Fitness app, free parking, a chef consultation, a complimentary nutrition consultation and boxing training." },
      { topic: "Cancellation", weight: 3, keys: ["cancel", "cancellation", "quit", "end my membership", "freeze"],
        a: "Non-commitment memberships need 30 days' written notice. 12-month memberships can only be cancelled early with proof of relocation more than 25 miles from the club or written proof of disability from a licensed physician. Members can submit a cancellation request on the Memberships page, and management responds within 48 hours." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit"],
        a: "We'd love to show you around! Tell us when works and we'll set up a visit. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "crossbay", "howard beach", "queens", "park"],
        a: "We're at 157-05 Crossbay Blvd, Howard Beach, NY 11414, and parking is free. Call us at (718) 845-2743." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Marissa Delgado", "Website chat · Year commitment", "Joined"], ["Kevin Tran", "Website form · Coaching Intro Pack", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Limitless Fitness! {asked}\n\nWe're open 24 hours Monday through Friday and 7am to 10pm on weekends, with memberships at $64.99 (12-month) or $74.99 (no contract). Just reply with a time that works and we'll show you around.\n\nSee you soon,\nLimitless Fitness\n(718) 845-2743"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's what every membership includes.”"],
      ["Day 3", "“Want a look around first? We'll set up a visit whenever works for you.”"],
      ["Day 7", "“24-hour weekday access from $64.99. Want us to get you set up?”"]
    ],
    report: [["36", "new enquiries"], ["15", "came in for a visit"], ["9", "new members"], ["$615", "in new membership payments (6 year commitment, 3 non-commitment)"]],
    cta: {
      title: "Want this running at Limitless?",
      text: "The Memberships page reads “Membership Ammenites”, the Facebook icon in the footer links to facebook.com/wix, and the Group X page has a sign-up link but no class times. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
