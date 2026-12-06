/* Just Performance Fitness (JPF), 521 Davis Road, Danielson CT 06239
   (Danielson is a village in the town of Killingly; Google lists it as
   "Gym in Killingly"). Single location. 12,000 sq ft gym with six training
   areas. Owner & head trainer Josh Pratt (UConn, NSCA CSCS). Personal
   trainers: Rob Wagner, Danielle Vanase, Eileen Coyne. Class coaches: Josh,
   Jordan, Liz, Beth. info@justperformancefitness.com, 860-412-9047.
   Facts come from justperformancefitness.com (Wix: /about, /memberships,
   /group-classes, /personal-training, /staff, /gym-policies) and the Google
   Business Profile (4.9, 84 reviews), checked 2026-12-05.
   Photos are the club's own pro shoot from the home-page slideshow; logo is
   the JPF logo from the site header.
   Pitch angles: /gym-policies still says "We have suspended all trials and
   day passes until further notice" under a COVID-19 note, while /about says
   "DAY PASSES ARE AVAILABLE ON SUNDAYS FOR $15"; personal training page asks
   new clients to "Call or stop in today" to set up a first appointment.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "just-performance-fitness",
  name: "Just Performance Fitness",
  shortName: "JPF",
  monogram: "JPF",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "Josh",
  website: "justperformancefitness.com",

  colors: {
    ink: "#111111",
    "ink-2": "#4a4a4a",
    "ink-3": "#8c8c8c",
    paper: "#f6f5f3",
    soft: "#ecebe8",
    line: "#dddbd6",
    accent: "#d0202a",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Classes", "#schedule"], ["Memberships", "#pricing"], ["Reviews", "#reviews"]],

  hero: {
    eyebrow: "Danielson, CT · 4.9 on Google (84 reviews)",
    title: "Champions are made, not born.",
    sub: "A 12,000 sq ft, all-inclusive gym with six areas of fitness under one roof, from powerlifting and strongman to group classes and personal training.",
    image: "img/hero.jpg",
    alt: "Red plate-loaded machines along the turf lane at Just Performance Fitness",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "521 Davis Road, Danielson · Mon–Fri 5am–8pm · Sat & Sun 8am–4pm"
  },

  offer: {
    label: "Try it on a Sunday",
    title: "Sunday day passes, $15.",
    sub: "Day passes are offered on Sundays only. In town for longer? A week pass is $30 for 7 consecutive days.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Six areas of fitness, one gym",
    title: "Built for every kind of training.",
    sub: "From your first workout to your next meet, there's a room set up for it.",
    items: [
      { title: "The gym floor", text: "A full line of cardio, Life Fitness machines and a dumbbell rack, plus a fully stocked Supplement & Pro Shop.", meta: "Cardio & machines" },
      { title: "Powerlifting Room", text: "EliteFTS Mono Lift and Competition Bench, a Rogue Belt Squat, 8 squat rack stations, a deadlift platform and specialty bars.", meta: "8 rack stations" },
      { title: "Strength & Conditioning", text: "A fully outfitted room with individual squat stations, rowers and air bikes, home to our group classes.", meta: "Classes & open use" },
      { title: "Strongman & Sport", text: "A mini gym setup with turf, sleds, kegs, atlas stones, logs, circus dumbbells and heavy bags.", meta: "Turf & implements" }
    ],
    gallery: [
      ["img/conditioning.jpg", "The Strength & Conditioning Room"],
      ["img/platform.jpg", "A power rack and platform under the American flag"],
      ["img/strongman.jpg", "Strongman implements: logs, kegs and heavy bags"],
      ["img/gymfloor.jpg", "Life Fitness machines on the main gym floor"],
      ["img/proshop.jpg", "The front desk and Pro Shop"]
    ]
  },

  schedule: {
    eyebrow: "Group classes",
    title: "One hour. Every minute working.",
    sub: "Strength & Conditioning starts with strength and ends with HIIT conditioning. Bootcamp Saturdays is a full-body circuit with kettlebells, wall balls, rowers and bikes. Every class includes a warm-up, movement review, workout and time to stretch.",
    dayNote: "All class memberships include access to the full gym 7 days a week.",
    days: [
      { day: "Monday", classes: [["5:15am", "Strength & Conditioning", ""], ["6:15am", "Strength & Conditioning", ""], ["7:15am", "Strength & Conditioning", ""], ["9:00am", "Strength & Conditioning", ""], ["4:00pm", "Strength & Conditioning", ""], ["5:00pm", "Strength & Conditioning", ""]] },
      { day: "Wednesday", classes: [["5:15am", "Strength & Conditioning", ""], ["6:15am", "Strength & Conditioning", ""], ["7:15am", "Strength & Conditioning", ""], ["9:00am", "Strength & Conditioning", ""], ["4:00pm", "Strength & Conditioning", ""], ["5:00pm", "Strength & Conditioning", ""]] },
      { day: "Friday", classes: [["5:15am", "Strength & Conditioning", ""], ["6:15am", "Strength & Conditioning", ""], ["9:00am", "Strength & Conditioning", ""], ["4:00pm", "Strength & Conditioning", ""], ["5:00pm", "Strength & Conditioning", ""]] },
      { day: "Saturday", classes: [["8:15am", "Bootcamp", ""]] }
    ]
  },

  about: {
    eyebrow: "Owner & head trainer",
    title: "Josh Pratt and the JPF team.",
    paragraphs: [
      "Josh Pratt is a UConn graduate in Strength & Conditioning who holds his NSCA CSCS, TSAC-F, NASM CES and Specialist in Fitness Nutrition. With 17 years of experience training everyone from general fitness clients and athletes to pre- and post-rehab, his style is built around performance and longevity while reducing the risk of injury.",
      "Our personal trainers, Rob, Danielle and Eileen, each specialize in different areas, from corrective exercise and youth athletes to nutrition, powerlifting and pre- and postnatal training, so we can match you with the right trainer for your goals."
    ],
    chips: ["NSCA CSCS", "17 years coaching", "Beginners to athletes"],
    image: "img/racks.jpg",
    alt: "Squat racks in front of the JPF logo"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "No annual fees.",
    sub: "Gym, classes or both. All class memberships include access to the full gym 7 days a week.",
    groups: [
      { name: "Gym membership", note: "Full gym access", rows: [["One-year EFT contract", "$39.99/mo"], ["3 months paid in full", "$149.99"], ["1 year paid in full", "$429.99"], ["Single-use day pass (Sundays)", "$15"], ["Week pass (7 consecutive days)", "$30"]] },
      { name: "Class membership", note: "Includes the full gym", rows: [["Unlimited classes, 6-month EFT", "$84.99/mo"], ["Unlimited classes, month to month", "$95/mo"]] },
      { name: "Punch cards", note: "10 visits", rows: [["Members Card (10 classes, with active membership)", "$84.99"], ["Combo Card (any 10 classes or gym sessions)", "$99.99"]] }
    ],
    fine: "Ask about our Law Enforcement, Student & Senior discounts, and our Family Plan. In town for work and need a limited-time membership? Give us a call."
  },

  amenities: {
    eyebrow: "Inside JPF",
    title: "Everything under one roof.",
    items: [
      "12,000 sq ft", "Powerlifting Room", "EliteFTS Mono Lift", "Rogue Belt Squat",
      "8 squat rack stations", "Deadlift platform", "Specialty bars", "Strength & Conditioning Room",
      "Strongman & turf area", "Life Fitness machines", "Supplement & Pro Shop", "Front & back lot parking"
    ]
  },

  quotes: {
    eyebrow: "4.9 on Google · 84 reviews",
    title: "What members say.",
    items: [
      ["As a beginner looking to get into weightlifting and new to machines/overall exercises, JPF hits the mark in every aspect of a quality gym. The atmosphere is very welcoming and comfortable.", "Lauren V."],
      ["The gym features top-notch equipment and is impeccably clean, but what sets it apart is the incredibly friendly and supportive community, both employees and members alike.", "Brett"],
      ["This is by far the best gym I have ever had the privilege of going to!", "Tristan E."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us how you want to train and we'll get right back to you, or set you up with the right trainer.",
    formTitle: "Plan your first visit",
    interests: ["Gym membership", "Group classes", "Personal training", "Sunday day pass", "Week pass", "A tour of the gym"],
    submit: "Send"
  },

  contact: {
    address: "521 Davis Road, Danielson, CT 06239",
    phone: "860-412-9047",
    email: "info@justperformancefitness.com",
    hours: ["Mon–Fri 5am–8pm", "Sat & Sun 8am–4pm", "Holiday hours posted on Facebook"]
  },

  chat: {
    tip: "Hi! Ask me anything about JPF: prices, classes, day passes…",
    greeting: "Hi! I'm the Just Performance Fitness assistant. Ask me about memberships, group classes, personal training, day passes or the gym itself.",
    suggestions: ["How much is a membership?", "Can I get a day pass?", "What classes do you have?", "I'd like a personal trainer"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Josh get back to you directly.",
    done: "Got it, {first}! I've passed this to Josh, and you'll have an email from us in a minute. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["how much", "price", "cost", "membership", "join", "monthly", "per month", "sign up", "$"],
        a: "Gym memberships are $39.99/month on a one-year EFT contract, $149.99 for 3 months paid in full, or $429.99 for a year paid in full. There are no annual fees.\n\nWant to try it first? Day passes are $15 on Sundays.",
        follow: "Can I get a day pass?" },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "guest", "try it", "one day", "week pass", "visiting", "in town"],
        a: "Day passes are $15 and offered on Sundays only. If you're around for longer, a week pass is $30 for 7 consecutive days. In town for work and need a limited-time membership? Give us a call at 860-412-9047." },
      { topic: "Group classes", weight: 2, keys: ["class", "bootcamp", "boot camp", "strength and conditioning", "conditioning", "hiit", "schedule"],
        a: "Strength & Conditioning runs Monday, Wednesday and Friday at 5:15am, 6:15am, 9am, 4pm and 5pm, plus 7:15am on Mon/Wed. Bootcamp is Saturdays at 8:15am. Every class is an hour: warm-up, movement review, workout and stretch.",
        follow: "How much are classes?" },
      { topic: "Class pricing", weight: 3, keys: ["class membership", "how much are classes", "unlimited", "punch card", "combo card", "members card", "10 classes"],
        a: "Unlimited classes are $84.99/month on a 6-month EFT contract, or $95/month month to month, and include the full gym 7 days a week. There's also a Members Card (10 classes for $84.99 with an active membership) and a Combo Card (any 10 classes or gym sessions for $99.99)." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach", "rehab", "injur", "corrective", "lose weight", "weight loss", "athlete"],
        a: "Our trainers work with beginners, post-rehab and pain management, athletes and sport-specific training, and weight management. Each one specializes in different areas, so we'll match you with the best fit.\n\nI'll have Josh reach out to set up your first appointment. What's your name?",
        capture: true },
      { topic: "Trainers", weight: 3, keys: ["josh", "pratt", "owner", "danielle", "eileen", "rob ", "wagner", "who are", "certif", "qualif"],
        a: "Owner and head trainer Josh Pratt is a UConn Strength & Conditioning grad (NSCA CSCS, TSAC-F, NASM CES) with 17 years of experience. Our personal trainers are Rob Wagner (NASM CPT, youth and high school athletes), Danielle Vanase (NASM CPT and nutrition coach) and Eileen Coyne (NSCA CSCS, USPA powerlifting coach, pre and postnatal coach)." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "powerlifting", "rack", "platform", "deadlift", "squat", "bench", "mono lift", "belt squat", "strongman", "atlas", "sled", "turf", "bars"],
        a: "Our Powerlifting Room has an EliteFTS Mono Lift and Competition Bench, a Rogue Belt Squat, 8 squat rack stations, a deadlift platform, and bars including a Texas Power Bar, Axle, Trap, Football and Safety Squat Bar. The Strongman & Sport area has turf, sleds, kegs, atlas stones, logs and circus dumbbells." },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "early", "late", "weekend", "holiday"],
        a: "We're open Monday–Friday 5am–8pm, and Saturday & Sunday 8am–4pm. Holiday hours are posted on our Facebook page." },
      { topic: "Discounts", weight: 3, keys: ["discount", "student", "senior", "police", "law enforcement", "family", "military"],
        a: "We offer Law Enforcement, Student and Senior discounts, plus a Family Plan. I'll have Josh send you the details. What's your name?",
        capture: true },
      { topic: "Teens", weight: 3, keys: ["teen", "my son", "my daughter", "my kid", "years old", "minor", "under 18", "high school"],
        a: "Members 16–17 can work out on their own with a parent-signed contract, and 13–15 year olds can join with a parent-signed contract but must train with a parent or trainer. Contracts for minors are signed by a parent in person at the gym, and members 17 and under finish their workout before 6:30pm on weekdays." },
      { topic: "Tour", weight: 2, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym"],
        a: "We'd love to show you around! Tell us when you'd like to come by and we'll set up a tour. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "danielson", "killingly", "davis"],
        a: "We're at 521 Davis Road in Danielson, CT. There's parking in front of the gym and in the back lot, with a separate back entrance. Call us at 860-412-9047." }
    ]
  },

  bts: {
    sampleTopic: "Personal training",
    recentLeads: [["Megan Callahan", "Website chat · Sunday day pass", "Visited"], ["Kevin Rourke", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Just Performance Fitness! {asked}\n\nGym memberships start at $39.99/month with no annual fees, and you're welcome to try us on a Sunday with a $15 day pass. We're open Mon–Fri 5am–8pm and weekends 8am–4pm.\n\nSee you at the gym,\nJosh\nJust Performance Fitness\n860-412-9047"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Come try us this Sunday with a $15 day pass.”"],
      ["Day 3", "“Want to see the Powerlifting Room and Strongman area first? We'll give you a tour.”"],
      ["Day 7", "“$39.99 a month, no annual fees, six areas of fitness. Want us to get you set up?”"]
    ],
    report: [["38", "new enquiries"], ["16", "toured or bought a day pass"], ["9", "new members"], ["$360", "in new monthly dues"]],
    cta: {
      title: "Want this running at JPF?",
      text: "Right now, your gym policies page still says “We have suspended all trials and day passes until further notice” under a COVID-19 note, while your About page offers $15 Sunday day passes, and new personal training clients are asked to call or stop in to get started. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
