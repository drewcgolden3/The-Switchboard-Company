/* All Sport Health & Fitness, 17 Old Main St, Fishkill NY 12524.
   Facts from allsporthealthandfitness.com, checked 2026-12-21: home, /about-us,
   /memberships, /membership-options, /child-care, /court-sports, /tennis,
   /swimming-and-aquatics, /group-exercise-classes, /reformer-pilates-studio,
   /personal-training. Membership and day-pass prices are not published: the
   /memberships form ("View Pricing") asks for name, email and cell first.
   Kids Club ages differ on the site (/child-care: 6 months to 12 years;
   /kids: 6 weeks to 4 years); this uses /child-care.
   Photo is the club's own front desk; logo is the club's own. */
window.CLUB = {
  slug: "all-sport-fitness-fishkill",
  name: "All Sport Health & Fitness",
  shortName: "All Sport",
  monogram: "AS",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the All Sport team",
  website: "allsporthealthandfitness.com",

  colors: {
    ink: "#14213d",
    "ink-2": "#48536b",
    "ink-3": "#8a92a5",
    paper: "#fbf9f7",
    soft: "#f4ede8",
    line: "#e6dbd3",
    accent: "#c4500f",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Questrial", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Fishkill, NY · Family fitness club",
    title: "80,000 square feet on a 10-acre campus.",
    sub: "Fitness floor, pools, courts, 100+ weekly classes and a Kids Club in one place.",
    image: "img/hero.jpg",
    alt: "The front desk at All Sport Health & Fitness in Fishkill",
    position: "50% 50%",
    cta: "Book a free tour",
    secondary: ["See memberships", "#pricing"],
    meta: "17 Old Main St, Fishkill · Mon–Thu 5am–9pm, Fri 5am–8pm, Sat–Sun 7am–6pm · 845-896-5678"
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
    formTitle: "Book a free tour"
  },

  book: {
    eyebrow: "Book a free tour",
    title: "Come see the club.",
    sub: "Request a personal tour and tell us what you're curious about.",
    formTitle: "Book a free tour",
    interests: ["A club tour", "Membership options and pricing", "Personal training", "ReForm Pilates", "Kids programs or swim lessons", "Just keeping in touch"],
    submit: "Request my tour"
  },

  contact: {
    address: "17 Old Main St, Fishkill, NY 12524",
    phone: "845-896-5678",
    email: "info@allsporthealthandfitness.com",
    hours: ["Mon–Thu 5am–9pm", "Fri 5am–8pm", "Sat–Sun 7am–6pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about All Sport: memberships, pools, classes, Kids Club…",
    greeting: "Hi! I'm the All Sport assistant. Ask me about memberships, the pools, classes, Kids Club, or booking a tour.",
    suggestions: ["How much is a membership?", "Do you have child care?", "Which membership has the outdoor pools?", "Can I book a tour?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the All Sport team get back to you directly. What's your name?",
    done: "Got it, {first}! I've passed this to the All Sport team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Club tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "see the club", "see the gym", "show me around", "can i visit"],
        a: "We'd love to show you around. Tell us a bit about you and we'll set up a personal tour of the club. What's your name?",
        capture: true },
      { topic: "Membership pricing", keys: ["membership", "join", "how much", "price", "pricing", "cost", "monthly", "rates", "sign up", "signup", "couple", "family plan"],
        a: "There are individual, couples and family rates, with Basic and Full memberships. I don't want to quote you a wrong number, so the team will send you the current options. What's your name?",
        capture: true },
      { topic: "Basic vs Full", weight: 3, keys: ["basic", "full membership", "difference", "outdoor pool", "outdoor club", "outdoor", "kiddie pool", "playground"],
        a: "Basic covers the weight and cardio rooms, Women's Fitness Center, 100+ weekly group classes, indoor pool, hot tub, sauna and steam room, basketball, pickleball, racquetball and boxing.\n\nFull adds the outdoor side: adult-only pool and hot tub, family pool, kiddie pool, playground, outdoor tennis and pickleball courts, and the outdoor café and bar." },
      { topic: "New member perks", weight: 3, keys: ["perk", "free session", "what do i get", "new member", "included", "free trial", "complimentary"],
        a: "Every new member gets a free fitness consultation, a free 30-minute personal training session, a free Ascend team training class and a free Intro to Reform class." },
      { topic: "Guest and day passes", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "guest pass", "one day", "visitor"],
        a: "I don't have a published day pass price, so I'll have the team get back to you with what's available. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time"],
        a: "The club is open Monday–Thursday 5am–9pm, Friday 5am–8pm, and weekends 7am–6pm. Holiday hours can differ." },
      { topic: "Kids Club", weight: 3, keys: ["child care", "childcare", "kids club", "babysit", "daycare", "my kids", "my child", "toddler"],
        a: "Kids Club offers supervised play for ages 6 months to 12 years. Mon–Thu 8:30am–12pm and 4:30–8pm, Fri 8:30am–12pm and 4:30–7:30pm, weekends 8:30am–1pm.\n\nIt's included with family memberships. Otherwise it's $8 per child per hour, with a 2-hour maximum per visit. Reserve on the All Sport app or call the front desk." },
      { topic: "Pools and swimming", weight: 2, keys: ["pool", "swim", "lap lane", "aqua", "hot tub", "sauna", "steam"],
        a: "Indoors there's a heated pool, hot tub, sauna and steam room, with lap swim (members can reserve a lane in the app) and aqua fitness. The Outdoor Club adds heated outdoor pools in season." },
      { topic: "Swim lessons", weight: 3, keys: ["swim lesson", "swimming lesson", "lessons for my", "learn to swim", "lifeguard"],
        a: "We run swim lessons for baby and toddler, beginner, intermediate and advanced, and adults, with member and non-member rates. I can have the aquatics team send you the current session. What's your name?",
        capture: true },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "yoga", "cycle", "spin", "barre", "zumba", "les mills", "tai chi"],
        a: "There are over 100 group classes a week, including Les Mills programs, cycle, yoga, Pilates, barre, Zumba and water aerobics. You reserve your spot on the All Sport app." },
      { topic: "ReForm Pilates", weight: 3, keys: ["reformer", "reform", "pilates"],
        a: "ReForm Pilates is our small-group reformer studio, four people per class at most. The beginner Introductory Package is 3 sessions for $90, and new All Sport members get a complimentary Intro to Reform class. You can book up to 7 days ahead in the app." },
      { topic: "Courts", weight: 3, keys: ["pickleball", "tennis", "racquetball", "handball", "basketball", "court"],
        a: "There are 2 basketball courts in the indoor gym, 4 indoor racquetball courts, 4 outdoor pickleball courts plus indoor pickleball times, and 2 outdoor tennis courts. Courts can be reserved up to 2 days ahead at the front desk or in the app." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "coach", "one on one", "1 on 1", "consultation", "ascend"],
        a: "Our personal trainers start with a Fitness Consultation about your goals and experience, and there's also ASCEND small group training. I'll have the team set up your consultation. What's your name?",
        capture: true },
      { topic: "Freeze or cancel", weight: 3, keys: ["freeze", "cancel", "pause", "contract", "commitment"],
        a: "You can request a membership freeze online through member services. For cancellation or contract terms, I'll have the team answer you directly. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "located", "direction", "fishkill"],
        a: "We're at 17 Old Main St, Fishkill, NY 12524. Call 845-896-5678." }
    ]
  },

  bts: {
    sampleTopic: "Club tour",
    recentLeads: [["Dana Whitfield", "Website form · Club tour", "Booked"], ["Marcus Lowell", "Website chat · Membership pricing", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in All Sport Health & Fitness! {asked}\n\nWe're at 17 Old Main St in Fishkill, open Mon–Thu 5am–9pm, Fri 5am–8pm and weekends 7am–6pm. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nAll Sport Health & Fitness\n845-896-5678"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's what Basic and Full memberships include.”"],
      ["Day 3", "“Want to see the club first, {first}? Pick a time for a personal tour.”"],
      ["Day 7", "“New members get a free 30-minute training session. Want us to hold one for you?”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured the club"], ["9", "new members"], ["9", "consultations booked"]],
    cta: {
      title: "Want this running at All Sport?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
