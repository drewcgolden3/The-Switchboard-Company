/* District Fitness, 46 Tioga Way, Marblehead MA 01945. Locally owned gym
   with steam room and sauna, Hammer Strength, turf, boxing (Reyes Boxing
   Club) and youth athlete programs. Owner: Michael Reyes (founder of Reyes
   Boxing, named "owner of District Fitness" on /youth-athlete-development).
   Phone 781-347-8944. Emails: michael@districtfitnessmarblehead.com (home
   page "Free Session" links, FAQ) and customerservice@... (contact page).
   Facts come from districtfitnessmarblehead.com (GoDaddy Website Builder):
   /, /membership-type, /frequent-q-%26-a, /3-day-pass,
   /free-pass-information, /youth-athlete-development, /contact-us,
   checked 2026-11-30. Hours: Google profile + FAQ say Mon-Fri 4am-10pm,
   Sat-Sun 7am-5pm; the home page says Mon-Fri 5am-9pm. Demo uses the
   Google/FAQ hours. Joining is through FitnessGM
   (district-fitness.fitnessgm.com). Youth program prices come from the
   program flyers on the youth page (8 weeks, begin December 1).
   Pitch angles: hours are published three different ways; leftover builder
   placeholders ("Add a description about this category" on the FAQ page,
   a "Hello" heading on the home page). Photos are their own, from the site.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "district-fitness-marblehead",
  name: "District Fitness Marblehead",
  shortName: "District",
  monogram: "DF",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "Michael",
  website: "districtfitnessmarblehead.com",

  colors: {
    ink: "#111111",
    "ink-2": "#4a4a4a",
    "ink-3": "#8b8b8b",
    paper: "#f7f7f5",
    soft: "#ececea",
    line: "#dddddb",
    accent: "#c8102e",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Barlow Condensed", body: "Inter", headingWeight: 700, headingTrack: "0.005em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Youth", "#schedule"], ["Memberships", "#pricing"], ["Reviews", "#reviews"]],

  hero: {
    eyebrow: "Marblehead, MA · Locally owned",
    title: "Your gym. Your people.",
    sub: "Marblehead's neighborhood fitness family: Hammer Strength, free weights, turf, steam room and sauna, coached boxing and youth athlete programs, with 24/7 access options.",
    image: "img/hero.jpg",
    alt: "A member training on the bench at District Fitness",
    position: "50% 55%",
    cta: "Claim a free 3-day pass",
    secondary: ["See memberships", "#pricing"],
    meta: "46 Tioga Way, Marblehead · 781-347-8944"
  },

  offer: {
    label: "Try us free",
    title: "A free 3-day all-access pass.",
    sub: "Includes a private personal training session tailored to your goals, plus full access to the steam room and sauna.",
    cta: "Claim my free pass"
  },

  services: {
    eyebrow: "The District difference",
    title: "More than just a gym.",
    sub: "Locally owned and operated by people who live and breathe Marblehead, with the kind of personal attention you won't find at a chain gym.",
    items: [
      { title: "Strength & cardio", text: "Hammer Strength equipment, free weights, a rack and deadlift platform, a sled and turf strip, treadmills, spin bikes and stairmasters.", meta: "Regular hours or 24/7" },
      { title: "Steam & sauna", text: "Steam room and sauna are included with every gym membership. 24/7 members can use them during designated hours.", meta: "Included" },
      { title: "Boxing", text: "Coached boxing classes through the affiliated Reyes Boxing Club, for adults and young athletes.", meta: "Boxing + gym $119/mo" },
      { title: "Personal training", text: "Every new member gets a free first session: a personalized assessment, a custom workout and a goal-setting consultation.", meta: "First session free" }
    ],
    gallery: [
      ["img/boxing.jpg", "Coached boxing in the ring at District Fitness"],
      ["img/rack.jpg", "Squat rack and strength floor"],
      ["img/spin.jpg", "Members on the spin bikes"],
      ["img/youth.jpg", "Young boxers at District Fitness"],
      ["img/floor.jpg", "Cable machines on the gym floor"]
    ]
  },

  schedule: {
    eyebrow: "Youth Athlete Development",
    title: "Structured coaching for young athletes.",
    sub: "8-week programs in small groups. Program fees: Future Athletes $229 (1 class a week, limited to 8), Rising Athletes $449 and District Performance Academy $549 (2 classes a week, limited to 10).",
    days: [
      { day: "Monday", classes: [["3:30pm", "Rising Athletes · Grades 3–5", "Will"], ["5:30pm", "District Performance Academy · Grades 6–8", ""]] },
      { day: "Tuesday", classes: [["3:30pm", "Future Athletes · Grades K–2", ""]] },
      { day: "Wednesday", classes: [["3:30pm", "Rising Athletes · Grades 3–5", "Will"], ["5:30pm", "District Performance Academy · Grades 6–8", ""]] }
    ]
  },

  about: {
    eyebrow: "Program Director & Performance Coach",
    title: "Coached by a champion.",
    paragraphs: [
      "Owner Michael Reyes brings more than 20 years in fitness and combat sports. He's a multi-time boxing champion, a high school and collegiate wrestling champion, a certified USA Boxing coach and the founder of Reyes Boxing.",
      "He spent six years as a Personal Training Manager with Equinox and served as a United States Marine Corps Military Intelligence Officer. His coaching is built around discipline, proper technique, measurable progress and personal accountability."
    ],
    chips: ["USA Boxing coach", "Ex-Equinox PT Manager", "USMC veteran"],
    image: "img/reyes.jpg",
    alt: "Reyes Boxing at District Fitness"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Month to month, or pay in full.",
    sub: "Every gym membership includes weights, cardio, turf, steam room and sauna.",
    groups: [
      { name: "Monthly", note: "30-day cancellation notice", rows: [["Standard (regular hours)", "$49.99/mo"], ["24/7 access", "$69.99/mo"], ["Boxing + gym", "$119/mo"], ["Youth boxing", "$49.99/mo"], ["Under-18", "$40/mo"]] },
      { name: "Paid in full", note: "No maintenance fee · no auto-renewal", rows: [["6 months", "$360"], ["Standard annual", "$599"], ["24/7 annual", "$839"]] },
      { name: "Short-term & family", note: "No enrollment fee on passes", rows: [["Day pass", "$20"], ["One-month pass", "$59.99"], ["One-adult household", "$45.99 adult + $35.99/child"], ["Two-adult household", "$41.99 per adult + $31.99/child"]] }
    ],
    fine: "Monthly memberships have a $49 enrollment fee (includes an intro personal training session; once per household for families) and a $40 annual maintenance fee per member. Members under 18 train during staffed hours with parent or guardian registration."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything under one roof.",
    items: [
      "Steam room", "Sauna", "Hammer Strength", "Free weights", "Rack & deadlift platform", "Sled & turf strip",
      "Treadmills & stairmasters", "Spin bikes", "Boxing ring", "24/7 access option", "Free first PT session", "Family memberships"
    ]
  },

  quotes: {
    eyebrow: "Google reviews",
    title: "What members say.",
    items: [
      ["Love the room on the 1st floor with the rack/deadlift platform and sled/turf strip.", "Nathan G."],
      ["District fitness is a clean facility with good equipment and all new treadmills. Staff is very pleasant.", "Carol M."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come in and try us out.",
    sub: "Tell us what you're interested in and we'll set up your free 3-day pass and first personal training session.",
    formTitle: "Claim your free 3-day pass",
    interests: ["Free 3-day pass", "Standard membership", "24/7 membership", "Boxing", "Youth Athlete Development", "Personal training", "Family membership"],
    submit: "Send"
  },

  contact: {
    address: "46 Tioga Way, Marblehead, MA 01945",
    phone: "781-347-8944",
    email: "customerservice@districtfitnessmarblehead.com",
    hours: ["Mon–Fri 4am–10pm", "Sat–Sun 7am–5pm", "24/7 access for 24/7 members"]
  },

  chat: {
    tip: "Hi! Ask me anything about District: prices, free pass, boxing…",
    greeting: "Hi! I'm the District Fitness assistant. Ask me about memberships, the free 3-day pass, boxing, youth programs, hours, or the steam and sauna.",
    suggestions: ["How much is a membership?", "Can I try it for free?", "Do you have youth programs?", "Are you open 24/7?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Michael get back to you directly.",
    done: "Got it, {first}! I've passed this to Michael, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates"],
        a: "A standard membership is $49.99 a month for regular hours, or $69.99 a month for 24/7 access. Both include weights, cardio, turf, steam room and sauna, month to month with 30 days' notice to cancel.\n\nThere's a $49 enrollment fee (it includes an intro personal training session) and a $40 annual maintenance fee. Prefer to pay up front? It's $360 for 6 months or $599 for a year.",
        follow: "Can I try it for free?" },
      { topic: "Free 3-day pass", weight: 3, keys: ["free", "trial", "3 day", "3-day", "three day", "try it", "try us", "guest pass"],
        a: "Yes! Our free 3-day all-access pass includes a private personal training session tailored to your goals, plus full access to the steam room and sauna.\n\nI'll get your pass set up. What's your name?",
        capture: true },
      { topic: "Day pass", weight: 3, keys: ["day pass", "drop in", "drop-in", "visiting", "one day", "single visit", "month pass", "one-month"],
        a: "A day pass is $20 for gym access during staffed hours (classes and after-hours access aren't included). If you're in town longer, a one-month pass is $59.99 for 30 days of regular-hours access, with no enrollment or maintenance fee." },
      { topic: "24/7 access", weight: 3, keys: ["24/7", "24 7", "24 hour", "all night", "late night", "anytime", "around the clock"],
        a: "Yes. The 24/7 membership is $69.99 a month (or $839 paid annually) and gives you secure, individual access around the clock. Steam room and sauna are available during designated hours." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "weekend", "saturday hours", "sunday hours"],
        a: "We're open Monday to Friday 4am–10pm, and Saturday and Sunday 7am–5pm. 24/7 members can get in any time." },
      { topic: "Boxing", weight: 3, keys: ["boxing", "boxer", "reyes", "punch", "sparring", "ring"],
        a: "We offer coached boxing through our affiliated Reyes Boxing Club. Boxing + gym membership is $119 a month and includes regular-hours gym access, steam and sauna. Youth boxing is $49.99 a month, with parent or guardian registration." },
      { topic: "Youth programs", weight: 3, keys: ["youth", "kids", "child", "children", "teen", "grade", "athlete development", "future athletes", "rising athletes", "academy"],
        a: "Our Youth Athlete Development programs run in 8-week sessions:\n• Future Athletes (K–2): Tuesdays 3:30pm, $229, limited to 8\n• Rising Athletes (3–5): Mon & Wed 3:30pm, $449, limited to 10\n• District Performance Academy (6–8): Mon & Wed 5:30pm, $549, limited to 10\n\nWant me to have Michael hold a spot? What's your name?",
        capture: true },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "coach", "one on one", "1 on 1", "pt session"],
        a: "New members get a free first personal training session: a personalized assessment, a customized workout and a goal-setting consultation. Program fees for ongoing training vary.\n\nI'll have Michael reach out to set up your session. What's your name?",
        capture: true },
      { topic: "Family membership", weight: 3, keys: ["family", "household", "spouse", "wife", "husband", "partner"],
        a: "Family memberships save you money: a one-adult household is $45.99 for the adult plus $35.99 per child under 18; with two adults it's $41.99 per adult plus $31.99 per child (up to three kids). One $49 enrollment fee per household, plus $40 annual maintenance per member. Minors train during staffed hours." },
      { topic: "Steam & sauna", weight: 3, keys: ["sauna", "steam", "recovery"],
        a: "Steam room and sauna are included with every gym membership and with the free 3-day pass. 24/7 members can use them during designated hours." },
      { topic: "Age requirements", weight: 2, keys: ["how old", "minimum age", "under 18", "16 year", "teenager", "my son", "my daughter"],
        a: "Members must be at least 16 to use the gym unsupervised. Members under 18 train during staffed hours with parent or guardian registration ($40 a month), and we run youth programs for younger athletes." },
      { topic: "Cancel or freeze", weight: 2, keys: ["cancel", "freeze", "pause", "hold"],
        a: "Monthly memberships need 30 days' notice to cancel. To cancel or freeze, call 781-347-8944 or email michael@districtfitnessmarblehead.com, or use your online member portal." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "tioga"],
        a: "We're at 46 Tioga Way in Marblehead. Call us any time at 781-347-8944." }
    ]
  },

  bts: {
    sampleTopic: "Free 3-day pass",
    recentLeads: [["Kevin Doherty", "Website chat · 24/7 membership", "Joined"], ["Laura Bennett", "Website form · Youth Athlete Development", "Booked"]],
    reply: {
      subject: "Your free 3-day pass, {first}",
      body: "Hi {first},\n\nThanks for your interest in District Fitness! {asked}\n\nYour free 3-day pass includes a private personal training session and full access to the steam room and sauna. We're open Mon–Fri 4am–10pm and Sat–Sun 7am–5pm. Just reply with a day that works and we'll have everything ready.\n\nSee you soon,\nDistrict Fitness Marblehead\n781-347-8944"
    },
    followups: [
      ["Day 1", "“Ready to use your free 3-day pass, {first}? Your PT session is on us.”"],
      ["Day 3", "“Don't forget the steam room and sauna are included. When can we expect you?”"],
      ["Day 7", "“$49.99 a month, steam and sauna included. Want us to get you set up?”"]
    ],
    report: [["38", "new enquiries"], ["19", "used a free 3-day pass"], ["9", "new members"], ["$520", "in new monthly dues"]],
    cta: {
      title: "Want this running at District?",
      text: "Right now your hours are published three ways: the home page says Mon–Fri 5am–9pm, while your FAQ page and Google profile say 4am–10pm, and the contact page shows 5am–10pm. The FAQ page also still has the builder's “Add a description about this category” placeholder. Switchboard gives every visitor one consistent answer in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
