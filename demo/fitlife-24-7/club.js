/* FitLife 24/7, 991 S Main St, Plantsville CT 06479 (Plantsville is a
   village of Southington). Single location. Local family-owned 24/7 gym.
   Phone (860) 378-6100, staff@fitlife24-7.com. Google profile: 4.6 (44
   reviews), "Open 24 hours"; owner replies to reviews are signed "Mike".
   Facts come from fitlife24-7.com (/, /page/about, /page/contact-us,
   /news/2026/04/guest-policy), the join page
   fitlife247.thememberspot.com/signup/fitlife-24-7 (prices, joiner and
   annual fees, membership details) and fitlife247.thememberspot.com/Classes
   (weekly class schedule; week of Dec 14 used as the typical week), checked
   2026-12-06. Prices are before CT sales tax.
   Staffed hours are published three ways: footer Mon-Fri 9am-8pm, Sat & Sun
   8:30-11:30am; contact page "Mon-Fri 9:00am to 7:00pm"; guest trial
   details Mon-Fri 8-11am and 2-7pm, Sat 8-11am. Demo uses the footer.
   Family plan: headline "$89.99 for up to 3 family members", details say
   "Minimum enrollment for this offer is 4 members" - demo avoids the count.
   Photos are their own, from /page/photo-gallery. Logo is theirs, recoloured
   (white to ink) so it reads on a light header. */
