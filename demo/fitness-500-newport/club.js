/* Fitness500 Club Newport, Bellevue Gardens, 181 Bellevue Ave, Unit 12,
   Newport RI 02840. (401) 249-0544, info@fitness500newport.com (site
   /infrared-sauna/ and the Facebook page). Corporate memberships:
   Anthony@fitness500newport.com (/specials-promos/). No owner or manager
   named publicly, so alerts go to "the Fitness500 Newport team".
   Sister club of Fitness500 Club Hyannis (demo/fitness-500/); this demo is
   for the NEWPORT club only. Newport members can use the Hyannis club
   (FAQ #7), at that club's pricing.
   Facts come from fitness500newport.com: /, /join-today/single-membership/,
   /pre-paid-memberships/, /day-pass/, /speed-pass-2/, /salve-regina-university/,
   /specials-promos/, /faqs/, /free-trial-membership/, /infrared-sauna/,
   /personal-training/, /amenities-1/, /towel-service/, /guest-policy/,
   /freeze-cancel/, /billing-questions/, /yoga-group-x/, plus the linked
   Health Club Systems join pages (processing fee $0, $49 annual club
   enhancement fee, towel add-on $8/mo, student plan $40/mo), checked
   2026-12-05. Reviews are testimonials published on their home page.
   Left out on purpose: the "Buy 5 get 5 sauna sessions" popup, the S-S-M
   1-year price (blank on their page), group class schedule (yoga is
   "cancelled indefinitely"), and the FAQ's "freeze as long as you need"
   line, which conflicts with /freeze-cancel/ ("up to three months").
   Pitch angles: /personal-training/ says "a trainer will be in contact
   with you within a week"; /yoga-group-x/ (still in the main menu) says
   "Until Further notice Yoga has been cancelled indefinitely". Photos are
   their own, from the Newport site's photo gallery (uploaded 2023/03). */
