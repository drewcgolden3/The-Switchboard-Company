/* Marblehead Fitness Center, The Village Plaza, Bessom St, Marblehead MA 01945.
   3,400 sq ft turf training facility, previously known as Muscular Sports
   Therapy Center (per Facebook). Owner Luke Behn, (781) 589-8774 (published on
   the site as "call the owner direct"); email msptcenter@gmail.com (Facebook
   About). Instagram: marbleheadfitnesscenter.
   Facts come from marbleheadfitness.com (GoDaddy builder: membership-types,
   1-on-1/small group rates, class-descriptions, contact-us), the "Contact Us"
   button's LeadConnector form ("Claim My Free 7-Day Trial!"), the Facebook
   page (facebook.com/MarbleheadFitness) and the Google Business Profile
   (4.9, 15 reviews), checked 2026-11-30.
   Address: Google says 10 R Bessom St (The Village Plaza); Facebook says
   14 Bessom St; the site just says Bessom Street. So the demo avoids a number.
   Membership prices on the site have no billing period ("$70"), so the demo
   doesn't say "/mo" either. Classes book through Mindbody (studioid 39598).
   Pitch angles: the Google profile is unclaimed and has no website; posted
   hours (Thu 9am-5pm, Sat/Sun by appointment) conflict with the Thursday
   6:30am and Saturday 8:15am classes. Photos are their own, from the site's
   Facility/home pages and the Facebook cover. Don't add claims that aren't in
   those sources. */
