/* Anchor Athletics and Strength, 128 Hall Street Suite G, Concord NH 03301.
   Powerlifting-focused gym, open 24/7 to members. Owners Anthony and Valerie
   Oliveira (trainers page). Facts from anchornh.com: /, /about-us, /athletics,
   /strength, /massage-&-bodywork, /trainers, /contact-1, /faq, checked 2026-12-11.
   Membership prices are not published. Day pass $10 and "first workout is free"
   come from the FAQ. Site has no real logo (text header), so wordmark is used.
   Photos are the club's own (meet group, charity day, lifter, dumbbells, trainers),
   brightened slightly. Accent is anchor blue (navy/blue shirts in the club's photos);
   the site itself is black and white. Pitch gaps: expired "Black Friday" promo on the
   massage page and the FAQ's blank "Please reach us at  ..." line. */
window.CLUB = {
  slug: "anchor-athletics-strength",
  name: "Anchor Athletics and Strength",
  shortName: "Anchor",
  monogram: "AAS",
  logo: null,
  contactPerson: "Anthony and Val",
  contactPlural: true,
  website: "anchornh.com",

  colors: {
    ink: "#13233f", "ink-2": "#44536c", "ink-3": "#8591a5",
    paper: "#ffffff", soft: "#eef4fc", line: "#dce6f4",
    accent: "#1f5fbf", "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["Get started", "#options"], ["The gym", "#services"], ["Coaches", "#about"], ["Plans", "#pricing"]],

  hero: {
    eyebrow: "Concord, NH · Open 24/7 to members",
    title: "New Hampshire's strength mecca.",
    sub: "A supportive gym for every fitness level, from first-timers to world-record powerlifters. Mono lifts, power racks, platforms and coaches who care.",
    image: "img/hero.jpg",
    alt: "The Anchor Athletics and Strength community after a powerlifting meet",
    position: "60% 50%",
    cta: "Book a 15-minute tour",
    secondary: ["See ways to join", "#options"],
    meta: "128 Hall Street, Suite G, Concord · (978) 245-7260"
  },

  offer: {
    label: "Try it first",
    title: "Your first workout is free.",
    sub: "Day passes are $10. Anyone serious about improving themselves is welcome.",
    cta: "Plan my first workout"
  },

  services: {
    eyebrow: "Anchor Athletics and Strength",
    title: "Built around getting stronger.",
    sub: "Our mission is to forge physical and mental resilience in a supportive environment where people of all fitness levels can reach their goals.",
    items: [
      { title: "Open gym", text: "3 monolifts, 2 competition benches, 2 deadlift platforms, specialty bars, 3000+ pounds of training weights and dumbbells from 2 to 145 lbs. Open 24/7 to members.", meta: "Members 18+" },
      { title: "Personal training", text: "Train with Anthony, Val, Corey or Noah, powerlifters and coaches who build programs around your goals. Anyone 12 and older can train with a personal trainer.", meta: "All ages" },
      { title: "Athlete Program", text: "Strength and conditioning, speed and agility, and recovery guidance that complement your sport-specific coaching. Open to ages 12 and up.", meta: "Ages 12+" },
      { title: "Massage and bodywork", text: "Anchor Massage and Bodywork, owned by Valerie Oliveira, LMT. Sessions are Tuesday, Thursday and Saturday at Avaloch Farm Music Institute in Boscawen.", meta: "Book on MassageBook" },
      { title: "Powerlifting meets", text: "New Hampshire's home for APO powerlifting meets, with a featured local charity at every meet. Next up: the 5th Annual New England Classic, May 2027.", meta: "Registration coming soon" }
    ],
    gallery: [
      ["img/charity.jpg", "Lifters and friends at an Anchor charity meet"],
      ["img/dumbbells.jpg", "Dumbbells on the rack at Anchor"],
      ["img/lifter.jpg", "A lifter loading the bar"],
      ["img/noah.jpg", "Anchor trainer Noah Wiencek"],
      ["img/val.jpg", "Anchor co-owner Valerie Oliveira"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Meet the coaches",
    title: "Strength coaches who lift.",
    paragraphs: [
      "Owner Anthony Oliveira is a powerlifting coach and elite lifter with an all-time single-ply world record squat of 1,074.5 at 275. His online coaching service, Trigger Warning Conjugate, serves hundreds of lifters.",
      "Co-owner Valerie Oliveira is a multiple world record holding powerlifter, strength coach and licensed massage therapist who coaches everyone from powerlifters to people interested in active aging. Corey Ford (national champion powerlifter, Navy veteran, nutritionist) and Noah Wiencek (powerlifter, nutritionist) round out the team."
    ],
    chips: ["Powerlifting coaches", "Nutrition", "Military and first responder prep", "Active aging"],
    image: "img/val.jpg",
    alt: "Valerie Oliveira, co-owner of Anchor Athletics and Strength"
  },

  pricing: {
    eyebrow: "Ways to join",
    title: "Start with a free workout.",
    sub: "Come in, lift, and see if Anchor feels like home. Membership details are shared on your tour.",
    groups: [
      { name: "Try Anchor", note: "No commitment", rows: [["First workout", "Free"], ["Day pass", "$10"]] },
      { name: "Open gym membership", note: "Open 24/7 to members · ages 18+", rows: [["Membership pricing", "Ask on your tour"]] },
      { name: "Training and more", note: "Ages 12+ for Athlete Program and personal training", rows: [["Personal training", "Ask a coach"], ["Athlete Program", "Ask for details"], ["Meet entry", "$10 ($5 with a charity donation)"]] }
    ],
    fine: "Membership, personal training and Athlete Program prices are not published on the club's site, so this demo does not guess. Meet entry is cash only."
  },

  amenities: {
    eyebrow: "On the floor",
    title: "Serious equipment, welcoming room.",
    items: [
      "Open 24/7 to members", "3 monolifts", "2 competition benches", "2 deadlift platforms", "Specialty bars", "Bumper and iron plates",
      "Reverse hyper", "Belt squat", "Hack squat and leg press", "Woodway treadmills", "Prowler and sleds", "Chalk"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll set up your tour or first workout.",
    formTitle: "Book a 15-minute tour",
    interests: ["15-minute tour", "Free first workout", "Day pass", "Membership", "Personal training", "Athlete Program", "Massage", "Powerlifting meet"],
    submit: "Send"
  },

  contact: {
    address: "128 Hall Street, Suite G, Concord, NH 03301",
    phone: "(978) 245-7260",
    email: "Anchorathleticsnh@gmail.com",
    hours: ["Open 24/7 to members", "Instagram: @anchorathleticsnh"]
  },

  chat: {
    tip: "Hi! Ask me about tours, day passes, training, massage…",
    greeting: "Hi! I'm the Anchor Athletics and Strength assistant. Ask me about booking a tour, day passes, training, the Athlete Program or massage.",
    suggestions: ["How do I book a tour?", "Do you have day passes?", "Can my teenager train there?", "Where do I book a massage?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Anthony or Val get back to you directly.",
    done: "Got it, {first}! I've passed this to Anthony and Val, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "consultation", "see the gym", "come by", "stop by", "check it out", "show me around", "15 minute", "15-minute", "book a visit"],
        a: "A 15-minute tour is the best way to see the gym. You'll look around, talk through your goals and get your questions answered. Tell me a good time and I'll have Anthony or Val confirm it. What's your name?",
        capture: true },
      { topic: "Membership", weight: 2, keys: ["membership", "join", "member", "sign up", "how much", "price", "cost", "monthly", "per month", "rates"],
        a: "Anchor is open 24/7 to members, and members must be 18 or older. Membership pricing isn't posted online, so the best next step is a quick 15-minute tour where Anthony or Val walk you through it. Want me to set one up? What's your name?",
        capture: true },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "visiting", "guest", "per day"],
        a: "Yes, a day pass is $10." },
      { topic: "Free trial", weight: 3, keys: ["free", "trial", "try it", "try out", "first workout", "first visit"],
        a: "Yes, your first workout is free. Come in, lift, and see if Anchor feels right." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "late night", "early morning", "what time"],
        a: "Anchor is open 24/7 to our members." },
      { topic: "Age policy", weight: 3, keys: ["teen", "teenager", "kid", "child", "under 18", "age", "years old", "youth", "my son", "my daughter", "12"],
        a: "Open gym members must be 18 or older. Anyone 12 and older can join the Athlete Program or work with a personal trainer. Want someone to reach out? What's your name?",
        capture: true },
      { topic: "Athlete Program", weight: 3, keys: ["athlete program", "sport", "speed", "agility", "high school", "performance"],
        a: "The Athlete Program complements your sport-specific coaching with strength and conditioning, speed and agility work, and guidance on nutrition and recovery. It's open to ages 12 and up. Want a coach to reach out? What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "coach", "one on one", "1 on 1", "powerlifting coach", "train with", "online coaching"],
        a: "You can train with Anthony, Val, Corey or Noah. Anthony and Val coach everyone from competitive powerlifters to people interested in active aging, Corey specializes in military and first responder prep, and both Corey and Noah are nutritionists. I'll have the team reach out. What's your name?",
        capture: true },
      { topic: "Massage", weight: 3, keys: ["massage", "bodywork", "lmt", "sore", "deep tissue", "valerie"],
        a: "Anchor Massage and Bodywork is owned by Valerie Oliveira, LMT. Sessions are Tuesday, Thursday and Saturday at Avaloch Farm Music Institute in Boscawen, NH, and you can book on MassageBook from the massage page." },
      { topic: "Powerlifting meets", weight: 3, keys: ["meet", "competition", "compete", "powerlifting meet", "apo", "new england classic", "spectator", "weigh-in", "weigh in"],
        a: "Anchor hosts APO powerlifting meets. The next one is the 5th Annual New England Classic in May 2027, with registration coming soon. Lifting starts at 9am sharp, entry is cash only at $10 ($5 if you donate an item to the featured charity), and spectators are $10 cash too." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "monolift", "squat rack", "deadlift", "platform", "bench", "dumbbell", "machines", "treadmill", "bars", "chalk"],
        a: "We have 3 monolifts, 2 competition benches, 2 deadlift platforms with built-in band pegs, boxes, bands and chains, specialty bars (including a safety squat bar, Buffalo bar and Swiss bar), 3000+ pounds of plates, dumbbells from 2 to 145 lbs, a reverse hyper, belt squat, hack squat, leg press and Woodway treadmills." },
      { topic: "Gift cards", weight: 3, keys: ["gift card", "gift certificate", "gift", "present", "holiday"],
        a: "Gift cards are available. You'll find them on the Anchor home page under \"Give the Gift of strength.\"" },
      { topic: "Cancel", weight: 3, keys: ["cancel", "cancellation", "quit", "end my membership"],
        a: "To cancel, send an email to the team and they'll take care of it. I can pass your request along if you'd like. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "hall street", "concord", "parking"],
        a: "We're at 128 Hall Street, Suite G in Concord, NH 03301. Call (978) 245-7260." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Melissa Grant", "Website chat · 15-minute tour", "Joined"], ["Jordan Pierce", "Website form · Athlete Program", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Anchor Athletics and Strength! {asked}\n\nWe're open 24/7 to members, your first workout is free, and a day pass is $10. A 15-minute tour is the easiest way to see the gym. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nAnchor Athletics and Strength\n(978) 245-7260"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Your first workout is on us.”"],
      ["Day 3", "“Want a look around first? Pick a time for a 15-minute tour.”"],
      ["Day 7", "“Open 24/7 to members. Want us to save you a spot for a tour?”"]
    ],
    report: [["34", "new enquiries"], ["15", "toured or tried a first workout"], ["8", "new members"], ["5", "booked personal training"]],
    cta: {
      title: "Want this running at Anchor?",
      text: "Right now, the massage page still reads “Buy and save - all services and gift cards 25% off now until 11/30!”, and the FAQ says “Please reach us at  if you cannot find an answer to your question.” with the contact blank. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
