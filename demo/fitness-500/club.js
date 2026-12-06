/* Fitness500 Club Hyannis, 540 Main Street, Hyannis MA 02601.
   (508) 815-4520. "Locally owned and family operated", "Redefining fitness
   since 2009". Part of a small Fitness500 group: this demo is for the
   HYANNIS club only (fitness500club.com). Sister clubs have their own sites:
   Newport RI (181 Bellevue Ave, fitness500newport.com) and Marstons Mills
   (fitness500marstonsmills.com, hours "TBD"). Don't mix their facts in.
   No owner named publicly; the only published email is a trainer's
   (Thomas@Fitness500Club.com), so alerts go to "the Fitness500 team".
   Facts come from fitness500club.com: /, /join-today/single-membership/,
   /prepaid-memberships/, /day-pass/, /form-submission/ (the FAQ),
   /free-trial-membership/, /speed-pass-2/, /infrared-sauna/,
   /personal-training/, /personal-trainers/, /group-training/ (GroupX
   schedule image), /specialty-classes/, /amenities/, /freeze-cancel/,
   /guest-policy/, checked 2026-12-05. Reviews are testimonials published on
   their home page. Joining runs through Health Club Systems.
   Left out on purpose: the "December only" promo prices ($29.99 / $34.99)
   and the "3 sessions for $99" PT special, which will go stale.
   Pitch angles: the contact page still says "visiting with us this
   summer? We are receiving a high volume of inquiries"; the PT page says
   "a trainer will be in contact with you within a week". Photos are their
   own, from the site's home page and photo gallery. */
