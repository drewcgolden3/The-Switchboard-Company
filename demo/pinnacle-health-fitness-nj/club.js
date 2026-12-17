/* Pinnacle Health and Fitness, 30 Brower Lane, Hillsborough NJ 08844.
   Facts come from pinnacle-nj.com, checked 2026-12-17: /membership, /aquatics-program,
   /the-swim-academy, /kids-clubhouse, /youth, /smile-summer-camp, /sky, /racquetball,
   /personal-training-fitness-center, /about, /contact. Phone (908) 359-3600,
   info@pinnacle-nj.com. Photo is the club's own pool image from /aquatics-program.
   Prices are "starting at" figures from /membership. Don't add claims beyond those pages. */
window.CLUB = {
  slug: "pinnacle-health-fitness-nj",
  name: "Pinnacle Health and Fitness",
  shortName: "Pinnacle",
  monogram: "P",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Pinnacle team",
  website: "pinnacle-nj.com",

  colors: {
    ink: "#0c2a4a",
    "ink-2": "#475f7a",
    "ink-3": "#8a9bb0",
    paper: "#f6f9fc",
    soft: "#e7eef6",
    line: "#d6e0ec",
    accent: "#0b6fb8",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Montserrat", headingWeight: 700, headingTrack: "0", headingCase: "none" },

  nav: [],

  hero: {
    eyebrow: "Hillsborough, NJ",
    title: "Fitness, pool, kids and more under one roof.",
    sub: "A fitness center, indoor salt water pool, group fitness, childcare and youth programs.",
    image: "img/hero.jpg",
    alt: "The indoor heated salt water pool at Pinnacle Health and Fitness in Hillsborough",
    position: "50% 50%",
    cta: "Schedule a tour",
    secondary: ["See memberships", "#pricing"],
    meta: "30 Brower Lane, Hillsborough · (908) 359-3600"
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
    formTitle: "Schedule a tour"
  },

  book: {
    eyebrow: "Schedule a tour",
    title: "Come see Pinnacle for yourself.",
    sub: "Tell us what you're interested in and Member Services will be in touch to set up your tour.",
    formTitle: "Schedule a tour",
    interests: ["A tour", "Individual membership", "Couple or family membership", "Swim lessons", "Kids Clubhouse childcare", "Summer camp", "Personal training", "Sky Aerial Yoga"],
    submit: "Request my tour"
  },

  contact: {
    address: "30 Brower Lane, Hillsborough, NJ 08844",
    phone: "(908) 359-3600",
    email: "info@pinnacle-nj.com",
    hours: ["Mon–Thu 6am–10pm", "Fri 6am–9pm", "Sat 6am–6pm", "Sun 8am–4pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Pinnacle: memberships, the pool, swim lessons, childcare…",
    greeting: "Hi! I'm the Pinnacle Health and Fitness assistant. Ask me about memberships, the salt water pool, swim lessons, Kids Clubhouse childcare, summer camp, or booking a tour.",
    suggestions: ["Can I schedule a tour?", "How much is a membership?", "Do you have childcare?", "Tell me about swim lessons"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Pinnacle team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Pinnacle team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit", "try pinnacle", "free trial", "try it", "trial"],
        a: "We'd love to show you around. Member Services can walk you through the facility and help find the right membership for you and your family. What's your name?",
        capture: true },
      { topic: "Membership pricing", weight: 2, keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "fee", "couple", "individual", "family"],
        a: "Monthly memberships start at:\n• Individual (adult 30–64): $84\n• Couple: $142\n• Family (2 adults + 1 child): $163\n• Discounted individual: $58 (verification required)\n• Youth (up to 15): $26\n\nThere's an enrollment fee, a yearly maintenance fee and a 3 full month minimum. Yearly memberships save over $150 a year.",
        follow: "Can I schedule a tour?" },
      { topic: "Discounts", weight: 3, keys: ["discount", "first responder", "military", "veteran", "senior", "insurance", "b.fit", "bfit", "horizon", "hero", "heroes"],
        a: "We accept Horizon B.Fit insurance programs and offer discounted memberships for Premiere Dance families, Heroes (first responders and active or veteran military) and various ages. Discounted types need verification at enrollment." },
      { topic: "What's included", weight: 2, keys: ["included", "include", "premium", "basic", "perks", "benefits", "what do i get", "guest pass", "new member", "orientation"],
        a: "Basic memberships include the fitness center, salt water pool, racquetball courts and group fitness classes. Premium adds perks like Sky Aerial Yoga and Springboard Pilates classes, 2 small group training sessions a month, 36 guest passes a year and free small coffee or tea daily. New members get a free one-hour orientation with a certified trainer, including a body composition scan." },
      { topic: "Salt water pool", weight: 3, keys: ["pool", "salt water", "saltwater", "swim", "lap", "lane", "aqua", "swimming"],
        a: "Our indoor heated salt water pool is 55 by 25 feet, 3 to 4.5 feet deep. Members can reserve lap lanes up to 1 hour a day, booked up to a week ahead. Pool hours are Mon–Fri 6am–8:30pm, Sat 6am–4:45pm and Sun 8am–3:45pm. Restrictions apply for ages 15 and under." },
      { topic: "Swim lessons", weight: 3, keys: ["swim lesson", "lessons", "splash", "learn to swim", "swim academy", "private lesson", "mommy and me", "swim class"],
        a: "Splash Swim Academy offers group lessons from 6 months through adulthood in 6–7 week sessions year round, with small groups and a progress report at the end of each session. Private and semi-private lessons run year-round for adults and children, and require a membership. Want me to have someone send you the current session details? What's your name?",
        capture: true },
      { topic: "Childcare", weight: 3, keys: ["childcare", "child care", "kids clubhouse", "clubhouse", "babysit", "daycare", "watch my kids", "drop off", "kids while", "baby"],
        a: "Kids Clubhouse offers childcare for ages 3 months through 12 years while you work out. Reservations are required at least 2 hours ahead through the app, with a 2-hour limit per reservation, and additional fees apply. Parents of children 3 months to 2 years complete a meet and greet with the Clubhouse director before the first visit." },
      { topic: "Summer camp", weight: 3, keys: ["camp", "summer camp", "smile", "counselor in training", "cit"],
        a: "SMILE Summer Camp has run since 1982 for children ages 4–15. I can have the camp director send you the details for the next season. What's your name?",
        capture: true },
      { topic: "Youth programs", weight: 3, keys: ["youth", "teen", "kids yoga", "junior racquetball", "how old", "age limit", "under 18", "child membership"],
        a: "Youth memberships (ages 4–15) are $26 a month and include the salt water pool during scheduled lifeguard hours and racquetball courts by reservation. Programs include Kids Yoga for ages 5–12 and Junior Racquetball for ages 7–17." },
      { topic: "Group fitness", weight: 2, keys: ["class", "classes", "group fitness", "zumba", "cycle", "spin", "pilates", "barre", "virtual", "on demand", "yoga"],
        a: "Group fitness classes are included with membership, along with virtual and on-demand classes. The team also teaches cycle, Zumba, barre, yoga and Springboard Pilates. Sky Aerial Yoga is separate: capped at 6–8 people per class and included with Premium membership. New members get their first Sky Yoga or Springboard Pilates class free." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "coach", "small group", "nutrition", "trx", "body composition"],
        a: "We offer one-on-one personal training where you choose your trainer, plus small group training, nutrition coaching and TRX. Pricing isn't posted, so I'll have the team follow up with options. What's your name?",
        capture: true },
      { topic: "Racquetball & pickleball", weight: 3, keys: ["racquetball", "pickleball", "wallyball", "court", "racquet"],
        a: "Both indoor courts work for racquetball, pickleball and wallyball. Members can reserve a court for 1 hour a day, up to a week ahead, on the app or online portal. Racquet rentals are available, and free for Premium members." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "sunday", "saturday"],
        a: "Pinnacle is open Mon–Thu 6am–10pm, Fri 6am–9pm, Sat 6am–6pm and Sun 8am–4pm. Pool hours are a little shorter, so check the pool schedule before you come." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "brower", "hillsborough", "parking"],
        a: "We're at 30 Brower Lane, Hillsborough, NJ 08844. Call (908) 359-3600." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Dana Whitfield", "Website form · Tour", "Booked"], ["Marcus Lowell", "Website chat · Swim lessons", "Registered"], ["Priya Raman", "Website chat · Kids Clubhouse", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Pinnacle Health and Fitness! {asked}\n\nWe're at 30 Brower Lane in Hillsborough. Reply with a day and time that works and Member Services will show you around.\n\nSee you soon,\nPinnacle Health and Fitness\n(908) 359-3600"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our memberships and pool access work.”"],
      ["Day 3", "“Want to see the facility first, {first}? Pick a time for a tour.”"],
      ["Day 7", "“Still thinking it over, {first}? Swim lessons, childcare and classes are all here when you're ready.”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured or asked about lessons"], ["9", "new members"], ["$756", "in new monthly dues (9 × Individual)"]],
    cta: {
      title: "Want this running at Pinnacle?",
      text: "Switchboard answers every question in seconds and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