window.CLUB = {
  slug: "fitness-500-newport",
  name: "Fitness500 Club Newport",
  shortName: "Fitness500 Newport",
  monogram: "500",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Fitness500 Newport team",
  website: "fitness500newport.com",
  chatSource: "Fitness500 Club Newport's own website",

  colors: {
    ink: "#141c2b",
    "ink-2": "#46506a",
    "ink-3": "#8890a2",
    paper: "#f6f8f9",
    soft: "#e6f2f3",
    line: "#d8e1e5",
    accent: "#00838a",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Lato", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["The club", "#services"], ["Training", "#about"], ["Memberships", "#pricing"], ["Reviews", "#reviews"]],

  hero: {
    eyebrow: "Newport, RI · Bellevue Gardens",
    title: "Newport's premier fitness facility.",
    sub: "A bright, spotless club on Bellevue Avenue: racks, bumper plates, dumbbells and kettlebells, a full cardio floor, a functional training area, an infrared sauna and certified personal trainers. Free parking validation for members and guests.",
    image: "img/hero.jpg",
    alt: "The strength floor at Fitness500 Club Newport",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "181 Bellevue Ave, Newport · (401) 249-0544"
  },

  offer: {
    label: "For new members",
    title: "A free fitness consultation.",
    sub: "All of our personal trainers are certified and available for a free fitness evaluation. Every new member also gets a complimentary infrared sauna visit.",
    cta: "Book my free consultation"
  },

  services: {
    eyebrow: "Fitness500 Club Newport",
    title: "Clean, well equipped, never too crowded.",
    sub: "Short visit or long stay, we offer every membership from a single day to a year and beyond, plus family, corporate, student, senior and military options.",
    items: [
      { title: "Strength & cardio", text: "Racks and rigs, bumper plates, dumbbells, kettlebells, plate-loaded and selectorized machines, plus treadmills and iFit bikes by Freemotion.", meta: "Open 7 days" },
      { title: "Personal training", text: "Certified trainers who offer one-on-one sessions and small group training, starting with a free consultation to find the right fit.", meta: "Free consultation" },
      { title: "Infrared sauna", text: "Private infrared sauna sessions by appointment, open to members and non-members. Ten 30-minute sessions for $250.", meta: "Call to book" },
      { title: "Free parking", text: "In-club parking validation for members and guests, good for 4 hours from the time you enter the lot.", meta: "Bellevue Gardens" }
    ],
    gallery: [
      ["img/weights.jpg", "Dumbbells and benches at Fitness500 Newport"],
      ["img/rig.jpg", "The functional training rig with bumper plates"],
      ["img/cardio.jpg", "The treadmill row"],
      ["img/sauna.jpg", "The infrared sauna"],
      ["img/lockers.jpg", "The executive locker room"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Personal training",
    title: "Structure, accountability and a plan that fits.",
    paragraphs: [
      "Our certified trainers introduce you to an effective routine and build it efficiently, so before long you have the confidence to decide what's right for you. Stuck in a rut? A trainer will jump-start your motivation and your routine.",
      "It starts with a free consultation, so you can decide which trainer is the best fit. Several of our trainers also run small group training."
    ],
    chips: ["Free consultation", "One-on-one", "Small group training"],
    image: "img/floor.jpg",
    alt: "The functional training turf and strength floor"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Monthly, prepaid or by the visit.",
    sub: "Join online in a few minutes, or stop by and ask for a tour.",
    groups: [
      { name: "Monthly", note: "$0 processing fee", rows: [["VIP-1 · 12 payments", "$50/mo"], ["VIP-2 · 6-payment minimum", "$55/mo"], ["Student (current ID)", "$40/mo"], ["Towel service add-on", "$8/mo"]] },
      { name: "Paid in full · VIP", note: "Can't be frozen or refunded", rows: [["1 week", "$59.99"], ["1 month", "$99.99"], ["2 months", "$179.99"], ["3 months", "$249.99"], ["4 months", "$299.99"], ["5 months", "$330"], ["1 year", "$599.99"]] },
      { name: "Student, senior & military", note: "Paid in full · show ID on first visit", rows: [["1 month", "$89.99"], ["2 months", "$163.99"], ["3 months", "$224.99"], ["4 months", "$269.99"], ["5 months", "$296"], ["Day pass (anyone)", "$20"]] }
    ],
    fine: "Monthly memberships include a $49 annual club enhancement fee. Senior rates are for members over 65. Speed Pass packs never expire and can scan in family and friends: 10 visits for $182 up to 60 for $780. Buy a $20 day pass and the front desk can turn it into a $20 credit if you join. Family, group and corporate memberships: see the club. Many health insurers reimburse $100–$400 a year for a gym membership."
  },

  amenities: {
    eyebrow: "At the club",
    title: "More than a gym floor.",
    items: [
      "Infrared sauna", "Executive locker rooms", "Towel service", "Functional training area", "iFit bikes by Freemotion", "Bumper plates & platforms",
      "Personal training", "Small group training", "Smoothie bar", "Merchandise", "Free 4-hour parking", "Speed Pass packs"
    ]
  },

  quotes: {
    eyebrow: "From our members",
    title: "What members say.",
    items: [
      ["What Newport was missing! Great location, nice + plentiful equipment, awesome clean space.", "Marta P."],
      ["Never too crowded and the equipment is brand new and very well maintained. They have bumper plates, dumbbells, kettlebells and plenty of space to accommodate whatever your training needs are.", "Andrew K."],
      ["This gym excels in two key areas: cleanliness and equipment quality. It's truly a 5-star experience.", "Michael W."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Stop by and ask for a tour.",
    sub: "Tell us what you're after and we'll set up your tour, your free consultation or your membership.",
    formTitle: "Plan your first visit",
    interests: ["Club tour", "Free fitness consultation", "Monthly membership", "Prepaid membership", "Personal training", "Infrared sauna", "Day pass", "Corporate membership"],
    submit: "Send"
  },

  contact: {
    address: "181 Bellevue Ave, Unit 12, Newport, RI 02840",
    phone: "(401) 249-0544",
    email: "info@fitness500newport.com",
    hours: ["Mon–Fri 5am–9pm", "Sat 7am–6pm", "Sun 7am–4pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Fitness500 Newport: prices, day passes, the sauna…",
    greeting: "Hi! I'm the Fitness500 Club Newport assistant. Ask me about memberships, day passes, personal training, the infrared sauna, parking or our hours.",
    suggestions: ["How much is a membership?", "Can I get a day pass?", "Is parking free?", "How does the infrared sauna work?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Fitness500 Newport team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Fitness500 Newport team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "contract"],
        a: "Our VIP-1 membership is $50 a month over 12 payments, and VIP-2 is $55 a month with a 6-payment minimum. There's a $0 processing fee and a $49 annual club enhancement fee, and you can add towel service for $8 a month.\n\nPrefer to pay up front? Prepaid VIP memberships run from $99.99 for a month to $599.99 for a year.",
        follow: "Can I get a day pass?" },
      { topic: "Day pass", weight: 3, keys: ["day pass", "drop in", "drop-in", "week pass", "visiting", "vacation", "one day", "single visit", "guest", "in town"],
        a: "A day pass is $20, valid the day you buy it, and you can grab it online before you arrive. If you decide to join, see the front desk on your way out and we'll turn the $20 into a credit on your account. A 1-week VIP pass is $59.99.\n\nGuests fill out a guest register and leave keys or an ID at the front desk while they work out." },
      { topic: "Free trial", weight: 3, keys: ["free trial", "trial", "try it", "try us", "free pass", "free day"],
        a: "First-time visitors can get a free 1-day trial pass: you need to be 18+ and an Aquidneck Island resident with a Rhode Island driver's license or ID. Trial passes aren't valid during school breaks, from December 20 to January 31, or between Memorial Day and Labor Day; during those times a $20 day pass is the way to go." },
      { topic: "Speed Pass", weight: 3, keys: ["speed pass", "punch card", "visit pack", "10 pack", "class pack", "never expire"],
        a: "Speed Pass is cheaper and faster than buying day passes. Packs never expire and you can scan in family and friends: 10 visits $182, 20 for $343.20, 30 for $483.60, 40 for $603.20, 50 for $702 or 60 for $780." },
      { topic: "Prepaid & seasonal memberships", weight: 3, keys: ["prepaid", "paid in full", "pay up front", "summer", "short term", "few months", "seasonal", "half the year"],
        a: "Prepaid VIP memberships: 1 week $59.99, 1 month $99.99, 2 months $179.99, 3 months $249.99, 4 months $299.99, 5 months $330 or a year for $599.99. Prepaid memberships can't be frozen or cancelled for a refund." },
      { topic: "Student, senior & military", weight: 3, keys: ["student", "senior", "military", "veteran", "over 65", "college", "salve"],
        a: "Students with a current ID can join monthly for $40 a month. Students, seniors over 65 and military also get discounted prepaid memberships: $89.99 for a month, $163.99 for 2, $224.99 for 3, $269.99 for 4 or $296 for 5. Just show your ID on your first visit." },
      { topic: "Infrared sauna", weight: 3, keys: ["sauna", "infrared", "detox", "recovery"],
        a: "Our infrared sauna is open to members and non-members, by appointment only. Right now you can get ten 30-minute sessions for $250, and every new member gets a complimentary sauna visit.\n\nWant me to have the team book you a session? What's your name?",
        capture: true },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "coach", "one on one", "1 on 1", "small group", "consultation", "evaluation"],
        a: "All of our personal trainers are certified and offer a free fitness consultation, so you can pick the trainer who's the best fit. Several of them also run small group training.\n\nI'll have the team set up your free consultation. What's your name?",
        capture: true },
      { topic: "Parking", weight: 3, keys: ["parking", "validation", "where do i park", "parking lot"],
        a: "Yes, parking is free for members and guests. We validate in the club, and it's good for 4 hours from the time you enter the Bellevue Gardens lot." },
      { topic: "Group classes", weight: 2, keys: ["classes", "class", "yoga", "groupx", "group x", "pilates", "zumba", "spin class"],
        a: "Yoga is on hold for now, so the best way to train with a group here is small group training with one of our certified trainers. Want me to have the team tell you what's running? What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "weekend", "early", "late"],
        a: "We're open Monday to Friday 5am–9pm, Saturday 7am–6pm and Sunday 7am–4pm." },
      { topic: "Freeze or cancel", weight: 3, keys: ["cancel", "freeze", "pause", "on hold", "going away", "buy out", "buyout"],
        a: "You can put your membership on freeze; just call or stop by the club. Once your membership term is complete you can cancel with 30 days' notice. If your term isn't up yet, there's a $100 buy-out fee, paid at the club. Prepaid memberships can't be frozen or refunded." },
      { topic: "Corporate & family", weight: 3, keys: ["corporate", "company", "employer", "employees", "family", "group membership", "partner", "spouse"],
        a: "We offer corporate memberships and family/group memberships. For corporate rates, email Anthony@fitness500newport.com; for family plans, the front desk will walk you through the options at (401) 249-0544." },
      { topic: "Hyannis club", weight: 3, keys: ["hyannis", "cape cod", "other location", "other club"],
        a: "Yes, Newport members can use our Hyannis, MA club too; you'll be subject to that club's pricing for the visits there." },
      { topic: "Insurance reimbursement", weight: 3, keys: ["insurance", "reimburse", "health plan"],
        a: "Most health insurance companies reimburse $100–$400 a year for a gym membership, so check with your provider about their health club reimbursement plan." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "bellevue", "newport"],
        a: "We're at 181 Bellevue Ave, Unit 12, in the Bellevue Gardens shopping center in Newport, with free 4-hour parking validation. Call us any time at (401) 249-0544." }
    ]
  },

  bts: {
    sampleTopic: "Free fitness consultation",
    recentLeads: [["Kevin Pereira", "Website chat · VIP-1 membership", "Joined"], ["Lauren Medeiros", "Website form · Infrared sauna", "Booked"]],
    reply: {
      subject: "Your free fitness consultation, {first}",
      body: "Hi {first},\n\nThanks for your interest in Fitness500 Club Newport! {asked}\n\nEvery new member can start with a free fitness consultation with one of our certified trainers, plus a complimentary infrared sauna visit. Just reply with a day and time that works, or stop by and ask for a tour. Parking is free with in-club validation.\n\nSee you soon,\nFitness500 Club Newport\n(401) 249-0544"
    },
    followups: [
      ["Day 1", "“Ready for your free consultation, {first}? Pick a time and we'll match you with a trainer.”"],
      ["Day 3", "“Your first sauna visit is on us when you join. Want to come see the club?”"],
      ["Day 7", "“VIP-1 is $50 a month with a $0 processing fee. Want us to get you set up?”"]
    ],
    report: [["38", "new enquiries"], ["15", "came in for a tour"], ["8", "new members"], ["$400", "in new monthly dues"]],
    cta: {
      title: "Want this running at Fitness500 Newport?",
      text: "Right now your personal training page tells new clients that “a trainer will be in contact with you within a week,” and the Yoga / GroupX page in your main menu says yoga “has been cancelled indefinitely.” Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
