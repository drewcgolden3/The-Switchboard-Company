/* Alton Village Fitness, 136 Main St, Alton NH 03809. 24/7 keycard gym.
   Facts come from altonvillagefitness.com (/, /membership, /equipment,
   /contact), checked 2026-12-11. Phone (603) 822-0666,
   AltonVillageFitness@gmail.com. Joining is "reach out to schedule a short
   meeting at the gym"; no online form, booking or sign-up on the site (browser
   render confirmed 0 forms on every page; contact page has only mailto/tel
   buttons and a Google map). Membership page lists "Minimum Commitment" with
   no value. Day passes, trials and tours are not published, so those capture.
   Photos: the club's own site (storefront, equipment). Logo has white text, so
   the demo uses a wordmark. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "alton-village-fitness",
  name: "Alton Village Fitness",
  shortName: "Alton Village",
  monogram: "AVF",
  logo: null,
  contactPerson: "the Alton Village team",
  contactPlural: true,
  website: "altonvillagefitness.com",

  colors: {
    ink: "#101a15", "ink-2": "#44514a", "ink-3": "#87918b",
    paper: "#f6f7f4", soft: "#ebeee8", line: "#dce0d7",
    accent: "#21e279", "accent-ink": "#0b1a11"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["The gym", "#services"], ["Membership", "#pricing"], ["Equipment", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Alton, NH · Open 24/7 · Keycard access",
    title: "Your local gym. Open all night.",
    sub: "A no-pressure, self-service gym in downtown Alton for over a decade. Cardio, strength and functional training, $29.99 a month.",
    image: "img/hero.jpg",
    alt: "The Alton Village Fitness storefront on Main Street in Alton",
    position: "50% 50%",
    cta: "Ask about a tour",
    secondary: ["See membership", "#pricing"],
    meta: "136 Main St, Alton · (603) 822-0666"
  },

  offer: null,

  services: {
    eyebrow: "The gym",
    title: "Everything you need to train.",
    sub: "A comfortable, no-pressure place to train and stay healthy, with secure keycard access around the clock.",
    items: [
      { title: "Cardio", text: "Precor and LifeFitness treadmills, ellipticals, Cybex Arc Trainers, a StairMaster, a row machine and bikes.", meta: "Treadmills, arc trainers, bikes" },
      { title: "Strength", text: "An 11-piece circuit of pin-selectable machines, Olympic bench, Smith machine, cable stations and dumbbells up to 100 lbs.", meta: "Machines and free weights" },
      { title: "Functional training", text: "Kettlebells, medicine balls, a TRX suspension trainer, Bosu balls, a foam roller and a Lifeline Jungle Gym XT.", meta: "Space to move" },
      { title: "24/7 keycard access", text: "Train when it works for you. No waiting, no crowded peak hours, just your keycard and the door.", meta: "Open 24 hours, 7 days" }
    ],
    gallery: [
      ["img/p3.jpg", "Dumbbell rack and benches at Alton Village Fitness"],
      ["img/p1.jpg", "Ellipticals and arc trainers by the front windows"],
      ["img/p2.jpg", "Treadmills and bikes on the cardio side"],
      ["img/p4.jpg", "Olympic bench press station"],
      ["img/hero.jpg", "Alton Village Fitness on Main Street"]
    ]
  },

  schedule: null,
  about: null,

  pricing: {
    eyebrow: "Membership",
    title: "Simple. Affordable. 24/7.",
    sub: "One monthly membership with round-the-clock keycard access. Joining takes about 15 minutes at the gym.",
    groups: [
      { name: "Monthly membership", note: "Automatic monthly payment", rows: [["Per month", "$29.99"], ["Enrollment fee (one-time)", "$25"], ["24/7 keycard access", "Included"]] },
      { name: "Paying", note: "Two options, your choice", rows: [["Automatic monthly", "Card, billed 1st business day"], ["Manual (pay as you go)", "Cash, check or card"], ["Manual minimum", "1 month + enrollment fee"]] }
    ],
    fine: "Automatic payment: pay the $25 enrollment fee and a prorated fee for the rest of the current month; billing starts the first business day of the next month. Cancelling automatic payments needs 30 days written notice by email or a note mailed to the PO Box."
  },

  amenities: {
    eyebrow: "On the floor",
    title: "What's inside.",
    items: [
      "Open 24/7", "Keycard access", "Precor treadmills", "LifeFitness treadmill", "Cybex Arc Trainers", "StairMaster",
      "Row machine", "11-piece machine circuit", "Olympic bench press", "Smith machine", "Cable crossover", "Dumbbells to 100 lbs",
      "Hex squat bar", "Kettlebells", "TRX", "Lockers"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll set up a quick meeting at the gym. Most sign-ups take 15 minutes or less.",
    formTitle: "Ask about a tour",
    interests: ["A tour", "Membership", "Trying it first", "Cancelling or billing", "Something else"],
    submit: "Send"
  },

  contact: {
    address: "136 Main St, Alton, NH 03809",
    phone: "(603) 822-0666",
    email: "AltonVillageFitness@gmail.com",
    hours: ["Open 24 hours, 7 days a week", "24/7 keycard access for members"]
  },

  chat: {
    tip: "Hi! Ask me about membership, tours or the equipment…",
    greeting: "Hi! I'm the Alton Village Fitness assistant. Ask me about membership, equipment, hours, or I can set up a tour for you.",
    suggestions: ["How much is a membership?", "Can I come see the gym?", "Can I try it first?", "What equipment do you have?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Alton Village team get back to you directly. What's your name?",
    done: "Got it, {first}! I've passed this to the Alton Village team, and you'll have an email from us in a minute. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["price", "cost", "how much", "membership", "join", "monthly", "per month", "rates", "sign up", "signup", "$"],
        a: "Membership is $29.99 a month with 24/7 keycard access, plus a one-time $25 enrollment fee. Joining takes about 15 minutes at the gym. Want me to set up a time to stop in?",
        follow: "Can I come see the gym?" },
      { topic: "Tour or joining in person", weight: 3, keys: ["tour", "look around", "come by", "stop by", "see the gym", "check it out", "visit", "meeting", "meet", "sign me up", "get started", "set up a time"],
        a: "Joining starts with a short meeting at the gym, usually 15 minutes or less, and you can look around while you're there. Tell me what works and I'll pass it to the team. What's your name?",
        capture: true },
      { topic: "Trial or day pass", weight: 3, keys: ["day pass", "daypass", "trial", "try it", "try out", "free week", "drop in", "drop-in", "guest", "one day", "just visiting"],
        a: "I don't see a day pass or free trial published, so I won't guess. I'll have the team tell you directly what's possible. What's your name?",
        capture: true },
      { topic: "Hours and keycard", weight: 2, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "keycard", "key card", "late night", "early morning", "what time", "after hours"],
        a: "We're open 24 hours a day, 7 days a week. Members get secure keycard access, so there are no crowded peak hours and no waiting." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machines", "treadmill", "dumbbell", "weights", "free weights", "bench", "squat", "cable", "smith", "kettlebell", "trx", "cardio", "elliptical", "bike", "stair", "rowing", "row machine"],
        a: "Cardio: Precor and LifeFitness treadmills, ellipticals, Cybex Arc Trainers, a StairMaster, a row machine and bikes.\nStrength: an 11-piece pin-selectable circuit, Olympic bench, Smith machine, cable crossover, hex squat bar and dumbbells up to 100 lbs.\nFunctional: kettlebells, medicine balls, TRX, Bosu balls, foam roller and a Lifeline Jungle Gym XT." },
      { topic: "How to pay", weight: 3, keys: ["pay", "payment", "credit card", "debit", "cash", "check", "autopay", "auto pay", "automatic", "billing", "billed", "manual"],
        a: "Two options. Automatic monthly: you pay the $25 enrollment fee and a prorated fee for the rest of the month, and billing starts the first business day of the next month. Manual: pay for as many months as you like by cash, check or card, with a minimum of 1 month plus the enrollment fee." },
      { topic: "Cancelling", weight: 3, keys: ["cancel", "cancellation", "quit", "stop my membership", "end my membership", "notice", "freeze", "contract", "commitment", "minimum"],
        a: "To cancel automatic payments we need 30 days written notice, by email or a note mailed to our PO Box. I'm not seeing a minimum commitment published, so I'll have the team confirm the exact terms for you. What's your name?",
        capture: true },
      { topic: "Lockers", weight: 3, keys: ["locker", "lockers", "lock", "belongings", "store my stuff"],
        a: "Lockers are available to use while you work out. Locks can't be left on lockers overnight, so take your belongings and lock with you when you leave." },
      { topic: "Training and classes", weight: 3, keys: ["personal train", "trainer", "coach", "classes", "class", "group fitness", "program", "nutrition"],
        a: "We're a self-service gym, and I don't see classes or personal training published. I'll have the team tell you what's available. What's your name?",
        capture: true },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "directions", "parking", "main st", "alton"],
        a: "We're at 136 Main St in downtown Alton, NH 03809. Call us at (603) 822-0666." },
      { topic: "Contact", weight: 2, keys: ["phone", "call", "email", "contact", "reach", "voicemail", "talk to someone", "speak"],
        a: "Call (603) 822-0666 (leave a voicemail and the team will call back) or email AltonVillageFitness@gmail.com. Or tell me what you need and I'll pass it along. What's your name?",
        capture: true }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Dana Whitfield", "Website chat · Tour", "Booked"], ["Corey Lindqvist", "Website chat · Membership", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Alton Village Fitness! {asked}\n\nMembership is $29.99 a month plus a one-time $25 enrollment fee, with 24/7 keycard access. Joining takes about 15 minutes at the gym, so just reply with a day and time that works and we'll meet you there.\n\nSee you soon,\nAlton Village Fitness\n136 Main St, Alton · (603) 822-0666"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's what's on the floor, plus how joining works.”"],
      ["Day 3", "“Want a look around first? Reply with a time and we'll meet you at the gym.”"],
      ["Day 7", "“Open 24/7 for $29.99 a month. Want us to get you set up?”"]
    ],
    report: [["40", "new enquiries"], ["16", "stopped in for a tour"], ["7", "new members"], ["$210", "in new monthly dues (7 members × $29.99)"]],
    cta: {
      title: "Want this running at Alton Village?",
      text: "Right now the Membership page says “Leave a voicemail and we’ll return your call to schedule a time,” and there is no form or booking on any page, so anyone who wants to join has to call or email. Switchboard answers every question in seconds, even at 2am, and captures the tour request so the team can reach out.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
