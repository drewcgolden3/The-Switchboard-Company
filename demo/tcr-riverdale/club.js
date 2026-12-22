/* TCR, The Club of Riverdale, 2600 Netherland Avenue, Riverdale (Bronx), NY 10463.
   Facts come from tcr-nyc.com (/, /about, /membership, /hours, /contact, /fitness-center,
   /personal-training, /group-classes, /tennis, /court-rentals, /private-tennis-lessons,
   /pool, /swim-school, /spa, /golf, /kids-programs, /camps/summer-camp, /cafe) and the
   club's 2026 membership brochure (wp-content/uploads/MembershipBroch.pdf), checked 2026-12-21.
   Court rental rates are NOT quoted (the page shows two different rate tables).
   Hours follow /hours (Fri opens 8AM; the brochure says 7:30AM).
   Don't add claims beyond those sources. */
window.CLUB = {
  slug: "tcr-riverdale",
  name: "The Club of Riverdale",
  shortName: "TCR",
  monogram: "TCR",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the TCR team",
  website: "tcr-nyc.com",

  colors: {
    ink: "#0a2038",
    "ink-2": "#44546a",
    "ink-3": "#8a94a3",
    paper: "#fdfcfa",
    soft: "#f3f0ea",
    line: "#e3ded3",
    accent: "#003b69",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Jost", body: "Poppins", headingWeight: 500, headingTrack: "0.01em", headingCase: "none" },

  nav: [],

  hero: {
    eyebrow: "Riverdale · Established 1993",
    title: "Athletic and social life, under one roof.",
    sub: "Indoor tennis, a heated indoor pool, fitness, golf and spa services in Riverdale.",
    image: "img/hero.jpg",
    alt: "The group exercise studio at The Club of Riverdale",
    position: "50% 50%",
    cta: "Schedule a tour",
    secondary: ["Membership", "#pricing"],
    meta: "2600 Netherland Avenue, Riverdale, NY 10463 · (718) 796-9099"
  },

  offer: null,
  services: null,
  schedule: null,
  about: null,
  pricing: null,
  amenities: null,
  quotes: null,

  lite: {
    title: "Answer every inquiry. Capture every lead. Follow up automatically.",
    sub: "Try the assistant, fill in the form, and watch step 3 fill in with your name.",
    formTitle: "Schedule a personal tour"
  },

  book: {
    eyebrow: "Visit the club",
    title: "Come see TCR for yourself.",
    sub: "Tell us what brings you to the club and a member of our team will arrange your visit.",
    formTitle: "Schedule a personal tour",
    interests: ["Membership", "Family membership", "Tennis", "Swim School or swim lessons", "Personal training", "Kids programs and camps", "Spa services", "Just keeping in touch"],
    submit: "Request my visit"
  },

  contact: {
    address: "2600 Netherland Avenue, Riverdale, NY 10463",
    phone: "(718) 796-9099",
    email: "info@tcr-nyc.com",
    hours: ["Mon–Thu 6am–10pm", "Fri 8am–10pm", "Sat 7:30am–10pm", "Sun 7:30am–6pm"]
  },

  chat: {
    tip: "Welcome to TCR. Ask about membership, tennis, swimming or a visit.",
    greeting: "Welcome to The Club of Riverdale. I can help with membership, tennis, swim school, fitness, the spa, or arranging a personal tour.",
    suggestions: ["What does a family membership cost?", "Can non-members book a court?", "What age can swim lessons start?", "Can I schedule a tour?"],
    fallback: "A good question, and I would rather not guess. I'll have the TCR team come back to you directly.",
    done: "Thank you, {first}. I've passed this to the TCR team and you'll hear from us shortly. Is there anything else I can help with in the meantime?",
    faqs: [
      { topic: "Personal tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "see the club", "show me around", "can i visit", "visit the club", "schedule a visit"],
        a: "It would be our pleasure. A member of the team will give you a personal tour of the club and answer your questions. May I have your name?",
        capture: true },
      { topic: "Family & couple membership", weight: 3, keys: ["family", "couple", "spouse", "partner", "husband", "wife", "both of us", "household"],
        a: "On an annual membership:\n• Couple: $345 a month, $300 initiation\n• Family: $405 a month, $350 initiation\n\nFamily covers two adults, up to four children and a nanny escort. Month to month is also available.",
        follow: "Can I schedule a tour?" },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "dues", "initiation", "enrollment fee", "rates", "single"],
        a: "Annual membership (12-month minimum):\n• Single: $215 a month, $200 initiation\n• Couple: $345 a month, $300 initiation\n• Family: $405 a month, $350 initiation\n\nNew memberships include a fitness consultation and a personal training session.",
        follow: "Can I schedule a tour?" },
      { topic: "Month to month", weight: 3, keys: ["month to month", "month-to-month", "commitment", "contract", "cancel", "annual"],
        a: "Month to month is $245 single, $400 couple and $450 family, with initiation fees of $300, $400 and $450. There is no annual commitment; the brochure lists a 2-month minimum, and the website asks for 30 days' notice to cancel. Summer pricing is higher in June, July and August." },
      { topic: "Discounts", weight: 3, keys: ["discount", "senior", "military", "teacher", "educator", "first responder", "century", "resident"],
        a: "There are special rates for seniors (62+), first responders, educators, military and Century residents. Discounts can't be combined and ID is required. The team can confirm which applies to you." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time"],
        a: "The club is open:\n• Monday to Thursday, 6am–10pm\n• Friday, 8am–10pm\n• Saturday, 7:30am–10pm\n• Sunday, 7:30am–6pm\n\nThe pool closes 15 minutes before the club." },
      { topic: "Court rentals", weight: 3, keys: ["court", "non member", "non-member", "rent", "book a court", "reserve a court", "prime time"],
        a: "Yes. Our six indoor courts can be rented by members and non-members. Rates depend on membership and time of day, so I'll have the tennis team confirm yours. May I have your name?",
        capture: true },
      { topic: "Tennis lessons", weight: 3, keys: ["tennis", "tennis lesson", "private lesson", "clinic", "junior tennis", "adult tennis", "coach"],
        a: "We offer private and semi-private lessons, junior programs and 90-minute adult classes on six indoor courts. Private lessons start at $255 an hour with an Associate Pro, court fee included." },
      { topic: "Swim school", weight: 3, keys: ["swim", "pool", "lap", "aquatic"],
        a: "Swim School begins at 6 months with our parent-and-child Minnows class and runs through age 16. We also offer private lessons seven days a week, and members enjoy lap lanes in our heated indoor pool." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "fitness assessment", "one on one"],
        a: "Every new member receives a complimentary fitness assessment and a personal training session. Further training is planned around your goals.\n\nI can have the team reach out. May I have your name?",
        capture: true },
      { topic: "Group classes", weight: 3, keys: ["class", "yoga", "cycling", "zumba", "barre", "pilates", "hiit"],
        a: "Members have over 35 group classes each week, including yoga, cycling, HIIT, Zumba, barre and strength training." },
      { topic: "Spa", weight: 3, keys: [" spa ", "massage", "facial"],
        a: "The TCR Spa offers a 60-minute Swedish massage at $140 and 60-minute facials from $120 to $150. Members receive 10% off all spa services.\n\nWould you like the team to arrange a time? May I have your name?",
        capture: true },
      { topic: "Kids & camps", weight: 3, keys: ["camp", "kids", "child", "children", "after school", "afterschool", "my son", "my daughter"],
        a: "We offer after-school Learn & Play with daily school pickup, swim school, junior tennis and golf, and summer camps for ages 4 to 16. May I have the team send you the details? What's your name?",
        capture: true },
      { topic: "Golf", weight: 3, keys: ["golf", "simulator"],
        a: "TCR offers junior golf, private lessons with golf professionals, golf camps and a golf simulator for year-round play." },
      { topic: "Guests & day passes", weight: 3, keys: ["guest", "day pass", "daypass", "drop in", "drop-in", "bring a friend"],
        a: "New memberships include one monthly guest pass per adult member. I don't have a published day pass rate, so I'll have the team confirm. May I have your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "netherland"],
        a: "You'll find us at 2600 Netherland Avenue, Riverdale, NY 10463. The front desk is at (718) 796-9099." }
    ]
  },

  bts: {
    sampleTopic: "Personal tour",
    recentLeads: [["Dana Whitfield", "Website form · Family membership", "Tour booked"], ["Marcus Lowell", "Website chat · Court rental", "Replied"], ["Priya Raman", "Website chat · Swim School", "Nurturing"]],
    reply: {
      subject: "Thank you for your interest in TCR, {first}",
      body: "Hi {first},\n\nThank you for reaching out to The Club of Riverdale. {asked}\n\nWe would be delighted to show you the club. Reply with a day and time that suits you and a member of our team will arrange your visit.\n\nWarm regards,\nThe Club of Riverdale\n2600 Netherland Avenue\n(718) 796-9099"
    },
    followups: [
      ["Day 1", "“A pleasure to hear from you, {first}. Here is an overview of membership at TCR.”"],
      ["Day 3", "“Would you like to see the courts, pool and studios, {first}? Choose a time for a personal tour.”"],
      ["Day 7", "“New memberships include a fitness consultation and a personal training session, {first}. May we arrange your visit?”"]
    ],
    report: [["38", "new inquiries"], ["17", "toured the club"], ["9", "new members"], ["$1,935", "in new monthly dues (9 × Single annual)"]],
    cta: {
      title: "Want this running at TCR?",
      text: "Switchboard answers questions in seconds, captures every inquiry and follows up until they visit.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
