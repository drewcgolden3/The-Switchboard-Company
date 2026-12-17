/* Warren Health & Racquet Club, 149 Mt Bethel Road, Warren NJ 07059.
   Indoor tennis, racquetball, pickleball and a fitness center under one roof.
   Phone (908) 647-0400, info@warrenhealthclub.com (listed on the pickleball page).
   Facts come from warrenhealthclub.com only: /, /about-us, /about-us/staff, /fitness,
   /tennis, /racquetball, /pickleball, /personal-training, /royal-sport-house,
   /tennis/winter-lessons, checked 2026-12-16. Photos and logo are the club's own.
   Pitch angles: home-page news still shows "The buy 2 get 1 week free expires 5/31/26";
   racquetball page says "Eight Regulation Courts" while About says 9 racquetball courts.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "warren-health-racquet-nj",
  name: "Warren Health & Racquet Club",
  shortName: "Warren Club",
  monogram: "WHRC",
  logo: "img/logo.png",
  contactPerson: "Amy and Tony",
  contactPlural: true,
  website: "warrenhealthclub.com",

  colors: {
    ink: "#13283a",
    "ink-2": "#3f5163",
    "ink-3": "#869aab",
    paper: "#f7f8f5",
    soft: "#ebf0ed",
    line: "#d9e1dc",
    accent: "#236a9e",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Playfair Display", body: "Inter", headingWeight: 700, headingTrack: "-0.01em" },

  nav: [["Tennis", "#services"], ["Open play", "#schedule"], ["Memberships", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Warren, NJ · 7 indoor tennis courts · Fitness center",
    title: "Tennis, racquetball, pickleball and fitness. One club.",
    sub: "Seven indoor tennis courts, racquetball, pickleball open play and a full fitness center, with a membership for every kind of player.",
    image: "img/hero.jpg",
    alt: "Indoor tennis courts at Warren Health & Racquet Club",
    position: "50% 55%",
    cta: "Ask about membership",
    secondary: ["See memberships", "#pricing"],
    meta: "149 Mt Bethel Road, Warren · (908) 647-0400"
  },

  offer: {
    label: "Bring a partner",
    title: "12 months for two: $549.12.",
    sub: "That is $274.56 each for the 12-month fitness membership, which also includes a racquetball and tennis membership. Court time is additional. Prices include NJ sales tax.",
    cta: "Ask about the 2 for 1"
  },

  services: {
    eyebrow: "Warren Health & Racquet Club",
    title: "Everything you play, in one building.",
    sub: "From casual tennis players to dedicated fitness enthusiasts, with a friendly staff and a spacious lounge overlooking the courts.",
    items: [
      { title: "Indoor tennis", text: "Seven indoor courts for year-round play. Private and group lessons for kids and adults, ladies travel teams and USTA mixed doubles leagues.", meta: "Membership $70 / year" },
      { title: "Racquetball", text: "Regulation courts by the hour or on a seasonal basis, plus competitive round-robins on Saturday mornings.", meta: "Court time from $10 / hour" },
      { title: "Pickleball", text: "Open play six days a week, plus ladies travel leagues. A fast, friendly paddle sport that is easy to learn.", meta: "$20 drop-in" },
      { title: "Fitness center", text: "Free weights, Nautilus and Body Master equipment, cardio, fitness analysis and private or semi-private personal training.", meta: "From $82.10 / month" }
    ],
    gallery: [
      ["img/courts.jpg", "Indoor tennis courts at the club"],
      ["img/gym.jpg", "Strength equipment in the fitness center"],
      ["img/racquetball.jpg", "A racquetball court"],
      ["img/lobby.jpg", "The lounge overlooking the courts"],
      ["img/training.jpg", "Athletic training with FiT Athlete"],
      ["img/exterior.jpg", "The club's grounds on Mt Bethel Road"]
    ]
  },

  schedule: {
    eyebrow: "Pickleball open play",
    title: "Open play, six days a week.",
    sub: "Drop in for $20, or save with a 10-play punch card. Sign up for play on the club's site.",
    dayNote: "Open play is $20 drop-in or $160 for a 10-play punch card. The club does not rent out individual pickleball courts.",
    days: [
      { day: "Monday", classes: [["8:15pm", "Open play", "to 10:15pm"]] },
      { day: "Tuesday", classes: [["1:00pm", "Open play", "to 3:00pm"]] },
      { day: "Wednesday", classes: [["6:30am", "Open play", "to 8:30am"]] },
      { day: "Thursday", classes: [["1:15pm", "Open play", "to 3:15pm"]] },
      { day: "Friday", classes: [["6:30am", "Open play", "to 8:30am"]] },
      { day: "Saturday", classes: [["9:00am", "Racquetball round-robin", "to 11:00am"], ["4:00pm", "Open play", "to 6:00pm"]] }
    ]
  },

  about: {
    eyebrow: "Our people",
    title: "Pros who have taught here for decades.",
    paragraphs: [
      "The club's tennis pros include Todd Sherman, Brian Maloney (teaching here since 1991), Dee Bawa, Steve Levin and Frank Adinolfe, covering everyone from tots to adults.",
      "Ron Van Horn runs the racquetball and pickleball programs, and the Royal Sport House pro shop inside the club offers same-day racquet stringing and custom team apparel."
    ],
    chips: ["USPTA and USPTR pros", "Kids programs from age 5", "Pro shop on site"],
    image: "img/courts.jpg",
    alt: "Indoor courts where the club's pros teach"
  },

  pricing: {
    eyebrow: "Memberships & rates",
    title: "Clear prices, up front.",
    sub: "Every fitness center membership includes a racquetball and tennis membership. Court time is additional.",
    groups: [
      { name: "Fitness center", note: "Includes racquetball & tennis membership · prices include NJ sales tax", rows: [["12 months (special)", "$421.17"], ["12 months, 2 for 1", "$549.12 ($274.56 each)"], ["6 months", "$234.58"], ["3 months", "$127.95"], ["3 months, non-prime", "$117.29"], ["1 month", "$82.10"]] },
      { name: "Students & visitors", note: "Prices include NJ sales tax", rows: [["College students, 1 month", "$63.98"], ["High school students, 2 months", "$82.10"], ["Fitness center day visit", "$14.00"]] },
      { name: "Tennis & racquetball only", note: "12-month membership · NJ sales tax additional", rows: [["Adult", "$70.00"], ["Junior (with tax)", "$31.96"], ["Guest fee", "$3.00 per person"], ["Racquetball court time", "$10 to $20 / hour"]] }
    ],
    fine: "Non-prime means weekdays 6am-5pm and weekends 5pm-10pm. The 12-month special does not apply to the 2 for 1. Tennis court time and lesson rates are listed by season on the club's tennis pages."
  },

  amenities: {
    eyebrow: "At the club",
    title: "More than a court and a gym.",
    items: [
      "7 indoor tennis courts", "Racquetball courts", "Pickleball open play", "Free weights", "Cardio equipment", "Personal training",
      "Fitness analysis", "4-wall wallyball", "Adult parties", "Lounge overlooking the courts", "Royal Sport House pro shop", "Racquet stringing"
    ]
  },

  quotes: {
    eyebrow: "From the club's members",
    title: "What members say.",
    items: [
      ["I have been playing tennis at the Racquets Club for almost 20 years and working out in the gym for the past 6 years, I love the atmosphere.", "Nancy W."],
      ["It is clean, spacious and friendly. It has well maintained equipment that is always available, no need to wait for equipment, treadmills or any workout machinery.", "Elizabeth L."]
    ]
  },

  book: {
    eyebrow: "Join the club",
    title: "Tell us what you play.",
    sub: "Send us a quick note and Amy or Tony will follow up about memberships, lessons or a visit.",
    formTitle: "Ask about joining",
    interests: ["Fitness membership", "2 for 1 membership", "Tennis lessons", "Court time", "Racquetball", "Pickleball", "Personal training", "A visit"],
    submit: "Send"
  },

  contact: {
    address: "149 Mt Bethel Road, Warren, NJ 07059",
    phone: "(908) 647-0400",
    email: "info@warrenhealthclub.com",
    hours: ["Mon, Tue, Thu: 6am-9:30pm", "Wed: 6am-10pm · Fri: 6am-8:30pm", "Sat & Sun: 7am-12pm", "Hours subject to change"]
  },

  chat: {
    tip: "Hi! Ask me anything about the club: memberships, lessons, court time…",
    greeting: "Hi! I'm the Warren Health & Racquet Club assistant. Ask me about memberships, tennis lessons, court rates, pickleball or racquetball.",
    suggestions: ["How much is a fitness membership?", "When is pickleball open play?", "What are tennis court rates?", "Tennis lessons for kids?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Amy or Tony get back to you directly.",
    done: "Got it, {first}! I've passed this to Amy and Tony, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Fitness membership rates", keys: ["membership", "join", "member", "how much", "price", "cost", "rates", "fitness center", "gym", "sign up", "monthly"],
        a: "Fitness center memberships (prices include NJ sales tax):\n• 12 months: $421.17 (special)\n• 6 months: $234.58\n• 3 months: $127.95 ($117.29 non-prime)\n• 1 month: $82.10\n\nEvery one includes a racquetball and tennis membership. Court time is additional.",
        follow: "Is there a 2 for 1 deal?" },
      { topic: "2 for 1", weight: 3, keys: ["2 for 1", "two for one", "couple", "spouse", "partner", "bring a friend", "two people", "for two"],
        a: "The 12-month 2 for 1 special is $549.12 total, which is $274.56 per person. It includes a racquetball and tennis membership, and court time is additional." },
      { topic: "Students & day visits", weight: 3, keys: ["student", "college", "high school", "day pass", "day visit", "visitor", "drop in", "one day", "try it", "guest"],
        a: "College students pay $63.98 for 1 month, and high school students pay $82.10 for 2 months. A one-day fitness center visit is $14.00. Prices include NJ sales tax." },
      { topic: "Tennis membership", weight: 3, keys: ["tennis membership", "racquetball membership", "tennis only", "just tennis", "junior membership"],
        a: "The 12-month tennis & racquetball membership is $70.00 per adult plus NJ sales tax, and $31.96 (with tax) for juniors. Court time is additional, and members can bring guests for $3.00 per person." },
      { topic: "Tennis court time", weight: 3, keys: ["court time", "court rate", "court rental", "rent a court", "reserve a court", "book a court", "hourly", "per hour", "tennis court"],
        a: "Tennis court time is hourly, or you can reserve the same day and time all season:\n• Mon-Thu: $54/hr 6am-9am, $74/hr after 9am\n• Weekends: $74/hr during the day\n• Sunday from 5pm: $64/hr\n\nThere are 7 beautifully lit indoor courts for year-round play." },
      { topic: "Tennis lessons", weight: 3, keys: ["lesson", "lessons", "clinic", "junior tennis", "munchkin", "kids tennis", "children", "child", "my son", "my daughter", "tennis program"],
        a: "We run lessons for adults and for kids from 5 to 18: Munchkin (ages 5-7), Junior and adult clinics. Winter is a 13-week session at $625 for a 1-hour weekly class; spring is 10 weeks at $480 and fall is 14 weeks at $670. Prices include court time and instructor fees.",
        follow: "Who are the tennis pros?" },
      { topic: "Tennis pros", weight: 3, keys: ["pro", "pros", "coach", "instructor", "who teaches", "todd", "brian", "dee", "steve", "frank"],
        a: "Our tennis pros are Todd Sherman, Brian Maloney, Dee Bawa, Steve Levin and Frank Adinolfe. Several have taught here for 20 years or more." },
      { topic: "Pickleball", weight: 3, keys: ["pickleball", "paddle", "open play", "punch card", "punchcard"],
        a: "Pickleball open play:\n• Mon 8:15-10:15pm\n• Tue 1:00-3:00pm\n• Wed 6:30-8:30am\n• Thu 1:15-3:15pm\n• Fri 6:30-8:30am\n• Sat 4:00-6:00pm\n\nIt's $20 to drop in or $160 for a 10-play punch card. We don't rent out individual pickleball courts." },
      { topic: "Racquetball", weight: 3, keys: ["racquetball", "round robin", "round-robin", "wallyball"],
        a: "Racquetball court time is $10-$20 an hour on weekdays and $14-$16 on weekends, depending on the time. Competitive round-robins run Saturday mornings 9-11am. A 12-month membership is $70 per adult plus tax, and guests are $3." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "fit athlete", "fitathlete", "sean", "speed", "agility", "strength"],
        a: "Personal training is offered through FiT Athlete, led by Sean Larson. They train anyone from age 7 up, from athletes to people who want to lose weight or get in better shape.\n\nI'll have Amy or Tony connect you. What's your name?",
        capture: true },
      { topic: "Visit the club", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the club", "show me around", "visit"],
        a: "We'd love to show you around! Tell us what you play and when works, and we'll set up a visit. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "sunday", "saturday", "weekend"],
        a: "Club hours (subject to change):\n• Mon, Tue, Thu: 6am-9:30pm\n• Wed: 6am-10pm\n• Fri: 6am-8:30pm\n• Sat & Sun: 7am-12pm" },
      { topic: "Pro shop", weight: 3, keys: ["pro shop", "stringing", "restring", "racquet string", "apparel", "t-shirt", "royal sport"],
        a: "Royal Sport House is the pro shop inside the club. They offer racquet stringing with 24-48 hour and same-day turnaround, plus gear and custom team apparel. Call them at (908) 858-4553." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "mt bethel", "warren"],
        a: "We're at 149 Mt Bethel Road, Warren, NJ 07059. Call us at (908) 647-0400." }
    ]
  },

  bts: {
    sampleTopic: "Visit the club",
    recentLeads: [["Karen Whitfield", "Website chat · 2 for 1 membership", "Joined"], ["Daniel Ortiz", "Website form · Junior tennis lessons", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Warren Health & Racquet Club! {asked}\n\nFitness memberships start at $82.10 for one month, and the 12-month 2 for 1 is $274.56 each. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nWarren Health & Racquet Club\n(908) 647-0400"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's a look at our memberships and rates.”"],
      ["Day 3", "“Want to see the courts first? We'll set up a visit whenever works for you.”"],
      ["Day 7", "“The 12-month 2 for 1 is $549.12 for two. Want us to get you set up?”"]
    ],
    report: [["31", "new enquiries"], ["14", "visited or tried a day pass"], ["8", "new members"], ["$2,410", "in new memberships (4 twelve-month, 2 six-month, 2 three-month)"]],
    cta: {
      title: "Want this running at Warren Health & Racquet Club?",
      text: "Right now, the home page news still lists “The buy 2 get 1 week free expires 5/31/26”, and the racquetball page reads “Check Out Our Eight Regulation Courts” while the About page says “9 racquetball courts”. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they join.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
