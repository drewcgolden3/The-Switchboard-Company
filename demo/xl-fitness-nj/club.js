/* XL Fitness, 3 Hovtech Blvd, Mount Laurel NJ 08054.
   Facts come from www.xlfitness.org (home, /classes, /member-services, /pilates-reformer,
   /swim-lessons, /training-small-group), checked 2026-12-19. Plan names and what they
   include come from the club's join portal (signup.myiclubonline.com, clubNumber=09763).
   Prices are not shown on either, so the chat hands price questions to a person.
   Photo and logo are the club's own. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "xl-fitness-nj",
  name: "XL Fitness",
  shortName: "XL Fitness",
  monogram: "XL",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the XL Fitness team",
  website: "xlfitness.org",

  colors: {
    ink: "#141111",
    "ink-2": "#4d4545",
    "ink-3": "#8f8686",
    paper: "#faf8f7",
    soft: "#f0ebea",
    line: "#e2dad9",
    accent: "#801a1e",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Libre Baskerville", body: "Source Sans 3", headingWeight: 700, headingTrack: "0em", headingCase: "none" },

  nav: [],

  hero: {
    eyebrow: "Mount Laurel, NJ",
    title: "Welcome to the XL community.",
    sub: "A full service fitness center with group classes, personal training, Pilates Reformer and a heated salt water pool.",
    image: "img/hero.jpg",
    alt: "Indoor heated pool and hot tub at XL Fitness",
    position: "50% 55%",
    cta: "Get a free pass",
    secondary: ["See memberships", "#pricing"],
    meta: "3 Hovtech Blvd, Mount Laurel · (856) 778-5900"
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
    title: "Come see it for yourself.",
    sub: "Request a free pass and tell us what you're curious about.",
    formTitle: "Get a free pass",
    interests: ["A free pass", "Membership", "Pilates Reformer demo", "Personal or small group training", "Swim lessons", "Just keeping in touch"],
    submit: "Request my free pass"
  },

  contact: {
    address: "3 Hovtech Blvd, Mount Laurel, NJ 08054",
    phone: "(856) 778-5900",
    email: "matt@xlsportsworld.com",
    hours: ["Mon–Fri 5am–10pm", "Sat 7am–7pm", "Sun 8am–5pm", "Holidays 8am–2pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about XL Fitness: the pool, classes, Pilates, a free pass…",
    greeting: "Hi! I'm the XL Fitness assistant. Ask me about the pool, classes, Pilates Reformer, training, or getting a free pass.",
    suggestions: ["Can I get a free pass?", "Do you have a pool?", "What classes do you offer?", "Do you do Pilates Reformer?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the XL Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the XL Fitness team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free pass", weight: 3, keys: ["free pass", "guest pass", "trial", "try it", "try the gym", "tour", "visit", "come by", "stop by", "day pass", "drop in", "drop-in"],
        a: "We'd love to have you in. I can set you up with a free pass request. What's your name?",
        capture: true },
      { topic: "Swim lessons", weight: 3, keys: ["swim lesson", "swimming lesson", "lessons", "learn to swim", "swim instructor", "semi-private"],
        a: "Yes, we offer 30-minute swim lessons, sold in packages. Semi-private lessons need two people. I'll have the team send you package details. What's your name?",
        capture: true },
      { topic: "Pool & spa", weight: 3, keys: ["pool", "swim", "lap", "hot tub", "sauna", "spa", "salt water", "saltwater", "heated"],
        a: "Yes. There's a large indoor heated salt water lap and exercise pool, plus a hot tub and sauna. Aqua fitness classes run in the pool too." },
      { topic: "Pilates Reformer", weight: 3, keys: ["pilates", "reformer"],
        a: "We have a Pilates Reformer studio with private, semi-private and group sessions. Reformer classes run Monday, Wednesday, Thursday, Friday and Saturday, and you need to register. I can request a free demo for you. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "coach"],
        a: "Our certified personal trainers start by looking at your needs and goals. I'll have the training team reach out. What's your name?",
        capture: true },
      { topic: "Small group training", weight: 4, keys: ["small group", "sgt", "group training"],
        a: "Small group training is 3 to 8 people: Mondays 5:30pm, Wednesdays 6pm and Saturdays 9am. Want to try one? What's your name?",
        capture: true },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "yoga", "spin", "cycling", "zumba", "aqua", "tai chi", "boxing", "hiit", "senior", "schedule"],
        a: "There are dozens of group classes every week, including spin, yoga and chair yoga, aqua fitness, mat Pilates, body sculpt, Zumba, boxing bootcamp, Tai Chi and senior fit. The current printable schedule is on the Classes page." },
      { topic: "Membership pricing", weight: 2, keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans", "fee", "month to month"],
        a: "Online signup offers a month-to-month plan, a 3-month paid-in-full plan and a 6-week paid-in-full plan, with access to group classes, spin, the pool deck, aqua fitness and open gym. I'll have the team send you current pricing. What's your name?",
        capture: true },
      { topic: "Cancel or change a membership", weight: 3, keys: ["cancel", "cancellation", "freeze", "pause", "contract", "billing"],
        a: "I'll have the team help you with that directly, or you can call (856) 778-5900. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "holiday", "weekend"],
        a: "We're open Mon–Fri 5am–10pm, Saturday 7am–7pm, Sunday 8am–5pm, and 8am–2pm on holidays." },
      { topic: "Equipment & amenities", weight: 2, keys: ["equipment", "weights", "cardio", "machines", "locker", "amenities"],
        a: "You'll find multiple lines of cardio and resistance machines, strength equipment, smaller private cardio areas, a spin room, a group exercise studio and full-sized locker rooms." },
      { topic: "Jobs", weight: 3, keys: ["job", "hiring", "work there", "work for", "career", "employment"],
        a: "The club lists openings for group fitness instructors, personal trainers and swim instructors. Use the form on the Join the Team page to apply." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "mount laurel", "hovtech"],
        a: "We're at 3 Hovtech Blvd, Mount Laurel, NJ 08054. Call us at (856) 778-5900." }
    ]
  },

  bts: {
    sampleTopic: "Free pass",
    recentLeads: [["Dana Whitfield", "Website form · Free pass", "Booked"], ["Marcus Lowell", "Website chat · Membership", "Joined"], ["Priya Raman", "Website chat · Swim lessons", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in XL Fitness! {asked}\n\nWe're at 3 Hovtech Blvd in Mount Laurel, open Mon–Fri 5am–10pm, Saturday 7am–7pm and Sunday 8am–5pm. Reply with a day that works and we'll have your free pass ready.\n\nSee you soon,\nXL Fitness\n(856) 778-5900"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's what's included: classes, the pool and open gym.”"],
      ["Day 3", "“Still want to try us out, {first}? Pick a day for your free pass.”"],
      ["Day 7", "“Curious about Pilates Reformer or small group training, {first}? We can set up a session.”"]
    ],
    report: [["38", "new enquiries"], ["17", "used a pass or toured"], ["9", "new members"], ["12", "swim and Pilates requests"]],
    cta: {
      title: "Want this running at XL Fitness?",
      text: "Switchboard answers every question in seconds, captures every lead, and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
