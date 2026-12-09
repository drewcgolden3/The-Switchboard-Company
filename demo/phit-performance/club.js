/* PHIT Performance, 2595 Mountain Road, Stowe VT 05672. Owner-operated gym
   (Julie and Ernie Roick, opened 2003). Facts from phitperformance.com:
   /, /join (Squarespace member signup, rates shown after picking a plan),
   /trainers, /contact-us, /ski-conditioning-2026. Checked 2026-12-08.
   Contact page lists phitperformance@gmail.com, (802) 253-6066.
   Saturday close is 11:30 on the contact page/footer and 12:00 on the home
   body text; we use 11:30. Photos are the club's own (home page).
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "phit-performance",
  name: "PHIT Performance",
  shortName: "PHIT",
  monogram: "PHIT",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "Julie and Ernie",
  contactPlural: true,
  website: "phitperformance.com",

  colors: {
    ink: "#1d2a36", "ink-2": "#4a5763", "ink-3": "#8895a1",
    paper: "#f7f8f9", soft: "#eaeef1", line: "#d9dfe4",
    accent: "#2563a6", "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Team", "#about"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Stowe, VT · A small-town community gym",
    title: "Stowe's gym for 20 years and counting.",
    sub: "Well-equipped, owner-operated, with experienced trainers for rehab, sports seasons and everything in between. Visiting? Day and week passes available.",
    image: "img/hero.jpg",
    alt: "The strength and selectorized machine room at PHIT Performance",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "2595 Mountain Road, Stowe · 802-253-6066"
  },

  offer: {
    label: "Visiting Stowe?",
    title: "Day pass $25 · Week pass $70.",
    sub: "Short-term visitors can train at PHIT for a day or a week. Pay at the gym with Venmo, cash or PayPal.",
    cta: "Ask about a pass"
  },

  services: {
    eyebrow: "PHIT Performance",
    title: "Everything you need, and a few cool toys.",
    sub: "Train on your own or with an experienced trainer, in a gym that feels like a small-town community.",
    items: [
      { title: "Self-directed training", text: "Terra Core, Bosu, medicine and stability balls, a squat rack, glute thrust and a well-loved deadlift bar, and more.", meta: "Membership or pass" },
      { title: "Personal training", text: "Whether rehabilitating from an injury or preparing for a competitive sports season, trainers who tailor the work to you.", meta: "$100 / hour" },
      { title: "Self-defense, boxing & Krav Maga", text: "Training and group classes in self-defense, boxing and Krav Maga. Ask the team about current classes.", meta: "Inquire" },
      { title: "Ski conditioning", text: "A ski-specific 8-week program with Ernie ahead of ski season, offered each fall.", meta: "Seasonal" }
    ],
    gallery: [
      ["img/hero.jpg", "Selectorized machines and weight room"],
      ["img/cardio.jpg", "The cardio area"],
      ["img/studio.jpg", "The upstairs studio"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Meet the owners",
    title: "A local couple, in the gym every day.",
    paragraphs: [
      "PHIT is owner-operated by Julie and Ernie Roick, a local couple who raised five children in Stowe. They train, teach classes, manage and keep the gym clean and safe.",
      "Ernie has 24 years of fitness experience, plus Krav Maga, self-defense and boxing instruction. Julie has trained clients since she and Ernie opened PHIT in 2003, and Tom Williams brings 20+ years as a trainer and class instructor with a background in post-rehab training."
    ],
    chips: ["Owner-operated", "Open since 2003", "Rehab & sport-specific training"],
    image: "img/studio.jpg",
    alt: "The upstairs studio at PHIT"
  },

  pricing: {
    eyebrow: "Memberships & passes",
    title: "Simple, monthly, local.",
    sub: "Monthly rates as shown on the PHIT sign-up page (includes 1% tax). Memberships activate the day you sign up.",
    groups: [
      { name: "Monthly membership", note: "Auto-renews on the day of the month you join", rows: [["Adult", "$111.10"], ["Senior", "$85.85"], ["Special rate (students, first responders, military, teachers)", "$70.70"]] },
      { name: "Visitors", note: "Pay at the gym: Venmo, cash or PayPal", rows: [["Day pass", "$25"], ["Week pass", "$70"]] },
      { name: "Training rates", note: "Membership or day fee required", rows: [["One hour session", "$100"], ["Half-hour session", "$75"], ["Each additional partner, hour", "$20"], ["Each additional partner, half hour", "$10"]] }
    ],
    fine: "Memberships renew automatically and must be cancelled manually. Questions? Email the team."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "What's inside.",
    items: ["Squat rack", "Deadlift bar", "Glute thrust", "Terra Core", "Bosu", "Medicine balls", "Stability balls", "Cardio equipment", "Selectorized machines", "Upstairs studio", "Personal training", "Boxing & Krav Maga"]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and Julie or Ernie will get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Day or week pass", "Monthly membership", "Personal training", "Boxing or Krav Maga", "Ski conditioning"],
    submit: "Send"
  },

  contact: {
    address: "2595 Mountain Road, Stowe, VT 05672",
    phone: "802-253-6066",
    email: "phitperformance@gmail.com",
    hours: ["Mon–Thu 5:30am–7:00pm", "Fri 6:00am–6:00pm", "Sat 7:30am–11:30am", "Sunday closed"]
  },

  chat: {
    tip: "Hi! Ask me anything about PHIT: passes, hours, training…",
    greeting: "Hi! I'm the PHIT Performance assistant. Ask me about memberships, day and week passes, hours, personal training or boxing and Krav Maga.",
    suggestions: ["How much is a day pass?", "What are your hours?", "How much is personal training?", "Do you offer Krav Maga?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Julie or Ernie get back to you directly.",
    done: "Got it, {first}! I've passed this to Julie and Ernie, and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "member", "join", "how much", "price", "cost", "monthly", "per month", "sign up", "rates"], a: "Monthly memberships, as listed on our sign-up page (1% tax included):\n• Adult: $111.10\n• Senior: $85.85\n• Special rate for students, first responders, military and teachers: $70.70\n\nMemberships activate the day you sign up and auto-renew on that day each month. Just visiting? A day pass is $25.", follow: "Can I get a day pass?" },
      { topic: "Day and week pass", weight: 3, keys: ["day pass", "daypass", "week pass", "weekly pass", "visiting", "visitor", "vacation", "drop in", "drop-in", "short term", "short-term", "try it"], a: "Visiting Stowe? A day pass is $25 and a week pass is $70. Pay at the gym with Venmo (@PHITPerformance), cash or PayPal." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "sunday", "saturday", "weekend"], a: "We're open:\n• Monday to Thursday: 5:30am to 7:00pm\n• Friday: 6:00am to 6:00pm\n• Saturday: 7:30am to 11:30am\n• Sunday: closed" },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training rate", "one on one", "1 on 1", "session", "rehab", "injury", "surgery", "physical therapy"], a: "Training rates (a membership or day fee is also required):\n• One hour session: $100\n• Half-hour session: $75\n• Each additional training partner: $20 per hour, $10 per half hour\n\nOur trainers work with athletes, pre and post-surgical clients and everyone in between. Want me to have Julie or Ernie reach out? What's your name?", capture: true },
      { topic: "Boxing & Krav Maga", weight: 3, keys: ["krav", "boxing", "self-defense", "self defense", "martial", "combat"], a: "Yes, we offer self-defense, boxing and Krav Maga training and group classes. Ernie has 10+ years of Krav Maga and self-defense experience and 30 years of boxing instruction. I'll have him reach out with details. What's your name?", capture: true },
      { topic: "Ski conditioning", weight: 3, keys: ["ski", "skiing", "ski season", "ski conditioning"], a: "Ski Conditioning is an 8-week ski-specific program with Ernie, held Mondays at 5:30pm in the fall. The 2026 package was 8 classes plus 2 months of membership for $340. I'll have Julie or Ernie share what's next. What's your name?", capture: true },
      { topic: "Equipment", weight: 3, keys: ["equipment", "machines", "squat", "deadlift", "weights", "cardio", "bosu", "terra core", "toys"], a: "We have a squat rack, glute thrust, a well-loved deadlift bar, Terra Core, Bosu, medicine and stability balls, cardio equipment and selectorized machines, and more." },
      { topic: "Cancellation", weight: 3, keys: ["cancel", "renew", "auto-renew", "autorenew", "contract"], a: "Memberships auto-renew on the day of the month you joined, and you cancel manually. Questions? Julie and Ernie are happy to help." },
      { topic: "Discounts", weight: 3, keys: ["student", "senior", "discount", "military", "first responder", "teacher", "couple"], a: "We have a Senior rate ($85.85/month) and a Special Rate for students, first responders, military and teachers ($70.70/month). A couple's add-on is also available with an adult membership." },
      { topic: "Rules", weight: 2, keys: ["rules", "bring", "shoes", "what to bring", "phone", "etiquette"], a: "A few house rules: bring a clean pair of shoes to change into, take phone calls outside, don't drop the weights, and spray your rag with disinfectant before wiping machines (not the machines directly)." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "mountain road", "stowe", "parking"], a: "We're at 2595 Mountain Road in Stowe, VT 05672. Call us at 802-253-6066." }
    ]
  },

  bts: {
    sampleTopic: "Day pass",
    recentLeads: [["Mike Donovan", "Website form · Week pass", "Booked"], ["Erin Walsh", "Website chat · Personal training", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in PHIT Performance! {asked}\n\nWe're open Monday to Thursday 5:30am to 7:00pm, Friday 6:00am to 6:00pm and Saturday 7:30am to 11:30am. Day passes are $25 and week passes are $70, or just reply with a time and we'll show you around.\n\nSee you soon,\nPHIT Performance\n802-253-6066"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? A day pass is $25 if you'd like to try us.”"],
      ["Day 3", "“Your first visit is easy: bring a clean pair of shoes and we'll show you around.”"],
      ["Day 7", "“We'd love to see you. Want us to get your membership set up?”"]
    ],
    report: [["40", "new enquiries"], ["16", "came in for a visit"], ["7", "new members"], ["$778", "in new monthly dues (7 Adult memberships)"]],
    cta: {
      title: "Want this running at PHIT?",
      text: "Switchboard works with the site you have, or comes with a new one like this. Every enquiry answered in seconds, followed up and tracked, without adding work for you.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
