/* Revolution Racquet & Fitness Club, 160 Benmont Avenue (Suite N2-06), Bennington VT 05201.
   Top floor of the historic Mace building, 12,000 sq ft. Facts come from
   revolutionrfc.com (Squarespace): /, /our-facilities, /meet-us, /try-a-class,
   /schedule, /memberships, /contact, checked 2026-12-08. Joining runs through the
   Gym Assistant portal (portal.gymassistant.com/club/3550/signup).
   Owner (Meet Us page): Geoffrey Germann. Email revolutionrfc@comcast.net, (802) 753-7606.
   Site conflicts: hours differ between /contact (weekdays 5am-8pm, Sat 7-3, Sun 8-3)
   and / and /schedule (5am-10pm every day); the demo uses the home/schedule hours.
   Facilities page says "2 racquetball courts" in its summary but lists "One racquetball
   court" below; the demo says two (summary line) without a court-by-court claim.
   No court reservation process is published, so court booking questions capture a lead.
   Photos are from the club's own site (Squarespace CDN). Logo from the site. */
window.CLUB = {
  slug: "revolution-rfc",
  name: "Revolution Racquet & Fitness Club",
  shortName: "Revolution",
  monogram: "RRFC",
  logo: "img/logo.jpg",
  contactPerson: "Geoffrey",
  website: "revolutionrfc.com",

  colors: {
    ink: "#1d2a3a",
    "ink-2": "#475466",
    "ink-3": "#8892a0",
    paper: "#f8f8f5",
    soft: "#eceeea",
    line: "#dcdfd9",
    accent: "#1b8a4a",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["Facilities", "#services"], ["Classes", "#schedule"], ["Memberships", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Bennington, VT · Racquetball, classes, weights",
    title: "Find the change you've been looking for.",
    sub: "Southwestern Vermont's widest range of fitness under one roof: racquetball, group classes, cycling, yoga, weights and a batting cage, in the historic Mace building.",
    image: "img/hero.jpg",
    alt: "A yoga class at Revolution Racquet & Fitness Club",
    position: "50% 40%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "160 Benmont Avenue, Bennington · (802) 753-7606"
  },

  offer: {
    label: "Try it first",
    title: "Day pass $15. Week pass $30.",
    sub: "A daily pass is $15 and a 7-day pass is $30, plus 6% sales tax. Add racquetball to any day pass for $3 a day.",
    cta: "Ask about a pass"
  },

  services: {
    eyebrow: "Our facilities",
    title: "12,000 square feet, top floor.",
    sub: "Loft-like rooms in a converted mill, with 20-foot ceilings and floor-to-ceiling windows. Two group fitness studios, a spinning studio, a yoga studio, locker rooms and showers, and childcare.",
    items: [
      { title: "Racquetball", text: "Racquetball courts on site. Add racquetball to any membership, or join for racquetball only.", meta: "$15 / month added to a membership" },
      { title: "Group fitness", text: "Strength, HIIT, The Ride, yoga, PYT, Pilates, Silver Sneakers and more, taught by certified instructors.", meta: "Included with membership" },
      { title: "Weights & cardio", text: "A fully equipped weight room with free weights and universal machines, plus treadmills, ellipticals, bikes, steppers and rowers.", meta: "Included with membership" },
      { title: "Cross training room", text: "Pull-up bars, kettlebells, plyo boxes, battle rope and TRX.", meta: "Included with membership" },
      { title: "Personal training", text: "One-on-one sessions with certified personal trainers.", meta: "From $55 / hour" },
      { title: "Batting cage", text: "Pitcher's mound, batting mat, tee and pitching net. Bring a pitcher, a bat and a helmet.", meta: "From $15 / 30 min" }
    ],
    gallery: [
      ["img/cardio.jpg", "The cardio suite with treadmills and ellipticals"],
      ["img/racquetball.jpg", "Racquetball at Revolution"],
      ["img/weights.jpg", "The weight room with benches and dumbbells"],
      ["img/crosstrain.jpg", "The cross training room with TRX and boxes"],
      ["img/entrance.jpg", "The entrance to Revolution in the historic Mace building"]
    ]
  },

  schedule: {
    eyebrow: "Group classes",
    title: "Classes through the week.",
    sub: "All memberships include classes. Schedule is subject to change with notice; pop-up classes are trials, so call to confirm.",
    days: [
      { day: "Monday", classes: [["9:00am", "Strength", "Jane"], ["10:30am", "Yoga-lates", "Team rotate"], ["6:00pm", "HIIT", "Laurie"]] },
      { day: "Tuesday", classes: [["9:00am", "Pilates", "Kol"], ["10:30am", "Senior Fit", "Jane"], ["4:30pm", "Strength", "Jane"], ["5:50pm", "The Ride", "Laurie"]] },
      { day: "Wednesday", classes: [["9:00am", "Strength", "Laurie"], ["10:30am", "Winter Fit", "Jane"]] },
      { day: "Thursday", classes: [["9:00am", "Yoga", "Team rotate"], ["10:30am", "Senior Fit", "Jane"], ["4:30pm", "Strength", "Jane"], ["5:50pm", "The Ride", "Laurie"]] },
      { day: "Friday", classes: [["9:00am", "Strength", "Laurie"]] },
      { day: "Saturday", classes: [["9:00am", "Yoga", "Team rotate"]] },
      { day: "Sunday", classes: [] }
    ]
  },

  about: {
    eyebrow: "Meet the team",
    title: "Instructors who know Bennington.",
    paragraphs: [
      "Revolution is owned by Geoffrey Germann, with a team of certified instructors helping people in Bennington and the surrounding area meet their fitness goals.",
      "The team includes ACE group fitness and 200-hour certified yoga teacher Laurie Lachant, 500-hour Kripalu yoga teacher Jane DiSanto, Silver Sneakers instructor April Sherwin, and NASM and NCSF certified personal trainers Casey Rich and Josh Colegrove."
    ],
    chips: ["Certified instructors", "Silver Sneakers", "Personal trainers"],
    image: "img/crosstrain.jpg",
    alt: "The cross training room at Revolution"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "No start-up fees.",
    sub: "Every membership includes cardio, weights and classes. Prices plus 6% sales tax.",
    groups: [
      { name: "Gym membership", note: "No start-up fees", rows: [["1-year (autopay)", "$45 / month"], ["Month-to-month", "$55 / month"], ["3-month", "$150"], ["6-month", "$280"], ["Seniors 65+, students 14-22, military (autopay)", "$35 / month"], ["Seniors, students, military (month-to-month)", "$40 / month"]] },
      { name: "Passes & punch cards", note: "Punch cards expire one year after purchase", rows: [["Daily pass", "$15"], ["Week pass (7 days)", "$30"], ["Daily guest pass with a member", "$10"], ["Punch card (10)", "$100"], ["Senior punch card (10)", "$60"]] },
      { name: "Racquetball", note: "Add racquetball to a day pass for $3 per day", rows: [["Added to any membership", "$15 / month"], ["Racquetball only (autopay)", "$40 / month"], ["Racquetball only (month-to-month)", "$50 / month"]] },
      { name: "Personal training", note: "Sessions expire 6 months after purchase", rows: [["1 hour session", "$55"], ["3 one-hour sessions", "$150"], ["6 one-hour sessions", "$270"]] },
      { name: "Batting cage", note: "No pitching machine. Bring a pitcher, bat and helmet.", rows: [["Members, 30 min", "$15"], ["Members, 60 min", "$25"], ["Non-members, 30 min", "$20"], ["Non-members, 60 min", "$35"]] }
    ],
    fine: "All prices plus 6% sales tax. Seniors (65+), full-time students (14-22) and military need ID. Discounts for SVSU, Police, Fire and EMS: ask for details. Proud supporter of Silver Sneakers and Renew Active."
  },

  amenities: {
    eyebrow: "At the club",
    title: "Everything under one roof.",
    items: [
      "Racquetball", "Group fitness studios", "Spinning studio", "Yoga studio", "Weight room", "Cardio suite",
      "Cross training room", "Batting cage", "Personal training", "Locker rooms & showers", "Childcare", "Silver Sneakers"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get back to you.",
    formTitle: "Plan your first visit",
    interests: ["Membership", "Day or week pass", "Racquetball", "Group classes", "Personal training", "Batting cage", "Childcare"],
    submit: "Send"
  },

  contact: {
    address: "160 Benmont Avenue Suite N2-06, Bennington, VT 05201",
    phone: "(802) 753-7606",
    email: "revolutionrfc@comcast.net",
    hours: ["Daily 5am-10pm", "Staffed Mon, Wed & Fri 8am-4pm; Tue & Thu 8am-12pm & 3pm-6pm; Sat 9am-12pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Revolution: courts, classes, memberships…",
    greeting: "Hi! I'm the Revolution Racquet & Fitness assistant. Ask me about racquetball, classes, memberships, personal training or hours.",
    suggestions: ["How much is racquetball?", "What classes are on Tuesday?", "How much is a membership?", "What are your hours?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Geoffrey get back to you directly.",
    done: "Got it, {first}! I've passed this to Geoffrey, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "start up", "startup", "fee"],
        a: "Every membership includes cardio, weights and classes, with no start-up fees:\n• 1-year (autopay): $45/month\n• Month-to-month: $55/month\n• 3-month: $150 · 6-month: $280\n• Seniors 65+, students 14-22 and military: $35/month with autopay or $40 month-to-month\n\nPrices plus 6% sales tax. Want to try it first? A day pass is $15.",
        follow: "Can I get a day pass?" },
      { topic: "Racquetball and courts", weight: 3, keys: ["racquetball", "racquet", "court", "courts"],
        a: "We have racquetball courts on site. Racquetball is $15/month added to any membership, or $40/month for racquetball only with autopay ($50 month-to-month). On a day pass, add racquetball for $3 a day. Plus 6% sales tax." },
      { topic: "Reserving a court", weight: 3, keys: ["reserve a court", "reserve", "reservation", "reserve court", "book a court", "court time", "court booking", "availability", "available"],
        a: "I don't have a published way to reserve court time, so I'll have Geoffrey reach out with the details. What's your name?",
        capture: true },
      { topic: "Day and week pass", weight: 3, keys: ["day pass", "daypass", "daily pass", "week pass", "drop in", "drop-in", "one day", "visiting", "guest", "try it", "punch card", "punch"],
        a: "A daily pass is $15 and a week pass (7 consecutive days) is $30. A daily guest pass with a member is $10. A 10-visit punch card is $100 ($60 for seniors 65+), and it expires a year after purchase. Add racquetball to a day pass for $3 a day. All plus 6% sales tax." },
      { topic: "Class schedule", keys: ["classes", "class schedule", "schedule", "group fitness", "group class", "yoga", "pilates", "the ride", "spin", "hiit", "strength class", "senior fit", "silver sneakers"],
        a: "Weekly classes:\n• Mon: 9am Strength, 10:30am Yoga-lates, 6pm HIIT\n• Tue: 9am Pilates, 10:30am Senior Fit, 4:30pm Strength, 5:50pm The Ride\n• Wed: 9am Strength, 10:30am Winter Fit\n• Thu: 9am Yoga, 10:30am Senior Fit, 4:30pm Strength, 5:50pm The Ride\n• Fri: 9am Strength\n• Sat: 9am Yoga\n• Sun: no classes\n\nAll memberships include classes. Schedule is subject to change, so call to confirm pop-up classes." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "private session", "lessons", "lesson", "coaching"],
        a: "One-hour personal training sessions are $55, 3 sessions are $150 and 6 sessions are $270 (sessions expire 6 months after purchase). Our personal trainers are Casey Rich (NASM) and Josh Colegrove (NCSF).\n\nI'll have Geoffrey reach out to set one up. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "staffed", "holiday", "holidays"],
        a: "The club is open 5am to 10pm, weekdays and weekends. The front desk is staffed Mon, Wed & Fri 8am-4pm, Tue & Thu 8am-12pm and 3pm-6pm, and Sat 9am-12pm. On holidays (New Years, Easter, Memorial Day, Independence Day, Labor Day, Thanksgiving and Christmas) members get in with the keyless entry." },
      { topic: "Batting cage", weight: 3, keys: ["batting", "baseball", "softball", "cage"],
        a: "The batting cage has a pitcher's mound, batting mat, tee and pitching net. Members pay $15 for 30 minutes or $25 for 60; non-members pay $20 or $35. There's no pitching machine, so bring someone to pitch, plus a bat and helmet. Plus 6% sales tax." },
      { topic: "Seniors, students, discounts", weight: 3, keys: ["senior", "student", "military", "discount", "police", "firefighter", "svsu", "silver sneakers", "renew active"],
        a: "Seniors (65+), full-time students (14-22) and military pay $35/month with autopay or $40 month-to-month, with ID. There are also discounts for SVSU, Police, Fire and EMS, so ask for details. We support Silver Sneakers and Renew Active, and Senior Fit classes run Tuesdays and Thursdays at 10:30am." },
      { topic: "Childcare", weight: 3, keys: ["childcare", "child care", "kids", "babysit", "daycare"],
        a: "Childcare is listed among our facilities. I don't have the hours or rates, so I'll have Geoffrey get back to you. What's your name?",
        capture: true },
      { topic: "Facilities", weight: 2, keys: ["facilities", "equipment", "weights", "weight room", "cardio", "treadmill", "locker", "shower", "cross training", "square feet", "amenities"],
        a: "We're 12,000 square feet on the top floor of the historic Mace building: two group fitness studios, a spinning studio, a yoga studio, a weight room with free weights and universal machines, a cardio suite, a cross training room, locker rooms and showers, a batting cage and racquetball." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "benmont", "bennington", "parking"],
        a: "We're at 160 Benmont Avenue, Suite N2-06, Bennington, VT 05201, on the top floor of the historic Mace building. Call (802) 753-7606. Please bring clean shoes to change into: no outside shoes in the gym or classrooms." }
    ]
  },

  bts: {
    sampleTopic: "Reserving a court",
    recentLeads: [["Melissa Grant", "Website chat · Racquetball", "Joined"], ["Jordan Pierce", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Revolution Racquet & Fitness Club! {asked}\n\nA daily pass is $15 if you'd like to try us first, and memberships have no start-up fees. Just reply and we'll get you set up.\n\nSee you soon,\nRevolution Racquet & Fitness Club\n(802) 753-7606"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Want to try it first? A day pass is $15, and you can add racquetball for $3.”"],
      ["Day 7", "“No start-up fees. Want us to get you set up?”"]
    ],
    report: [["36", "new enquiries"], ["15", "tried a class or day pass"], ["9", "new members"], ["$405", "in new monthly dues (9 members × $45)"]],
    cta: {
      title: "Want this running at Revolution?",
      text: "Right now, the contact page lists “Weekdays | 5:00am–8pm” while the home page says “Weekdays | 5am-10pm”, so a prospect can't tell when you're open. Switchboard answers every question in seconds, day or night, from one set of facts, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
