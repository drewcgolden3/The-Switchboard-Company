/* D&D Fitness Factory, 40 East Main St, Ware MA 01082 (Historic Mill yard;
   Google lists it as 40 E Main St #15). (413) 967-6018. Family-owned co-ed
   gym, 11,300 sq ft, opened December 1, 2002. Owner Darryl Goudreau (named on
   the Contact page). No email address is published anywhere on the site; the
   Contact page has a form with a captcha.
   Facts come from danddfitnessfactory.com (home, /memberships/, /hours/,
   /classes/, /trainers/, /contact/, /about/aboutdirections/, /blog/) and the
   Google Business Profile ("D & D Fitness Factory Inc", 4.6, 51 reviews),
   checked 2026-11-30. No Facebook link on the site.
   Personal training prices are not published, so the demo doesn't give any.
   Classes: the Classes page says "ALL Aerobics Classes have been put on
   hold!", so schedule is null and the chat says so.
   Pitch angles: the Classes page still says all classes are on hold, and
   the newest blog posts (in the "Recent Posts" sidebar on every page) are
   the 2020 COVID closure / re-opening notices. Photos are their own, from the
   site's Gallery (facility) and the 2019 Lift for Life blog post (hero,
   team). Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "d-and-d-fitness-factory",
  name: "D&D Fitness Factory",
  shortName: "D&D",
  monogram: "D&D",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "Darryl",
  website: "danddfitnessfactory.com",

  colors: {
    ink: "#141210",
    "ink-2": "#4b4741",
    "ink-3": "#8b857c",
    paper: "#f8f6f2",
    soft: "#efe9e1",
    line: "#e0d9cf",
    accent: "#d9621a",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Roboto Slab", body: "Inter", headingWeight: 700, headingTrack: "0", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Trainers", "#about"], ["Memberships", "#pricing"], ["Reviews", "#quotes"]],

  hero: {
    eyebrow: "Ware, MA · Family owned since 2002",
    title: "Making a difference in your life.",
    sub: "An 11,300 sq ft co-ed gym in the Historic Mill yard of Ware, with over 6,000 lbs of weights, one of the largest free weight floors in the area, and a friendly, experienced staff.",
    image: "img/hero.jpg",
    alt: "A lifter on the bench press during Lift for Life at D&D Fitness Factory",
    position: "50% 60%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "40 East Main St, Ware · (413) 967-6018 · Open 7 days"
  },

  offer: {
    label: "Try it first",
    title: "Day passes are $10.",
    sub: "Come lift on one of the biggest free weight floors around. A week pass is $30, or grab a 10-day pass for $80.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "The Fitness Factory",
    title: "A gym dedicated to you.",
    sub: "The place to go when you want to escape the daily pressures and have time for yourself, mentally and physically.",
    items: [
      { title: "Free weights", text: "From boulder shoulders to monster quads: over 6,000 lbs of weights on one of the largest free weight floors in the area.", meta: "6,000+ lbs" },
      { title: "Cardio center", text: "Life Fitness treadmills, elliptical trainers, upright and recumbent Lifecycles, Stairmasters and Concept 2 rowers.", meta: "Life Fitness & Concept 2" },
      { title: "Circuit training", text: "The Quantum Q500 series targets twelve major muscle groups, built for everyone from first-timers to elite athletes.", meta: "12 muscle groups" },
      { title: "D&D Fitness Studio", text: "An 800 sq ft cool and colorful room that's great for stretching and zoning in on those abs.", meta: "800 sq ft" }
    ],
    gallery: [
      ["img/free-weights.jpg", "The free weight floor at D&D Fitness Factory"],
      ["img/cardio.jpg", "The cardio center on the hardwood floor upstairs"],
      ["img/dumbbells.jpg", "The dumbbell racks and orange mirrored wall"],
      ["img/floor.jpg", "Members training on the main floor"],
      ["img/mill.jpg", "The Fitness Factory in Ware's Historic Mill yard"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Our trainers",
    title: "A program built around you.",
    paragraphs: [
      "With state-of-the-art equipment and an experienced, friendly staff, we'll work with you to develop a program that meets your individual needs. Make an appointment to speak with one of our trainers: Darryl Goudreau, Joe Yurkunas or Miranda Lacoste.",
      "We're a family owned gym, and a community one too. Over the years the Fitness Factory has hosted Lift for Life and a 5K road race, with proceeds going to Integrated Cancer Services at Baystate Mary Lane."
    ],
    chips: ["Family owned", "Co-ed", "Opened 2002", "Lift for Life"],
    image: "img/team.jpg",
    alt: "The D&D Fitness Factory crew at Lift for Life"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Simple, honest pricing.",
    sub: "Pay in full, pay monthly, or just come in for the day. Seniors, military and students save.",
    groups: [
      { name: "Paid in full", note: "Seniors, military & students: 10% off 1-year", rows: [["1 year", "$400 ($400 renewal)"], ["3 months", "$165 ($135 student/senior)"], ["1 month", "$75 ($50 student/senior)"], ["Family", "First two $400 each, then $125/yr each"]] },
      { name: "Monthly (EFT)", note: "From checking or credit card", rows: [["Individual, 1-year minimum", "$0 down · $40/mo"], ["Individual, no minimum", "$59 down · $50/mo"], ["Family", "After the first 2 members, $10/mo each"]] },
      { name: "Passes", note: "No membership needed", rows: [["Day pass", "$10"], ["1 week pass", "$30"], ["10 day pass", "$80"]] }
    ],
    fine: "Family memberships must live in the same household. The 1-year EFT has a $120 early cancellation fee. No freezes except with medical documentation or for college (30 days left on contract needed); EFT memberships can't be frozen. You'll get a membership swipe card when you sign up."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything under one roof.",
    items: [
      "11,300 sq ft", "Open 7 days", "6,000+ lbs of weights", "Large free weight floor",
      "Life Fitness treadmills", "Ellipticals & Lifecycles", "Stairmasters", "Concept 2 rowers",
      "Quantum Q500 circuit", "800 sq ft fitness studio", "Personal trainers", "Day & week passes"
    ]
  },

  quotes: {
    eyebrow: "4.6 on Google · 51 reviews",
    title: "What members say.",
    items: [
      ["Great gym and equipment, friendly staff, and quality members. Owner does great keeping the gym in ship shape condition.", "Jared"],
      ["It's big enough to have everything you need and small enough to not get lost, the staff is very friendly and knowledgeable.", "Nelson R."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Take that first step.",
    sub: "Come in and sign up. That's it, it's that simple! Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Day or week pass", "Membership", "Family membership", "Student / senior / military", "Personal training"],
    submit: "Send"
  },

  contact: {
    address: "40 East Main St, Ware, MA 01082",
    phone: "(413) 967-6018",
    email: "",
    hours: ["Mon–Fri 5am–9pm", "Sat 8am–4pm", "Sun 8am–12pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about D&D: memberships, passes, hours…",
    greeting: "Hi! I'm the D&D Fitness Factory assistant. Ask me about memberships, day passes, hours, trainers or the equipment.",
    suggestions: ["How much is a membership?", "Do you have day passes?", "What are your hours?", "Do you have a student discount?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Darryl get back to you directly.",
    done: "Got it, {first}! I've passed this to Darryl, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "member", "join", "how much", "price", "cost", "monthly", "per month", "sign up", "rates"],
        a: "Paid in full, a year is $400, 3 months is $165 and 1 month is $75. Prefer monthly? It's $40/month with $0 down (1-year minimum), or $59 down and $50/month with no minimum.\n\nWant to try it first? Day passes are $10.",
        follow: "Do you have day passes?" },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "guest", "try it", "one day", "week pass", "10 day", "passing through", "visiting"],
        a: "Yes! A day pass is $10, a 1 week pass is $30, and a 10 day pass is $80. Just come in during open hours: Monday–Friday 5am–9pm, Saturday 8am–4pm, Sunday 8am–12pm." },
      { topic: "Discounts", weight: 3, keys: ["student", "senior", "military", "veteran", "discount", "college"],
        a: "Students and seniors pay $135 for 3 months or $50 for 1 month, paid in full. Seniors, military and students also get 10% off a 1-year paid-in-full membership ($400 regular)." },
      { topic: "Family membership", weight: 3, keys: ["family", "spouse", "wife", "husband", "household", "couple", "kids"],
        a: "Paid in full, the first two family members pay $400 each and every additional family member is $125 a year. On monthly EFT, the first person pays the initiation fee, everyone else just pays the monthly fee, and after the first 2 members it's only $10/month each. Everyone must live in the same household." },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "early", "late", "weekend", "sunday", "saturday", "holiday"],
        a: "We're open every day: Monday–Friday 5am–9pm, Saturday 8am–4pm and Sunday 8am–12pm. Holiday hours are posted on our website." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "coach", "one on one", "1 on 1", "program"],
        a: "Our trainers are Darryl Goudreau, Joe Yurkunas and Miranda Lacoste, and they'll work with you to build a program around your goals. Training is set up by appointment, so I'll have Darryl reach out. What's your name?",
        capture: true },
      { topic: "Classes", weight: 2, keys: ["class", "aerobics", "zumba", "spin", "yoga", "group fitness", "schedule"],
        a: "Our aerobics classes are on hold right now. The gym is open every day, though, and our 800 sq ft studio is great for stretching and core work. Want me to have Darryl let you know when classes are back? What's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "weights", "free weight", "dumbbell", "barbell", "rack", "bench", "treadmill", "elliptical", "cardio", "rower", "stairmaster", "machine", "circuit"],
        a: "We have over 6,000 lbs of weights and one of the largest free weight floors in the area, a cardio center with Life Fitness treadmills, ellipticals, upright and recumbent Lifecycles, Stairmasters and Concept 2 rowers, plus the Quantum Q500 circuit for twelve major muscle groups." },
      { topic: "Cancel or freeze", weight: 2, keys: ["cancel", "freeze", "pause", "hold my", "contract", "minimum"],
        a: "The $40/month EFT plan has a 1-year minimum and a $120 early cancellation fee; the $50/month plan has no minimum. We don't do freezes except with medical documentation or for college (30 days left on contract needed), and EFT memberships can't be frozen." },
      { topic: "Tour", weight: 2, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym"],
        a: "We'd love to show you around the Fitness Factory! Tell us when you'd like to come by and we'll make sure someone's ready for you. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "ware", "mill"],
        a: "We're at 40 East Main St in Ware, in the Historic Mill yard. Questions? Call us at (413) 967-6018." }
    ]
  },

  bts: {
    sampleTopic: "Day pass",
    recentLeads: [["Kyle Brennan", "Website chat · Day pass", "Visited"], ["Amanda Pelletier", "Website form · Family membership", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in D&D Fitness Factory! {asked}\n\nThe easiest way to start is a $10 day pass: come lift on one of the biggest free weight floors in the area. Memberships start at $40 a month.\n\nWe're open Mon–Fri 5am–9pm, Sat 8am–4pm and Sun 8am–12pm.\n\nSee you soon,\nDarryl\nD&D Fitness Factory\n(413) 967-6018"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? A $10 day pass is the easiest way to try us out.”"],
      ["Day 3", "“Over 6,000 lbs of weights and Life Fitness cardio. Come see the floor.”"],
      ["Day 7", "“$0 down, $40 a month. Want us to get you set up this week?”"]
    ],
    report: [["38", "new enquiries"], ["17", "came in for a visit"], ["9", "new members"], ["$360+", "in new monthly dues (9 × $40)"]],
    cta: {
      title: "Want this running at D&D?",
      text: "Right now, your Classes page still says all aerobics classes are on hold, and the newest posts in your site's sidebar are the 2020 COVID closure and re-opening notices, so a first-time visitor can't tell what's current. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
