/* Premier Athletic Club, 2127 Albany Post Rd, Montrose NY 10548, 914-739-7755.
   Facts from premierathletic.com only (home, contact, amenities, training, tennis, aquatics,
   kids, childcare, pickleball, racquetball pages and the group exercise PDF), checked 2026-12-21.
   Membership prices are not published (/membership/ is still a placeholder), so none are shown. */
window.CLUB = {
  slug: "premier-athletic-montrose",
  name: "Premier Athletic Club",
  shortName: "Premier",
  monogram: "PA",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Premier team",
  website: "premierathletic.com",

  colors: {
    ink: "#1c1760",
    "ink-2": "#474478",
    "ink-3": "#8a89ac",
    paper: "#f7f9fc",
    soft: "#e8f2fa",
    line: "#d5e0ee",
    accent: "#231c7d",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Open Sans", headingWeight: 800, headingTrack: "0", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Montrose, New York",
    title: "Gym, pools and courts under one roof.",
    sub: "Fitness floor, group classes, indoor and outdoor pools, tennis, pickleball, racquetball and onsite childcare.",
    image: "img/hero.jpg",
    alt: "A personal trainer coaching a small group on the turf at Premier Athletic Club",
    position: "50% 60%",
    cta: "Get a free pass",
    secondary: ["Ask a question", "#top"],
    meta: "2127 Albany Post Rd, Montrose · 914-739-7755"
  },

  offer: null,

  services: null,

  schedule: null,

  about: null,

  pricing: null,

  amenities: null,
  quotes: null,

  lite: {
    title: "Answer every enquiry. Capture every lead. Follow up automatically.",
    sub: "Try the assistant, fill in the form, and watch step 3 fill in with your name.",
    formTitle: "Get a free pass"
  },

  book: {
    eyebrow: "Free pass",
    title: "Come try the club.",
    sub: "Tell us what you're interested in and we'll be in touch.",
    formTitle: "Get a free pass",
    interests: ["A free pass", "Membership rates", "Tennis lessons or courts", "Swim lessons", "Personal training", "Kids programs or camps", "Birthday party"],
    submit: "Request my free pass"
  },

  contact: {
    address: "2127 Albany Post Rd, Montrose, NY 10548",
    phone: "914-739-7755",
    email: "",
    hours: ["Mon–Fri 5:30am–9:30pm", "Sat 7am–4:30pm", "Sun 7am–4pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Premier: pools, tennis, classes, childcare…",
    greeting: "Hi! I'm the Premier Athletic Club assistant. Ask me about hours, the pools, tennis and court sports, classes, childcare or a free pass.",
    suggestions: ["Do you have childcare?", "Do you have indoor pools?", "Can I get a free pass?", "Do you have tennis courts?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Premier team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Premier team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free pass", weight: 3, keys: ["free pass", "guest pass", "trial", "try the", "try it", "free workout", "tour", "visit", "look around", "stop by", "come by"],
        a: "We'd love to have you try the club. I can request a free pass for you. What's your name?",
        capture: true },
      { topic: "Membership rates", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "rates", "sign up", "signup", "fees", "dues"],
        a: "Membership rates depend on the plan, so I'll have the Premier team send you the current options. What's your name?",
        capture: true },
      { topic: "Childcare", weight: 3, keys: ["childcare", "child care", "babysit", "nursery", "daycare", "watch my kid", "toddler", "baby"],
        a: "Yes. Onsite childcare welcomes ages 3 months through 10 years.\n• Mornings: every day, 9am–12pm\n• Afternoons: Monday–Friday, 5pm–8pm\nTime limit is 1 hour under age 1, and 1½ hours for ages 1 and up." },
      { topic: "Pools", weight: 3, keys: ["pool", "swim laps", "lap swim", "lap lane", "indoor pool", "outdoor pool", "jacuzzi", "hot tub", "aquatic"],
        a: "There are two indoor pools (a lap pool and a recreation pool) plus a Jacuzzi, and an outdoor recreation pool and kiddie pool for summer.\nIndoor pool hours:\n• Mon–Fri 5:30am–1pm and 2:30–9pm\n• Sat 7am–4pm\n• Sun 7am–3pm" },
      { topic: "Swim lessons", weight: 4, keys: ["swim lesson", "swimming lesson", "swim class", "learn to swim", "lifeguard", "water safety"],
        a: "Swim lessons run all year for all ages, from babies to seniors, in private, semi-private and group settings. Group sessions are open to the public and members get a discount. I can have the team send you times and rates. What's your name?",
        capture: true },
      { topic: "Tennis", weight: 3, keys: ["tennis", "hard-tru", "clay court", "junior tennis", "tennis league"],
        a: "We have 3 indoor and 2 indoor-outdoor Hard-Tru courts, with lessons, clinics, leagues and court rentals for adults and juniors. Want the team to follow up about lessons or court time? What's your name?",
        capture: true },
      { topic: "Pickleball", weight: 3, keys: ["pickleball", "pickle ball"],
        a: "Yes. Private and small group lessons with our pro Beth Shea, per hour:\n• Members: $66 private, $38 semi-private per person, $28 each for 3 or more\n• Non-members: $80, $48 and $38" },
      { topic: "Racquetball & basketball", weight: 3, keys: ["racquetball", "basketball", "squash", "hoops", "gymnasium"],
        a: "Both. Racquetball courts are available to members at no additional fee and can be booked up to 5 days ahead through the front desk. There's also a full-size basketball court, with indoor and outdoor playing surfaces." },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "yoga", "pilates", "zumba", "bodypump", "body pump", "cycling", "spin", "schedule", "forever fit", "senior"],
        a: "Group classes include BODYPUMP, Zumba, yoga, Mat Pilates, Shapes, cycling, Fight Club and Forever Fit, a strength class for mature members. Classes run mornings and evenings. Ask the front desk at 914-739-7755 for the current schedule." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach", "small group", "functional training"],
        a: "We offer personal training, small group training and a functional training room. I'll have the team reach out about setting you up with a trainer. What's your name?",
        capture: true },
      { topic: "Kids programs", weight: 3, keys: ["camp", "after school", "after-school", "gymnastics", "kids program", "kids class"],
        a: "For kids we offer seasonal camps, an after-school program for K–5 Hendrick Hudson students, gymnastics, junior tennis and swim lessons. Want details? What's your name?",
        capture: true },
      { topic: "Birthday parties", weight: 4, keys: ["birthday", "party", "parties", "bounce house"],
        a: "Weekend parties are hosted in the pool area (ages 4 and up) or the Bounce House (ages 4–7), followed by pizza at Valerio's. One activity is $500 for members and $550 for non-members; both is $650 / $750. I can pass your date to the party coordinator. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time"],
        a: "The fitness center is open:\n• Mon–Fri 5:30am–9:30pm\n• Sat 7am–4:30pm\n• Sun 7am–4pm" },
      { topic: "Sauna & locker rooms", weight: 3, keys: ["sauna", "steam", "locker", "shower"],
        a: "Yes, there are sauna and steam rooms in both the men's and women's locker room areas." },
      { topic: "Food", weight: 2, keys: ["restaurant", "valerio", "sandbar", "food", "dinner", "lunch", "catering"],
        a: "Valerio's Italian Restaurant is inside the club and open to members and non-members. In summer, The Sandbar serves casual fare by the pool." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "montrose", "phone"],
        a: "We're at 2127 Albany Post Rd, Montrose, NY 10548. Phone: 914-739-7755." }
    ]
  },

  bts: {
    sampleTopic: "Free pass",
    recentLeads: [["Dana Whitfield", "Website form · Free pass", "Booked"], ["Marcus Lowell", "Website chat · Tennis lessons", "Joined"], ["Priya Raman", "Website chat · Swim lessons", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Premier Athletic Club! {asked}\n\nWe're at 2127 Albany Post Rd in Montrose, open weekdays 5:30am–9:30pm and weekends from 7am. Reply with a day that works and we'll have your free pass ready.\n\nSee you soon,\nPremier Athletic Club\n914-739-7755"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's what's at the club: pools, courts, classes and childcare.”"],
      ["Day 3", "“Still want to try us, {first}? Pick a day to use your free pass.”"],
      ["Day 7", "“Any questions about membership, {first}? Reply here and we'll help.”"]
    ],
    report: [["38", "new enquiries"], ["17", "used a free pass"], ["9", "new members"], ["9", "follow-ups that got a reply"]],
    cta: {
      title: "Want this running at Premier?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