window.CLUB = {
  slug: "marblehead-fitness-center",
  name: "Marblehead Fitness Center",
  shortName: "MFC",
  monogram: "MFC",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "Luke",
  website: "marbleheadfitness.com",

  colors: {
    ink: "#141414",
    "ink-2": "#4a4747",
    "ink-3": "#8c8787",
    paper: "#f8f7f5",
    soft: "#efebe8",
    line: "#e0dbd7",
    accent: "#b6121b",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Zilla Slab", body: "Lato", headingWeight: 700, headingTrack: "0.005em", headingCase: "uppercase" },

  nav: [["Training", "#services"], ["Classes", "#schedule"], ["Rates", "#pricing"], ["Reviews", "#quotes"]],

  hero: {
    eyebrow: "Marblehead, MA · 4.9 on Google",
    title: "If it doesn't challenge you, it doesn't change you.",
    sub: "A 3,400 sq ft turf training facility in The Village Plaza, with personal training, small group training, athlete strength and conditioning, and group classes led by experienced instructors.",
    image: "img/hero.jpg",
    alt: "The turf floor, racks and cardio at Marblehead Fitness Center",
    position: "50% 60%",
    cta: "Claim your free 7-day trial",
    secondary: ["See rates", "#pricing"],
    meta: "The Village Plaza, Bessom St, Marblehead · (781) 589-8774"
  },

  offer: {
    label: "New here?",
    title: "Try it free for 7 days.",
    sub: "Come train on the turf, take a class, and meet the team before you join.",
    cta: "Claim my free trial"
  },

  services: {
    eyebrow: "Who we are",
    title: "Training that becomes part of your life.",
    sub: "Adopting new fitness habits is hard. Our goal is to change how you see fitness, so it becomes part of who you are and how you live.",
    items: [
      { title: "Personal training", text: "Trainers with advanced certifications and degrees analyze your body and build a plan for your goals, starting with an initial assessment and goal-setting session.", meta: "$85 per hour" },
      { title: "Small group training", text: "Train with friends and split the cost: two, three, four or five-plus people with one trainer.", meta: "From $30 per person" },
      { title: "Strength & conditioning", text: "Athlete training at the same rates as 1:1 and small groups, plus team training with rates on request.", meta: "Athletes & teams" },
      { title: "Group classes", text: "High-energy classes with Jenny Frontero and Luke Behn: HIIT, circuits, weights, core and cardio. All levels welcome.", meta: "Book on Mindbody" }
    ],
    gallery: [
      ["img/turf.jpg", "The turf training floor and racks"],
      ["img/class.jpg", "A group class working out on the turf"],
      ["img/circuit.jpg", "Members moving through a circuit class"],
      ["img/training.jpg", "Battle ropes and tire training with a coach"],
      ["img/cardio.jpg", "Treadmills and the rack line"]
    ]
  },

  schedule: {
    eyebrow: "Group classes",
    title: "Find your class.",
    sub: "Classes run directly by MFC staff. Sign up for a class on Mindbody.",
    days: [
      { day: "Monday", classes: [["8:15am", "Move it, Shake it, Lift it", "Jenny Frontero"]] },
      { day: "Tuesday", classes: [["6:30am", "Cardio Strength", "Luke Behn"], ["8:15am", "C3: Cardio, Chisel, Core", "Jenny Frontero"]] },
      { day: "Thursday", classes: [["6:30am", "Cardio Strength", "Luke Behn"], ["8:15am", "Power Hour", "Jenny Frontero"]] },
      { day: "Friday", classes: [["8:15am", "Curls and Crunches", "Jenny Frontero"]] },
      { day: "Saturday", classes: [["8:15am", "Weekend Warrior", "Jenny Frontero"]] }
    ]
  },

  about: {
    eyebrow: "Personal training",
    title: "A plan built around you.",
    paragraphs: [
      "With years of success, experience and education, our trainers hold a wide variety of advanced certifications and degrees. We use that knowledge to help you analyze your body and create a fitness plan that gets you to your goals.",
      "It starts with an initial assessment and goal-setting session. From there, train 1:1, bring a few friends for small group training, or join a class."
    ],
    chips: ["Initial assessment", "1:1 & small group", "Athletes & teams"],
    image: "img/training.jpg",
    alt: "A coach working with an athlete on battle ropes"
  },

  pricing: {
    eyebrow: "Rates",
    title: "Memberships & training.",
    sub: "Every rate is right here, from open-gym access to unlimited classes and personal training.",
    groups: [
      { name: "Memberships", note: "Gym access at your discretion", rows: [["Single general membership", "$70"], ["Family (couples & kids 14+)", "$120"], ["Unlimited classes + gym", "$180"], ["Unlimited classes, couples", "$260"]] },
      { name: "1:1 personal training", note: "1-hour sessions", rows: [["Single session", "$85"], ["10 sessions", "$800"]] },
      { name: "Small group training", note: "Per session", rows: [["2 on 1", "$120 ($60 each)"], ["3 on 1", "$120 ($40 each)"], ["4 on 1", "$140 ($35 each)"], ["5+", "$150 ($30 each)"]] }
    ],
    fine: "Athlete strength and conditioning is the same as 1:1 and small group rates. Team training rates on request from Luke Behn, (781) 589-8774."
  },

  amenities: {
    eyebrow: "The facility",
    title: "3,400 square feet of turf.",
    items: [
      "Turf training floor", "Squat racks & free weights", "Treadmills & cardio", "Battle ropes & tires",
      "Bikes & rowers", "TRX & kettlebells", "Group classes", "Personal training",
      "Small group training", "Athlete & team training", "Mindbody class booking", "Village Plaza location"
    ]
  },

  quotes: {
    eyebrow: "4.9 on Google · 15 reviews",
    title: "What members say.",
    items: [
      ["The trainers are excellent and have worked with me as I've recovered from injuries and helped me modify my workouts. Luke, the owner is the best!", "Tracy O."],
      ["Marblehead Fitness packs a lot into a modest space with top notch equipment and training.", "Geoff K."],
      ["Great facility. Free pkg and great equipment and staff!", "Noreen O."]
    ]
  },

  book: {
    eyebrow: "Get started",
    title: "Start your free 7-day trial.",
    sub: "Tell us what you're interested in and we'll get you set up.",
    formTitle: "Claim your free trial",
    interests: ["Free 7-day trial", "Membership", "Unlimited classes", "Personal training", "Small group training", "Athlete or team training"],
    submit: "Send"
  },

  contact: {
    address: "The Village Plaza, Bessom St, Marblehead, MA 01945",
    phone: "(781) 589-8774",
    email: "msptcenter@gmail.com",
    hours: ["Mon–Wed & Fri 5:30am–6pm", "Thu 9am–5pm", "Sat & Sun by appointment"]
  },

  chat: {
    tip: "Hi! Ask me anything about MFC: rates, classes, training…",
    greeting: "Hi! I'm the Marblehead Fitness Center assistant. Ask me about memberships, classes, personal training, small groups, or the free trial.",
    suggestions: ["How much is a membership?", "Do you have a free trial?", "How much is personal training?", "What classes do you have?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Luke get back to you directly.",
    done: "Got it, {first}! I've passed this to Luke, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "member", "join", "how much", "price", "cost", "rates", "monthly"],
        a: "A single general membership is $70, and a family membership (couples and kids 14+) is $120. Both give you access to the facility to use at your discretion.\n\nWant classes too? Unlimited classes plus gym access is $180, or $260 for two household members.",
        follow: "Do you have a free trial?" },
      { topic: "Free trial", weight: 3, keys: ["trial", "free", "try it", "try out", "first visit", "day pass", "drop in", "guest"],
        a: "Yes! New members can claim a free 7-day trial. I'll get Luke to set yours up. What's your name?",
        capture: true },
      { topic: "Family membership", weight: 3, keys: ["family", "couple", "spouse", "wife", "husband", "kids", "teen", "partner"],
        a: "The family membership is $120 and covers couples and kids 14+. For classes, the unlimited class couples membership is $260 for two household members, with unlimited gym access too." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "one on one", "1 on 1", "1:1", "assessment", "session"],
        a: "1:1 personal training is $85 for a one-hour session, or $800 for 10 sessions. It starts with an initial assessment and goal-setting session, and our trainers hold advanced certifications and degrees.\n\nI'll have Luke reach out to set up your assessment. What's your name?",
        capture: true },
      { topic: "Small group training", weight: 3, keys: ["small group", "group training", "friend", "2 on 1", "semi", "split"],
        a: "Small group training is priced per session: 2 on 1 is $120 ($60 each), 3 on 1 is $120 ($40 each), 4 on 1 is $140 ($35 each), and 5 or more is $150 ($30 each)." },
      { topic: "Classes", weight: 2, keys: ["class", "schedule", "hiit", "bootcamp", "jenny", "cardio strength", "mindbody", "sign up for"],
        a: "Group classes run Monday, Tuesday, Thursday, Friday and Saturday at 8:15am with Jenny Frontero, plus Cardio Strength with Luke Behn on Tuesday and Thursday at 6:30am. You sign up on Mindbody, and unlimited classes plus gym access is $180." },
      { topic: "Athletes & teams", weight: 3, keys: ["athlete", "team", "sport", "strength and conditioning", "conditioning", "speed", "high school", "college"],
        a: "Athlete strength and conditioning is the same rate as 1:1 and small group training. Team training rates are on request, so I'll have Luke get back to you with details. What's your name?",
        capture: true },
      { topic: "Injury", weight: 2, keys: ["injur", "recover", "surgery", "back pain", "knee", "shoulder", "rehab", "modify"],
        a: "Our trainers work with members recovering from injuries and help modify workouts to fit. I'll have Luke reach out to talk it through. What's your name?",
        capture: true },
      { topic: "Facility", weight: 2, keys: ["equipment", "facility", "turf", "weights", "rack", "treadmill", "cardio", "kettlebell", "trx", "rower", "space"],
        a: "We're a 3,400 sq ft turf facility with racks and free weights, treadmills and cardio, plus ropes, bikes, rowers, TRX and kettlebells used in classes." },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "early", "weekend", "sunday", "morning"],
        a: "We're open Monday–Wednesday and Friday 5:30am–6pm, Thursday 9am–5pm, and weekends by appointment. Classes also run Tuesday and Thursday at 6:30am and Saturday at 8:15am." },
      // Day answers override the engine's auto ones, whose closing line mentions punch cards and day passes MFC doesn't publish.
      { topic: "Monday classes", weight: 3, keys: ["monday"], a: "Monday at MFC:\n• 8:15am  Move it, Shake it, Lift it with Jenny Frontero\n\nSign up for classes on Mindbody. Unlimited classes plus gym access is $180." },
      { topic: "Tuesday classes", weight: 3, keys: ["tuesday"], a: "Tuesday at MFC:\n• 6:30am  Cardio Strength with Luke Behn\n• 8:15am  C3: Cardio, Chisel, Core with Jenny Frontero\n\nSign up for classes on Mindbody. Unlimited classes plus gym access is $180." },
      { topic: "Wednesday", weight: 3, keys: ["wednesday"], a: "There's no group class on the Wednesday schedule, but the gym is open 5:30am–6pm. Classes run Monday, Tuesday, Thursday, Friday and Saturday." },
      { topic: "Thursday classes", weight: 3, keys: ["thursday"], a: "Thursday at MFC:\n• 6:30am  Cardio Strength with Luke Behn\n• 8:15am  Power Hour with Jenny Frontero\n\nSign up for classes on Mindbody. Unlimited classes plus gym access is $180." },
      { topic: "Friday classes", weight: 3, keys: ["friday"], a: "Friday at MFC:\n• 8:15am  Curls and Crunches with Jenny Frontero (weights, core and balance, with 80's music)\n\nSign up for classes on Mindbody. Unlimited classes plus gym access is $180." },
      { topic: "Saturday classes", weight: 3, keys: ["saturday"], a: "Saturday at MFC:\n• 8:15am  Weekend Warrior with Jenny Frontero, a circuit with ropes, bikes, rowers, TRX and kettlebells\n\nSign up for classes on Mindbody. Unlimited classes plus gym access is $180." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "bessom", "plaza"],
        a: "We're in The Village Plaza on Bessom St in Marblehead, and members mention the free parking. Questions? Call Luke at (781) 589-8774." }
    ]
  },

  bts: {
    sampleTopic: "Free trial",
    recentLeads: [["Megan Callahan", "Website chat · Free 7-day trial", "Trial started"], ["Chris Doyle", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Marblehead Fitness Center! {asked}\n\nThe easiest way to start is our free 7-day trial: come train on the turf, take a class and meet the team. Memberships start at $70, and unlimited classes plus gym access is $180.\n\nSee you soon,\nLuke\nMarblehead Fitness Center\n(781) 589-8774"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Your free 7-day trial is ready when you are.”"],
      ["Day 3", "“Try a class: Jenny's 8:15am classes run five days a week.”"],
      ["Day 7", "“Want us to save you a spot this week? Just reply and we'll set it up.”"]
    ],
    report: [["32", "new enquiries"], ["15", "started a free trial"], ["8", "new members"], ["$560+", "in new membership revenue (8 × $70)"]],
    cta: {
      title: "Want this running at MFC?",
      text: "Right now, your Google profile with its 4.9 rating is unclaimed and doesn't link to your website, and the hours on your contact page (Thursday 9–5, weekends by appointment) don't match your Thursday 6:30am and Saturday 8:15am classes. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
