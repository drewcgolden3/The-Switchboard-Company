/* Durham Fitness, 339 Main Street (P.O. Box 685), Durham CT 06422.
   Privately owned 24/7 gym, established 2007, "Middlesex County's ONLY
   OFFICIAL SPINNING® Studio". Matrix equipment, group classes, personal
   training, Kidz Zone, Silver Sneakers / Renew Active / Active & Fit.
   (860) 349-2480, info@durhamfitnessct.com, Instagram @durhamfitnessct,
   facebook.com/durhamfitness.durhamct. Owner not named on their own site
   or Facebook, so alerts go to "the Durham Fitness team".
   Facts come from durhamfitnessct.com (WordPress/Elementor): /, /about-us/,
   /services/, /classes/, /personal-training/, /kidz-zone/, /memberships/,
   /contact-us/, /hours-directions/, plus their Facebook intro, checked
   2026-12-06. Joining is through Twin Oaks "The Member Spot"
   (durhamfitnessct.thememberspot.com).
   Staff hours: /hours-directions/ says Saturday 8:30am-10:00am (plus "By
   Appointment 7 days a week"); the home page says Sat 8:30am-Noon. Demo
   uses the Hours & Directions page.
   Pitch angles: the Saturday staff-hours conflict above; the Services list
   on / and /services/ reads "Personal Training – Expand – Bring in trainers
   from outside" (looks like an internal note). Photos are their own, from
   the site gallery. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "durham-fitness-ct",
  name: "Durham Fitness",
  shortName: "Durham Fitness",
  monogram: "DF",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the Durham Fitness team",
  website: "durhamfitnessct.com",

  colors: {
    ink: "#1d2939",
    "ink-2": "#475467",
    "ink-3": "#8a94a3",
    paper: "#f7f8fa",
    soft: "#eceff4",
    line: "#dde2ea",
    accent: "#3a60d6",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Open Sans", headingWeight: 800, headingTrack: "-0.01em" },

  nav: [["The gym", "#services"], ["Classes", "#schedule"], ["Memberships", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Durham, CT · Durham's first in fitness, est. 2007",
    title: "Your 24/7 gym, close to home.",
    sub: "A privately owned fitness center in the center of Durham with Matrix equipment, free weights, group classes, personal training and Middlesex County's only official SPINNING® studio.",
    image: "img/hero.jpg",
    alt: "The strength floor at Durham Fitness",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "339 Main Street, Durham · Open 24/7 · (860) 349-2480"
  },

  offer: {
    label: "Try it first",
    title: "A one-week trial membership.",
    sub: "Spend seven days at Durham Fitness, completely risk-free: meet our staff, try the Matrix equipment and take a class. Or grab a $15 day pass for the gym or a class.",
    cta: "Ask about the trial week"
  },

  services: {
    eyebrow: "Durham Fitness",
    title: "Something for every age and ability.",
    sub: "Group exercise, modern cardio, weight machines, a wide range of free weights and personal training, all in a respectful, welcoming setting.",
    items: [
      { title: "Gym floor", text: "State-of-the-art Matrix cardio and weight machines plus a full range of free weights, open to members 24/7.", meta: "From $30/mo" },
      { title: "SPINNING® & classes", text: "Middlesex County's only official SPINNING® studio, plus Body Blast, Strength Yoga and SPINNING® & Abs.", meta: "Class plans from $55/mo" },
      { title: "Personal training", text: "One-on-one sessions in packs of 4, 6 or 8, or one at a time. Outside trainers can also bring clients in on a per-visit basis.", meta: "$75 a session" },
      { title: "Kidz Zone", text: "A dedicated kids' room so parents can work out. Parents must be present and are responsible for their children.", meta: "$20/mo or $5 a visit" }
    ],
    gallery: [
      ["img/spin.jpg", "The SPINNING® studio at Durham Fitness"],
      ["img/cardio.jpg", "Rows of treadmills and cardio machines"],
      ["img/weights.jpg", "Dumbbells and benches"],
      ["img/studio.jpg", "The group exercise studio"],
      ["img/kidz.jpg", "The Kidz Zone"]
    ]
  },

  schedule: {
    eyebrow: "Group classes",
    title: "SPINNING®, Body Blast and Strength Yoga.",
    sub: "Classes are included with Gym & Classes and Class Only memberships. Some Fridays vary, so call to confirm.",
    dayNote: "Classes are included with Gym & Classes and Class Only memberships, and a $15 day pass covers one gym visit or one class.",
    days: [
      { day: "Monday", classes: [["5:30am", "SPINNING®", ""], ["8:30am", "Body Blast", ""], ["5:30pm", "Strength Yoga", ""]] },
      { day: "Tuesday", classes: [["5:30am", "Body Blast", ""], ["9:00am", "SPINNING®", ""], ["5:00pm", "SPINNING®", ""]] },
      { day: "Wednesday", classes: [["5:30am", "SPINNING®", ""], ["8:30am", "Body Blast", ""], ["6:00pm", "SPINNING® & Abs", ""]] },
      { day: "Thursday", classes: [["5:30am", "Body Blast", ""], ["9:00am", "SPINNING®", ""], ["5:30pm", "Strength Yoga", ""]] },
      { day: "Friday", classes: [["5:30am", "Body Blast", ""], ["9:00am", "SPINNING® (some Fridays vary, call to confirm)", ""]] },
      { day: "Saturday", classes: [["8:00am", "SPINNING®", ""]] }
    ]
  },

  about: {
    eyebrow: "Since 2007",
    title: "Privately owned. Proudly Durham.",
    paragraphs: [
      "Durham Fitness opened in Central Durham in 2007. As a privately owned and operated fitness center, we take pride in an environment that promotes fitness, well-being and health in a warm, respectful setting.",
      "Working out close to home makes consistency easy, and consistency is what changes your health. We know there are many places to choose from, and we thank you for considering Durham Fitness."
    ],
    chips: ["Est. 2007", "Open 24/7", "Official SPINNING® studio", "Silver Sneakers"],
    image: "img/desk.jpg",
    alt: "The front desk at Durham Fitness"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Every membership includes 24/7 access.",
    sub: "Commit for the year for the lowest rate, or go month to month with no contract.",
    groups: [
      { name: "Yearly memberships", note: "$50 annual fee", rows: [["Gym only", "$30/mo"], ["Gym & classes", "$65/mo"], ["Unlimited classes only", "$55/mo"]] },
      { name: "No contract", note: "Pay as you go", rows: [["1 month gym only", "$50"], ["1 month gym & classes", "$90"], ["1 month classes only", "$70"], ["3 months gym only", "$135"], ["3 months gym & classes", "$240"]] },
      { name: "Passes & training", note: "Personal training plus tax", rows: [["Day pass (gym or class)", "$15"], ["10 visits", "$130"], ["20 visits", "$210"], ["Personal training, 1 session", "$75"], ["4 / 6 / 8 sessions", "$350 / $520 / $680"]] }
    ],
    fine: "Weekly memberships and other plans are available; ask the front desk. Silver Sneakers, Renew Active and Active & Fit members: bring your enrollment card to the front desk to sign up."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything close to home.",
    items: [
      "Open 24/7", "Matrix cardio & weights", "Free weights", "Official SPINNING® studio", "Group exercise studio", "Personal training",
      "Kidz Zone", "Silver Sneakers", "Renew Active", "Active & Fit", "Outside trainers welcome", "No-contract options"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you, or set up your risk-free trial week.",
    formTitle: "Plan your first visit",
    interests: ["One-week trial", "Day pass", "Membership", "Group classes / SPINNING®", "Personal training", "Silver Sneakers / Renew Active / Active & Fit", "Kidz Zone"],
    submit: "Send"
  },

  contact: {
    address: "339 Main Street, Durham, CT 06422",
    phone: "(860) 349-2480",
    email: "info@durhamfitnessct.com",
    hours: ["Gym open 24/7", "Staff: Mon–Thu 8:30am–Noon & 4–6pm", "Fri 8:30am–Noon · Sat 8:30–10am", "By appointment 7 days a week"]
  },

  chat: {
    tip: "Hi! Ask me anything about Durham Fitness: prices, classes, hours…",
    greeting: "Hi! I'm the Durham Fitness assistant. Ask me about memberships, SPINNING® and classes, personal training, the Kidz Zone, Silver Sneakers, or hours.",
    suggestions: ["How much is a membership?", "Do you take Silver Sneakers?", "When are spin classes?", "Can I try it first?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Durham Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Durham Fitness team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "contract", "sign up", "rates"],
        a: "Yearly memberships are $30 a month for the gym, $65 for gym and classes, or $55 for unlimited classes only, plus a $50 annual fee.\n\nPrefer no contract? It's $50 for a month of gym, $90 for gym and classes, or $70 for classes only. Every membership includes 24/7 access.",
        follow: "Can I try it first?" },
      { topic: "Trial week", weight: 3, keys: ["trial", "free", "try it", "try you", "try the gym", "first week", "one week", "risk free"],
        a: "Yes! We offer a one-week trial membership, completely risk-free: seven days to meet the staff, use the Matrix equipment and try a class.\n\nI'll have the team set it up for you. What's your name?",
        capture: true },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "single visit", "visiting", "punch card", "10 visit", "20 visit"],
        a: "A day pass is $15 and covers one gym visit or one class. If you'll come in now and then, a 10-visit card is $130 and a 20-visit card is $210, good for the gym or classes. Weekly memberships are available too." },
      { topic: "SPINNING® classes", weight: 3, keys: ["spin", "cycling", "bike", "class schedule", "classes", "body blast", "yoga", "abs"],
        a: "We're Middlesex County's only official SPINNING® studio. Classes each week:\n• SPINNING®: Mon & Wed 5:30am, Tue/Thu/Fri 9am, Tue 5pm, Sat 8am, plus SPINNING® & Abs Wed 6pm\n• Body Blast: Tue/Thu/Fri 5:30am, Mon & Wed 8:30am\n• Strength Yoga: Mon & Thu 5:30pm\n\nSome Fridays vary, so call (860) 349-2480 to confirm." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "coach", "one on one", "1 on 1", "session"],
        a: "Personal training is $75 for a single session, or $350 for 4, $520 for 6 and $680 for 8 sessions (plus tax).\n\nI'll have the team reach out to match you with a trainer. What's your name?",
        capture: true },
      { topic: "Outside trainers", weight: 3, keys: ["my own trainer", "my clients", "outside trainer", "independent", "bring a trainer", "rent space", "per visit", "clients", "as a trainer"],
        a: "Trainers are welcome to train their own clients in our facility for a low per-visit cost. I'll have the team reach out with the details. What's your name?",
        capture: true },
      { topic: "Insurance fitness programs", weight: 3, keys: ["silver sneakers", "silversneakers", "renew active", "active and fit", "active fit", "insurance", "medicare", "senior"],
        a: "Yes, we take Silver Sneakers, Renew Active and Active & Fit. To sign up, just bring your enrollment card to the front desk during staffed hours and we'll get you started." },
      { topic: "Kidz Zone", weight: 3, keys: ["kidz", "kids", "child", "children", "babysit", "childcare", "child care"],
        a: "Our Kidz Zone is $20 a month or $5 a visit. Parents must be in the building at all times and are responsible for their children." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24 7", "24 hour", "late", "early", "staff", "front desk", "what time", "midnight", "night", "anytime", "any time", "2am", "3am", "4am"],
        a: "The gym is open 24/7 for members. The front desk is staffed Monday to Thursday 8:30am–Noon and 4–6pm, Friday 8:30am–Noon and Saturday 8:30–10am, and by appointment 7 days a week." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machine", "matrix", "treadmill", "free weight", "dumbbell", "squat", "bench", "cardio"],
        a: "We have state-of-the-art Matrix equipment: modern cardio machines, weight machines and a wide range of free weights, plus a group exercise studio and our SPINNING® studio." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "main street", "durham"],
        a: "We're at 339 Main Street in the center of Durham, CT. Call us at (860) 349-2480 or email info@durhamfitnessct.com." }
    ]
  },

  bts: {
    sampleTopic: "Trial week",
    recentLeads: [["Karen Lindqvist", "Website chat · Silver Sneakers", "Joined"], ["Matt Ferraro", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Durham Fitness! {asked}\n\nThe gym is open 24/7, memberships start at $30 a month, and you can try us risk-free for a week. Just reply with a good time to stop by and we'll have everything ready.\n\nSee you soon,\nDurham Fitness\n(860) 349-2480"
    },
    followups: [
      ["Day 1", "“Ready to start your trial week, {first}? Here's this week's SPINNING® schedule.”"],
      ["Day 3", "“Your first visit is easy: we're open 24/7, and the staff is in mornings and afternoons.”"],
      ["Day 7", "“Gym and classes for $65 a month. Want us to get you set up?”"]
    ],
    report: [["36", "new enquiries"], ["15", "started a trial or day pass"], ["9", "new members"], ["$585", "in new monthly dues (9 × $65)"]],
    cta: {
      title: "Want this running at Durham Fitness?",
      text: "Right now your home page lists Saturday staff hours as 8:30am–Noon, while the Hours & Directions page says 8:30am–10:00am. And the services list on your home page still reads “Personal Training – Expand – Bring in trainers from outside”, which looks like a note that was meant to be edited. Switchboard gives every visitor one clear answer in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
