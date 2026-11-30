/* LH Fitness, 51 Middlesex St, North Chelmsford MA 01863. Single-location,
   family-owned 24/7 gym (Google reviews name the owners as Hudson and
   Larissa; the site itself names no one, so the demo says "the LH team").
   Phone (978) 226-8103 and lhfitness1@hotmail.com (lhfitnessma.com/contact,
   same phone on the Google profile). Facts come from lhfitnessma.com
   (/, /about, /contact, /sample-page = the Membership page) and the GymInsight
   join page it links to (guru.gyminsight.com/join/VtcUsUHS3nnxJm9), which
   lists every plan and price; checked 2026-11-30. 24/7: Google profile
   "Open 24 hours", Instagram bio "24/7 Access", and the prepaid plan
   "Full 24/7 access for 12 months". Staffed hours are not published, so the
   demo doesn't state any. No kids allowed (site FAQ + every plan). Reviews:
   Google, 4.9 from 50 reviews. Photos are their own, from the site uploads.
   Pitch angles: the site never mentions 24/7 or any hours; the contact page
   has no form, only a phone number and a hotmail address.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "lh-fitness",
  name: "LH Fitness",
  shortName: "LH Fitness",
  monogram: "LH",
  logo: "img/logo.png",
  contactPerson: "the LH team",
  website: "lhfitnessma.com",

  colors: {
    ink: "#141310",
    "ink-2": "#4b4840",
    "ink-3": "#8c877b",
    paper: "#f6f5f1",
    soft: "#ecebe5",
    line: "#dedbd2",
    accent: "#866f3d",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Jost", body: "Jost", headingWeight: 700, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Reviews", "#reviews"], ["Contact", "#book"]],

  hero: {
    eyebrow: "North Chelmsford, MA · Open 24/7",
    title: "Train any hour. Feel at home.",
    sub: "A clean, welcoming, family-owned gym on Middlesex Street, with new machines, free weights and turf, open 24/7. Join online in minutes, or drop in with a $20 day pass.",
    image: "img/hero.jpg",
    alt: "The training floor at LH Fitness: turf, plate-loaded machines and racks under exposed brick and beams",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "51 Middlesex St, North Chelmsford · (978) 226-8103"
  },

  offer: {
    label: "Try it first",
    title: "Drop in for $20.",
    sub: "A day pass is $20 and a week pass is $40, no membership needed. Come see the equipment for yourself.",
    cta: "Plan my visit"
  },

  services: {
    eyebrow: "The gym",
    title: "Everything you need. Nothing you don't.",
    sub: "We listen to your fitness goals and help you transform your body and overall health, in a clean, safe, welcoming environment.",
    items: [
      { title: "24/7 access", text: "Train before work, after the kids are in bed, or at midnight. Members get access around the clock.", meta: "Open 24/7" },
      { title: "Strength floor", text: "New plate-loaded and selectorized machines, racks, free weights and a turf lane, kept spotless.", meta: "Always clean" },
      { title: "Personal training", text: "Qualified professionals to guide you, and personal training clients get a special $50/mo membership rate.", meta: "Certified pros" },
      { title: "Personalized plans", text: "Can't afford ongoing personal training? Ask for a personalized workout plan made for your goals, at a fair price.", meta: "Fair price" }
    ],
    gallery: [
      ["img/plates.jpg", "Plate-loaded machines on the turf, with the LH Fitness logo on the wall"],
      ["img/floor.jpg", "Racks, plates and a rower on the turf floor"],
      ["img/machines.jpg", "Rows of strength machines under the exposed beams"],
      ["img/turf.jpg", "Brick walls, turf lane and cable machines"],
      ["img/racks.jpg", "Racks, plates and lifting platforms along the far wall"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Why LH",
    title: "A little extra guidance when you want it.",
    paragraphs: [
      "Need help getting in shape or looking for a healthier lifestyle? We've got a membership option made for you, and qualified professionals who can help you meet your goals.",
      "Signing up is done entirely online, with no need to come in first. Billing is simple and automatic each month, and you can manage your details yourself in the app."
    ],
    chips: ["Family-owned", "Sign up online", "4.9 on Google"],
    image: "img/functional.jpg",
    alt: "The functional area at LH Fitness"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Simple pricing, taxes included.",
    sub: "Every membership is for one person, and the gym is open 24/7. Sign up online in a few minutes.",
    groups: [
      { name: "Monthly", note: "Taxes included", rows: [["Month to month", "$85/mo"], ["12-month term", "$65/mo"], ["Prepaid 12 months", "$650"]] },
      { name: "Special rates", note: "Taxes included", rows: [["Veterans & personal training clients (12-month term)", "$50/mo"], ["CrossFit Liberator / Numa Wellness partner deal (3-month term)", "$55/mo"]] },
      { name: "Passes", note: "One person, no guests", rows: [["Day pass", "$20"], ["Week pass", "$40"]] }
    ],
    fine: "Month to month has no cancellation fee, just 30 days' written notice. The prepaid year is $110 off the regular price. Memberships and passes are for one person only, no guests. We don't have a kids' area or daycare, so no kids are allowed."
  },

  amenities: {
    eyebrow: "On the floor",
    title: "Built for real training.",
    items: [
      "24/7 access", "New machines", "Plate-loaded machines", "Free weights", "Squat racks", "Turf lane",
      "Cable stations", "Rowers", "Stability balls", "Personal training", "Online sign-up", "Member app"
    ]
  },

  quotes: {
    eyebrow: "Google reviews · 4.9 from 50",
    title: "What members say.",
    items: [
      ["I dropped in for a day pass and i'm happy that I did. The owner greeted me by the entrance in a very welcoming manner. The gym was extremely clean.", "Tjon B."],
      ["The gym is super clean, quiet, and has an awesome selection of machines.", "Lisandra T."],
      ["The personal trainers are very knowledgeable and skilled. I have seen them work with people of all ages and fitness goals.", "Rosani K."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come train with us.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Day or week pass", "Month to month", "12-month membership", "Veterans rate", "Personal training", "Personalized workout plan"],
    submit: "Send"
  },

  contact: {
    address: "51 Middlesex St, North Chelmsford, MA 01863",
    phone: "(978) 226-8103",
    email: "lhfitness1@hotmail.com",
    hours: ["Open 24/7 for members"]
  },

  chat: {
    tip: "Hi! Ask me anything about LH Fitness: prices, passes, 24/7…",
    greeting: "Hi! I'm the LH Fitness assistant. Ask me about memberships, day passes, 24/7 access, personal training, or anything else.",
    suggestions: ["How much is a membership?", "Can I get a day pass?", "Are you open 24/7?", "Do you have a veterans discount?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the LH team get back to you directly.",
    done: "Got it, {first}! I've passed this to the LH team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates"],
        a: "Month to month is $85 a month with no cancellation fee (just 30 days' written notice). Lock in a 12-month term and it's $65 a month, or prepay the year for $650, which is $110 off. Taxes are included, and the gym is open 24/7.\n\nYou can sign up online in a few minutes, with no need to come in first.",
        follow: "Can I get a day pass?" },
      { topic: "Day & week pass", weight: 3, keys: ["day pass", "week pass", "weekly", "drop in", "drop-in", "one day", "visiting", "try it", "trial", "guest pass"],
        a: "You don't need a membership to train here: a day pass is $20 and a week pass is $40. Passes are for one person (no guests). It's a great way to see the equipment before you join." },
      { topic: "24/7 access", weight: 3, keys: ["24/7", "24 7", "24 hour", "hours", "open", "close", "what time", "late night", "early morning", "anytime", "weekend"],
        a: "We're open 24/7, so you can train whenever it fits your day, early morning or the middle of the night." },
      { topic: "Veterans rate", weight: 3, keys: ["veteran", "military", "discount", "special rate", "service member"],
        a: "Veterans get a special rate of $50 a month on a 12-month term, taxes included. The same rate is available to our personal training clients." },
      { topic: "Partner deal", weight: 3, keys: ["crossfit", "liberator", "numa", "partner"],
        a: "We've partnered with CrossFit Liberator and Numa Wellness, so their members get a special rate: $55 a month on a 3-month term, taxes included." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "coach", "one on one", "1 on 1", "workout plan", "program"],
        a: "We have qualified professionals who can guide you toward your goals, and personal training clients get a special $50/mo membership rate. If ongoing sessions aren't in the budget, ask about a personalized workout plan made for your goals, at a fair price.\n\nI'll have the team reach out to talk about your goals. What's your name?",
        capture: true },
      { topic: "Cancel or change plan", weight: 2, keys: ["cancel", "change my plan", "upgrade", "freeze", "contract", "commitment", "billing"],
        a: "Month to month has no cancellation fee, just 30 days' written notice. If you're not on a long-term plan you can upgrade any time. Billing is automatic each month, and you can update your personal details yourself in the app." },
      { topic: "Kids", weight: 3, keys: ["kids", "child", "children", "daycare", "childcare", "babysit", "my son", "my daughter"],
        a: "Sorry, we don't have a kids' area or daycare, so no kids are allowed in the gym." },
      { topic: "Bring a friend", weight: 2, keys: ["friend", "bring someone", "guest", "partner join", "couple"],
        a: "Memberships and passes are for one person only, so guests can't come in on your membership. A friend can grab their own $20 day pass to train with you." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machine", "weights", "squat rack", "dumbbell", "turf", "cardio", "hyrox"],
        a: "The floor has new plate-loaded and selectorized machines, racks, free weights, a turf lane, cable stations and rowers, and members say it's always spotless." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "middlesex"],
        a: "We're at 51 Middlesex St in North Chelmsford. Call us at (978) 226-8103 or email lhfitness1@hotmail.com." }
    ]
  },

  bts: {
    sampleTopic: "Day pass",
    recentLeads: [["Dan Kelleher", "Website chat · 12-month membership", "Joined"], ["Ashley Rocha", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in LH Fitness! {asked}\n\nWe're open 24/7 at 51 Middlesex St, North Chelmsford. Grab a $20 day pass to try us out, or sign up online in a few minutes: month to month is $85, or $65 on a 12-month term.\n\nSee you soon,\nLH Fitness\n(978) 226-8103"
    },
    followups: [
      ["Day 1", "“Still thinking it over, {first}? A $20 day pass lets you try every machine.”"],
      ["Day 3", "“We're open 24/7, so come in whenever suits you.”"],
      ["Day 7", "“$65 a month on a 12-month term, taxes included. Want us to get you set up?”"]
    ],
    report: [["34", "new enquiries"], ["15", "came in on a pass"], ["8", "new members"], ["$680", "in new monthly dues"]],
    cta: {
      title: "Want this running at LH Fitness?",
      text: "Being open 24/7 is your biggest selling point (your Google profile and Instagram both lead with it), but lhfitnessma.com never mentions it or any hours. And the contact page has no form, just a phone number and an email address, so a visitor at 11pm has no quick way to ask a question. Switchboard answers every visitor in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
