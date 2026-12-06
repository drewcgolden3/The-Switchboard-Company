/* Tri-County Fitness, 7 Liberty Drive, Hebron CT 06248 (center of Hebron,
   across from the Hebron Post Office). Members-only gym, open 24/7/365 and
   unsupervised; visits are by appointment with an owner. Phone
   860.530.1373 (a landline; leave a message). Emails on the site:
   jeff@tri-countyfitness.com (Contact Us, training) and
   daver@tri-countyfitness.com (nutrition program, Facebook). Owners are not
   named beyond those emails. Trainer: Brian Dierberger (10+ years at TCF).
   Facts come from tri-countyfitness.com (Weebly: home, save-on-gas,
   equipment, register, training, about-us), the EZFacility registration
   page it links to, the Facebook page (facebook.com/tcountyfitness: "Always
   open", price range $$) and the Google Business Profile (4.6, 25 reviews,
   open 24 hours), checked 2026-12-05. No prices are published anywhere, so
   there is no pricing section; the chat captures pricing questions.
   Pitch angles: the training page's "Click Here for Pricing & Personal
   Training" button opens a contact sign-up form with no prices; the
   register page says to expect a confirmation email "within 1 to 3 days".
   Photos: hero is the Facebook cover photo; floor + exterior from the
   Google profile; functional room + Hebron festival table from Facebook;
   panorama from the site's home page banner. Logo is the Facebook profile
   picture. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "tri-county-fitness",
  name: "Tri-County Fitness",
  shortName: "TCF",
  monogram: "TCF",
  logo: "img/logo.jpg",
  contactPerson: "Jeff",
  website: "tri-countyfitness.com",

  colors: {
    ink: "#1b1c1f",
    "ink-2": "#4b4e54",
    "ink-3": "#8c9097",
    paper: "#f7f7f6",
    soft: "#f1e7e7",
    line: "#e2dfdf",
    accent: "#c4161c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["About", "#about"], ["Equipment", "#amenities"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Hebron, CT · Open 24/7/365",
    title: "Your gym in the center of Hebron.",
    sub: "A clean, convenient, members-only gym that never closes, with a full Hoist strength circuit, free weights, Matrix and Precor cardio and a functional training room. About 10 minutes from Andover, Marlborough, Colchester, Columbia and Lebanon.",
    image: "img/hero.jpg",
    alt: "The strength floor at Tri-County Fitness, with Hoist machines and free weights",
    position: "50% 60%",
    cta: "Book a visit with an owner",
    secondary: ["See the gym", "#services"],
    meta: "7 Liberty Drive, Hebron · across from the Post Office"
  },

  offer: {
    label: "For you",
    title: "A nutrition program at no cost.",
    sub: "Pair your training with Tri-County Fitness's no-cost nutrition program. Ask us and we'll send you the details.",
    cta: "Ask about nutrition"
  },

  services: {
    eyebrow: "Commit · Persist · Succeed",
    title: "All the equipment you need. Clean and convenient.",
    sub: "A full-service fitness center with state-of-the-art equipment, open to members around the clock, every day of the year.",
    items: [
      { title: "Open 24/7/365", text: "Members get in any time, day or night, every day of the year. Manage your membership with the MemberMe app on Apple or Android.", meta: "Members only" },
      { title: "Strength", text: "A full circuit of Hoist “Roc-It” selectorized machines, a functional trainer and cable machine, a Power Lift power rack and free weights by Power Lift and Hoist.", meta: "Hoist · Power Lift" },
      { title: "Cardio", text: "Matrix and Precor cardio, including Precor treadmills, crossramp ellipticals, upright and recumbent bikes, plus stair climbers.", meta: "Matrix · Precor" },
      { title: "Functional training room", text: "Rowers, kettlebells, conditioning ropes, TRX trainers, stability balls, jump ropes and resistance bands, with video workouts available.", meta: "TRX · ropes · kettlebells" }
    ],
    gallery: [
      ["img/floor.jpg", "Hoist strength machines and the dumbbell area"],
      ["img/panorama.jpg", "A wide view of the gym floor"],
      ["img/functional.jpg", "The functional training room"],
      ["img/community.jpg", "The Tri-County Fitness table at a Hebron community festival"],
      ["img/outside.jpg", "Tri-County Fitness at 7 Liberty Drive, Hebron"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "About us",
    title: "Local, and right in town.",
    paragraphs: [
      "In business for our 15th year, Tri-County Fitness is a full-service fitness center right in the center of Hebron, across from the Post Office on Liberty Drive.",
      "We're about 10 minutes from the center of Andover, Marlborough, Colchester, Columbia and Lebanon, so you save on gas, time and wear and tear on your car. The gym is unsupervised, so to visit, just set up an appointment with one of our owners and we'll show you around."
    ],
    chips: ["15th year", "Open 24/7/365", "4.6 on Google"],
    image: "img/community.jpg",
    alt: "The Tri-County Fitness table at a Hebron community festival"
  },

  pricing: null,

  amenities: {
    eyebrow: "Equipment",
    title: "Built for strength and cardio.",
    items: [
      "Hoist Roc-It machine circuit", "Functional trainer & cables", "Power Lift power rack", "Olympic bench (flat/incline/decline)",
      "Dumbbells & free weights", "Assisted dip & chin", "Precor treadmills", "Precor crossramp ellipticals",
      "Upright & recumbent bikes", "Stair climbers", "TRX & conditioning ropes", "Kettlebells & rowers"
    ]
  },

  quotes: {
    eyebrow: "4.6 on Google · 25 reviews",
    title: "What members say.",
    items: [
      ["This place is very clean too. I've belonged to several gyms but I love this one because I can exercise whenever I want!", "Gayle, Google review"],
      ["Super clean, lots of equipment to pick from, easy access.", "Google review"],
      ["Great place to workout.", "Google review"]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see the gym.",
    sub: "Tell us a little about you and we'll set up a time for you to visit and tour the gym with one of our owners.",
    formTitle: "Book a visit with an owner",
    interests: ["Membership", "A tour of the gym", "Personal training", "Nutrition program", "Something else"],
    submit: "Send"
  },

  contact: {
    address: "7 Liberty Drive, Hebron, CT 06248",
    phone: "860.530.1373",
    email: "jeff@tri-countyfitness.com",
    hours: ["Members: 24/7/365", "Visits by appointment with an owner"]
  },

  chat: {
    tip: "Hi! Ask me anything about Tri-County Fitness: 24/7 access, equipment, training…",
    greeting: "Hi! I'm the Tri-County Fitness assistant. Ask me about membership, 24/7 access, equipment, personal training, the nutrition program, or booking a visit.",
    suggestions: ["How much is a membership?", "Are you really open 24/7?", "Do you have personal training?", "Can I come see the gym?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Jeff get back to you directly.",
    done: "Got it, {first}! I've passed this to Jeff, and you'll have an email from us in a minute. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "rates", "sign up"],
        a: "Membership prices aren't posted online, so I'll have Jeff send you current rates. You're welcome to book a visit and tour with one of our owners first, and members can also buy a membership remotely through our online portal.\n\nWhat's your name?",
        capture: true, follow: "Can I come see the gym?" },
      { topic: "24/7 access", weight: 2, keys: ["24/7", "24 7", "24 hour", "24-hour", "all night", "overnight", "early", "late", "midnight", "holiday", "weekend", "365"],
        a: "Yes, we're open 24 hours a day, 7 days a week, 365 days a year, for members only. The gym is unsupervised, so there isn't always someone on site, but you can train whenever it suits you." },
      { topic: "Hours", keys: ["hour", "open", "close", "when", "staff"],
        a: "Members can train 24/7/365. The gym is unsupervised, so new visits are by appointment with one of our owners. Call 860.530.1373 or just tell me when suits you." },
      { topic: "Tour", weight: 3, keys: ["tour", "visit", "look around", "come see", "see the gym", "stop by", "come in", "appointment", "check it out"],
        a: "We'd love to show you around! Since the gym is unsupervised, visits are set up by appointment with one of our owners. Tell me a little about you and we'll set up a time.\n\nWhat's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "coach", "one on one", "brian"],
        a: "Yes! Our personal trainer, Brian Dierberger, has been with Tri-County Fitness for over 10 years and brings great insight and education to the people he works with. I'll have Jeff send you training options and pricing.\n\nWhat's your name?",
        capture: true },
      { topic: "Nutrition program", weight: 3, keys: ["nutrition", "diet", "meal", "eating", "weight loss", "lose weight"],
        a: "We offer a nutrition program at no cost. I'll have the team send you the details.\n\nWhat's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machine", "weights", "dumbbell", "squat", "rack", "bench", "treadmill", "elliptical", "bike", "cardio", "hoist", "precor", "matrix", "cable", "leg press"],
        a: "Strength: a full Hoist “Roc-It” machine circuit (chest press, shoulder press, leg press, leg extension and curl, row, abs and more), a Hoist functional trainer and cable machine, a Power Lift power rack, a three-way Olympic bench, an assisted dip/chin machine and free weights by Power Lift and Hoist.\n\nCardio: Precor treadmills, crossramp ellipticals and upright and recumbent bikes, Matrix cardio and stair climbers." },
      { topic: "Functional training", weight: 3, keys: ["functional", "trx", "kettlebell", "rope", "rower", "rowing", "stability ball", "resistance band", "video workout"],
        a: "Our functional training room has rowers, kettlebells, conditioning ropes, TRX trainers, stability balls, jump ropes, resistance bands and more, with video workouts available." },
      { topic: "App", weight: 2, keys: ["memberme", "mobile app", "the app", "iphone", "android", "online", "remotely"],
        a: "Download the MemberMe app on Apple or Android to manage your membership. You can also buy your membership remotely through our online member portal." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "hebron", "liberty", "andover", "marlborough", "colchester", "columbia", "lebanon"],
        a: "We're at 7 Liberty Drive in the center of Hebron, across from the Hebron Post Office. We're about 10 minutes from the center of Andover, Marlborough, Colchester, Columbia and Lebanon." },
      { topic: "Contact", weight: 2, keys: ["phone", "call", "number", "email", "contact", "facebook"],
        a: "Call us at 860.530.1373. It's a landline, so leave a message if we can't pick up and we'll call back as soon as possible. You can also email jeff@tri-countyfitness.com." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Kyle Patterson", "Website chat · Tour", "Booked"], ["Amanda Reyes", "Website form · Membership", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Tri-County Fitness! {asked}\n\nWe're open 24/7/365 for members, right in the center of Hebron at 7 Liberty Drive. Just reply with a day and time that suits you and one of our owners will meet you for a tour.\n\nSee you soon,\nJeff\nTri-County Fitness\n860.530.1373"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Pick a time and we'll show you around.”"],
      ["Day 3", "“Did you know we're open 24/7/365? Here's what's on the floor.”"],
      ["Day 7", "“Want to come see the gym this week? We'll save you a time.”"]
    ],
    report: [["28", "new enquiries"], ["17", "answered after hours"], ["12", "booked a tour"], ["7", "new members"]],
    cta: {
      title: "Want this running at Tri-County Fitness?",
      text: "Right now the training page's “Click Here for Pricing & Personal Training” button opens a contact sign-up form with no prices, and the register page tells new sign-ups to expect a confirmation email “within 1 to 3 days”. Switchboard answers every question in seconds, day or night, books the tour, follows up automatically, and sends Jeff every lead.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
