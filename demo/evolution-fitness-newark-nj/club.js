/* Evolution Fitness, 102-108 Monroe St, Newark NJ 07105 (Ironbound).
   Facts come from evofitnj.com (Framer one-pager), checked 2026-12-17: hours, address,
   phone, support@evofitnj.com, free parking (entrance on Madison Street), group classes,
   Kids Club, shop/shakes, tanning, EJ Muscle Therapy (Square booking), trainers.
   Membership prices and class times are NOT published on the site: those answers capture a lead.
   Logo on the site is white-on-dark and low-res, so the name is set in type instead.
   Photo is the club's own, from its Facility Tour section. Don't add claims beyond those. */
window.CLUB = {
  slug: "evolution-fitness-newark-nj",
  name: "Evolution Fitness",
  shortName: "Evolution Fitness",
  monogram: "EF",
  logo: null,
  contactPerson: "the Evolution Fitness team",
  website: "evofitnj.com",

  colors: {
    ink: "#1a1416",
    "ink-2": "#5a4f53",
    "ink-3": "#978c90",
    paper: "#faf8f8",
    soft: "#f1ecec",
    line: "#e2dadc",
    accent: "#d7262d",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Poppins", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Newark · Ironbound · Free parking",
    title: "More than a gym.",
    sub: "Group classes, personal trainers, a Kids Club, a supplement shop and a massage therapist, all under one roof on Monroe Street.",
    image: "img/hero.jpg",
    alt: "The weight floor at Evolution Fitness in Newark",
    position: "50% 50%",
    cta: "Book a free tour",
    secondary: ["Contact", "#contact"],
    meta: "102-108 Monroe St, Newark · Mon–Fri 5AM–11PM · (973) 732-4343"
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
    interests: ["A free tour", "Membership options", "Personal training", "Group classes", "Feel Good Kickboxing", "Kids Club", "Just keeping in touch"],
    submit: "Request my free tour"
  },

  contact: {
    address: "102-108 Monroe St, Newark, NJ 07105",
    phone: "(973) 732-4343",
    email: "support@evofitnj.com",
    hours: ["Mon–Fri 5AM–11PM", "Sat 6AM–8PM", "Sun 7AM–6PM"]
  },

  chat: {
    tip: "Hi! Ask me anything about Evolution Fitness: classes, hours, parking, Kids Club…",
    greeting: "Hi! I'm the Evolution Fitness assistant. Ask me about hours, classes, personal training, the Kids Club, or booking a free tour.",
    suggestions: ["What are your hours?", "Is there parking?", "Do you have a Kids Club?", "What classes do you offer?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Evolution Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Evolution Fitness team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit the gym", "can i visit", "first visit", "try it"],
        a: "We'd love to show you around. Tell us a bit about you and we'll set up your tour. What's your name?",
        capture: true },
      { topic: "Not ready to join", weight: 3, keys: ["not ready", "just looking", "thinking about it", "keep in touch", "stay in touch", "send me info", "send info", "more info", "information", "maybe later", "not sure yet", "browsing"],
        a: "No pressure at all. I can send you the details so you have them when you're ready. What's your name?",
        capture: true },
      { topic: "Hours", weight: 3, keys: ["hours", "open", "close", "closing", "what time", "opening", "weekend", "sunday", "saturday", "early"],
        a: "We're open Monday–Friday 5AM–11PM, Saturday 6AM–8PM and Sunday 7AM–6PM." },
      { topic: "Parking & location", weight: 3, keys: ["parking", "park", "where", "address", "location", "direction", "monroe", "madison", "ironbound", "newark"],
        a: "We're at 102-108 Monroe St, Newark, NJ 07105, in the Ironbound. Parking is free, and the parking entrance is on Madison Street." },
      { topic: "Membership pricing", weight: 2, keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans", "fee"],
        a: "Membership options are set up with our team, so I don't want to quote you the wrong number. Tell me a little about what you're after and we'll get you the details. What's your name?",
        capture: true },
      { topic: "Kids Club", weight: 3, keys: ["kids", "kid", "child", "children", "babysit", "daycare", "my son", "my daughter", "toddler"],
        a: "Yes, there's a Kids Club: a play area with Wii, TV, games, toys, drawing and other activities. You can watch your child on a closed circuit monitor while you work out." },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "group fitness", "zumba", "bootcamp", "boot camp", "hiit", "step", "body camp", "bodycamp", "yoga"],
        a: "Group classes include Zumba, Step & Kick, BODYCAMP, Cardio Bootcamp, H.I.I.T., Cardio Kickboxing and Spinning, which runs in our Spin studio. For current class times, I'll have the team send you the schedule. What's your name?",
        capture: true },
      { topic: "Kickboxing", weight: 3, keys: ["kickbox", "kick box", "boxing", "martial", "self defense", "self-defense", "mma", "walter", "feel good"],
        a: "Feel Good Kickboxing is our cardio kickboxing class, led by professional mixed martial artist Walter Howard. It covers cardio training, kickboxing technique and basic self defense. Want me to have the team send you class times? What's your name?",
        capture: true },
      { topic: "Spinning", weight: 3, keys: ["spin", "spinning", "cycling", "bike", "pedal"],
        a: "Our Spinning classes are cycling-inspired rides at a self-directed pace, held in the Spin studio. Pump & Pedal Spin adds strength training and conditioning, for all fitness levels." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "trainers", "training", "one on one", "1 on 1", "coach", "pt"],
        a: "We have certified personal trainers on staff. Rates aren't published, so I'll have the team set up a consult. What's your name?",
        capture: true },
      { topic: "Massage", weight: 3, keys: ["massage", "muscle therapy", "ej muscle", "therapy", "therapist", "sore", "pain", "injury"],
        a: "EJ Muscle Therapy is our in-house medical massage therapy, aimed at pain relief, circulation, relaxation and mobility. Appointments are booked online through the link on our site." },
      { topic: "Shop & shakes", weight: 3, keys: ["supplement", "supplements", "protein", "shake", "shakes", "vitamin", "meal", "food", "smoothie", "snack", "gym wear", "fitness wear", "clothing"],
        a: "Our shop carries supplements, vitamins, accessories, equipment and fitness wear. There are also whole-food signature meal replacement protein shakes, ready-to-eat healthy meals to eat at the bar or take out, snacks and enhanced beverages." },
      { topic: "Tanning", weight: 3, keys: ["tanning", "tan", "tanning bed"],
        a: "Yes, tanning is one of the extras here. For rates and booking, I'll have the team get back to you. What's your name?",
        capture: true }
    ]
  },

  bts: {
    sampleTopic: "Free tour",
    recentLeads: [["Dana Whitfield", "Website form · Free tour", "Booked"], ["Marcus Lowell", "Website chat · Membership options", "Joined"], ["Priya Raman", "Website chat · Kids Club", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Evolution Fitness! {asked}\n\nWe're at 102-108 Monroe St in Newark, open Mon–Fri 5AM–11PM, Sat 6AM–8PM and Sun 7AM–6PM, with free parking (entrance on Madison Street). Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nEvolution Fitness\n(973) 732-4343"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's what's on offer: classes, trainers, the Kids Club and more.”"],
      ["Day 3", "“Want to see the gym first, {first}? Pick a time for a free tour.”"],
      ["Day 7", "“Still thinking it over, {first}? Reply with any questions and we'll answer them.”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured or tried a class"], ["9", "new members"], ["114", "follow-ups sent automatically"]],
    cta: {
      title: "Want this running at Evolution Fitness?",
      text: "Switchboard answers every question in seconds, captures every lead, and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
