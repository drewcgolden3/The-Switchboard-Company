/* Jamestown Fitness Center, 36 Southwest Avenue, Jamestown RI 02835.
   Single-location boutique gym, open since 2005 (per the home page).
   President/CEO Gary Fagundes, Chairman Howard Balloch, Marketing Director
   Amanda Taylor (About page "Meet the Team"). Phone (401) 560-0300, email
   info@jamestownfitness.com (contact page). Instagram jamestownfitnesscenter,
   Facebook jamestownfitness.
   Facts come from jamestownfitness.com (Squarespace: home, about, classes,
   memberships, personal-training, contact), checked 2026-12-05. The class
   schedule is a monthly calendar image on /classes (Wed 9:00am Total Body
   Tone, Thu 9:30am Zumba Gold, Fri 9:00am Total Body Tone); the free first
   class comes from the site-wide popup ("Your First Class is On Us!").
   Pitch angles: the "Book" button on /personal-training has an empty link and
   just reloads the page; staff are only on site 8-10am daily, and the contact
   form says "one of our friendly team members will contact you shortly".
   No Google rating or reviews used (couldn't verify on the profile itself).
   Photos are their own, from the site's pages (incl. the shingled building
   with the jf logo). Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "jamestown-fitness",
  name: "Jamestown Fitness Center",
  shortName: "Jamestown Fitness",
  monogram: "JF",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "Gary",
  website: "jamestownfitness.com",

  colors: {
    ink: "#1d2630",
    "ink-2": "#4c5763",
    "ink-3": "#8a949e",
    paper: "#f8f8f4",
    soft: "#eef1e4",
    line: "#dfe3d6",
    accent: "#3f6f9f",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Libre Baskerville", body: "Almarai", headingWeight: 400, headingTrack: "-0.01em", headingCase: "none" },

  nav: [["Training", "#services"], ["Classes", "#schedule"], ["Memberships", "#pricing"], ["The gym", "#amenities"]],

  hero: {
    eyebrow: "Jamestown, RI · Your local gym since 2005",
    title: "Achieve your fitness goals.",
    sub: "A clean, welcoming boutique gym in the heart of Jamestown, designed with input from its members, with top-quality equipment and no long wait times.",
    image: "img/hero.jpg",
    alt: "The cardio floor at Jamestown Fitness Center",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "36 Southwest Ave, Jamestown · Open daily from 5am"
  },

  offer: {
    label: "New here?",
    title: "Your first class is on us.",
    sub: "Your first fitness class is free, no strings attached. Pick a Total Body Tone or Zumba Gold class and come meet the team.",
    cta: "Claim my free class"
  },

  services: {
    eyebrow: "Explore what we offer",
    title: "Room (and equipment) for everyone.",
    sub: "Whether you're lifting, stretching, rowing or just getting started, our team is here to cheer you on every step of the way.",
    items: [
      { title: "Memberships", text: "Short-term passes from one day to six months, or a one-year membership paid monthly by EFT or in full. Yearly plans can be paused for up to four months.", meta: "From $54/mo" },
      { title: "Personal training", text: "Certified trainers build your program around your health history, injuries and goals, whether that's strength, flexibility or overall wellness.", meta: "30, 45 or 60 min" },
      { title: "Classes", text: "Small classes for members and non-members, with far fewer people per instructor than most health clubs. About an hour each.", meta: "From $8 drop-in" },
      { title: "Discounts", text: "Reduced rates for full-time students, seniors over 65, military and military families, plus corporate plans for five or more.", meta: "Students · seniors · military" }
    ],
    gallery: [
      ["img/turf.jpg", "Training on the indoor turf"],
      ["img/training.jpg", "A personal trainer working with a member"],
      ["img/kettlebells.jpg", "Kettlebells, medicine balls and stability balls"],
      ["img/machines.jpg", "The strength machine line"],
      ["img/class.jpg", "Members after a group class"]
    ]
  },

  schedule: {
    eyebrow: "Classes",
    title: "Small classes, real attention.",
    sub: "Classes are open to members and non-members and run about an hour. The schedule is posted monthly, with holiday changes noted.",
    dayNote: "Classes are open to members and non-members: drop-in is $8 for members and $12 for non-members, and your first class is free.",
    days: [
      { day: "Wednesday", classes: [["9:00am", "Total Body Tone", "Jen Buckley"]] },
      { day: "Thursday", classes: [["9:30am", "Zumba Gold", "Flora Prestipino"]] },
      { day: "Friday", classes: [["9:00am", "Total Body Tone", "Jen Buckley"]] }
    ]
  },

  about: {
    eyebrow: "Who we are",
    title: "More than a place to work out.",
    paragraphs: [
      "Designed with input from its members, Jamestown Fitness is known for top-quality equipment, clean and accessible facilities, and a welcoming, friendly vibe. You'll find a supportive community that cheers you on.",
      "With expert staff, eco-friendly values and a strong commitment to personal wellness, it's a place where goals are met and friendships are made. We've even stopped selling bottled water: bring a reusable bottle and use the filling station."
    ],
    chips: ["Since 2005", "Members & non-members", "Eco-friendly"],
    image: "img/building.jpg",
    alt: "The shingled Jamestown Fitness Center building on Southwest Avenue"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Flexible options, posted up front.",
    sub: "Short-term passes are paid in advance. One-year memberships are paid monthly by EFT or in full for the year, and yearly plans can be paused for up to four months.",
    groups: [
      { name: "Short term", note: "Paid in full in advance", rows: [["One day", "$20"], ["One week", "$55"], ["One month", "$87"], ["Three months", "$250"], ["Six months", "$466"]] },
      { name: "One year", note: "Monthly by EFT · or paid in full", rows: [["Single person", "$54/mo · $648/yr"], ["Add-on member (same address)", "$50/mo · $594/yr"], ["Senior (over 65)", "$46/mo · $552/yr"], ["Full-time student", "$42/mo · $504/yr"], ["Military", "$42/mo · $504/yr"], ["Military family", "$75/mo"]] },
      { name: "Personal training", note: "Packages of 1, 6 or 12", rows: [["1 hour", "$85 · 6 for $480 · 12 for $900"], ["45 minutes", "$67 · 6 for $380 · 12 for $710"], ["30 minutes", "$50 · 6 for $280 · 12 for $525"]] },
      { name: "Classes", note: "Member / non-member", rows: [["Single class drop-in", "$8 / $12"], ["10-class pack", "$60 / $100"], ["Unlimited classes", "$35 / $75 per month"]] }
    ],
    fine: "Student summer (3 months): $195. Corporate: $42 per employee per month by EFT, for 5 or more people from the same company. No add-ons or freezing on short-term memberships."
  },

  amenities: {
    eyebrow: "The gym",
    title: "Clean, accessible, never a long wait.",
    items: [
      "True treadmills & recumbent bikes", "Cybex Arc Trainers", "Stair climber & Concept II rower", "Rogue sled & indoor turf",
      "Dumbbells to 110 lbs", "Power cage & Smith machine", "Kettlebells & TRX", "Leg press & selectorized machines",
      "Stretch cage & foam rollers", "Separate locker rooms", "Accessible showers & restrooms", "Bottle-filling station"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Free first class", "Day pass", "Membership", "Personal training", "Senior or student rate", "Corporate membership"],
    submit: "Send"
  },

  contact: {
    address: "36 Southwest Avenue, Jamestown, RI 02835",
    phone: "(401) 560-0300",
    email: "info@jamestownfitness.com",
    hours: ["Mon–Fri 5am–8pm", "Sat–Sun 5am–6pm", "Staffed 8–10am daily · door access outside staffed hours"]
  },

  chat: {
    tip: "Hi! Ask me anything about Jamestown Fitness: rates, classes, training…",
    greeting: "Hi! I'm the Jamestown Fitness Center assistant. Ask me about memberships, day passes, classes, personal training or hours.",
    suggestions: ["How much is a membership?", "Can I get a day pass?", "How much is personal training?", "Do you have a senior rate?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Gary get back to you directly.",
    done: "Got it, {first}! I've passed this to Gary, and you'll have an email from us in a minute. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "member", "join", "how much", "price", "cost", "rates", "monthly", "per month"],
        a: "A one-year single membership is $54 a month by EFT, or $648 paid in full for the year. Add another person at the same address for $50 a month.\n\nNot ready for a year? Short-term passes are $87 for a month, $250 for three months or $466 for six, paid in advance.",
        follow: "Can I get a day pass?" },
      { topic: "Day pass", weight: 3, keys: ["day pass", "one day", "drop in", "visiting", "guest", "week pass", "one week", "vacation", "visiting the island"],
        a: "Yes! A one-day pass is $20 and a one-week pass is $55, paid in advance. Great if you're visiting the island. Want me to have someone tell you how to get in? What's your name?",
        capture: true },
      { topic: "Free first class", weight: 3, keys: ["free class", "first class free", "for free", "trial", "try it", "try out", "first class", "first visit"],
        a: "Your first fitness class is on us, no strings attached. Classes are Total Body Tone on Wednesday and Friday at 9:00am, and Zumba Gold on Thursday at 9:30am. I'll have the team save you a spot. What's your name?",
        capture: true },
      { topic: "Discounts", weight: 3, keys: ["senior", "student", "military", "veteran", "discount", "over 65", "college", "summer"],
        a: "We have reduced one-year rates: seniors over 65 are $46 a month ($552/yr), full-time students and military are $42 a month ($504/yr), and a military family membership is $75 a month. Students can also do a 3-month summer membership for $195." },
      { topic: "Corporate membership", weight: 3, keys: ["corporate", "company", "employer", "employees", "coworker", "business"],
        a: "Corporate memberships are $42 per employee per month by EFT, for five or more people from the same company. I'll have Gary reach out to set it up. What's your name?",
        capture: true },
      { topic: "Freezing a membership", weight: 3, keys: ["freeze", "pause", "on hold", "away for", "snowbird", "cancel"],
        a: "Yearly memberships can be paused for up to four months. Short-term memberships can't be frozen." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "one on one", "1 on 1", "session", "jen buckley", "bill house", "kevin"],
        a: "Personal training is $85 for an hour ($480 for 6, $900 for 12), $67 for 45 minutes, or $50 for 30 minutes. Jen, Bill and Kevin build your plan around your health history, injuries and goals.\n\nI'll have a trainer reach out to get you started. What's your name?",
        capture: true },
      { topic: "Seniors & rehab", weight: 3, keys: ["injur", "rehab", "surgery", "knee", "hip replacement", "back pain", "balance", "older", "arthritis"],
        a: "Bill House specializes in senior exercise, post-rehabilitation and strength training, and every plan is built around your health history and injuries. Zumba Gold on Thursdays is a low-impact class focused on cardio and balance. Want a trainer to reach out? What's your name?",
        capture: true },
      { topic: "Classes", weight: 2, keys: ["class", "schedule", "zumba", "total body tone", "group", "instructor"],
        a: "Classes are small and open to members and non-members: Total Body Tone with Jen Buckley on Wednesday and Friday at 9:00am, and Zumba Gold with Flora Prestipino on Thursday at 9:30am.\n\nDrop-in is $8 for members and $12 for non-members, a 10-class pack is $60 / $100, and unlimited classes are $35 / $75 a month." },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "early", "late at night", "weekend", "staff", "door access", "key fob"],
        a: "We're open Monday–Friday 5am–8pm and Saturday–Sunday 5am–6pm. Staff are on site 8–10am daily, and door access is required outside those hours." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "weights", "dumbbell", "treadmill", "rower", "squat", "power cage", "turf", "sled", "machines"],
        a: "You'll find True treadmills and bikes, Cybex Arc Trainers, a stair climber, a Concept II rower, a Rogue sled on indoor turf, dumbbells to 110 lbs, a power cage, Smith machine, kettlebells, TRX and a full line of machines." },
      { topic: "Locker rooms", weight: 2, keys: ["locker", "shower", "changing", "bathroom", "restroom", "water"],
        a: "There are separate men's and women's locker rooms with accessible showers and restrooms. Use any open locker during your visit (bring your own lock), and bring a reusable bottle for the filling station." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "southwest"],
        a: "We're at 36 Southwest Avenue in Jamestown, RI. Questions? Call (401) 560-0300 or email info@jamestownfitness.com." }
    ]
  },

  bts: {
    sampleTopic: "Day pass",
    recentLeads: [["Laura Brennan", "Website chat · Free first class", "Booked"], ["Dan Mercer", "Website form · Personal training", "Session set"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Jamestown Fitness Center! {asked}\n\nThe easiest way to start is a free first class, or a $20 day pass to try the gym. One-year memberships are $54 a month, and we're open every day from 5am.\n\nSee you soon,\nGary\nJamestown Fitness Center\n(401) 560-0300"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Your first class is on us.”"],
      ["Day 3", "“Total Body Tone runs Wednesday and Friday at 9am. Want us to save you a spot?”"],
      ["Day 7", "“A day pass is $20 if you want to see the gym first. Just reply and we'll set it up.”"]
    ],
    report: [["28", "new enquiries"], ["13", "came in for a class or visit"], ["7", "new members"], ["$378+", "in new monthly dues (7 × $54)"]],
    cta: {
      title: "Want this running at Jamestown Fitness?",
      text: "Right now, the Book button on your personal training page doesn't go anywhere, and with staff on site 8–10am, a question sent from your contact form waits for someone to \"contact you shortly.\" Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
