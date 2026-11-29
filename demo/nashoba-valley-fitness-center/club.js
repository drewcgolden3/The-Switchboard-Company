/* Nashoba Valley Fitness Center, Inc., 83 Central Ave, Ayer MA. Locally run
   24/7 gym, open since May 5, 1985, about a mile from Devens. Manager Cindy L.
   Jeannotte, nvfc1@comcast.net, 978-772-3958.
   Every fact here comes from nashobavalleyfitness.com, checked 2026-11-28.
   Wix site behind a bot check (403 to curl): read it in the browser pane and
   fetch pages in-page. Full-size photos come from static.wixstatic.com/media/
   <id>~mv2.jpg. The logo is white on black, so the demo uses the wordmark.
   The site has an inquiry form (name, phone, email, message) and an online
   join form, but joining still needs a call back and an in-person visit.
   The home page says both "celebrating 40 years" and "39 years", and still
   shows a coronavirus notice. Not published: personal training prices,
   class schedule (no classes). Testimonials are their own, from the site.
   Don't add claims that aren't on their site. */
window.CLUB = {
  slug: "nashoba-valley-fitness-center",
  name: "Nashoba Valley Fitness Center",
  shortName: "NVFC",
  monogram: "NVFC",
  logo: null,
  contactPerson: "Cindy",
  website: "nashobavalleyfitness.com",

  colors: {
    ink: "#18262c",
    "ink-2": "#4d5d64",
    "ink-3": "#8b989d",
    paper: "#f7f8f7",
    soft: "#e8f1f3",
    line: "#dce4e6",
    accent: "#2c7d92",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Lato", body: "Lato", headingWeight: 800, headingTrack: "-0.01em", headingCase: "none" },

  nav: [["The gym", "#services"], ["Membership", "#pricing"], ["Reviews", "#quotes"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Ayer, MA · Since 1985",
    title: "Your gym, open 24/7.",
    sub: "A clean, friendly, locally run fitness center just outside Ayer Center, about a mile from Devens. $29.95 a month, no commitment, and the doors are open whenever you are.",
    image: "img/hero.jpg",
    alt: "The cardio floor at Nashoba Valley Fitness Center",
    position: "50% 75%",
    cta: "Ask about joining",
    secondary: ["See membership", "#pricing"],
    meta: "83 Central Avenue, Ayer · Close to Routes 2, 495, 2A, 110 & 119"
  },

  offer: null,

  services: {
    eyebrow: "Serving the Nashoba Valley since 1985",
    title: "Everything you need, nothing you don't.",
    sub: "Weight training and cardio for men and women of all ages and fitness levels, with a trained, professional staff to help you reach your goals.",
    items: [
      { title: "Open 24/7", text: "Download the app and use your key tag to get in any time, day or night. Staff are on hand Monday to Friday, 12–6pm.", meta: "Early birds welcome" },
      { title: "Cardio", text: "Life Fitness and Matrix treadmills, Lifecycles, Precor and Lifecycle ellipticals, Stair Masters and a Concept II rower, with TVs throughout.", meta: "TVs in the cardio area" },
      { title: "Strength", text: "York free weights, Life Fitness machines and cable equipment, with plenty of room to train.", meta: "Free weights & machines" },
      { title: "Personal training", text: "Certified male and female trainers who design programs around your goals and your schedule.", meta: "Ask our staff" }
    ],
    gallery: [
      ["img/weights.jpg", "The free weight area"],
      ["img/rower.jpg", "A member on the Concept II rower"],
      ["img/cable.jpg", "The cable and strength area"],
      ["img/lockers.jpg", "The renovated locker room"],
      ["img/outside.jpg", "Nashoba Valley Fitness Center on Central Avenue"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "About us",
    title: "Clean, friendly and run by good people.",
    paragraphs: [
      "Since our grand opening on May 5, 1985, Nashoba Valley Fitness Center has kept changing with the times. A big share of our business comes from repeat members and referrals, and we think that says it all.",
      "We've just renovated, with brand-new men's and women's locker rooms, touch-free faucets and hand dryers, and more. If you haven't been in for a while, stop by and see it."
    ],
    chips: ["Since 1985", "New locker rooms", "SilverSneakers accepted"],
    image: "img/signup.jpg",
    alt: "A new member signing up at the front desk"
  },

  pricing: {
    eyebrow: "Membership",
    title: "One simple membership.",
    sub: "No commitment: start and stop whenever you want.",
    groups: [
      { name: "Monthly membership", note: "Electronic funds transfer", rows: [["Per month", "$29.95"], ["One-time start-up fee", "$59"], ["Commitment", "None"], ["Access", "24/7"]] },
      { name: "Save with insurance", note: "Check with your provider", rows: [["SilverSneakers", "Accepted"], ["Tivity Health plans", "Accepted"], ["BCBS reimbursement", "Up to $150"]] }
    ],
    fine: "Most major health insurance providers reimburse most, if not all, of your annual dues. Join online, then stop in to pick up your key tag."
  },

  amenities: {
    eyebrow: "Equipment & amenities",
    title: "Built for weights and cardio.",
    items: [
      "24/7 member access", "Life Fitness & Matrix treadmills", "Lifecycles & ellipticals", "Stair Masters",
      "Concept II rower", "TVs in the cardio area", "York free weights", "Life Fitness machines",
      "Cable equipment", "New locker rooms", "Showers & saunas", "Certified personal trainers"
    ]
  },

  quotes: {
    eyebrow: "From our members",
    title: "Like family.",
    items: [
      ["Great gym, always clean and they made a lot of improvements over the past year. Also like that they are open 24/7 for us super early birds!", "Sharon P."],
      ["Very friendly atmosphere. Staff is always there when you need them. Clean. Love this gym.", "Donna W."],
      ["This is an awesome facility that fits the needs of people who are trying to get in shape or just keep active. It's run by good people.", "Jeff H."]
    ]
  },

  book: {
    eyebrow: "Get started",
    title: "Ask about joining.",
    sub: "Tell us a little about you and we'll get back to you with everything you need to start.",
    formTitle: "Ask about joining",
    interests: ["Monthly membership", "SilverSneakers / Tivity", "Insurance reimbursement", "Personal training", "A tour of the gym", "Rejoining"],
    submit: "Send"
  },

  contact: {
    address: "83 Central Avenue, Ayer, MA 01432",
    phone: "978-772-3958",
    email: "nvfc1@comcast.net",
    hours: ["Members: 24/7", "Staffed: Mon–Fri 12–6pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about NVFC: prices, 24/7 access, insurance…",
    greeting: "Hi! I'm the Nashoba Valley Fitness Center assistant. Ask me about membership, 24/7 access, insurance discounts, personal training, or anything else.",
    suggestions: ["How much is a membership?", "Do you take SilverSneakers?", "Are you really open 24/7?", "Do you have personal trainers?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Cindy get back to you directly.",
    done: "Got it, {first}! I've passed this to Cindy, and you'll have an email from us in a minute. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "fee", "contract", "commit", "sign up"],
        a: "Membership is $29.95 a month by EFT, plus a one-time $59 start-up fee. There's no commitment, so you can start and stop whenever you want.\n\nYou can start your application online, then stop in to finish up and pick up your key tag. Want us to get you set up?",
        follow: "Do you take SilverSneakers?" },
      { topic: "Insurance", weight: 2, keys: ["silver sneakers", "silversneakers", "tivity", "insurance", "reimburse", "bcbs", "blue cross", "health plan", "senior"],
        a: "Yes! We accept SilverSneakers and Tivity Health plans. Most major health insurers also reimburse most, if not all, of your annual dues, and BCBS members can get up to $150 back. Check with your provider for the details.\n\nWant us to help you get started? What's your name?",
        capture: true },
      { topic: "24/7 access", weight: 2, keys: ["24/7", "24 7", "24 hour", "24-hour", "all night", "key tag", " app", "access", "early", "midnight", "weekend", "night", "morning", "overnight", "4am", "5am", "6am", "10pm", "11pm"],
        a: "Yes, members can get in 24/7. You use our app and your key tag at the door. Our staff are on hand Monday to Friday, 12–6pm, if you need anything." },
      { topic: "Hours", keys: ["hour", "open", "close", "staff", "when"],
        a: "Members have 24/7 access with the app and a key tag. The gym is staffed Monday to Friday, 12–6pm." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "coach", "program", "one on one"],
        a: "We have certified male and female trainers who design personal training programs around your goals and schedule. I'll have Cindy send you the options. What's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "treadmill", "elliptical", "stair", "rower", "bike", "weights", "squat", "bench", "dumbbell", "machine", "cable", "cardio"],
        a: "Cardio: Life Fitness and Matrix treadmills, Lifecycles, Precor, Lifecycle and Matrix ellipticals, Stair Masters and a Concept II rower, with TVs in the cardio area.\n\nStrength: York free weights, Life Fitness machines and cable equipment." },
      { topic: "Locker rooms", weight: 2, keys: ["locker", "shower", "sauna", "changing"],
        a: "We've just renovated, with brand-new men's and women's locker rooms, lockers, showers and saunas." },
      { topic: "Classes", weight: 2, keys: ["class", "yoga", "spin", "zumba", "group"],
        a: "We're a weights and cardio gym, so we don't run group classes. For one-on-one help, our certified trainers can build you a program." },
      { topic: "Tour", weight: 2, keys: ["tour", "look around", "visit", "stop by", "come in", "see the gym"],
        a: "Of course! Stop by on a weekday between 12 and 6pm, when our staff are here, and take a look around, including the new locker rooms. Want us to expect you?" },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "devens", "ayer"],
        a: "We're at 83 Central Avenue in Ayer, just outside Ayer Center and about a mile from Devens. We're close to Routes 2, 495, 2A, 110 and 119." }
    ]
  },

  bts: {
    sampleTopic: "Insurance",
    recentLeads: [["Linda Carvalho", "Website chat · SilverSneakers", "Joined"], ["Mike Doherty", "Website form · Monthly membership", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Nashoba Valley Fitness Center! {asked}\n\nMembership is $29.95 a month with no commitment, and you get 24/7 access with our app and a key tag. Stop by any weekday from 12 to 6 to see the gym and our new locker rooms.\n\nSee you soon,\nCindy\nNashoba Valley Fitness Center\n978-772-3958"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's what's new since our renovation.”"],
      ["Day 3", "“Did you know most health insurers reimburse most of your dues? Here's how to check yours.”"],
      ["Day 7", "“Want to come see the gym? We're here weekdays 12–6, and members get in 24/7.”"]
    ],
    report: [["31", "new enquiries"], ["19", "answered outside staffed hours"], ["9", "new members"], ["$269", "in new monthly dues"]],
    cta: {
      title: "Want this running at NVFC?",
      text: "Your members can get in 24/7, but the front desk is staffed 30 hours a week (Monday to Friday, 12–6pm). Anyone who asks a question at 7am, in the evening or on a weekend waits for a reply. Switchboard answers every question in seconds, day or night, follows up automatically, and sends Cindy every lead.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
