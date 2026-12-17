/* Princeton Fitness & Wellness, 1225 State Rd, Princeton NJ 08540 (Princeton North
   Shopping Center). Affiliate of Princeton Medical Center. Facts come from
   princetonfitnessandwellness.com (/, /membership/, /princeton/, /contact-us/,
   /faq/, /aquatics/, /childcare-information/, /group-fitness/, /fitness-floor/,
   /unique-eats-cafe/, /one-day-pass/, /corporate-wellness/, /princeton-our-team/),
   checked 2026-12-16. Membership price is NOT published ("For the latest deals and
   promotions please contact the center directly"), so pricing shows what is
   included, not dollars. Hours: /princeton/ and /contact-us/ show a Mon-Thu
   5am-10pm block and, on /contact-us/, a second Mon-Fri 5am-11pm block; the demo
   uses only what both agree on (weekdays from 5am, weekends from 7am) and sends
   people to the front desk for closing times. Photos are the club's own amenity
   photos; logo from the site. A second site (Plainsboro) exists; this demo is
   Princeton only. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "princeton-fitness-wellness-nj",
  name: "Princeton Fitness & Wellness",
  shortName: "PFW",
  monogram: "PFW",
  logo: "img/logo.png",
  contactPerson: "the front desk",
  website: "princetonfitnessandwellness.com",

  colors: {
    ink: "#12263d", "ink-2": "#44566b", "ink-3": "#8593a3",
    paper: "#f6f8fa", soft: "#e9eef3", line: "#d8e0e8",
    accent: "#095a8a", "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 700, headingTrack: "-0.01em" },

  nav: [["Membership", "#pricing"], ["What's included", "#services"], ["Members say", "#reviews"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Princeton, NJ · An affiliate of Princeton Medical Center",
    title: "One membership. Everything included.",
    sub: "A fitness floor, salt water pools, unlimited group classes, complimentary childcare and a free personal training evaluation, backed by the medical expertise of Princeton Medical Center.",
    image: "img/hero.jpg",
    alt: "The salt water-filtered lap pool at Princeton Fitness & Wellness",
    position: "50% 55%",
    cta: "Claim your free day pass",
    secondary: ["See what's included", "#pricing"],
    meta: "1225 State Rd, Princeton · (609) 683-7888 · Open 7 days"
  },

  offer: {
    label: "Try it free",
    title: "Your first day is on us.",
    sub: "Schedule a tour and enjoy a complimentary one-day pass to try the Center completely risk-free.",
    cta: "Claim your free one-day pass"
  },

  services: {
    eyebrow: "What's included",
    title: "Everything under one roof.",
    sub: "One all-inclusive membership gives you unlimited access to the amenities, classes and resources, with no hidden costs.",
    items: [
      { title: "Fitness floor", text: "The latest cardio, strength and free weight equipment, with certified trainers on the floor to help and a designated stretching area.", meta: "Included" },
      { title: "Aquatics center", text: "Salt water-filtered lap, spa and therapy pools. Parent & Me, swim lessons for ages 3 to adult, Family Swim on Sundays and a youth swim team.", meta: "Included" },
      { title: "Group fitness", text: "Zumba, Pilates, barre, t'ai chi, yoga, BODYPUMP, cycle, boxing and more, with certified instructors and modifications for every level.", meta: "Unlimited with membership" },
      { title: "Personal training", text: "A free personal training evaluation with programming updates every 6 weeks. A certified trainer is available for appointments during all operating hours.", meta: "Evaluation included" },
      { title: "Childcare", text: "Complimentary childcare for members' children while you work out, with closed-circuit monitoring. Limited to two hours per visit.", meta: "Complimentary" },
      { title: "Locker rooms & cafe", text: "Full-amenity locker rooms with sauna, steam room and towel service, plus the Unique Eats cafe on site.", meta: "Included" }
    ],
    gallery: [
      ["img/floor.jpg", "Strength machines on the fitness floor"],
      ["img/cardio.jpg", "Rows of cardio equipment"],
      ["img/treadmills.jpg", "Treadmills and cardio at Princeton Fitness & Wellness"],
      ["img/locker.jpg", "The members' locker room"],
      ["img/childcare.jpg", "The childcare room"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Why PFW",
    title: "A health and fitness movement, not just a gym.",
    paragraphs: [
      "Princeton Fitness & Wellness is an affiliate of Princeton Medical Center, and a multidisciplinary Medical Advisory Board helps ensure the highest standards in programming, training and education.",
      "Every member starts with a fitness orientation, a functional movement screening assessment and a personalized fitness program, regardless of age, fitness level, medical history or physical condition."
    ],
    chips: ["Medical Advisory Board", "Fitness orientation", "Personalized program"],
    image: "img/cardio.jpg",
    alt: "The cardio floor at Princeton Fitness & Wellness"
  },

  pricing: {
    eyebrow: "Membership",
    title: "One all-inclusive membership.",
    sub: "Unlimited access to all amenities, classes and resources. Ask the front desk for the latest rates and promotions.",
    groups: [
      { name: "Every member gets", note: "All-inclusive, no hidden costs", rows: [["Premier fitness floor", "Included"], ["Salt water aquatics center", "Included"], ["Unlimited group fitness classes", "Included"], ["Free personal training evaluation", "Included"], ["Locker rooms with sauna, steam, towels", "Included"], ["Complimentary childcare", "Included"]] },
      { name: "Getting started", note: "Fitness orientation first", rows: [["Fitness orientation", "Included"], ["Functional movement screening", "Included"], ["Personalized fitness program", "Included"], ["Programming updates", "Every 6 weeks"]] },
      { name: "Family & guests", note: "Ask the front desk to set these up", rows: [["Add spouse or children (14 to 21)", "Yes"], ["Guest pass", "$15 / day"], ["Members aged 14 to 17", "Parent rules apply"], ["Free one-day pass", "With a tour"]] }
    ],
    fine: "Members age 14 and 15 must be accompanied by a member parent who stays on site; 16 and 17 year olds may enroll with a parent's signature. A guest may visit once a month and no more than three times a year, must be 18 or older, and needs a valid photo ID. Membership rates and current promotions are available from the center."
  },

  amenities: {
    eyebrow: "Also on site",
    title: "More than a workout.",
    items: [
      "Salt water lap pool", "Spa and therapy pools", "Swim lessons", "Parent & Me", "Family Swim Sundays", "Youth swim team",
      "Group fitness", "Pilates", "Virtual classes", "Personal training", "Childcare", "Sauna and steam room",
      "Towel service", "Unique Eats cafe", "Corporate wellness", "Movofit app"
    ]
  },

  quotes: {
    eyebrow: "From our members",
    title: "What members say.",
    items: [
      ["You have the best classes and such dedicated teachers! The facility is immaculate and very responsive to the needs of their members.", "Susan K."],
      ["Excellent facility with everything you need when it comes to fitness. Make sure you schedule your tour!", "Billy L."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll set up your tour and your free one-day pass.",
    formTitle: "Schedule a tour",
    interests: ["Tour + free day pass", "Membership rates", "Personal training", "Group fitness", "Swim lessons", "Childcare", "Corporate membership"],
    submit: "Send"
  },

  contact: {
    address: "1225 State Rd, Princeton, NJ 08540 (Princeton North Shopping Center)",
    phone: "(609) 683-7888",
    email: "princeton@fitnessandwellness.org",
    hours: ["Open 7 days a week", "Weekdays from 5:00am, weekends from 7:00am", "Call for today's closing time"]
  },

  chat: {
    tip: "Hi! Ask me about membership, classes, the pool, childcare…",
    greeting: "Hi! I'm the Princeton Fitness & Wellness assistant. Ask me about membership, the free day pass, classes, the pool, childcare or booking a tour.",
    suggestions: ["How do I join?", "Is there a free day pass?", "Is childcare included?", "What's included in membership?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to the front desk, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership", keys: ["membership", "join", "member", "sign up", "enroll", "what's included", "whats included", "included", "all-inclusive", "all inclusive"],
        a: "One all-inclusive membership covers the premier fitness floor, the salt water aquatics center, unlimited group fitness classes, a free personal training evaluation with programming updates every 6 weeks, locker rooms with sauna, steam room and towel service, and complimentary childcare. No hidden costs.",
        follow: "Is there a free day pass?" },
      { topic: "Pricing", weight: 3, keys: ["price", "cost", "how much", "rates", "monthly", "per month", "fee", "promotion", "deal", "special"],
        a: "The Center doesn't publish rates online. They ask that you contact the center directly for the latest deals and promotions. I can have the front desk reach out with current pricing. What's your name?",
        capture: true },
      { topic: "Free day pass", weight: 3, keys: ["day pass", "daypass", "free pass", "one day", "one-day", "try it", "trial", "risk-free", "risk free"],
        a: "Yes. Schedule a tour and you can enjoy a complimentary one-day pass to try the Center completely risk-free. Want me to set that up? What's your name?",
        capture: true },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "see the center", "show me around", "visit"],
        a: "We'd love to show you around! Tell us when works and the front desk will confirm your tour. What's your name?",
        capture: true },
      { topic: "Childcare", weight: 3, keys: ["childcare", "child care", "kids", "babysit", "daycare", "my child", "my children"],
        a: "Childcare is complimentary for members' children while you work out, with closed-circuit monitoring. Hours: Mon to Thu 8:30am to 1:00pm and 5:00pm to 8:00pm, Fri 8:30am to 1:00pm, Sat and Sun 8:00am to 1:00pm. Visits are limited to two hours, and hours can change based on usage." },
      { topic: "Aquatics", weight: 3, keys: ["pool", "swim", "swimming", "aquatics", "lap", "salt water", "spa", "lessons", "parent & me", "parent and me", "swim team", "family swim"],
        a: "The aquatics center has salt water-filtered lap, spa and therapy pools. There's Parent & Me for ages 6 months to 3 years, swim lessons for ages 3 to adult (private and semi-private packages available), a swim team for ages 6 to 18, and Family Swim on Sundays from 1:00pm to 3:00pm for children 13 and under." },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "group fitness", "zumba", "pilates", "yoga", "barre", "cycle", "spin", "boxing", "bodypump", "tai chi", "t'ai chi", "virtual"],
        a: "Unlimited group fitness is included with membership: Zumba, Pilates, barre, t'ai chi, yoga, BODYPUMP, cycle, boxing and more, with certified instructors and modifications for every level. There are virtual classes too." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "evaluation", "assessment", "one on one", "1 on 1", "programming"],
        a: "Membership includes a free personal training evaluation with programming updates every 6 weeks, and a certified trainer or exercise physiologist is available for an appointment during all operating hours. Want me to have someone reach out? What's your name?",
        capture: true },
      { topic: "Guests and family", weight: 3, keys: ["guest", "bring a friend", "family", "spouse", "teen", "teenager", "age", "14", "kid join"],
        a: "Members can add a spouse and children aged 14 to 21 to their account. Guests pay $15 for the day (18 or older, valid photo ID, a guest may visit once a month and up to three times a year). Children 14 and older can become members: 14 and 15 year olds need a member parent on site, and 16 and 17 year olds can enroll with a parent's signature." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "weekend", "sunday", "saturday"],
        a: "We're open seven days a week, weekdays from 5:00am and weekends from 7:00am. Closing times can vary, so call the front desk at (609) 683-7888 for today's hours." },
      { topic: "Cafe", weight: 3, keys: ["cafe", "café", "food", "eat", "unique eats", "smoothie", "lunch", "coffee"],
        a: "Unique Eats is the on-site cafe, serving grilled chicken sandwiches and wraps, fresh garden salads and homemade lemonades. It's open Mon to Fri from 7:00am and Saturday from 7:30am, and closed Sunday." },
      { topic: "Location", keys: ["where", "address", "location", "directions", "parking", "state road", "state rd"],
        a: "We're at 1225 State Rd in Princeton, NJ 08540, in the Princeton North Shopping Center. Call (609) 683-7888." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Dana Whitfield", "Website chat · Tour + free day pass", "Booked"], ["Priya Raman", "Website form · Membership rates", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Princeton Fitness & Wellness! {asked}\n\nThe easiest next step is a tour with a complimentary one-day pass. Just reply with a day and time that works and we'll have someone show you around.\n\nSee you soon,\nPrinceton Fitness & Wellness\n(609) 683-7888"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Your free one-day pass is waiting.”"],
      ["Day 3", "“Want to see the pool and the fitness floor? We'll set up a tour.”"],
      ["Day 7", "“We'd love to show you around, {first}. Want us to save you a time?”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured or used a day pass"], ["8", "new members"], ["21", "tours booked after hours"]],
    cta: {
      title: "Want this running at PFW?",
      text: "Right now the contact page lists “Monday – Thursday: 5:00am–10:00pm” and then, further down the same page, “5:00 AM–11:00 PM” for Monday to Friday, and rates sit behind “contact the center directly”. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
