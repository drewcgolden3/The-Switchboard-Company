/* North Beach Health Club, 3845 Bayshore Road, North Cape May NJ (mailing city "Cape May, NJ 08204").
   Facts come from northbeachgym.com only, checked 2026-12-19: home, /memberships-&-drop-ins,
   /class-schedule, /personal-training, /massage-therapy, /beginner-orientation, /contact-/-directions-1.
   Monthly auto-pay rates are for local Cape May County residents with ID. The 12-months-paid-in-full
   price is not published. Photo and logo are the club's own. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "north-beach-health-club-nj",
  name: "North Beach Health Club",
  shortName: "North Beach",
  monogram: "NB",
  logo: "img/logo.jpg",
  logoWide: true,
  contactPerson: "the North Beach team",
  website: "northbeachgym.com",

  colors: {
    ink: "#0d2257",
    "ink-2": "#44547c",
    "ink-3": "#8793ae",
    paper: "#ffffff",
    soft: "#eef6fa",
    line: "#d8e7ee",
    accent: "#0b6f95",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Open Sans", headingWeight: 700, headingTrack: "0", headingCase: "none" },

  nav: [],

  hero: {
    eyebrow: "North Cape May · Acme Shopping Plaza",
    title: "Cape May's gym, fitness center and health club.",
    sub: "11,000 square feet, over 50 group classes a week, sauna and free towel service.",
    image: "img/hero.jpg",
    alt: "Strength machines on the gym floor at North Beach Health Club",
    position: "50% 55%",
    cta: "Plan a visit",
    secondary: ["See memberships", "#pricing"],
    meta: "3845 Bayshore Road · Mon–Thu 5am–9pm, Fri 5am–8pm, Sat 7am–6pm, Sun 7am–4pm · (609) 898-3800"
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
    formTitle: "Book a free orientation"
  },

  book: {
    eyebrow: "Book a free orientation",
    title: "Come see the club.",
    sub: "Request a free No Sweat orientation and tell us what you're curious about. Not ready to join? Pick \"Just keeping in touch\".",
    formTitle: "Book a free orientation",
    interests: ["Free beginner orientation", "Monthly membership", "Seasonal or prepaid membership", "Drop-in visitor pass", "Personal training", "Just keeping in touch"],
    submit: "Request my orientation"
  },

  contact: {
    address: "3845 Bayshore Road, Cape May, NJ 08204",
    phone: "(609) 898-3800",
    email: "support@northbeachgym.com",
    hours: ["Mon–Thu 5am–9pm", "Fri 5am–8pm", "Sat 7am–6pm", "Sun 7am–4pm", "Open holidays except Christmas Day"]
  },

  chat: {
    tip: "Hi! Ask me anything about North Beach: visitor passes, memberships, classes…",
    greeting: "Hi! I'm the North Beach Health Club assistant. Ask me about visitor passes, memberships, classes, personal training or a free orientation.",
    suggestions: ["How much is a drop-in pass?", "Do you have contracts?", "What classes do you offer?", "Are seniors free?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the North Beach team get back to you directly.",
    done: "Got it, {first}! I've passed this to the North Beach team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free orientation", weight: 3, keys: ["orientation", "beginner", "tour", "look around", "come by", "stop by", "see the gym", "new to the gym", "getting started", "consultation", "no sweat"],
        a: "We offer a free No Sweat orientation with a North Beach fitness trainer: a tour of the club, a talk about your goals and a fitness assessment. Want us to set one up? What's your name?",
        capture: true },
      { topic: "Visitor passes", weight: 3, keys: ["drop in", "drop-in", "dropin", "day pass", "daypass", "visitor", "guest", "week pass", "weekly", "one week", "a week", "vacation", "visiting", "on vacation", "punch card", "10 visit"],
        a: "Drop-in visitor passes, bought in the club, with all classes and sauna access:\n• 1 visit: $20\n• 2 visits in a week: $35\n• 1 week: $50\n• 30 days: $68\n• 10 visits (good for 1 year): $150" },
      { topic: "Monthly membership", weight: 2, keys: ["membership", "monthly", "per month", "a month", "how much", "price", "cost", "rates", "join", "sign up", "signup", "off peak", "off-peak", "limited access"],
        a: "Month-to-month auto-pay, for Cape May County residents with local ID:\n• Full Access: $49 a month, all classes included\n• Limited Access (12pm–4pm): $32 a month, with a $5 fee to come at peak hours\n\n$0 joining fee and $0 annual fee. Not a local resident? Ask me about visitor passes or seasonal memberships." },
      { topic: "Contracts and cancelling", weight: 3, keys: ["contract", "commitment", "cancel", "month to month", "month-to-month", "joining fee", "annual fee", "freeze", "pause", "autopay", "auto pay"],
        a: "No contracts. Monthly auto-pay can be cancelled with 30 days' notice, with $0 joining and $0 annual fees. You can also freeze your dues for 1, 2 or 3 months." },
      { topic: "Seasonal and prepaid", weight: 3, keys: ["seasonal", "season", "summer", "prepaid", "pay in full", "3 month", "three month", "not a resident", "non resident", "non-resident", "out of town"],
        a: "Paid in full, with all classes, towel service, showers and sauna:\n• 1 month: $68\n• 3 months: $183\n\nA 12-month paid-in-full membership is also available. I can have the team send you that price. What's your name?",
        capture: true },
      { topic: "Student membership", weight: 3, keys: ["student", "high school", "teen", "grade school", "how old", "age limit", "my son", "my daughter", "kids"],
        a: "The student membership is 3 months for $120, paid in full. It covers high school students with a current ID, and grade school students 13 and older." },
      { topic: "Seniors", weight: 3, keys: ["senior", "65", "medicare", "renew active", "one pass", "aaptiv", "aarp", "unitedhealthcare", "silver"],
        a: "Members 65+ can get Full Access free with an eligible AARP Medicare Supplement or UnitedHealthcare Medicare Advantage plan. Call (877) 504-6830 or the number on your insurance card, ask for your fitness confirmation code (Renew Active, One Pass or Aaptiv) and bring it in." },
      { topic: "Insurance reimbursement", weight: 3, keys: ["insurance", "reimburse", "horizon", "amerihealth", "blue cross"],
        a: "Two programs are listed:\n• AmeriHealth: up to $150 a year back with 120 visits in a year\n• Horizon Blue Cross of NJ: $20 a month back with 12 visits in a month" },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "yoga", "spin", "pilates", "barre", "zumba", "hiit", "xtremefit", "circuit", "boot camp", "schedule"],
        a: "Over 50 group classes a week, including Spin, Circuit Training, HIIT, Yoga, Pilates, Barre, Zumba and XtremeFit. Classes are included with memberships and visitor passes, and no sign-up is required. For Spin, sign up for your bike the day of class." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach"],
        a: "1:1 personal training is $95 for one session. Per session it's $75 at 4 sessions, $70 at 8, $65 at 12 and $60 at 16, plus the gym fee. I can have the team match you with a trainer. What's your name?",
        capture: true },
      { topic: "Massage", weight: 3, keys: ["massage", "hot stone", "deep tissue", "kacey"],
        a: "Massage is open to members and non-members. 60 minutes is $125, 75 minutes $155, 90 minutes $185, and chair massage is $2 a minute. Call or text Kacey to book: 609-602-3250." },
      { topic: "Amenities", weight: 3, keys: ["sauna", "towel", "shower", "locker", "amenities", "equipment", "cardio", "free weights"],
        a: "The 11,000 sq ft club has a cardio deck, circuit training and free weights (Life Fitness, Precor, Hammer Strength, TRX), full-service locker rooms with showers, a sauna and free towel service." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "holiday", "christmas", "weekend", "sunday", "saturday"],
        a: "Mon–Thu 5am–9pm, Fri 5am–8pm, Sat 7am–6pm, Sun 7am–4pm. We're open on all holidays except Christmas Day." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "bayshore", "located", "acme"],
        a: "3845 Bayshore Road, Cape May, NJ 08204, in the North Cape May Acme Shopping Plaza. Phone: (609) 898-3800." }
    ]
  },

  bts: {
    sampleTopic: "Visitor passes",
    recentLeads: [["Dana Whitfield", "Website form · Free orientation", "Booked"], ["Marcus Lowell", "Website chat · Monthly membership", "Joined"], ["Priya Raman", "Website chat · Seasonal membership", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in North Beach Health Club! {asked}\n\nWe're at 3845 Bayshore Road in the Acme Shopping Plaza. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nNorth Beach Health Club\n(609) 898-3800"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our visitor passes and no-contract memberships work.”"],
      ["Day 3", "“Want a free orientation with a trainer, {first}? Pick a time that suits you.”"],
      ["Day 7", "“Over 50 classes run each week, {first}. Want to come try one?”"]
    ],
    report: [["38", "new enquiries"], ["17", "visited or took a pass"], ["9", "new members"], ["$441", "in new monthly dues (9 × Full Access)"]],
    cta: {
      title: "Want this running at North Beach?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