window.CLUB = {
  slug: "fitness-500",
  name: "Fitness500 Club",
  shortName: "Fitness500",
  monogram: "500",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Fitness500 team",
  website: "fitness500club.com",
  chatSource: "Fitness500 Club Hyannis's own website",

  colors: {
    ink: "#161b1d",
    "ink-2": "#475055",
    "ink-3": "#89939a",
    paper: "#f6f8f8",
    soft: "#e7f1f1",
    line: "#d8e2e2",
    accent: "#00838a",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Lato", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["The club", "#services"], ["Classes", "#schedule"], ["Memberships", "#pricing"], ["Reviews", "#reviews"]],

  hero: {
    eyebrow: "Hyannis, MA · Locally owned since 2009",
    title: "Cape Cod's premier fitness facility.",
    sub: "A big, clean, fully equipped club on Main Street: free weights and racks, a full cardio deck, Cape Cod's only Peloton Center, group classes, an infrared sauna and certified personal trainers.",
    image: "img/hero.jpg",
    alt: "The strength floor at Fitness500 Club in Hyannis",
    position: "50% 55%",
    cta: "Book a free consultation",
    secondary: ["See memberships", "#pricing"],
    meta: "540 Main Street, Hyannis · (508) 815-4520"
  },

  offer: {
    label: "No membership required",
    title: "A free fitness consultation.",
    sub: "Sit down with a certified personal trainer, talk through your goals and get a plan, whether or not you join.",
    cta: "Book my free consultation"
  },

  services: {
    eyebrow: "Fitness500 Club Hyannis",
    title: "Everything you'd want in a gym.",
    sub: "Locally owned and family operated, with a friendly staff, plenty of space and equipment for beginners and athletes alike.",
    items: [
      { title: "Strength & cardio", text: "Racks, platforms, InTek dumbbells, plate-loaded and selectorized machines, a functional training floor and a full row of treadmills.", meta: "Open 7 days" },
      { title: "Group classes", text: "Group Strength, Pump, Cardio Boxing, FightFit, Zumba, Pilates and yoga, plus a Fitness On Demand kiosk with thousands of virtual classes.", meta: "Included with membership" },
      { title: "Personal training", text: "Private one-on-one or semi-private training in groups of up to three, with nine certified trainers including a physical therapist.", meta: "Free consultation" },
      { title: "Infrared sauna", text: "A private single-person infrared sauna. Half-hour sessions by appointment, open to members and non-members.", meta: "$25 / session" }
    ],
    gallery: [
      ["img/floor.jpg", "The main training floor"],
      ["img/cardio.jpg", "The cardio deck"],
      ["img/racks.jpg", "Power racks and platforms"],
      ["img/sauna.jpg", "The infrared sauna"],
      ["img/studio.jpg", "The group fitness studio"]
    ]
  },

  schedule: {
    eyebrow: "GroupX",
    title: "Classes all week.",
    sub: "In-person classes, included with every membership. Between classes, the Fitness On Demand kiosk runs thousands of virtual workouts. Bring your own gloves for Cardio Boxing.",
    dayNote: "Group classes are included with every membership.",
    days: [
      { day: "Monday", classes: [["8:00am", "Group Strength", ""], ["5:30pm", "Cardio Boxing", ""]] },
      { day: "Tuesday", classes: [["8:00am", "Pump & Tone", ""], ["9:00am", "Gentle Hatha Yoga", ""], ["5:00pm", "Cardio Core / Tone & Stretch", ""], ["5:45pm", "Zumba", ""]] },
      { day: "Wednesday", classes: [["5:00pm", "Pump", ""], ["6:00pm", "Pilates", ""]] },
      { day: "Thursday", classes: [["8:00am", "FightFit", ""], ["9:00am", "Moderate Hatha Yoga", ""], ["5:30pm", "Zumba", ""], ["6:45pm", "Cardio Boxing", ""]] },
      { day: "Friday", classes: [["7:00am", "Strength & Stretch", ""]] },
      { day: "Saturday", classes: [["8:00am", "Pump", ""], ["9:15am", "Zumba", ""]] }
    ]
  },

  about: {
    eyebrow: "Personal training",
    title: "A trainer who fits your goals.",
    paragraphs: [
      "Every personal training journey at Fitness500 starts with a free consultation, so you can find the trainer who's the best fit. Each trainer brings different skills, from strength and sports performance to nutrition and functional training.",
      "Train one-on-one, or bring up to two friends for semi-private training: a cost-effective way to get a certified trainer and a plan built for your group. Nutrition consultations are available too."
    ],
    chips: ["Free consultation", "Private or semi-private", "Nutrition coaching"],
    image: "img/training.jpg",
    alt: "A trainer coaching a member at Fitness500 Club"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Monthly, prepaid or by the day.",
    sub: "Every membership includes the full club, group classes and the Peloton Center.",
    groups: [
      { name: "Monthly", note: "Enrollment fee currently $0", rows: [["18 month (most popular)", "$39/mo"], ["6 month", "$45/mo"]] },
      { name: "Paid in full · VIP", note: "Includes VIP towel service", rows: [["1 week", "$59"], ["1 month", "$99.99"], ["2 months", "$199.99"], ["3 months", "$269.99"], ["4 months", "$319.99"], ["1 year", "$499.99"]] },
      { name: "Student, senior & military", note: "Paid in full · show ID on first visit", rows: [["1 month", "$89.99"], ["2 months", "$183.99"], ["3 months", "$244.99"], ["4 months", "$289.99"], ["1 year", "$449.99"], ["Day pass (anyone)", "$20"]] }
    ],
    fine: "The 18-month membership includes towel service and a free fitness consultation. Senior rates are for members over 65. Prepaid memberships can't be frozen or cancelled. Join after a day pass and the front desk turns your $20 into a credit on your account. Many health insurers reimburse $100–$400 a year for a gym membership."
  },

  amenities: {
    eyebrow: "At the club",
    title: "More than a gym floor.",
    items: [
      "Peloton Center", "Infrared sauna", "Executive locker rooms", "Towel service", "Functional training floor", "Group classes",
      "Fitness On Demand", "Private & semi-private PT", "Nutrition consultations", "Workout drinks & bars", "Merchandise", "Speed Pass packs"
    ]
  },

  quotes: {
    eyebrow: "From our members",
    title: "What members say.",
    items: [
      ["They have everything you'd want in a gym with no frills. It's perfect. Every gym across the country should model itself after this place.", "Daniel S."],
      ["The staff always says hello when you walk in and the personal trainers are very friendly and helpful. The equipment is clean and plentiful.", "Erica"],
      ["Great gym for amateurs and athletes alike. The staff is friendly, the trainers are awesome, and the gear is perfect for complete strength training.", "Jessica"]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Start with a free consultation.",
    sub: "Tell us what you're after and we'll match you with a certified trainer or get your membership set up.",
    formTitle: "Book your free consultation",
    interests: ["Free fitness consultation", "18-month membership", "Prepaid membership", "Personal training", "Semi-private training", "Infrared sauna", "Day pass"],
    submit: "Send"
  },

  contact: {
    address: "540 Main Street, Hyannis, MA 02601",
    phone: "(508) 815-4520",
    email: "",
    hours: ["Mon–Fri 5am–9pm", "Sat 6am–6pm", "Sun 6am–4pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Fitness500: prices, classes, the sauna…",
    greeting: "Hi! I'm the Fitness500 Club Hyannis assistant. Ask me about memberships, day passes, classes, personal training, the infrared sauna or our hours.",
    suggestions: ["How much is a membership?", "Do you have a day pass?", "How does the infrared sauna work?", "What classes are on Tuesday?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Fitness500 team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Fitness500 team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "contract"],
        a: "Our most popular membership is 18 months at $39 a month, with group classes, the Peloton Center, towel service and a free fitness consultation included. There's also a 6-month option at $45 a month. The enrollment fee is currently $0.\n\nPrefer to pay up front? Prepaid VIP memberships run from $99.99 for a month to $499.99 for a year.",
        follow: "Do you have a day pass?" },
      { topic: "Day pass", weight: 3, keys: ["day pass", "drop in", "drop-in", "week pass", "visiting", "vacation", "one day", "single visit", "guest"],
        a: "A day pass is $20 and a week pass is $59. If you decide to join, see the front desk on your way out and we'll turn your $20 into a credit on your account.\n\nGuests just fill out a guest register and leave keys or an ID at the front desk while they work out." },
      { topic: "Free trial", weight: 3, keys: ["free trial", "trial", "try it", "try us", "free pass", "free day"],
        a: "First-time visitors can get a free 1-day trial pass. You need to be 18+ and a local Massachusetts resident with a valid ID. Trial passes aren't valid during school breaks, from December 20 to January 31, or between Memorial Day and Labor Day; during those times a $20 day pass is the way to go." },
      { topic: "Prepaid & summer memberships", weight: 3, keys: ["prepaid", "paid in full", "pay up front", "summer", "short term", "few months", "seasonal"],
        a: "Prepaid VIP memberships include the full club, VIP towel service, Peloton and group classes: 1 week $59, 1 month $99.99, 2 months $199.99, 3 months $269.99, 4 months $319.99 or a year for $499.99. Prepaid memberships can't be frozen or cancelled." },
      { topic: "Student, senior & military", weight: 3, keys: ["student", "senior", "military", "veteran", "over 65", "college"],
        a: "Students, seniors over 65 and military get discounted prepaid memberships: $89.99 for a month, $183.99 for 2, $244.99 for 3, $289.99 for 4 or $449.99 for a year. Just show your ID on your first visit." },
      { topic: "Infrared sauna", weight: 3, keys: ["sauna", "infrared", "detox", "recovery"],
        a: "Our private single-person infrared sauna is open to members and non-members. Sessions are a half hour, $25 each, by appointment only; 10-packs are available too. Ask about our sauna reward system!\n\nWant me to have the team book you a session? What's your name?",
        capture: true },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "coach", "one on one", "1 on 1", "semi-private", "semi private", "consultation"],
        a: "Every new client starts with a free fitness consultation with a certified trainer, no membership required. From there you can train one-on-one, or semi-privately in a group of up to three. We have nine certified trainers, including a physical therapist.\n\nI'll have the team set up your free consultation. What's your name?",
        capture: true },
      { topic: "Group classes", weight: 1, keys: ["classes", "groupx", "group x", "zumba", "yoga", "pilates", "boxing", "fightfit", "pump", "schedule"],
        a: "We run in-person classes six days a week: Group Strength, Pump, Pump & Tone, Cardio Boxing, FightFit, Zumba, Pilates, Hatha Yoga and more, all included with membership. Between classes, the Fitness On Demand kiosk has thousands of virtual workouts. Ask me about any day to see what's on." },
      { topic: "Peloton", weight: 3, keys: ["peloton", "spin", "cycling", "bike"],
        a: "We're home to Cape Cod's only Peloton Center, included with every membership and prepaid VIP pass." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "weekend", "early", "late"],
        a: "We're open Monday to Friday 5am–9pm, Saturday 6am–6pm and Sunday 6am–4pm." },
      { topic: "Freeze or cancel", weight: 3, keys: ["cancel", "freeze", "pause", "hold", "going away"],
        a: "You can freeze your membership for up to three months a year and keep your current rate; just call or stop by. Changes to monthly billing need 30 days' notice. Prepaid memberships can't be frozen or cancelled." },
      { topic: "Insurance reimbursement", weight: 3, keys: ["insurance", "reimburse", "health plan", "cape cod healthcare", "cchc"],
        a: "Most health insurance companies reimburse $100–$400 a year for a gym membership, so check with your provider. Cape Cod Healthcare employees: show your CCHC ID on your first visit." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "main street", "hyannis"],
        a: "We're at 540 Main Street in Hyannis. Call us any time at (508) 815-4520." }
    ]
  },

  bts: {
    sampleTopic: "Free fitness consultation",
    recentLeads: [["Brian Sullivan", "Website chat · 18-month membership", "Joined"], ["Megan Costa", "Website form · Infrared sauna", "Booked"]],
    reply: {
      subject: "Your free fitness consultation, {first}",
      body: "Hi {first},\n\nThanks for your interest in Fitness500 Club! {asked}\n\nEvery new member starts with a free consultation with a certified personal trainer, no membership required. Just reply with a day and time that works and we'll match you with the right trainer. Our 18-month membership is $39 a month with classes, Peloton and towel service included.\n\nSee you soon,\nFitness500 Club Hyannis\n(508) 815-4520"
    },
    followups: [
      ["Day 1", "“Ready for your free consultation, {first}? Pick a time and we'll match you with a trainer.”"],
      ["Day 3", "“Classes, Peloton and towel service are all included. Want to see this week's schedule?”"],
      ["Day 7", "“$39 a month and $0 to enroll. Want us to get you set up?”"]
    ],
    report: [["52", "new enquiries"], ["21", "came in for a consultation"], ["11", "new members"], ["$429", "in new monthly dues"]],
    cta: {
      title: "Want this running at Fitness500?",
      text: "Right now your contact page still asks people about “visiting with us this summer” and warns that you're getting a high volume of inquiries, and the personal training page tells new clients a trainer will be in touch “within a week.” Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
