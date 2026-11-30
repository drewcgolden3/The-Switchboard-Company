/* Hamilton Athletic Club, 300 Main St (#12), Wenham MA 01984, a family
   friendly gym on the Hamilton/Wenham line. Haclub@comcast.net,
   (978) 468-1931. Instagram @the_hamilton_athletic_club. Owner/manager not
   named anywhere public, so alerts go to "the HAC team".
   Facts come from hacwenham.com (Squarespace: home, /memberships, /training,
   /fitness-test), its Google Business Profile (4.8, 6 reviews) and its
   Facebook page (facebook.com/people/Hamilton-Athletic-Club/61578115831684),
   checked 2026-11-30. Hours are NOT on the website; the ones below are from
   the Google profile. Other listings (Yelp, MapQuest, Yahoo) show older,
   different hours (Mon–Fri 5am–8:30pm, weekends 7am–1pm).
   Not published: personal training prices, day passes, class schedule (no
   classes), parking, kids' minimum age. The Facebook cover (July 2025) says
   "One month free!", but it isn't on the website, so no offer is used.
   Photos are the club's own, from the site (also on its Google profile).
   Pitch angles: the site's header Instagram/YouTube/Facebook icons link to
   Squarespace's own accounts (template defaults), and the site lists no
   hours. Joining is a form with "one of our representatives will be in
   touch shortly". Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "hamilton-athletic-club",
  name: "Hamilton Athletic Club",
  shortName: "HAC",
  monogram: "HAC",
  logo: "img/logo-mark.svg",
  logoName: true,
  logoWide: true,
  contactPerson: "the HAC team",
  website: "hacwenham.com",
  chatSource: "Hamilton Athletic Club's website and Google profile",

  colors: {
    ink: "#111111",
    "ink-2": "#4a4846",
    "ink-3": "#8b8884",
    paper: "#f7f5f0",
    soft: "#ece8df",
    line: "#ddd8cd",
    accent: "#111111",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "League Spartan", body: "Inter", headingWeight: 700, headingTrack: "-0.01em", headingCase: "none" },

  nav: [["The gym", "#services"], ["Personal training", "#about"], ["Rates", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Wenham, MA · On the Hamilton/Wenham line",
    title: "A family-friendly gym for the whole community.",
    sub: "A place where anyone can come and be comfortable while they improve their health, with personal trainers ready to help and a staff that's always available to answer your questions.",
    image: "img/hero.jpg",
    alt: "The dumbbell rack at Hamilton Athletic Club",
    position: "50% 40%",
    cta: "Join the gym",
    secondary: ["See monthly rates", "#pricing"],
    meta: "300 Main Street, Wenham · Open 7 days a week"
  },

  offer: null,

  services: {
    eyebrow: "Hamilton Athletic Club",
    title: "Dedicated to the community's health and wellness.",
    sub: "Just your monthly dues: no annual fees, no membership fees and no commitment.",
    items: [
      { title: "Gym membership", text: "Cardio machines, a full dumbbell rack and free weights, in a clean, friendly gym where new members are always welcome.", meta: "From $50/mo" },
      { title: "Personal training", text: "One-on-one training and coaching with certified trainers, for everyone from people just starting out to seasoned gym-goers.", meta: "Four trainers" },
      { title: "Free evaluation", text: "Take the online fitness questionnaire, then contact us for a free personal training evaluation.", meta: "Free" },
      { title: "Family memberships", text: "Bring the family: a second family member is $62 a month, and students under 21 are $50.", meta: "Family friendly" }
    ],
    gallery: [
      ["img/cardio.jpg", "The cardio room at Hamilton Athletic Club"],
      ["img/rick.jpg", "Personal trainer Rick Marshall"],
      ["img/kathy.jpg", "Personal trainer Kathy Bates"],
      ["img/medballs.jpg", "Dumbbells and medicine balls"],
      ["img/bikes.jpg", "Exercise bikes in the cardio room"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Personal training",
    title: "Trainers who'll get you closer to your goals.",
    paragraphs: [
      "Kevin Tersolo has been a certified personal trainer for over 20 years, working in sport conditioning, weight loss, lacrosse training, nutrition and sports therapy. He's also the Head Lacrosse Coach at Pingree School.",
      "Rick Marshall has been training clients since 1993 and is F.R.A and AFAA certified, with a recent focus on golf fitness. Carol Callely and Kathy Bates round out the team. Take the fitness questionnaire and ask about a free personal training evaluation."
    ],
    chips: ["Certified trainers", "Free evaluation", "Beginners welcome"],
    image: "img/kevin.jpg",
    alt: "Personal trainer Kevin Tersolo in the cardio room"
  },

  pricing: {
    eyebrow: "Membership rates",
    title: "Just your monthly dues.",
    sub: "No annual fees, no membership fees, no commitment.",
    groups: [
      { name: "Monthly rates", note: "Billed monthly", rows: [["Single adult", "$66/mo"], ["2nd family member", "$62/mo"], ["Junior (student under 21)", "$50/mo"]] },
      { name: "No extra fees", note: "Sign up today", rows: [["Annual fee", "None"], ["Membership fee", "None"], ["Commitment", "None"], ["Personal training evaluation", "Free"]] }
    ],
    fine: "Personal training sessions are priced separately. Ask the front desk for current rates."
  },

  amenities: {
    eyebrow: "At the club",
    title: "Everything you need for a great workout.",
    items: [
      "Cardio room", "Exercise bikes", "Treadmills", "Full dumbbell rack",
      "Free weights", "Medicine balls", "Certified personal trainers", "Free PT evaluation",
      "Family rates", "Student rate under 21", "No annual or sign-up fees", "Open 7 days a week"
    ]
  },

  quotes: {
    eyebrow: "4.8 on Google",
    title: "What members say.",
    items: [
      ["Clean, small gym. Offering personal training and enough machines, free weights and cardio equipment to keep most people satisfied.", "Rita G."],
      ["Great local gym. Essential equipment. Easy to workout and key fob access!", "Brandon L."]
    ]
  },

  book: {
    eyebrow: "Join today",
    title: "Join the gym.",
    sub: "Tell us what you're interested in and we'll get right back to you, or set up a time to come see the gym.",
    formTitle: "Join Hamilton Athletic Club",
    interests: ["Single adult membership", "Family membership", "Junior / student membership", "Personal training", "Free PT evaluation", "A tour of the gym"],
    submit: "Send"
  },

  contact: {
    address: "300 Main Street, Wenham, MA 01984",
    phone: "(978) 468-1931",
    email: "Haclub@comcast.net",
    hours: ["Mon–Fri 4am–9:30pm", "Sat & Sun 7am–7pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about HAC: rates, personal training, hours…",
    greeting: "Hi! I'm the Hamilton Athletic Club assistant. Ask me about membership rates, family and student pricing, personal training, our hours, or anything else.",
    suggestions: ["How much is a membership?", "Is there a family rate?", "How much for a student?", "Who are your trainers?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the HAC team get back to you directly.",
    done: "Got it, {first}! I've passed this to the HAC team, and you'll have an email from us in a minute. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "how much", "price", "cost", "monthly", "per month", "rates", "dues", "member"],
        a: "Our monthly rates are:\n\n• Single adult $66/mo\n• 2nd family member $62/mo\n• Junior (student under 21) $50/mo\n\nNo annual fees, no membership fees and no commitment, just your monthly dues.",
        follow: "Is there a family rate?" },
      { topic: "Family membership", weight: 2, keys: ["family", "spouse", "wife", "husband", "partner", "second member", "2nd member", "couple"],
        a: "Yes! A single adult is $66 a month, and each 2nd family member is $62 a month. Students under 21 are $50 a month. We're a family-friendly gym, and there are no annual fees, no membership fees and no commitment." },
      { topic: "Junior & student rate", weight: 3, keys: ["junior", "student", "college", "high school", "teenager", "under 21", "my son", "my daughter"],
        a: "Students under 21 get our Junior rate of $50 a month, with no annual fees, no membership fees and no commitment." },
      { topic: "Fees & commitment", weight: 2, keys: ["contract", "commitment", "cancel", "annual fee", "sign-up fee", "signup fee", "membership fee", "hidden fee", "enrollment", "initiation"],
        a: "There's no contract and no commitment. We don't charge annual fees or membership fees. You just pay your monthly dues." },
      { topic: "How to join", weight: 2, keys: ["sign up", "signup", "get started", "how do i join", "become a member", "register", "want to join"],
        a: "Joining is easy: no sign-up fee and no commitment. I'll have the HAC team reach out to get you set up. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "one on one", "one-on-one", "1 on 1", "session", "coach"],
        a: "We have several certified personal trainers offering one-on-one training and coaching, for everyone from beginners to seasoned gym-goers. Start with a free personal training evaluation.\n\nI'll have the HAC team set that up and send you current rates. What's your name?",
        capture: true },
      { topic: "Our trainers", weight: 3, keys: ["kevin", "tersolo", "rick", "marshall", "carol", "callely", "kathy", "bates", "lacrosse", "golf", "who are your trainers", "your trainers"],
        a: "Our trainers are:\n\n• Kevin Tersolo: certified for 20+ years in sport conditioning, weight loss, lacrosse training, nutrition and sports therapy, and Head Lacrosse Coach at Pingree School\n• Rick Marshall: training since 1993, F.R.A and AFAA certified, with a focus on golf fitness\n• Carol Callely: certified personal trainer\n• Kathy Bates\n\nWant a free personal training evaluation?" },
      { topic: "Fitness questionnaire", weight: 2, keys: ["questionnaire", "fitness test", "evaluation", "assessment", "lose weight", "build muscle", "beginner", "getting back"],
        a: "A great first step is our fitness questionnaire (your age, activity level, goals and how many days a week you want to train), then a free personal training evaluation.\n\nI'll have the HAC team set up your evaluation. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "early", "late", "weekend", "saturday", "sunday", "morning", "night"],
        a: "We're open Monday to Friday 4am–9:30pm, and Saturday and Sunday 7am–7pm." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "weights", "dumbbell", "cardio", "treadmill", "bike", "machine", "free weight", "medicine ball"],
        a: "We have a cardio room with exercise bikes and treadmills, a full dumbbell rack, free weights and medicine balls. Reviewers call it a clean gym with enough machines, free weights and cardio to keep most people satisfied." },
      { topic: "Tour", weight: 2, keys: ["tour", "look around", "stop by", "come by", "see the gym", "check it out", "visit"],
        a: "We'd love to show you around! Tell us when works for you and the HAC team will set it up. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "located", "directions", "wenham", "hamilton", "main street", "main st"],
        a: "We're at 300 Main Street in Wenham, on the Hamilton/Wenham line. Call us at (978) 468-1931 or email Haclub@comcast.net." }
    ]
  },

  bts: {
    sampleTopic: "Family membership",
    recentLeads: [["Megan Callahan", "Website chat · Family membership", "Joined"], ["Tom Brennan", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Hamilton Athletic Club! {asked}\n\nMemberships are $66 a month for a single adult, $62 for a 2nd family member and $50 for students under 21, with no annual fees, no membership fees and no commitment. We're open 7 days a week at 300 Main Street in Wenham.\n\nSee you at the gym,\nHamilton Athletic Club\n(978) 468-1931"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? No sign-up fee, no commitment, just your monthly dues.”"],
      ["Day 3", "“Want a head start? Book a free personal training evaluation with one of our trainers.”"],
      ["Day 7", "“We'd love to see you at 300 Main Street. Want us to get you set up?”"]
    ],
    report: [["32", "new enquiries"], ["13", "came in for a visit"], ["8", "new members"], ["$528", "in new monthly dues"]],
    cta: {
      title: "Want this running at HAC?",
      text: "Right now, the Instagram, YouTube and Facebook icons at the top of hacwenham.com link to Squarespace's own pages instead of yours, and the site doesn't list your hours anywhere, so people have to call to find out when you're open. Switchboard answers every question in seconds, day or night, follows up automatically, and puts every lead in one place, without adding work for the front desk.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
