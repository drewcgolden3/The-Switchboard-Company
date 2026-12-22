/* Sutton East Tennis Club, 488 East 60th Street, New York NY 10022 (York Ave, under the
   Queensboro Bridge). Facts from suttoneasttennis.com, checked 2026-12-21: home, /about,
   /adultprograms, /juniorprograms, /courttime, /faq, /contact. No prices are published.
   Junior times are the start times listed on the junior programs page. */
window.CLUB = {
  slug: "sutton-east-tennis",
  name: "Sutton East Tennis Club",
  shortName: "Sutton East",
  monogram: "SE",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Sutton East team",
  website: "suttoneasttennis.com",

  colors: {
    ink: "#1c2b24",
    "ink-2": "#4c5a52",
    "ink-3": "#7d8880",
    paper: "#fbf8f2",
    soft: "#f3ede2",
    line: "#e3dacb",
    accent: "#a9461d",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Cormorant Garamond", body: "Hanken Grotesk", headingWeight: 700, headingTrack: "-0.005em", headingCase: "none" },

  nav: [["Juniors", "#schedule"], ["Programs", "#services"], ["The club", "#about"], ["Visit", "#book"]],

  hero: {
    eyebrow: "York Avenue · Under the Queensboro Bridge",
    title: "Play on red clay in Manhattan.",
    sub: "Eight indoor red clay courts in a climate controlled club, for juniors from age 3 and adults from first lesson to tournament player.",
    image: "img/hero.jpg",
    alt: "A player hitting a serve on one of the indoor red clay courts at Sutton East",
    position: "38% 55%",
    cta: "Request court time or a lesson",
    secondary: ["Junior programs", "#schedule"],
    meta: "Open 6am to 11pm, every day · 212-751-3452"
  },

  offer: {
    label: "Membership",
    title: "No membership. No guest fees.",
    sub: "Everyone is welcome to come and play. Book by the hour, or hold the same time every week for the season.",
    cta: "Ask about court time"
  },

  services: {
    eyebrow: "Adults and court time",
    title: "Come alone or bring your own four.",
    sub: "Group classes and match play through the week, private lessons with the club's pros, and courts by the hour or the season.",
    items: [
      { title: "Adult clinics", text: "Weekly small group classes for all levels, at the same day and time each week. Weekday, weeknight and weekend options.", meta: "Fall, winter, spring and summer sessions" },
      { title: "Private lessons", text: "Private and semi-private, whether you want a hitting partner or are holding a racket for the first time.", meta: "All levels" },
      { title: "Drill and Play", text: "One hour of fast-paced drills, then one hour of doubles. Early mornings, evenings and weekends.", meta: "Low intermediate to advanced" },
      { title: "Cardio Tennis", text: "An hour of fast drills for a workout, for active players who don't need instruction to get through them.", meta: "All levels" },
      { title: "Match play and league", text: "Pro-arranged doubles for 3.5 and up, plus a weekly singles evening league for 4.0 to 5.0+.", meta: "Advanced players" },
      { title: "Seasonal court time", text: "Lock in the same preferred time every week, with or without a pro, for you, friends or colleagues.", meta: "Never a membership or guest fee" }
    ],
    gallery: null
  },

  schedule: {
    eyebrow: "Junior programs",
    title: "A week of juniors at Sutton East.",
    sub: "Start times by age and ball colour. Three's (age 3), Red (4 to 7), Orange (8 and 9), Green (10 and 11), Yellow (12 and up). Ask about open spots.",
    days: [
      { day: "Monday", classes: [["3:00", "Three's"], ["3:30, 4:00", "Red Ball"], ["4:00", "Orange Ball"], ["5:00", "Green Ball"], ["4:30, 5:00, 6:00", "Yellow Ball"], ["4:00–5:30", "High Performance Orange"], ["5:30–7:00", "High Performance Yellow"]] },
      { day: "Tuesday", classes: [["3:00", "Three's"], ["3:30, 4:00", "Red Ball"], ["4:00", "Orange Ball"], ["4:30, 5:00", "Green Ball"], ["5:00, 6:00", "Yellow Ball"], ["5:30–7:00", "High Performance Yellow"]] },
      { day: "Wednesday", classes: [["3:00", "Three's"], ["3:00 to 4:30", "Red Ball"], ["5:00", "Orange Ball"], ["4:00, 5:00", "Green Ball"], ["5:00, 6:00", "Yellow Ball"], ["4:30–6:00", "High Performance Green"], ["5:30–7:00", "High School"]] },
      { day: "Thursday", classes: [["3:00", "Three's"], ["3:00, 3:30, 4:00", "Red Ball"], ["4:00", "Orange Ball"], ["5:00", "Green Ball"], ["4:30, 5:00, 6:00", "Yellow Ball"], ["5:30–7:00", "High Performance Yellow"]] },
      { day: "Friday", classes: [["1:00, 1:30, 3:00", "Three's"], ["2:00 to 4:30", "Red Ball"], ["2:00 to 5:00", "Orange Ball"], ["2:00 to 5:00", "Green Ball"], ["2:00, 3:00, 5:00", "Yellow Ball"], ["4:30", "Beginners, 8 and up"], ["5:30–7:00", "High Performance Yellow"]] },
      { day: "Saturday", classes: [["9:00, 9:30am", "Three's"], ["9, 10, 11, 12", "Red Ball"], ["9:00am", "Orange Ball"], ["10:00am", "Green Ball"], ["11:00, 1:00", "Yellow Ball"], ["12:00", "Beginners, 8 and up"], ["2:00–4:00", "Weekend Play, 4 to 17"]] },
      { day: "Sunday", classes: [["10, 11, 12", "Red Ball"], ["10:00am", "Orange Ball"], ["11:00am", "Green Ball"], ["12:00", "Yellow Ball"], ["2:00–4:00", "Weekend Play, 4 to 17"]] }
    ]
  },

  about: {
    eyebrow: "The club",
    title: "Tennis under the bridge since 1979.",
    paragraphs: [
      "Sutton East opened in 1979, and Dr. Scolnick, a former collegiate athletic director and varsity coach, has been managing partner and tennis director since the start.",
      "More than 40 pros teach across Sutton East and its sister clubs, Yorkville Tennis and Vanderbilt Tennis in Grand Central. Some specialise in the youngest players, others in adults, cardio or competition.",
      "Junior classes keep student to teacher ratios low, and every one is played on real tennis courts, indoors."
    ],
    chips: ["Every first-time Three's player gets a racket to keep", "Red and orange ball classes follow the USTA junior pathway", "Birthday parties and corporate events"],
    image: "img/coach.jpg",
    alt: "A Sutton East pro in ready position on a clay court"
  },

  pricing: null,

  amenities: {
    eyebrow: "At the club",
    title: "Look for the green canopy.",
    sub: "The entrance is a revolving door on York Avenue between East 59th and 60th Streets.",
    items: ["8 indoor red clay courts", "6 doubles and 2 singles courts", "Climate controlled", "Men's and women's locker rooms with showers", "Ball machine by the hour", "Demo rackets, $10", "Pro shop, stringing and regripping", "Viewing deck"]
  },
  quotes: null,

  book: {
    eyebrow: "Book",
    title: "Get on the clay.",
    sub: "Tell us who's playing and when suits you. For a court or lesson within the next 7 days, call 212-751-3452.",
    formTitle: "Request court time or a lesson",
    interests: ["Junior program for my child", "Adult clinic", "Private lesson", "Seasonal court time", "Hourly court time", "Drill and Play or Cardio Tennis", "Party or event"],
    submit: "Send my request"
  },

  contact: {
    address: "488 East 60th Street, New York, NY 10022",
    phone: "212-751-3452",
    email: "info@suttoneasttennis.com",
    hours: ["6am to 11pm, 7 days", "Pro shop 3pm to 9pm daily"]
  },

  chat: {
    tip: "Hi! Ask me about junior programs, adult clinics or court time.",
    greeting: "Hi! I'm the Sutton East assistant. Ask me about junior programs, adult clinics, court time or the club.",
    suggestions: ["Do I need a membership?", "What do you have for a 5 year old?", "How do I book a court?", "What kind of courts?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Sutton East team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Sutton East team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership", weight: 3, keys: ["membership", "member", "guest fee", "join", "public"],
        a: "No membership needed. There's no membership fee or guest fee, so everyone is welcome to come and play.", follow: "How do I book a court?" },
      { topic: "Book a court", weight: 2, keys: ["book", "reserve", "reservation", "court time", "hourly", "rent a court"],
        a: "For a court or lesson within the next 7 days, please call 212-751-3452. For later dates or a weekly time, I can pass your details to the team. What's your name?", capture: true },
      { topic: "Seasonal court time", weight: 4, keys: ["seasonal", "every week", "weekly", "same time", "season"],
        a: "Seasonal court time holds the same preferred time every week for the full season, with or without a pro, and there's never a membership or guest fee. I can pass your preferred day and time along. What's your name?", capture: true },
      { topic: "Prices", weight: 2, keys: ["price", "cost", "how much", "rate", "fee for"],
        a: "Court rates depend on the day and time, and program pricing comes from the team. I can have them send you the right rate sheet. What's your name?", capture: true },
      { topic: "Junior programs", weight: 3, keys: ["junior", "kids", "child", "children", "my son", "my daughter", "year old", "youth", "toddler"],
        a: "Juniors are grouped by age and ball colour:\n• Three's: age 3\n• Red Ball: 4 to 7\n• Orange Ball: 8 and 9\n• Green Ball: 10 and 11\n• Yellow Ball: 12 and up\n\nThere's also High Performance, High School, Beginners (8+) and Weekend Play.", follow: "Can I sign my child up?" },
      { topic: "Junior sign up", weight: 5, keys: ["sign my child", "sign up my", "enroll", "register", "application", "sign up for junior"],
        a: "Happy to get that started. I'll pass your child's age and the days that suit you to the junior team. What's your name?", capture: true },
      { topic: "High Performance", weight: 4, keys: ["high performance", "competitive", "tournament"],
        a: "High Performance is for goal-oriented competitive juniors, with acceptance approved by the Junior Directors:\n• Orange: Mon 4–5:30\n• Green: Wed 4:30–6\n• Yellow: Mon, Tue, Thu, Fri 5:30–7" },
      { topic: "Adult clinics", weight: 3, keys: ["adult", "clinic", "class", "beginner"],
        a: "Adult clinics are weekly small group classes for all levels, on the same day and time each week, with weekday, weeknight and weekend options. I can have the team suggest a class. What's your name?", capture: true },
      { topic: "Private lessons", weight: 3, keys: ["private", "lesson", "coach", "instructor", "pro "],
        a: "We offer private and semi-private lessons at every level, from first-timers to players who want a strong hitting partner. There are 40+ pros across our three clubs. Want us to match you with one? What's your name?", capture: true },
      { topic: "Match play", weight: 4, keys: ["match play", "doubles", "league", "drill", "cardio"],
        a: "Adult Match Play (3.5+) is Wed and Fri 11am–1pm, Wed 9–11pm, Fri 7–9pm and Sun 6–8pm. The singles Evening League (4.0+) plays Mon and Tue 9–11pm. Drill and Play and Cardio Tennis run too." },
      { topic: "Courts", weight: 3, keys: ["courts", "clay", "surface", "indoor", "outdoor", "what kind"],
        a: "8 indoor red clay courts in a climate controlled space: 6 doubles courts and 2 singles courts." },
      { topic: "Hours", weight: 3, keys: ["hours", "what time", "open", "closing"],
        a: "Sutton East is open 6am to 11pm all year, 7 days a week. Full programming runs daily from mid-September through mid-June." },
      { topic: "Location", weight: 3, keys: ["where", "address", "location", "directions", "entrance", "subway"],
        a: "488 East 60th Street. The entrance is on York Avenue between 59th and 60th, just under the Queensboro Bridge. Look for the revolving door with a green canopy." },
      { topic: "Shoes and dress", weight: 3, keys: ["shoes", "dress code", "wear", "sneakers"],
        a: "There's no dress code, just comfortable clothing. The one rule: non-marking flat soled shoes." },
      { topic: "Rackets and pro shop", weight: 3, keys: ["racket", "racquet", "string", "pro shop", "demo racket"],
        a: "Demo rackets rent for $10, which can be applied to buying a racket (keep your receipt). Stringing and regripping are available, and the pro shop is open 3pm to 9pm." },
      { topic: "Lockers", weight: 3, keys: ["locker", "shower", "changing"],
        a: "There are men's and women's locker rooms with showers and lockers, for use during your reservation. Bring your own lock." },
      { topic: "Parties and events", weight: 3, keys: ["party", "birthday", "event", "corporate"],
        a: "Yes, we host children's birthday parties and corporate outings, with a viewing deck for guests. I can have the team get in touch. What's your name?", capture: true }
    ]
  },

  bts: {
    sampleTopic: "Junior program for my child",
    recentLeads: [["Dana Whitfield", "Website form · Junior program", "Booked"], ["Marcus Lowell", "Website chat · Seasonal court time", "Replied"], ["Priya Raman", "Website chat · Adult clinic", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Sutton East Tennis Club! {asked}\n\nReply with the days and times that work for you and we'll take it from there. For anything in the next 7 days, call us at 212-751-3452.\n\nSee you on the clay,\nSutton East Tennis Club\n488 East 60th Street"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Which days and times work best?”"],
      ["Day 3", "“Still want to get on the clay, {first}? We can suggest a class or a pro.”"],
      ["Day 7", "“Want the same court time every week, {first}? Ask us about seasonal time.”"]
    ],
    report: [["38", "new enquiries"], ["17", "booked court time or a lesson"], ["9", "junior sign-ups"], ["4", "seasonal court requests"]],
    cta: {
      title: "Want this running at Sutton East?",
      text: "Every court, lesson and junior enquiry gets an instant answer and a follow-up.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
