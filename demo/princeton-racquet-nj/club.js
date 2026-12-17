/* Princeton Racquet Club, 150 Raymond Road, Princeton NJ 08540 (South Brunswick).
   Facts come from princetonracquetclub.com (about-us, junior/adult programs,
   pickleball, badminton, indoor/outdoor complex, pro shop, tennis network,
   winter-session post), checked 2026-12-16. Address from a directory listing
   (the club's own pages do not print it); phone and email are on the club's site.
   Pitch angles: the footer menu still lists "Junior Fall Schedule – Starts
   September 8th", and the Indoor Complex page still says the membership year
   is August 1, 2024-July 31 2025. Photos are the club's own. */
window.CLUB = {
  slug: "princeton-racquet-nj",
  name: "Princeton Racquet Club",
  shortName: "PRC",
  monogram: "PRC",
  logo: "img/logo.png",
  contactPerson: "the front desk",
  website: "princetonracquetclub.com",

  colors: {
    ink: "#13261d",
    "ink-2": "#44544b",
    "ink-3": "#85928b",
    paper: "#f8f7f2",
    soft: "#ecebe2",
    line: "#dcdacd",
    accent: "#2d6a45",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Fraunces", body: "Inter", headingWeight: 600, headingTrack: "-0.015em" },

  nav: [],

  hero: {
    eyebrow: "Princeton, NJ · Tennis, pickleball and badminton",
    title: "Find your program in under a minute.",
    sub: "Six indoor courts, ten outdoor courts, junior and adult programs, pickleball and badminton, all under one roof. Tell us what you play and we'll point you to the right session.",
    image: "img/hero.jpg",
    alt: "Players on the main indoor courts at Princeton Racquet Club",
    position: "50% 50%",
    cta: "Find my program",
    secondary: ["Ask a question", "#book"],
    meta: "150 Raymond Road · (732) 329-6200"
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
    formTitle: "Find my program"
  },

  book: {
    eyebrow: "Ask a question",
    title: "Tell us what you play.",
    sub: "Pick your sport, leave your name and number, and the front desk will point you to the right session.",
    formTitle: "Find my program",
    interests: ["Junior tennis", "Adult tennis", "Pickleball", "Badminton", "Court contract", "Summer camp", "Something else"],
    submit: "Send my question"
  },

  contact: {
    address: "150 Raymond Road, Princeton, NJ 08540",
    phone: "(732) 329-6200",
    email: "princetonracquetclub@gmail.com",
    hours: ["Indoor facility: daily 6:30 am to 11:00 pm", "Weekends 6:30 am to 10:00 pm"]
  },

  chat: {
    tip: "Hi! Ask me about tennis, pickleball, badminton, juniors, winter session…",
    greeting: "Hi! I'm the Princeton Racquet Club assistant. Ask me about junior or adult programs, pickleball, badminton, courts or the winter session.",
    suggestions: ["What junior programs do you have?", "How does pickleball work?", "When does winter session start?", "What are your hours?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to the front desk, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Junior programs", weight: 3, keys: ["junior", "kids", "child", "children", "my son", "my daughter", "hot shots", "10 and under", "high performance", "teen"],
        a: "Juniors have Hot Shots (ages 4-6), USTA 10 and Under, Junior Developmental (11-17), High School Team Prep and Tournament Training, High Performance and junior leagues. Tell me your child's age and I'll have the team suggest a session. What's your name?",
        capture: true },
      { topic: "Adult programs", weight: 3, keys: ["adult", "adults", "clinic", "clinics", "group lesson", "drills", "beginner"],
        a: "Adults can take daytime or evening and weekend private and group lessons, and join social or competitive league play. For the right level, I'll have the team reach out. What's your name?",
        capture: true },
      { topic: "Winter session", weight: 3, keys: ["winter", "session", "january", "register", "registration", "sign up"],
        a: "The winter session starts January 4th and registration is open to everyone for adult and junior clinics. You can register online through CourtReserve or at the front desk." },
      { topic: "Pickleball", weight: 3, keys: ["pickleball", "pickle", "paddle"],
        a: "Pickleball is offered through supervised play ($18 Premier Member, $21 Member), open play ($10 Premier, $13 Member) and court rentals. Courts 1 and 2 each have two pickleball courts. You need a free CourtReserve account, and membership is not required." },
      { topic: "Badminton", weight: 3, keys: ["badminton", "shuttle", "shuttlecock"],
        a: "Badminton is very popular here. Courts 1 and 2 have two lined badminton courts each, with a 90 minute minimum rental. Coach Kul is a certified badminton coach for private and group lessons. Poles are provided, and you bring your own nets and shuttles." },
      { topic: "Membership", weight: 2, keys: ["membership", "member", "premier", "join", "waiver"],
        a: "Everyone who plays is automatically a free Member with a CourtReserve account. Premier Membership is optional: Adult $60, Junior $45 or Family $110, with discounts on court time, lessons, events and the pro shop." },
      { topic: "Private lessons", weight: 2, keys: ["private lesson", "private", "semi", "semi-private", "lessons"],
        a: "A one-hour private lesson is $110 for Premier Members and $115 for Members. Semi-private is $55 or $58 per person for a half hour. Groups of 3-6 are priced at the front desk." },
      { topic: "Summer camp", weight: 3, keys: ["camp", "summer", "summer camp"],
        a: "Summer camp is for ages 6-16 with instructional, match play and all-day options. I'll have the team send you this summer's dates and rates. What's your name?",
        capture: true },
      { topic: "Court time", weight: 2, keys: ["court", "courts", "rent", "reserve", "contract", "seasonal", "clay", "outdoor", "indoor"],
        a: "There are six indoor courts and ten outdoor courts (six clay, four hard). You can play on a seasonal weekly contract, reserve an open court, or join a program. Indoor season runs September to May and outdoor April to October." },
      { topic: "Pro shop", weight: 3, keys: ["pro shop", "stringing", "racquet", "racket", "restring", "regrip", "shoes"],
        a: "The pro shop carries Prince and Babolat racquets, footwear, clothing and accessories, with demos at the front desk. Stringing and regripping are offered, including express 24 hour service." },
      { topic: "Holidays", weight: 3, keys: ["holiday", "christmas", "new year", "thanksgiving", "closed"],
        a: "The club closes at 4:00 pm on Christmas Eve and is closed December 25th. Seasonal contract courts take a break from December 24 to January 1, with open court time at a holiday rate." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "when are you open"],
        a: "The indoor facility is open daily 6:30 am to 11:00 pm, and weekends 6:30 am to 10:00 pm. Outdoor courts are open 6:30 am to dusk." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "phone", "call"],
        a: "We're at 150 Raymond Road in Princeton, NJ 08540. You can call the front desk at (732) 329-6200." }
    ]
  },

  bts: {
    sampleTopic: "Junior programs",
    recentLeads: [["Dana Whitfield", "Website form · Junior tennis", "Registered"], ["Marcus Reyes", "Website chat · Pickleball", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Princeton Racquet Club! {asked}\n\nThe quickest next step is to reply with the sport and age group you're after, and we'll send the right session and how to register on CourtReserve.\n\nSee you on court,\nPrinceton Racquet Club\n(732) 329-6200"
    },
    followups: [
      ["Day 1", "“Still deciding, {first}? Tell us your level and we'll suggest a session.”"],
      ["Day 3", "“Registration for the winter session is open. Want us to save you a spot?”"],
      ["Day 7", "“We'd love to see you at PRC. Want help picking a program?”"]
    ],
    report: [["34", "new enquiries"], ["19", "registered for a program"], ["11", "joined a clinic or league"], ["22", "answered after hours by chat"]],
    cta: {
      title: "Want this running at PRC?",
      text: "Right now the site's menu still lists “Junior Fall Schedule – Starts September 8th”, and the Indoor Complex page says “The membership year is August 1, 2024-July 31 2025”. Switchboard answers each program question in seconds, day or night, captures the lead, and follows up until they register.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
