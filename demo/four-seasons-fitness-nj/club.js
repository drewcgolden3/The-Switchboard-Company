/* Four Seasons Fitness, 626 Delsea Dr N, Glassboro NJ 08028.
   Facts come from hugeclub.com only, checked 2026-12-19: home, /pricing-table/,
   /product/friends-family-monthly-membership/, /faq/, /contact-us/, class grid,
   club rules. Locally owned, not a chain. Personal training and Target Zone
   prices are not quoted here. Photo and logo are the club's own.
   The site gives two sizes (60,000 and 85,000 sq ft), so no size is claimed.
   Don't add claims beyond those sources. */
window.CLUB = {
  slug: "four-seasons-fitness-nj",
  name: "Four Seasons Fitness",
  shortName: "Four Seasons",
  monogram: "4S",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Four Seasons Fitness team",
  website: "hugeclub.com",

  colors: {
    ink: "#111111",
    "ink-2": "#46464a",
    "ink-3": "#8c8c92",
    paper: "#faf9f8",
    soft: "#f0eeec",
    line: "#e2dfdc",
    accent: "#c2430f",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Nunito", body: "Lato", headingWeight: 800, headingTrack: "0em", headingCase: "none" },

  nav: [],

  hero: {
    eyebrow: "Glassboro, NJ · Locally owned",
    title: "More equipment. More classes. No pressure.",
    sub: "Group fitness classes included, an indoor track and no long-term contract.",
    image: "img/hero.jpg",
    alt: "Rows of strength machines under the indoor track at Four Seasons Fitness",
    position: "50% 55%",
    cta: "Book a free tour",
    secondary: ["See memberships", "#pricing"],
    meta: "626 Delsea Dr N, Glassboro · 856-881-9418"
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
    title: "Come see it for yourself.",
    sub: "Request a tour and tell us what you're curious about. Not ready to join? Pick \"Just keeping in touch\" and we'll send you the details.",
    formTitle: "Book a free tour",
    interests: ["A free tour", "Friends & Family membership", "9 week trial", "Target Zone small group training", "Personal training", "Just keeping in touch"],
    submit: "Request my free tour"
  },

  contact: {
    address: "626 Delsea Dr N, Glassboro, NJ 08028",
    phone: "856-881-9418",
    email: "info@hugeclub.com",
    hours: ["Mon–Fri 5:30am–11pm", "Saturday 8am–8pm", "Sunday 8am–6pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Four Seasons: membership, classes, hours…",
    greeting: "Hi! I'm the Four Seasons Fitness assistant. Ask me about membership, classes, hours, or booking a tour.",
    suggestions: ["How much is membership?", "Are classes included?", "Is there a contract?", "Can I book a tour?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Four Seasons team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Four Seasons team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free tour", weight: 3, keys: ["tour", "look around", "stop by", "come by", "see the gym", "show me around", "visit the gym", "can i visit"],
        a: "We'd love to show you around, with no pressure to join. Tell us a bit about you and we'll set up your tour. What's your name?",
        capture: true },
      { topic: "Not ready to join", weight: 3, keys: ["not ready", "just looking", "thinking about it", "keep in touch", "stay in touch", "send me info", "send info", "more info", "maybe later", "not sure yet"],
        a: "No pressure at all. I can send you the membership details so you have them when you're ready. What's your name?",
        capture: true },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans", "fee"],
        a: "Our Friends & Family membership is $29.97 a month for one person, plus tax. Each added friend or family member is $24.97 a month. For one person, $99.94 plus tax is due at signup: a $40 registration fee plus first and last month's dues. There's no yearly maintenance fee.",
        follow: "Is there a contract?" },
      { topic: "Contract and cancelling", weight: 3, keys: ["contract", "commitment", "cancel", "cancellation", "lock in", "locked in", "month to month", "month-to-month"],
        a: "There's no long-term contract. The Friends & Family plan takes 90 days' notice to cancel. Your last month is already paid, so you're charged two more payments and can keep using the club during that time. Cancel in person (recommended) or by certified letter; there's a $5 fee per member." },
      { topic: "Trial and short terms", weight: 3, keys: ["trial", "short term", "one month", "1 month", "9 week", "nine week", "paid in full"],
        a: "Paid-in-full options with no monthly billing: a 9 week trial for $99, or a 1 month term for $80. A single visit is $10, paid at the club." },
      { topic: "Student memberships", weight: 3, keys: ["student", "college", "rowan", "school id"],
        a: "Student terms are listed at $59 for 1 month and $99 for 3 months with a valid student ID. They're marked limited time, so I can have the team confirm they're still open. What's your name?",
        capture: true },
      { topic: "Guests and day visits", weight: 3, keys: ["guest", "day pass", "daypass", "drop in", "drop-in", "one visit", "bring a friend"],
        a: "A single visit is $10. Members can bring guests for a $10 guest fee, which goes toward the enrollment fee if the guest joins. Guests need a driver's license or photo ID." },
      { topic: "Classes", weight: 2, keys: ["class", "classes", "yoga", "zumba", "cycle", "spin", "boot camp", "bootcamp", "barre", "kickbox", "silver sneakers", "silversneakers", "senior", "group fitness"],
        a: "All group fitness classes are included with membership, with no appointment needed. The schedule includes Cycle Zone, Boot Camp, Sculpt 45, Yoga, Zumba Gold, Cardio Kickbox and Silver Sneakers." },
      { topic: "Hours", weight: 2, keys: ["hours", "what time", "open", "close", "closing", "weekend", "holiday", "sunday", "saturday"],
        a: "Regular hours: Monday–Friday 5:30am–11pm, Saturday 8am–8pm, Sunday 8am–6pm. Holiday hours differ, so check with the front desk at 856-881-9418." },
      { topic: "Small group training", weight: 3, keys: ["target zone", "tzt", "small group"],
        a: "Target Zone is our small group training, designed by Cathe Friedrich. It's a more affordable option than one-on-one training for coaching and a structured program. I can have the team send the schedule and pricing. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "1-on-1", "coach"],
        a: "Certified trainers build plans around your goals, with flexible packages and no hard sell. Personal training is an additional fee on top of membership. I'll have the team reach out about options. What's your name?",
        capture: true },
      { topic: "Equipment and track", weight: 3, keys: ["equipment", "machine", "track", "cardio", "panatta", "weights", "turf", "crowded", "busy"],
        a: "You'll find 47 Panatta strength machines, an indoor track with a Cardio Deck around it, a turf training area and a 44-bike cycle room." },
      { topic: "Pickleball", weight: 3, keys: ["pickleball", "pickle ball", "court"],
        a: "Pickleball is an add-on with its own fee, on indoor courts in our expansion. I can have the team confirm court availability and pricing. What's your name?",
        capture: true },
      { topic: "Towels and lockers", weight: 3, keys: ["towel", "locker"],
        a: "Bring your own towel or add towel service for $5 a month. Lockers take a 25 cent deposit." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "delsea", "glassboro"],
        a: "We're at 626 Delsea Dr N, Glassboro, NJ 08028. The phone number is 856-881-9418." }
    ]
  },

  bts: {
    sampleTopic: "Free tour",
    recentLeads: [["Dana Whitfield", "Website form · Free tour", "Booked"], ["Marcus Lowell", "Website chat · 9 week trial", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Four Seasons Fitness! {asked}\n\nWe're at 626 Delsea Dr N in Glassboro, open 5:30am–11pm weekdays, 8am–8pm Saturday and 8am–6pm Sunday. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nFour Seasons Fitness\n856-881-9418"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our no long-term contract membership works.”"],
      ["Day 3", "“Want to see the club first, {first}? Pick a time for a no-pressure tour.”"],
      ["Day 7", "“All group classes are included with membership. Want the class schedule?”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured or tried the club"], ["9", "new members"], ["$270", "in new monthly dues (9 × $29.97)"]],
    cta: {
      title: "Want this running at Four Seasons?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
