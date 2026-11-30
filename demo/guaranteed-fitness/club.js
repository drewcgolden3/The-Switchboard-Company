/* Guaranteed Fitness (Guaranteed Fitness Center), 107 N Spencer Rd #3,
   Spencer MA 01562. Open 24/7, "the state's largest 24-hour gym", over 30
   years in business. (508) 885-3686. No email published anywhere (site,
   Facebook, Google, Instagram). Owner not named officially; a Google review
   mentions "Bruce and his family", so alerts go to "the GF team".
   Facts come from guaranteedfitness.org (home, amenities-and-prices, contact),
   the Google Business Profile (4.7, 162 reviews, owner replies to reviews),
   Facebook (facebook.com/pages/Guaranteed-Fitness/157909317598164) and the
   Instagram bio (@guaranteedfitnesscenter1: "20,000+ square feet"), checked
   2026-11-30.
   Pricing: the site only shows "Pay as you go $49/month" (an image), listed
   with Tanning, Personal Training, Red Light Therapy Booth and Boxing
   Room/Ring. One-year membership price and youth boxing prices aren't
   published ("call for more information"). The logo is white on black, so the
   demo uses the wordmark. Photos are the club's own facility shots from the
   amenities page (2017 uploads, 1000px); the site's personal-training and
   red-light images are stock/manufacturer, so they're not used.
   Pitch angles: the site has no contact form or email at all (contact page is
   a phone number and a map, checked in a real browser render); a Facebook
   question ("Do you have a stair master") has no reply after ~5 months.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "guaranteed-fitness",
  name: "Guaranteed Fitness",
  shortName: "Guaranteed Fitness",
  monogram: "GF",
  logo: null,
  contactPerson: "the GF team",
  website: "guaranteedfitness.org",

  colors: {
    ink: "#111418",
    "ink-2": "#454b52",
    "ink-3": "#868c93",
    paper: "#f6f7f8",
    soft: "#e7f1f6",
    line: "#dce2e6",
    accent: "#167cab",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Barlow Condensed", body: "Barlow", headingWeight: 700, headingTrack: "0.005em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Classes", "#schedule"], ["Membership", "#pricing"], ["Reviews", "#reviews"]],

  hero: {
    eyebrow: "Spencer, MA · Open 24/7 · 4.7 on Google",
    title: "The state's largest 24‑hour gym.",
    sub: "20,000+ square feet of free weights, leverage equipment, circuits, cardio and a full boxing room with a professional ring. Over 30 years in business. Pay as you go for $49 a month.",
    image: "img/hero.jpg",
    alt: "Rows of dumbbells and Nautilus Inspiration machines at Guaranteed Fitness",
    position: "50% 55%",
    cta: "Ask about joining",
    secondary: ["See membership", "#pricing"],
    meta: "107 N Spencer Rd, Spencer · (508) 885-3686"
  },

  offer: {
    label: "One-year members",
    title: "3 free personal training sessions.",
    sub: "Every one-year membership comes with three free sessions with our fitness associates, and we'll keep helping you long after they're done.",
    cta: "Ask about a one-year membership"
  },

  services: {
    eyebrow: "Over 30 years in business",
    title: "Room for every kind of workout.",
    sub: "Two floors of equipment, kept clean and well maintained, with something for beginners, lifters, boxers and everyone in between.",
    items: [
      { title: "Free weights & leverage", text: "Hammer Strength and Nautilus Leverage plate-loaded equipment, three sets of dumbbells up to 150 lbs and over 10,000 lbs of Olympic plates.", meta: "Dumbbells to 150 lbs" },
      { title: "Circuit room", text: "Three distinct circuits: Nautilus One, the iso-lateral Human Sport circuit, and Nautilus Inspiration with 20 pieces.", meta: "3 circuits" },
      { title: "Cardio area", text: "More than 40 pieces of cardio equipment, plus 8 cable-equipped TVs to help pass the time.", meta: "40+ machines" },
      { title: "Boxing room", text: "A full-scale boxing gym with a professional ring, 8 heavy bags, 3 speed bags, a BoxMaster quad tower and more. Boxing classes Monday to Thursday, 5–7pm.", meta: "Youth boxing too" }
    ],
    gallery: [
      ["img/boxing.jpg", "The boxing room with its professional ring and BoxMaster tower"],
      ["img/cardio.jpg", "Rows of treadmills and ellipticals in the cardio area"],
      ["img/leverage.jpg", "Plate-loaded leverage equipment on the main floor"],
      ["img/circuit.jpg", "The Human Sport circuit"],
      ["img/studio.jpg", "The studio with spin bikes, medicine balls and stability balls"]
    ]
  },

  schedule: {
    eyebrow: "Group classes",
    title: "Find your class.",
    sub: "Spin, boot camp, kickboxing, boxing and more, mornings and evenings through the week.",
    days: [
      { day: "Monday", classes: [["9:00am", "Spin", ""], ["5:30pm", "Kick Boxing", ""], ["6:30pm", "Get Pumped", ""]] },
      { day: "Tuesday", classes: [["9:00am", "Get Pumped", ""], ["5:30pm", "H.I.I.T. Boot Camp / Lates", "75 minutes"]] },
      { day: "Wednesday", classes: [["9:30am", "H.I.I.T. Boot Camp", ""], ["5:30pm", "Boxing", ""], ["6:30pm", "Kick and Core", ""]] },
      { day: "Thursday", classes: [["9:00am", "Get Pumped", ""], ["5:30pm", "Spin", ""]] },
      { day: "Friday", classes: [["9:00am", "Kick Boxing", ""], ["10:00am", "Core", ""]] },
      { day: "Saturday", classes: [["9:15am", "Spin", ""], ["10:15am", "Get Pumped", ""]] }
    ]
  },

  about: {
    eyebrow: "Personal training",
    title: "Help whenever you want it.",
    paragraphs: [
      "Need help reaching your fitness goals? Our fitness associates are here to help, and you get 3 free training sessions with a one-year membership.",
      "No matter how many sessions you receive, we will always help you. We've been committed to that for more than 25 years."
    ],
    chips: ["3 free sessions", "One-year members", "Always here to help"],
    image: "img/racks.jpg",
    alt: "Power racks and plate-loaded machines on the main floor"
  },

  pricing: {
    eyebrow: "Membership",
    title: "Pay as you go. $49 a month.",
    sub: "Full access to the state's largest 24-hour gym.",
    groups: [
      { name: "Pay as you go", note: "Open 24/7", rows: [["Monthly membership", "$49/mo"]] },
      { name: "Listed with membership", note: "Ask the front desk for details", rows: [["Tanning", "✓"], ["Personal training", "✓"], ["Red light therapy booth", "✓"], ["Boxing room & ring", "✓"]] }
    ],
    fine: "One-year memberships include 3 free personal training sessions. Youth boxing memberships are available; call (508) 885-3686 for details."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything under one roof.",
    items: [
      "Open 24/7", "20,000+ sq ft", "Hammer Strength & Nautilus Leverage", "Dumbbells up to 150 lbs",
      "10,000+ lbs of Olympic plates", "3 Nautilus circuits", "40+ cardio machines", "Boxing ring & bags",
      "Group classes", "Tanning", "Red light therapy (Dr. Müller Collashower)", "Personal training"
    ]
  },

  quotes: {
    eyebrow: "4.7 on Google · 162 reviews",
    title: "What members say.",
    items: [
      ["I've trained in a lot of gyms over the past 40 years, and this is by far the best place I have ever been a member of.", "Sean H."],
      ["Two floors with enormous space, two boxing rinks with excellent training equipment, staff continually wiping down machines and never any clutter.", "Ralph D., Oakham"],
      ["The floors, equipment, locker rooms, and bathrooms are consistently spotless, and it's obvious the staff works hard to keep the facility in top shape.", "Samantha G."]
    ]
  },

  book: {
    eyebrow: "Get started",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you, or stop by during staffed hours.",
    formTitle: "Ask about joining",
    interests: ["Monthly membership", "One-year membership", "Personal training", "Boxing", "Youth boxing", "Group classes", "Tanning or red light"],
    submit: "Send"
  },

  contact: {
    address: "107 N Spencer Rd #3, Spencer, MA 01562",
    phone: "(508) 885-3686",
    email: "",
    hours: ["Open 24/7", "Staffed Mon–Fri 6am–10pm", "Staffed Sat & Sun 9am–4pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Guaranteed Fitness: prices, classes, boxing…",
    greeting: "Hi! I'm the Guaranteed Fitness assistant. Ask me about membership, classes, boxing, personal training, or the equipment.",
    suggestions: ["How much is a membership?", "Do you have a StairMaster?", "Do you have boxing classes?", "When is the front desk staffed?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the GF team get back to you directly.",
    done: "Got it, {first}! I've passed this to the GF team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "member", "join", "how much", "price", "cost", "monthly", "rates", "sign up"],
        a: "Pay-as-you-go membership is $49 a month, with access to the gym 24/7. Tanning, personal training, the red light therapy booth and the boxing room and ring are all listed with membership.\n\nOne-year members also get 3 free personal training sessions.",
        follow: "Do you have boxing classes?" },
      { topic: "One-year membership", weight: 4, keys: ["one year", "one-year", "1 year", "annual", "yearly", "contract", "commit"],
        a: "One-year memberships come with 3 free personal training sessions. The one-year price isn't posted online, so I'll have the GF team send you the details. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "24/7", "24 hour", "staffed", "front desk", "late at night", "early", "weekend"],
        a: "The gym is open 24/7. The front desk is staffed Monday to Friday 6am–10pm, and Saturday and Sunday 9am–4pm." },
      { topic: "Boxing", weight: 3, keys: ["boxing", "boxer", "ring", "heavy bag", "speed bag", "punch", "sparring", "boxmaster"],
        a: "Our boxing room is a full-scale boxing gym with a professional ring, 8 heavy bags, 3 speed bags, 2 focus bags and a BoxMaster quad tower, plus battle ropes and rowers. Boxing classes run Monday to Thursday, 5–7pm, and boxing is listed with membership.",
        follow: "Do you have youth boxing?" },
      { topic: "Youth boxing", weight: 4, keys: ["youth", "for kids", "kids boxing", "child", "teenager", "my son", "daughter", "junior"],
        a: "Yes, youth boxing memberships are available. Pricing isn't posted online, so I'll have the GF team call you with the details. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training session", "one on one", "1 on 1", "coach"],
        a: "Our fitness associates are here to help you reach your goals, and a one-year membership includes 3 free training sessions. No matter how many sessions you have, we'll always help you.\n\nI'll have the GF team set up your first session. What's your name?",
        capture: true },
      { topic: "Classes", weight: 2, keys: ["class", "schedule", "spinning", "spin class", "boot camp", "bootcamp", "hiit", "kickbox", "get pumped"],
        a: "We run Spin, Get Pumped, H.I.I.T. Boot Camp, Kick Boxing, Boxing, Kick and Core and Core classes Monday to Saturday, mornings and evenings. Ask me about a day, like \"What's on Wednesday?\"" },
      { topic: "Cardio", weight: 3, keys: ["stair", "stairmaster", "stepmill", "treadmill", "elliptical", "cardio", "bikes", "rower"],
        a: "Yes! Our cardio area has more than 40 pieces of equipment, including stair climbers, treadmills and ellipticals, plus 8 cable-equipped TVs. There are spin bikes in the studio and rowers in the boxing room too." },
      { topic: "Free weights", weight: 2, keys: ["dumbbell", "free weight", "plates", "barbell", "squat", "bench press", "hammer strength", "leverage", "panatta", "powerlift"],
        a: "No gym in Massachusetts has more free weights: three sets of dumbbells up to 150 lbs and over 10,000 lbs of Olympic plates, plus Hammer Strength and Nautilus Leverage plate-loaded equipment." },
      { topic: "Circuits", weight: 3, keys: ["circuit", "nautilus", "machines", "beginner", "human sport"],
        a: "The circuit room has three circuits: Nautilus One (just turn a dial to choose your weight, no pins), the iso-lateral Human Sport circuit, and Nautilus Inspiration, with 20 pieces for plenty of variety. Great if you're just getting started." },
      { topic: "Tanning & red light", weight: 3, keys: ["tanning", "red light", "collashower", "light therapy"],
        a: "We have tanning and a Dr. Müller Collashower 48 red light therapy booth, with 48 Collagenic Light lamps. Both are listed with membership." },
      { topic: "Tour", weight: 2, keys: ["tour", "look around", "come by", "stop by", "check it out", "3d tour", "virtual tour"],
        a: "Come see it! You can take our 3D tour on guaranteedfitness.org, or stop by any time the front desk is staffed (Mon–Fri 6am–10pm, weekends 9am–4pm). Want us to expect you? What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "spencer"],
        a: "We're at 107 N Spencer Rd in Spencer, MA, with plenty of parking." }
    ]
  },

  bts: {
    sampleTopic: "Youth boxing",
    recentLeads: [["Kevin Marchetti", "Website chat · Boxing", "Joined"], ["Laura Bennett", "Website form · One-year membership", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Guaranteed Fitness! {asked}\n\nPay-as-you-go membership is $49 a month, and the gym is open 24/7. Stop by any time the front desk is staffed (Mon–Fri 6am–10pm, Sat & Sun 9am–4pm) and we'll show you around.\n\nSee you soon,\nGuaranteed Fitness\n(508) 885-3686"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Come see the boxing room and 20,000+ sq ft for yourself. We're staffed until 10pm weeknights.”"],
      ["Day 7", "“$49 a month, open 24/7. Want us to get you set up?”"]
    ],
    report: [["52", "new enquiries"], ["21", "came in for a visit"], ["13", "new members"], ["$637", "in new monthly dues"]],
    cta: {
      title: "Want this running at Guaranteed Fitness?",
      text: "Right now, someone on your site after hours can only call: there's no form or email to send a question to. And a question on your Facebook page (“Do you have a stair master”) is still waiting for a reply, even though you have them. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
