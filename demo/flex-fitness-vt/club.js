/* Flex Fitness, 5 The Square, Bellows Falls, VT 05101. 24/7 member gym plus a
   group fitness studio across the street (spin, yoga, Zumba, kickboxing, core).
   Owner Amy Schaefer. Office (802) 463-4988, flexfitvt@gmail.com (plain text on
   /contact.html, no mailto link). Facts come only from flexfitvt.com:
   /, /about.html (Memberships), /contact.html, /page04.html (Group Fitness),
   /Personal-Training.html, /About-Us.html, /Shred-Hall-Of-Fame.html,
   checked 2026-12-08. Photos and the logo colours are the club's own.
   Pitch angles: contact.html "Other times can be done by appointment. Please
   text Amy to schedule." (staffed hours are three short blocks a week);
   page04.html says both "ALL CLASSES NEED RESERVATIONS" and "Reservations are
   encouraged but not required." Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "flex-fitness-vt",
  name: "Flex Fitness",
  shortName: "Flex",
  monogram: "FF",
  logo: null,
  contactPerson: "Amy",
  website: "flexfitvt.com",

  colors: {
    ink: "#101514",
    "ink-2": "#434b49",
    "ink-3": "#848d8b",
    paper: "#f6f7f5",
    soft: "#ebeeec",
    line: "#dbe0dd",
    accent: "#10b79a",
    "accent-ink": "#06100e"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 800, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Group fitness", "#schedule"], ["Memberships", "#pricing"], ["Team", "#about"]],

  hero: {
    eyebrow: "Bellows Falls, VT · Your time, your gym, 24/7",
    title: "Not just another gym.",
    sub: "Friends, family and community on The Square, with a 24/7 gym, daily group fitness and NASM certified trainers. Come join the gym where everyone belongs.",
    image: "img/hero.jpg",
    alt: "A Flex Fitness group fitness crew at the studio",
    position: "50% 40%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "5 The Square, Bellows Falls · (802) 463-4988"
  },

  offer: {
    label: "Try it first",
    title: "Day pass $10. Week pass $30.",
    sub: "Day passes are available during staffed hours. Other times can be arranged by appointment.",
    cta: "Ask about a pass"
  },

  services: {
    eyebrow: "Flex Fitness",
    title: "A gym with a real community.",
    sub: "Members get the gym 24 hours a day. Group fitness runs daily in the studio across the street, and personal training is offered by NASM certified trainers.",
    items: [
      { title: "24/7 gym", text: "Cardio, free weights and strength equipment, open to members around the clock. Don't work around our schedule.", meta: "Single from $43 / month" },
      { title: "Group fitness", text: "Spin, yoga, Zumba, kickboxing, core and more, taught by certified instructors in the studio across the street.", meta: "$5 / class for members" },
      { title: "Personal training", text: "Individual programs from NASM certified trainers Amy S. and Amy R., with weekend, early morning, mid-day and evening sessions.", meta: "Text or call" },
      { title: "Shred challenges", text: "A whole-person transformation challenge held 3 to 4 times a year, about trying new things and finding people with the same goals.", meta: "Several a year" }
    ],
    gallery: [
      ["img/hero.jpg", "A Flex Fitness group fitness crew"],
      ["img/dumbbells.jpg", "Dumbbell racks on the Flex gym floor"],
      ["img/treadmills.jpg", "Treadmills under the Flex Fitness sign"],
      ["img/group.jpg", "Members in a group fitness session"],
      ["img/stairmaster.jpg", "The stair climber at Flex Fitness"]
    ]
  },

  schedule: {
    eyebrow: "Group fitness",
    title: "Classes every day of the week.",
    sub: "Held in the studio across the street: use the double doors between the hardware store and Edward Jones and go to the third level.",
    days: [
      { day: "Sunday", classes: [["8:00am", "Yoga", "Janelle"], ["9:30am", "Spin", "Amy R."], ["10:30am", "Zumba", "Pauline"]] },
      { day: "Monday", classes: [["10:30am", "Mommy and Me", "Amber"], ["4:10pm", "Cardio, Core & More", "Holly"], ["5:30pm", "Spin", "Lexi"], ["6:30pm", "Core", "Lexi"]] },
      { day: "Tuesday", classes: [["7:30am", "Spin", "John"], ["4:15pm", "Zumba", "Pauline"], ["5:30pm", "Kickboxing", "Amber"]] },
      { day: "Wednesday", classes: [["5:30am", "Spin", "John"], ["4:10pm", "Cardio, Core & More", "Holly"], ["5:30pm", "Spin", "Amy R."], ["6:30pm", "Solid Core", "Amy R."]] },
      { day: "Thursday", classes: [["7:30am", "Spin", "John"], ["5:00pm", "Yoga", "Janelle"]] },
      { day: "Friday", classes: [["5:30pm", "Spin", "Amy S."], ["6:30pm", "Solid Core", "Amy S."]] },
      { day: "Saturday", classes: [["8:15am", "Cardio, Core & More", "Holly"]] }
    ]
  },

  about: {
    eyebrow: "Meet the team",
    title: "Friends, family and community.",
    paragraphs: [
      "Amy Schaefer owns Flex Fitness. Amy is a NASM Certified Personal Trainer, Nutrition Coach, Corrective Exercise Specialist, Women's Fitness Specialist and Wellness Coach, and a certified spinning instructor. She works at the gym full time as a trainer and instructor.",
      "Amy Rounds is also a NASM Certified Personal Trainer, with several of the same certifications. Instructors Amber, Lexi and others lead kickboxing, spin, core, yoga and Zumba, and everyone is welcome no matter their ability."
    ],
    chips: ["NASM certified trainers", "Spinning instructors", "Everyone welcome"],
    image: "img/studio.jpg",
    alt: "A Flex Fitness group in the studio"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Simple pricing, 24/7 access.",
    sub: "Prices include all taxes. Members have access to the gym 24 hours per day.",
    groups: [
      { name: "Membership", note: "Sign-up fees apply to each individual", rows: [["Single (16+) / month", "$43"], ["Six months", "$215"], ["Each additional family member / month", "$27"], ["Enrollment", "$30"], ["Swipe card", "$10"]] },
      { name: "Passes & extras", note: "Day pass during staffed hours only", rows: [["Day pass", "$10"], ["Week pass", "$30"], ["Tanning, unlimited (18+) / month", "$35"]] },
      { name: "Group fitness", note: "Separate from gym membership", rows: [["Member, per class", "$5"], ["Member, 12 class package", "$55"], ["Non-member, per class", "$10"], ["Non-member, 12 class package", "$80"]] }
    ],
    fine: "The six-month price includes one free month. A week pass is $10 extra if a swipe card is needed. Family members must live within the household and you must show proof of cohabitation. Members must be 16 or older to come in alone; 14 and 15 year olds can come in with a parent."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything in one place.",
    items: [
      "Open 24/7 for members", "Cardio equipment", "Free weights", "Stair climber", "Treadmills", "Group fitness studio",
      "Spin classes", "Personal training", "Nutrition coaching", "Tanning", "Shred challenges", "Family memberships"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and Amy will get back to you.",
    formTitle: "Plan your first visit",
    interests: ["Day pass", "Week pass", "Membership", "Group fitness", "Personal training", "Family membership"],
    submit: "Send"
  },

  contact: {
    address: "5 The Square, Bellows Falls, VT 05101",
    phone: "(802) 463-4988",
    email: "flexfitvt@gmail.com",
    hours: ["Members: open 24/7", "Staffed: Mon 2:30 to 4:00pm, Tue 8 to 9:30am, Fri 2:30 to 4:00pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Flex: prices, classes, hours…",
    greeting: "Hi! I'm the Flex Fitness assistant. Ask me about memberships, passes, group fitness classes, personal training or hours.",
    suggestions: ["How much is a membership?", "What classes do you have?", "Can I get a day pass?", "When is the gym staffed?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Amy get back to you directly.",
    done: "Got it, {first}! I've passed this to Amy, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates"],
        a: "A single membership (16+) is $43 a month, or $215 for six months with one free month included. Sign-up costs are a $30 enrollment fee and a $10 swipe card, which is what gets you into the gym 24 hours a day. Prices include all taxes.\n\nWant to try it first? A day pass is $10.",
        follow: "Can I get a day pass?" },
      { topic: "Day and week pass", weight: 3, keys: ["day pass", "daypass", "week pass", "drop in", "drop-in", "one day", "visiting", "guest", "try it", "trial"],
        a: "A day pass is $10 and is only available during staffed hours. A week pass is $30, plus $10 extra if you need a swipe card." },
      { topic: "Staffed hours", weight: 3, keys: ["staffed", "office hours", "front desk", "who is there", "someone there", "appointment", "stop in", "stop by"],
        a: "The gym is staffed Monday 2:30 to 4:00pm, Tuesday 8 to 9:30am and Friday 2:30 to 4:00pm. Other times can be done by appointment, so text Amy to schedule." ,
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "late night", "early morning", "what time"],
        a: "Members have access to the gym 24 hours a day. The office is staffed Monday 2:30 to 4:00pm, Tuesday 8 to 9:30am and Friday 2:30 to 4:00pm, and other times can be arranged by appointment." },
      { topic: "Group fitness classes", weight: 3, keys: ["class", "classes", "group fitness", "group class", "spin", "yoga", "zumba", "kickboxing", "core", "schedule"],
        a: "Group fitness runs every day in the studio across the street, with spin, yoga, Zumba, kickboxing, core and Cardio, Core & More. For example, Spin is Mon 5:30pm with Lexi and Wed 5:30am with John, and Zumba is Tuesday 4:15pm with Pauline. Which day are you thinking of?" },
      { topic: "Class pricing", weight: 3, keys: ["class price", "class cost", "per class", "class package", "12 class", "drop in class"],
        a: "Group fitness is $5 per class or $55 for 12 classes for members, and $10 per class or $80 for 12 classes for non-members." },
      { topic: "Class reservations", weight: 3, keys: ["reserve", "reservation", "book a class", "sign up for class", "spot"],
        a: "Reservations are made by texting Amy at (603) 499-1357. I'll have Amy reach out. What's your name?",
        capture: true },
      { topic: "Studio location", weight: 3, keys: ["studio", "across the street", "where are classes", "third level", "double doors"],
        a: "Classes are in the studio across the street from the gym. Use the double doors between the hardware store and Edward Jones and go to the third level." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "nasm", "coach", "program"],
        a: "Amy S. and Amy R. are NASM certified personal trainers offering individual programs, with weekend, early morning, mid-day and evening sessions. Pricing isn't posted, so I'll have Amy reach out. What's your name?",
        capture: true },
      { topic: "Family membership", weight: 3, keys: ["family", "spouse", "wife", "husband", "partner", "couple", "kids", "teen", "14", "15", "16"],
        a: "Each additional family member is $27 a month, and they must live in the same household (bring proof of cohabitation). Sign-up fees apply to each individual. Members must be 16 to come in alone; 14 and 15 year olds can come in with a parent." },
      { topic: "Tanning", weight: 3, keys: ["tan", "tanning"],
        a: "Unlimited tanning is $35 a month for members 18 and older." },
      { topic: "Shred challenge", weight: 3, keys: ["shred", "challenge", "transformation", "weight loss", "nutrition"],
        a: "Shred is a transformation challenge held 3 to 4 times a year: a Spring Shred (6 weeks), a Summer Shred in August (4 weeks), a Nutrition Shred in November and a New Year Fitness Shred in January. Amy Schaefer is a NASM Certified Nutrition Consultant." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "the square", "bellows falls"],
        a: "The gym is at 5 The Square, Bellows Falls, VT 05101. The office phone is (802) 463-4988." }
    ]
  },

  bts: {
    sampleTopic: "Day and week pass",
    recentLeads: [["Dana Whitlock", "Website chat · Day pass", "Joined"], ["Sam Ferrante", "Website form · Group fitness", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Flex Fitness! {asked}\n\nMembers have the gym 24/7, a single membership is $43 a month, and a day pass is $10 if you'd like to try us first. Reply with a time that works and we'll set up a visit.\n\nSee you soon,\nFlex Fitness\n(802) 463-4988"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's group fitness schedule.”"],
      ["Day 3", "“Want to look around first? We'll set up a time that works, even outside staffed hours.”"],
      ["Day 7", "“Open 24/7 from $43 a month. Want us to get you set up?”"]
    ],
    report: [["28", "new enquiries"], ["12", "visited or bought a pass"], ["7", "new members"], ["$301", "in new monthly dues (7 single memberships × $43)"]],
    cta: {
      title: "Want this running at Flex?",
      text: "Right now, someone asking about joining reads “Other times can be done by appointment. Please text Amy to schedule.”, and the Group Fitness page says both “ALL CLASSES NEED RESERVATIONS” and “Reservations are encouraged but not required.” Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
