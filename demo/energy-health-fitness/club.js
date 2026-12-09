/* Energy Health & Fitness, 59 Field Street, Torrington CT 06790.
   Locally owned gym with personal training, group classes, FUEL smoothie bar and
   an in-house Wellness Center (Melissa Meyer, APRN). Owners per /about/:
   Dina & Brett Cateno. Phone (860) 496-9100.
   Facts come from bestgymct.com (/, /memberships/, /group-classes-torrington/,
   /personal-training/, /about/, /contact/, /meet-brett/, /nutrition/, /fuel-bar/,
   /wellness-center/), checked 2026-12-08. Contact page lists dinacateno@gmail.com;
   the footer link text reads energymanagers59@gmail.com but its mailto goes to
   dinacateno@gmail.com. Class schedule is "Winter 2026"; classes are booked in
   the MemberMe+ app. Photos are the club's own (facilities, Brett, spin, yoga,
   lounge). Logo from the site. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "energy-health-fitness",
  name: "Energy Health & Fitness",
  shortName: "Energy",
  monogram: "EHF",
  logo: "img/logo.png",
  contactPerson: "Dina and Brett",
  contactPlural: true,
  website: "bestgymct.com",

  colors: {
    ink: "#1b2350",
    "ink-2": "#464d73",
    "ink-3": "#8a8fa8",
    paper: "#f8f8f5",
    soft: "#edeee9",
    line: "#dcdee0",
    accent: "#243179",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["Classes", "#schedule"], ["Training", "#services"], ["Memberships", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Torrington, CT · Locally owned · Gym, training & wellness",
    title: "Train hard. Feel energized.",
    sub: "Northwest Connecticut's health and wellness facility: a full gym, group classes, personal training, a smoothie bar and an in-house wellness center, all in one renovated factory building.",
    image: "img/hero.jpg",
    alt: "The gym floor at Energy Health & Fitness",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "59 Field Street, Torrington · (860) 496-9100"
  },

  offer: {
    label: "Try a class",
    title: "Studio classes from $10.",
    sub: "Members pay $10 a class, or 10 studio classes for $90. Spin, Zumba, cardio, core and more, booked through the MemberMe+ app.",
    cta: "Ask about classes"
  },

  services: {
    eyebrow: "Energy Health & Fitness",
    title: "More than a gym.",
    sub: "11,500 sq ft of repurposed factory space with oversized windows, free parking for up to 100 cars, and the widest range of equipment in Northwest Connecticut.",
    items: [
      { title: "Personal training", text: "One-on-one coaching with goal-specific programming and form correction, or semi-private groups of 2 to 6 with a certified coach.", meta: "Consultation $75" },
      { title: "Group classes", text: "Spin & Sculpt, Cardio / Core, Tabata, Zumba, Anita's Strength & Spirit and semi-private groups, all week.", meta: "From $10 a class" },
      { title: "Nutrition coaching", text: "Practical, flexible coaching with Dina Cateno, a certified nutrition coach and master health and wellness coach.", meta: "Book a consultation" },
      { title: "FUEL smoothie bar", text: "Protein smoothies, bowls, cold-pressed juice, coffee, matcha and chai, made fresh inside the gym.", meta: "Pickup & delivery" },
      { title: "Wellness Center", text: "APRN-led IV therapy, hormone care, medical weight loss and injections, by appointment inside the building.", meta: "IV drips from $119" }
    ],
    gallery: [
      ["img/hero.jpg", "The gym floor at Energy Health & Fitness"],
      ["img/training.jpg", "A personal training session"],
      ["img/spin.jpg", "Members in a spin class"],
      ["img/yoga.jpg", "Outdoor yoga with the factory building behind"],
      ["img/lounge.jpg", "The lounge area inside Energy"]
    ]
  },

  schedule: {
    eyebrow: "Winter 2026 classes",
    title: "Classes all week.",
    sub: "Register through the MemberMe+ app to reserve your spot. Member drop-in is $10 for studio classes and $25 for semi-private groups.",
    days: [
      { day: "Monday", classes: [["5:30am", "Spin & Sculpt", "Anne"], ["8:30am", "Cardio / Core", "Anne"], ["10:00am", "Semi-Private Senior Group", ""], ["11:00am", "Anita's Strength & Spirit", "Anita"], ["5:30pm", "Zumba", "Chris"], ["5:30pm", "Semi-Private Group", "Kristen"]] },
      { day: "Tuesday", classes: [["5:30pm", "Semi-Private Group", "Kerry"]] },
      { day: "Wednesday", classes: [["5:00pm", "Anita's Strength & Spirit", "Anita"], ["5:00pm", "Semi-Private Group", "Brett"]] },
      { day: "Thursday", classes: [["10:00am", "Semi-Private Senior Group", ""], ["5:30pm", "Semi-Private Group", "Brett"]] },
      { day: "Friday", classes: [["5:30am", "Spin & Sculpt", "Anne"], ["8:30am", "Tabata", "Anne"], ["5:00pm", "Semi-Private Group", "Kristen"]] },
      { day: "Saturday", classes: [["9:30am", "Brett's Build & Burn Group", "Brett"]] }
    ]
  },

  about: {
    eyebrow: "Meet the owners",
    title: "Family-run, locally owned.",
    paragraphs: [
      "Energy is owned by Dina and Brett Cateno. Brett is the Lead Trainer, NASM and AFAA certified since 2012, a former competitive bodybuilder who specializes in corrective exercise with PreScript, and was voted Best Personal Trainer by Litchfield Magazine readers in 2025 and 2026.",
      "Dina is a certified nutrition coach (NASM) and master health and wellness coach (ASFA). Together they built the only locally owned gym in the area that brings training, health, nutrition and recovery under one roof."
    ],
    chips: ["Corrective exercise", "Nutrition coaching", "Free parking", "Clean showers"],
    image: "img/brett.jpg",
    alt: "Brett Cateno on the gym floor"
  },

  pricing: {
    eyebrow: "Memberships & training",
    title: "Clear prices, no fine print.",
    sub: "Silver Sneakers, Renew Active and most other Medicare Supplement plans are supported.",
    groups: [
      { name: "Pay-as-you-go", note: "No contract, no fees", rows: [["One month", "$59.99"], ["Three months", "$159.00"], ["Six months", "$299.00"], ["One year", "$549.00"], ["Seniors (65+) & students (under 22)", "$35.00 / month"]] },
      { name: "12-month plan", note: "Automatic credit card payment only", rows: [["Billed monthly", "$12 / week"], ["One-time start-up charge", "$69.00"]] },
      { name: "Personal training", note: "Fitness consultation first: $75", rows: [["1 session", "$100"], ["8 + 1 bonus sessions", "$800"], ["12 + 2 sessions", "$1,200"], ["Semi-private, 2 sessions / week", "$49 / week"], ["Semi-private, 3 sessions / week", "$59 / week"]] },
      { name: "Classes", note: "Studio classes via the MemberMe+ app", rows: [["Member drop-in", "$10"], ["10 studio classes", "$90"], ["Semi-private group drop-in", "$25"], ["Anita's Strength & Spirit", "$15"]] }
    ],
    fine: "Semi-private training includes gym membership and studio classes. Contract memberships are signed in person at the gym."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything under one roof.",
    items: [
      "11,500 sq ft", "Cardio", "Free parking for 100 cars", "Clean showers", "Sweat towels provided", "Water-bottle filler",
      "Spin classes", "Zumba", "Personal training", "Nutrition coaching", "FUEL smoothie bar", "Wellness Center"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Membership", "Personal training", "Semi-private training", "Group classes", "Nutrition coaching", "Wellness Center", "Senior / student rate"],
    submit: "Send"
  },

  contact: {
    address: "59 Field Street, Torrington, CT 06790",
    phone: "(860) 496-9100",
    email: "dinacateno@gmail.com",
    hours: ["Mon–Fri 5:00am–8:00pm", "Sat 7:00am–3:00pm", "Sun 9:00am–2:00pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Energy: prices, classes, training…",
    greeting: "Hi! I'm the Energy Health & Fitness assistant. Ask me about memberships, classes, personal training, hours or anything else.",
    suggestions: ["How much is a membership?", "How much is personal training?", "What are your hours?", "What classes do you have?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Dina or Brett get back to you directly.",
    done: "Got it, {first}! I've passed this to Dina and Brett, and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "contract", "pay as you go"],
        a: "Pay-as-you-go memberships have no contract and no fees:\n• One month: $59.99\n• Three months: $159\n• Six months: $299\n• One year: $549\n\nThere's also a 12-month plan at $12 a week with a one-time $69 start-up charge, and a $35 a month rate for seniors and students.",
        follow: "Do you take Silver Sneakers?" },
      { topic: "Senior & student", weight: 3, keys: ["senior", "student", "over 65", "under 22", "college", "retired"],
        a: "Seniors (over 65) and students (under 22) get a no-commitment special of $35 a month. We also host semi-private senior groups on Monday and Thursday at 10:00am, which require pre-registration ($25)." },
      { topic: "Medicare plans", weight: 3, keys: ["silver sneakers", "silversneakers", "renew active", "medicare", "supplement", "insurance"],
        a: "Yes. We support Silver Sneakers, Renew Active and most other Medicare Supplement plans. Call (860) 496-9100 with any questions about your plan." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "one-on-one", "coach", "training price", "training cost"],
        a: "One-on-one sessions are one hour of personalized training: $100 for a single session, 8 + 1 bonus sessions for $800, or 12 + 2 sessions for $1,200. You start with a $75 fitness consultation (conversation, movement assessment and body scan).\n\nWant me to have Dina or Brett reach out to set it up? What's your name?",
        capture: true },
      { topic: "Semi-private training", weight: 3, keys: ["semi-private", "semi private", "small group", "group training"],
        a: "Semi-private training is one coach with 2 to 6 clients, meeting weekly: Basic is 2 sessions a week for $49 a week, and CrossTraining is 3 sessions a week for $59 a week. It includes gym membership and studio classes.\n\nI can have Dina or Brett reach out to get you started. What's your name?",
        capture: true },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "spin", "zumba", "tabata", "cardio", "group fitness", "schedule", "drop in", "drop-in", "memberme"],
        a: "Winter classes include Spin & Sculpt (Mon and Fri 5:30am), Cardio / Core (Mon 8:30am), Tabata (Fri 8:30am), Zumba (Mon 5:30pm) and Anita's Strength & Spirit (Mon 11:00am, Wed 5:00pm). Register through the MemberMe+ app to reserve your spot.\n\nMember drop-in is $10 a class, or 10 studio classes for $90." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "sunday", "saturday", "weekend"],
        a: "We're open Monday to Friday 5:00am to 8:00pm, Saturday 7:00am to 3:00pm and Sunday 9:00am to 2:00pm." },
      { topic: "Location & parking", keys: ["where", "address", "location", "direction", "parking", "field street", "torrington"],
        a: "We're at 59 Field Street in Torrington, CT 06790, in 11,500 sq ft of repurposed factory space with free parking for up to 100 cars. Call (860) 496-9100." },
      { topic: "FUEL bar", weight: 3, keys: ["smoothie", "coffee", "fuel", "juice", "matcha", "chai", "protein shake", "cafe"],
        a: "FUEL is our in-house bar with protein smoothies, smoothie bowls, cold-pressed juices, coffee and espresso, matcha, chai and refreshers. You can order pickup or delivery online." },
      { topic: "Nutrition", weight: 3, keys: ["nutrition", "diet", "meal plan", "macros", "weight loss", "lose weight", "dina"],
        a: "Dina Cateno is a certified nutrition coach (NASM) and master health and wellness coach (ASFA). Coaching is flexible and sustainable, with no extreme diets. You can schedule a nutrition consultation.\n\nWant Dina to reach out? What's your name?",
        capture: true },
      { topic: "Wellness Center", weight: 3, keys: ["wellness", "iv drip", "iv therapy", "hormone", "injection", "peptide", "medical weight", "aprn", "clinic"],
        a: "The Energy Wellness Center is inside the gym and led by Melissa Meyer, APRN. It offers IV drip therapy (from $119), hormone therapy, medical weight loss and injections (from $30), by appointment. You can reach the clinic directly at (860) 288-7550." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit"],
        a: "We'd love to show you around! Tell us when works and we'll set it up. What's your name?",
        capture: true }
    ]
  },

  bts: {
    sampleTopic: "Personal training",
    recentLeads: [["Melissa Grant", "Website chat · Personal training", "Booked"], ["Jordan Pierce", "Website form · Membership", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Energy Health & Fitness! {asked}\n\nWe're open Mon–Fri 5:00am–8:00pm, Sat 7:00am–3:00pm and Sun 9:00am–2:00pm at 59 Field Street. Stop in or reply with a time that works and we'll show you around.\n\nSee you soon,\nEnergy Health & Fitness\n(860) 496-9100"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Want a look around first? We'll set up a visit whenever works for you.”"],
      ["Day 7", "“Memberships start at $59.99 a month with no contract. Want us to get you set up?”"]
    ],
    report: [["40", "new enquiries"], ["17", "came in for a visit"], ["7", "new members"], ["$420", "in new dues (7 members at the $59.99 monthly rate)"]],
    cta: {
      title: "Want this running at Energy?",
      text: "Right now, the memberships page says “Sorry, contract memberships are not available on-line”, and the class schedule says “Please register through the MemberMe+ app to reserve your spot.” Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