window.CLUB = {
  slug: "fitlife-24-7",
  name: "FitLife 24/7",
  shortName: "FitLife",
  monogram: "FL",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the FitLife team",
  website: "fitlife24-7.com",

  colors: {
    ink: "#17191c",
    "ink-2": "#4b5157",
    "ink-3": "#8a9096",
    paper: "#f6f8f8",
    soft: "#e3f2f1",
    line: "#d8e3e2",
    accent: "#0b7f7b",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Open Sans", headingWeight: 800, headingTrack: "-0.015em", headingCase: "none" },

  nav: [["The gym", "#services"], ["Classes", "#schedule"], ["Memberships", "#pricing"], ["Reviews", "#reviews"]],

  hero: {
    eyebrow: "Plantsville · Southington, CT · Open 24/7",
    title: "Work out when you want to.",
    sub: "A local, family-owned gym with 24/7 member access, a crisp, clean, spa-like space, Spinning, MX4 small group training and live classes. Voted the best gym in Southington seven years in a row.",
    image: "img/hero.jpg",
    alt: "Matrix treadmills and stairclimbers at FitLife 24/7",
    position: "50% 55%",
    cta: "Get a free trial day pass",
    secondary: ["See memberships", "#pricing"],
    meta: "991 S Main St, Plantsville · (860) 378-6100"
  },

  offer: {
    label: "Try us free",
    title: "A free trial day pass.",
    sub: "Get access to all member benefits for the day, classes included. Must be 18 or older; trial passes are used during staffed hours.",
    cta: "Claim my free day"
  },

  services: {
    eyebrow: "What we offer",
    title: "Your own private gym, on your schedule.",
    sub: "A hometown feeling rather than a big-box gym, with members of every age, experience level and goal.",
    items: [
      { title: "24/7 access", text: "Secured key-card entry any time, day or night, including weekends and holidays. Activate your card once during staffed hours.", meta: "24/7 / 365" },
      { title: "Spinning®", text: "Indoor group cycling led by Certified Spinning Instructors, early mornings, evenings and weekends.", meta: "Up to 10 riders" },
      { title: "MX4 small group training", text: "Best-in-class training tools and coached workouts for cardio, power, strength and endurance. Call or stop by for a free session.", meta: "Groups of 4" },
      { title: "Live group classes", text: "Yoga, Yoga Sculpt, Pilates, L1FT, FitLife Sculpt and SilverSneakers® classes, all included with membership.", meta: "Unlimited" }
    ],
    gallery: [
      ["img/spin.jpg", "The Spinning studio at FitLife 24/7"],
      ["img/weights.jpg", "Dumbbells and Hammer Strength bench"],
      ["img/functional.jpg", "Functional training area"],
      ["img/racks.jpg", "Squat racks and strength floor"],
      ["img/cardio.jpg", "Stairclimbers and cardio TVs"]
    ]
  },

  schedule: {
    eyebrow: "Group fitness",
    title: "A typical week of classes.",
    sub: "Unlimited group fitness classes are included with every membership. Reserve your spot online through the member portal; the live schedule changes week to week.",
    days: [
      { day: "Monday", classes: [["5:45am", "Spinning", "Beth"], ["6:45am", "FitLife Sculpt · Upper Body Burn", "Beth"], ["8:00am", "Spinning", "Sadie"], ["6:00pm", "MX4 Small Group Training", "Mike"]] },
      { day: "Tuesday", classes: [["6:00am", "Yoga Sculpt", "Ida"], ["9:00am", "MX4 Small Group Training", "Barbara"], ["9:30am", "MX4 Small Group Training", "Barbara"], ["11:00am", "SilverSneakers Classic", "Mike"], ["6:00pm", "Spinning", "Beth"], ["6:00pm", "L1FT", "Tina"]] },
      { day: "Wednesday", classes: [["5:45am", "Spinning", "Beth"], ["6:45am", "FitLife Sculpt · Booty & Burn", "Beth"], ["7:45am", "Spinning", "Sadie"], ["6:00pm", "MX4 Small Group Training", "Mike"], ["6:00pm", "Spinning", "Tina"]] },
      { day: "Thursday", classes: [["6:00am", "Pilates", "Ida"], ["9:00am", "MX4 Small Group Training", "Barbara"], ["9:30am", "MX4 Small Group Training", "Barbara"], ["11:00am", "SilverSneakers with L1FT", "Mike"], ["6:00pm", "Spinning", "Tina"], ["6:45pm", "Yoga", "Dawn"]] },
      { day: "Friday", classes: [["5:45am", "Spinning", "Beth"], ["6:00am", "Pilates", "Ida"], ["8:00am", "Spinning", "Sadie"], ["11:00am", "SilverSneakers Stability / Yoga", "Mike"]] },
      { day: "Saturday", classes: [["7:30am", "L1FT", "Tina"], ["8:30am", "Spinning", "Samantha"]] },
      { day: "Sunday", classes: [["9:00am", "Spinning", "Samantha"]] }
    ]
  },

  about: {
    eyebrow: "Family-owned in Plantsville",
    title: "A hometown gym, not a big box.",
    paragraphs: [
      "FitLife 24/7 is fully equipped for your own personal use, in a crisp, clean, spa-like environment free from distractions. Our members vary in age, experience, ability and goals, and that's the way we like it.",
      "We know working out when you want, anytime day or night, is non-negotiable. That's why every membership comes with 24/7 access: it's like having your own private gym, on your own time and on your schedule."
    ],
    chips: ["Best Gym in Southington 2019–2025", "Family-owned", "No contracts"],
    image: "img/sign.jpg",
    alt: "The FitLife 24/7 sign at 991 S Main St"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "No contracts. 24/7 access included.",
    sub: "Every membership includes 24-hour access, full use of all strength and cardio equipment, unlimited group fitness classes and 2 free guest passes a month. Just 30 days' notice to cancel.",
    groups: [
      { name: "Monthly", note: "Must be 18 or older", rows: [["Single", "$29.99/mo"], ["Couple", "$53.99/mo"], ["Family plan", "$89.99/mo"], ["Student (18–21)", "$24.99/mo"], ["Senior (60+)", "$20/mo"]] },
      { name: "Paid in full", note: "Pay once, no monthly bill", rows: [["Single · 6 months", "$179.97"], ["Single · 1 year", "$329.89"], ["Couple · 3 months", "$161.97"], ["Couple · 6 months", "$323.94"], ["Couple · 1 year", "$593.89"]] },
      { name: "Try it first", note: "18 or older", rows: [["Trial day pass", "Free"], ["10-day trial with 24/7 access", "$20"], ["MX4 small group", "Free first session"]] }
    ],
    fine: "Monthly plans have a one-time joiner fee (single $25, couple $40, family $60, student $20) and an annual fee (single $25, couple $50, family $75, student $20). Prices are before CT sales tax. We also accept SilverSneakers®, Prime®, Renew Active®, Silver & Fit® and Active & Fit®."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything you need, any hour.",
    items: [
      "Open 24/7, weekends & holidays", "Secured member access", "Treadmills & ellipticals", "Stairclimbers & bikes",
      "Cardio TVs", "Free weights & squat racks", "Functional training", "Spinning studio",
      "Private restrooms with showers", "Free Wi-Fi", "Onsite parking", "Certified personal trainers"
    ]
  },

  quotes: {
    eyebrow: "4.6 on Google",
    title: "What members say.",
    items: [
      ["Absolutely love this gym. Been a member for over two years now and have yet to have a negative experience. Truly a judgement free gym. Especially love the spin classes.", "Meg M."],
      ["My wife and I have been going to this gym for over a year now, and we love it. People who go here are nice. Regulars and staff often say hi to each other.", "Eban B."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come work out on us.",
    sub: "Tell us what you're interested in and we'll set up your free trial day and help you pick the right membership.",
    formTitle: "Get a free trial day pass",
    interests: ["Free trial day pass", "Single membership", "Couple / buddy membership", "Family plan", "Senior or SilverSneakers", "Spinning & classes", "MX4 small group", "Personal training"],
    submit: "Send"
  },

  contact: {
    address: "991 S Main St, Plantsville, CT 06479",
    phone: "(860) 378-6100",
    email: "staff@fitlife24-7.com",
    hours: ["Members: open 24/7, 365 days", "Staffed Mon–Fri 9am–8pm", "Staffed Sat & Sun 8:30–11:30am"]
  },

  chat: {
    tip: "Hi! Ask me anything about FitLife: prices, classes, 24/7 access…",
    greeting: "Hi! I'm the FitLife 24/7 assistant. Ask me about memberships, the free trial day, Spinning and classes, SilverSneakers, or how 24/7 access works.",
    suggestions: ["How much is a membership?", "Can I try it for free?", "Do you take SilverSneakers?", "How does 24/7 access work?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the FitLife team get back to you directly.",
    done: "Got it, {first}! I've passed this to the FitLife team, and you'll have an email from us in a minute. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "how much", "price", "cost", "monthly", "per month", "rates", "join", "sign up"],
        a: "A single membership is $29.99 a month, and it includes 24/7 access, all the strength and cardio equipment, unlimited group fitness classes and 2 free guest passes a month. No contracts, just 30 days' notice to cancel.\n\nThere's a $25 joiner fee and a $25 annual fee (plus tax). Prefer to pay up front? It's $179.97 for 6 months or $329.89 for a year.",
        follow: "Can I try it for free?" },
      { topic: "Free trial", weight: 3, keys: ["free", "trial", "try it", "try out", "try the gym", "day pass", "10 day"],
        a: "Yes! Our free trial day pass gets you access to all member benefits for the day, classes included. It's used during staffed hours, and you must be 18 or older.\n\nWant more time? A 10-day trial pass with 24/7 access is $20.\n\nI'll get your free day set up. What's your name?",
        capture: true },
      { topic: "Couple & family", weight: 3, keys: ["couple", "buddy", "with a friend", "family", "spouse", "my wife", "my husband", "partner", "household", "me and my", "two of us"],
        a: "We have special rates when you join with a friend: a couple membership is $53.99 a month ($40 joiner fee, $50 annual fee), and the family plan is $89.99 a month ($60 joiner fee, $75 annual fee). Every member must be 18 or older. Couples can also pay in full: $161.97 for 3 months, $323.94 for 6 months or $593.89 for a year." },
      { topic: "Senior & student rates", weight: 3, keys: ["senior", "60 or older", "older adult", "retired", "student", "college"],
        a: "Seniors 60 and over pay $20 a month, and college students aged 18–21 pay $24.99 a month. Both include 24/7 access and unlimited classes. We also accept SilverSneakers®, Prime®, Renew Active®, Silver & Fit® and Active & Fit®." },
      { topic: "Insurance fitness programs", weight: 3, keys: ["silversneakers", "silver sneakers", "renew active", "silver and fit", "active and fit", "insurance", "medicare", "prime "],
        a: "Yes, we accept SilverSneakers®, Prime®, Renew Active®, Silver & Fit® and Active & Fit®. SilverSneakers can be available at no cost, depending on your plan, and we run SilverSneakers classes Tuesday, Thursday and Friday at 11am.\n\nWant us to help you check your eligibility? What's your name?",
        capture: true },
      { topic: "24/7 access", weight: 3, keys: ["24 7", "24 hour", "all night", "late night", "overnight", "midnight", "middle of the night", "get in at", "2am", "3am", "4am", "key card", "keycard", "anytime", "any time", "holiday"],
        a: "Members get secured 24/7 access, 365 days a year, including weekends and holidays. To activate it, stop in once during staffed hours with a valid photo ID; we'll assign your key card and take a photo for your member profile." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "staffed", "front desk", "weekend"],
        a: "Members can get in 24/7. The front desk is staffed Monday–Friday 9am–8pm, and Saturday and Sunday 8:30–11:30am. Guests, trial passes and new-member sign-ups are handled during staffed hours." },
      { topic: "Spinning", weight: 3, keys: ["spin", "spinning", "spin class", "cycling", "bike class"],
        a: "Spinning is indoor group cycling led by a Certified Spinning Instructor, with up to 10 riders. Classes run Monday, Wednesday and Friday mornings at 5:45 and around 8am, Tuesday–Thursday evenings at 6pm, Saturday 8:30am and Sunday 9am. Reserve your bike online through the member portal." },
      { topic: "MX4 small group", weight: 3, keys: ["mx4", "small group", "group training"],
        a: "MX4 combines best-in-class training tools with coached workouts for cardio, power, strength and endurance, in groups of up to 4. Sessions run Monday and Wednesday at 6pm and Tuesday and Thursday at 9 and 9:30am. Your first session is free.\n\nWant me to save you a spot? What's your name?",
        capture: true },
      { topic: "Classes", weight: 2, keys: ["what classes", "group class", "fitness class", "class schedule", "classes do you", "yoga", "pilates", "l1ft", "sculpt"],
        a: "Unlimited group fitness classes are included with every membership: Spinning, MX4, Yoga, Yoga Sculpt, Pilates, L1FT, FitLife Sculpt and SilverSneakers. You reserve your spot online through the member portal." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach"],
        a: "We have certified personal trainers and instructors on staff. Training rates aren't listed online, so I'll have the team reach out about your goals. What's your name?",
        capture: true },
      { topic: "Guests & kids", weight: 2, keys: ["guest", "bring someone", "bring a friend", "children", "kids", "my son", "my daughter", "how old", "minimum age", "under 18", "childcare"],
        a: "Every member gets 2 complimentary guest passes a month for a friend, family member or co-worker (18+, staffed hours only, with a signed waiver and photo ID, and you stay with your guest). All members must be 18 or older, and we don't offer childcare." },
      { topic: "Cancel", weight: 2, keys: ["cancel", "contract", "commitment", "freeze"],
        a: "There are no contracts and no long-term commitment. We just ask for 30 days' notice to cancel." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "southington", "plantsville"],
        a: "We're at 991 S Main St in Plantsville (Southington), with onsite parking. Call us at (860) 378-6100 or email staff@fitlife24-7.com." }
    ]
  },

  bts: {
    sampleTopic: "Free trial",
    recentLeads: [["Dana Kowalski", "Website chat · SilverSneakers", "Booked"], ["Ryan Ferraro", "Website form · Couple membership", "Joined"]],
    reply: {
      subject: "Your free trial day, {first}",
      body: "Hi {first},\n\nThanks for your interest in FitLife 24/7! {asked}\n\nYour free trial day pass gives you access to all member benefits for the day, classes included. The front desk is staffed Mon–Fri 9am–8pm and Sat & Sun 8:30–11:30am. Just reply with a day that works and we'll have everything ready.\n\nSee you soon,\nFitLife 24/7\n(860) 378-6100"
    },
    followups: [
      ["Day 1", "“Ready for your free trial day, {first}? Classes are included.”"],
      ["Day 3", "“Here's this week's Spinning and MX4 schedule. Want us to save you a spot?”"],
      ["Day 7", "“$29.99 a month, 24/7 access, no contract. Want us to get you set up?”"]
    ],
    report: [["36", "new enquiries"], ["17", "used a free trial day"], ["9", "new members"], ["$270", "in new monthly dues"]],
    cta: {
      title: "Want this running at FitLife?",
      text: "Right now your staffed hours are published three ways: the site footer says Mon–Fri 9am–8pm, the contact page says assistance is available Mon–Fri 9am–7pm, and the trial pass details say 8–11am and 2–7pm. New members and guests can only come in during staffed hours, so that one answer matters. Switchboard gives every visitor one consistent answer in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
