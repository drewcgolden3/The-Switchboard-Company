/* NXT Level Fitness (Next Level Athletic Training Center), 970 Douglas Pike,
   Smithfield RI 02917. Moved from 12 Industrial Ln, Johnston in June 2026
   (landlord didn't renew; Johnston closed June 4, Smithfield opened June 8,
   "temporary location (approx. 18 months)", formerly Smithfield Fitness /
   401 Fitness). Member update signed "Rene & Stephanie" (FB/IG, May 5 2026).
   Coach Joe Pontes named in a Dec 2026 FB post. info@nxtlevelfitnessri.com.
   Phone (401) 383-2300 is on the Google profile and Facebook (both still
   show the Johnston address); the new site lists no phone.
   Facts come from nxtlevelfitnessri.com (Webador, 2026: home, /membership-
   options, /weekly-classes, /meet-the-team), the old nextlevelfitnessri.com
   (WordPress 2017; same prices/classes/hours as image cards, training copy),
   and the Facebook page "Next Level Athletic Training Center", checked
   2026-12-05. Prices and classes are image cards on both sites and match.
   Training/PT prices are not published.
   Pitch angles: Google profile still lists the Johnston address, links the
   old 2017 site and shows "Claim this business"; the new site's "JOIN NOW"
   button has no link and there's no phone or form. Photos: new Smithfield
   floor + spin room (FB, June 7 2026), NLATC wall sign (FB cover), Penn
   State signing (FB, Dec 2026). Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "next-level-fitness-ri",
  name: "NXT Level Fitness",
  shortName: "NXT Level",
  monogram: "NL",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "Rene & Stephanie",
  contactPlural: true,
  website: "nxtlevelfitnessri.com",
  chatSource: "NXT Level Fitness's own website and Facebook",

  colors: {
    ink: "#111111",
    "ink-2": "#474747",
    "ink-3": "#8a8a8a",
    paper: "#f7f7f5",
    soft: "#ecebe8",
    line: "#dcdbd7",
    accent: "#d0141c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Barlow Condensed", body: "Inter", headingWeight: 800, headingTrack: "0.005em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Classes", "#schedule"], ["Training", "#about"], ["Memberships", "#pricing"]],

  hero: {
    eyebrow: "Smithfield, RI · Next Level Athletic Training Center",
    title: "Home of Rhode Island's best athletes.",
    sub: "A hub for people who challenge themselves physically and mentally: open gym, group cycling, bootcamp and yoga, and individually designed training for beginners through competitive athletes.",
    image: "img/hero.jpg",
    alt: "The strength floor at NXT Level Fitness in Smithfield",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "970 Douglas Pike, Smithfield · Mon–Fri 5am–8pm"
  },

  offer: null,

  services: {
    eyebrow: "NXT Level Fitness",
    title: "Train hard. Stay focused. Get results.",
    sub: "Now at 970 Douglas Pike in Smithfield, with ample parking and locker rooms. The coaching, environment and culture you need to take your game to the next level.",
    items: [
      { title: "Open gym", text: "Strength and cardio equipment, free weights, racks, machines and functional training areas, open seven days a week.", meta: "Every membership" },
      { title: "Group classes", text: "Instructor-led group cycling, Tuesday bootcamp and Saturday yoga and spin, for all fitness levels.", meta: "Included in Level 1" },
      { title: "Individual training", text: "Programs individually designed around your needs, goals and fitness level, whether you've never worked out or you're preparing to compete.", meta: "Semi-private & 1:1" },
      { title: "Athlete development", text: "Performance training for Rhode Island athletes, with a semi-private training model focused on athlete development.", meta: "All sports" }
    ],
    gallery: [
      ["img/turf.jpg", "Racks, platforms and the turf area at NXT Level"],
      ["img/spin.jpg", "The group cycling room"],
      ["img/sign.jpg", "The Next Level Athlete Training Center sign"],
      ["img/signing.jpg", "Coach Joe Pontes with an athlete after his Penn State commitment"],
      ["img/hero.jpg", "The strength floor from above"]
    ]
  },

  schedule: {
    eyebrow: "Weekly classes",
    title: "Instructor-led, all fitness levels.",
    sub: "Cardio, strength, cycling, bootcamp and recovery-focused sessions to keep you active, motivated and accountable all week.",
    dayNote: "All group classes are included with a Level 1 membership.",
    days: [
      { day: "Monday", classes: [["9:45am", "Group Cycling", ""], ["5:00pm", "Group Cycling", ""]] },
      { day: "Tuesday", classes: [["5:45pm", "Bootcamp", ""]] },
      { day: "Wednesday", classes: [["5:30pm", "Group Cycling", ""]] },
      { day: "Thursday", classes: [["5:30pm", "Group Cycling", ""]] },
      { day: "Friday", classes: [["9:45am", "Group Cycling", ""]] },
      { day: "Saturday", classes: [["8:00am", "Yoga", ""], ["9:00am", "Group Spin", ""]] }
    ]
  },

  about: {
    eyebrow: "Training",
    title: "Built around your goals.",
    paragraphs: [
      "Every Next Level training program is individually designed. Coaches tailor a dynamic program to your needs, personal goals and fitness level, built on the five components of physical fitness: body composition, cardiovascular endurance, flexibility, muscular endurance and muscular strength.",
      "Beginners and advanced athletes train side by side. Whether you've never worked out before or you're preparing for competition, your trainer builds a plan for your short- and long-term goals and keeps you motivated along the way."
    ],
    chips: ["Beginners to athletes", "Semi-private training", "Athlete development"],
    image: "img/signing.jpg",
    alt: "Coach Joe Pontes with an athlete after his Penn State commitment"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Pick your level.",
    sub: "Every option includes open gym. Pay monthly by EFT or save by paying in full.",
    groups: [
      { name: "Level 1", note: "All group classes · no training package needed", rows: [["Monthly (EFT)", "$50/mo"], ["Paid in full", "$500/yr"]] },
      { name: "Level 2", note: "Open gym · individual training package required", rows: [["Monthly (EFT)", "$30/mo + training"], ["Paid in full", "$300/yr + training"]] },
      { name: "Level 3 & students", note: "Open gym · limited number available", rows: [["Level 3 monthly (EFT)", "$40/mo"], ["Level 3 paid in full", "$400/yr"], ["Student, 1 month", "$50"], ["Student, 3 months", "$125"]] }
    ],
    fine: "Level 3 and student memberships are limited. Senior discounts are available on Level 3. Individual training packages are priced separately."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything you need to level up.",
    items: [
      "Open 7 days", "Strength equipment", "Free weights", "Racks & platforms", "Turf area", "Cycling room",
      "Group classes", "Individual training", "Athlete development", "Locker rooms", "Ample parking", "Senior & student rates"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come train at the next level.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Level 1 membership", "Level 2 + individual training", "Level 3 membership", "Student membership", "Group classes", "Athlete development", "A tour of the gym"],
    submit: "Send"
  },

  contact: {
    address: "970 Douglas Pike, Smithfield, RI 02917",
    phone: "(401) 383-2300",
    email: "info@nxtlevelfitnessri.com",
    hours: ["Mon–Fri 5am–8pm", "Saturday 9am–3pm", "Sunday 9am–12pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about NXT Level: prices, classes, training…",
    greeting: "Hi! I'm the NXT Level Fitness assistant. Ask me about memberships, group classes, individual training, athlete development or our hours.",
    suggestions: ["How much is a membership?", "What classes do you have?", "Do you train athletes?", "Where are you now?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Rene & Stephanie get back to you directly.",
    done: "Got it, {first}! I've passed this to Rene & Stephanie, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "levels"],
        a: "We have three levels, all with open gym:\n• Level 1: $50/month EFT or $500/year paid in full, includes all group classes\n• Level 2: $30/month or $300/year, plus an individual training package\n• Level 3: $40/month or $400/year (limited number, senior discounts available)\n\nStudents can join for $50 a month or $125 for 3 months, paid in full.",
        follow: "What classes do you have?" },
      { topic: "Student membership", weight: 3, keys: ["student", "college", "high school", "school"],
        a: "Student memberships are $50 for a month or $125 for 3 months, paid in full, and include open gym. There's a limited number available." },
      { topic: "Senior discount", weight: 3, keys: ["senior", "older", "retired", "discount"],
        a: "Senior discounts are available on our Level 3 membership ($40/month EFT or $400/year paid in full, open gym). Spots are limited, so I'll have Rene & Stephanie confirm your rate. What's your name?",
        capture: true },
      { topic: "Group classes", weight: 2, keys: ["class", "classes", "schedule", "cycling", "spin", "bootcamp", "boot camp", "yoga"],
        a: "Our weekly classes:\n• Group Cycling: Mon 9:45am & 5pm, Wed & Thu 5:30pm, Fri 9:45am\n• Bootcamp: Tue 5:45pm\n• Yoga: Sat 8am, then Group Spin at 9am\n\nAll group classes are included with a Level 1 membership ($50/month)." },
      { topic: "Individual training", weight: 2, keys: ["personal train", "trainer", "training", "coach", "one on one", "1 on 1", "semi private", "program"],
        a: "Every Next Level training program is individually designed around your needs, goals and fitness level, whether you've never worked out before or you're preparing to compete. Level 2 members pair open gym ($30/month) with an individual training package.\n\nI'll have Rene & Stephanie reach out to set things up. What's your name?",
        capture: true },
      { topic: "Athlete development", weight: 3, keys: ["athlete", "sport", "football", "basketball", "baseball", "lacrosse", "hockey", "volleyball", "soccer", "speed", "recruit", "college ball"],
        a: "Athlete development is at the heart of what we do: Next Level has been home to some of Rhode Island's best athletes, and we recently celebrated one of ours signing with Penn State Football. Training is semi-private and individually designed for your sport and goals.\n\nI'll have a coach reach out. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "weekend", "early", "late"],
        a: "We're open Monday to Friday 5am–8pm, Saturday 9am–3pm and Sunday 9am–12pm." },
      { topic: "New location", weight: 3, keys: ["where", "address", "location", "smithfield", "johnston", "industrial", "douglas", "moved", "parking", "directions"],
        a: "We've moved! We're now at 970 Douglas Pike in Smithfield (the former Smithfield Fitness / 401 Fitness building), about 10 minutes north of our old Industrial Lane spot in Johnston. There's ample parking and locker rooms." },
      { topic: "Checking in", weight: 2, keys: ["check in", "scan in", "scan card", "sign in", "front desk"],
        a: "Open gym members scan in with their card, and training clients sign in at the front desk. Please keep your scan card handy and your info up to date in our system." },
      { topic: "Tour", weight: 2, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "visit"],
        a: "We'd love to show you the new space! Tell us when you'd like to come by and we'll have someone ready to walk you through it. What's your name?",
        capture: true },
      { topic: "Locker rooms", weight: 2, keys: ["locker", "shower", "changing", "bathroom"],
        a: "Yes, the Smithfield facility has very nice locker rooms." }
    ]
  },

  bts: {
    sampleTopic: "Athlete development",
    recentLeads: [["Tyler Brennan", "Website chat · Athlete development", "Booked"], ["Megan Costa", "Website form · Level 1 membership", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in NXT Level Fitness! {asked}\n\nWe're at 970 Douglas Pike in Smithfield, open Mon–Fri 5am–8pm, Sat 9am–3pm and Sun 9am–12pm. Memberships start at $30 a month, and Level 1 ($50/month) includes every group class. Reply with a time that works and we'll show you around.\n\nSee you at the next level,\nNXT Level Fitness\ninfo@nxtlevelfitnessri.com"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Want to see the new Smithfield space? We'll give you a quick tour.”"],
      ["Day 7", "“Level 1 is $50 a month with every group class included. Want us to get you set up?”"]
    ],
    report: [["34", "new enquiries"], ["15", "toured or tried a class"], ["8", "new members"], ["$400", "in new monthly dues"]],
    cta: {
      title: "Want this running at NXT Level?",
      text: "Right now your Google profile still lists 12 Industrial Ln in Johnston and links to the 2017 website, and Google Maps shows it as unclaimed (“Claim this business”). On the new site, the “JOIN NOW” button on the membership page doesn't go anywhere, and there's no phone number or form, just an email. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
