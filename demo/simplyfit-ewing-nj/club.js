/* SimplyFit, inside Schafer Sports Center, 5 Graphics Drive, Ewing NJ 08628.
   Facts come from simplyfitnow.com (Weebly), checked 2026-12-17: home, /membership
   (rate sheet image, effective Sept 2025), /workout-passes, /classes, /descriptions,
   /aqua, /about, /contact, /free. Fitness center hours Mon-Thu 6am-9pm, Fri 6am-7pm,
   Sat-Sun 7am-1pm. Phone 215 801-7777, doug@simplyfitnow.com.
   Membership and personal training inquiries go by email/phone; membership purchase is
   "email request"; workout passes, classes, lap swim and aqua each have separate
   registration links (weekly registration posted Thursdays by noon). Free trial workout
   has its own Wufoo form. Rate sheet prices are plus NJ sales tax.
   Pitch angles: five separate paths (membership email, workout pass, class registration,
   lap swim registration, aqua) and the address on the page differs by zip (08625 on /about,
   08628 on /contact and the rate sheet).
   Photo is from the club's own /index page. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "simplyfit-ewing-nj",
  name: "SimplyFit Ewing NJ",
  shortName: "SimplyFit",
  monogram: "SF",
  logo: "img/logo.jpg",
  contactPerson: "the SimplyFit team",
  website: "simplyfitnow.com",

  colors: {
    ink: "#1f3447",
    "ink-2": "#4a5d6e",
    "ink-3": "#8a97a3",
    paper: "#ffffff",
    soft: "#f1f5f8",
    line: "#dde5ec",
    accent: "#3f8ec4",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Montserrat", headingWeight: 700, headingTrack: "0", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Ewing, NJ · Inside Schafer Sports Center",
    title: "Just keep moving.",
    sub: "A full fitness center, group classes, lap swim and aqua fitness, with personal training for every level.",
    image: "img/hero.jpg",
    alt: "The SimplyFit fitness floor with strength machines, cardio equipment and the SimplyFit banner",
    position: "50% 50%",
    cta: "Request a free trial workout",
    secondary: ["See memberships", "#pricing"],
    meta: "5 Graphics Drive, Ewing · Mon-Thu 6am-9pm, Fri 6am-7pm, Sat-Sun 7am-1pm · 215 801-7777"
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
    formTitle: "Request a free trial workout"
  },

  book: {
    eyebrow: "Free trial workout",
    title: "Come try it.",
    sub: "Tell us what interests you and roughly when you'd like to come in. Not ready yet? Pick \"Just keeping in touch\" and we'll send the details.",
    formTitle: "Request a free trial workout",
    interests: ["Free trial workout", "Fitness center membership", "Group classes", "Lap swim", "Aqua fitness", "Personal training", "Just keeping in touch"],
    submit: "Request my free trial"
  },

  contact: {
    address: "5 Graphics Drive, Ewing, NJ 08628 (inside Schafer Sports Center)",
    phone: "215 801-7777",
    email: "doug@simplyfitnow.com",
    hours: ["Fitness center Mon-Thu 6am-9pm", "Fri 6am-7pm", "Sat-Sun 7am-1pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about SimplyFit: memberships, classes, lap swim…",
    greeting: "Hi! I'm the SimplyFit assistant. Ask me about memberships, workout passes, classes, lap swim, aqua fitness, or a free trial workout.",
    suggestions: ["Can I try a workout first?", "What are your hours?", "How much is a membership?", "Do you have lap swim?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the SimplyFit team get back to you directly.",
    done: "Got it, {first}! I've passed this to the SimplyFit team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free trial workout", weight: 3, keys: ["trial", "free workout", "try it", "try a workout", "first workout", "complimentary", "come in", "stop by", "check it out", "visit", "tour", "look around"],
        a: "We offer a complimentary trial workout. Tell us roughly when you'd like to come in (weekday or weekend, morning, afternoon or evening) and what interests you. What's your name?",
        capture: true },
      { topic: "Not ready to join", weight: 3, keys: ["not ready", "just looking", "thinking about it", "keep in touch", "stay in touch", "send me info", "send info", "more info", "information", "maybe later", "not sure yet", "browsing"],
        a: "No pressure at all. I can send you our membership and pass details so you have them when you're ready. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "weekend", "saturday", "sunday", "friday"],
        a: "The fitness center is open Mon-Thu 6am-9pm, Fri 6am-7pm and Sat-Sun 7am-1pm. Classes and lap swim need pre-registration, and lap lanes run on their own schedule." },
      { topic: "Membership pricing", weight: 2, keys: ["membership", "member", "join", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans", "fee"],
        a: "Our current rates (plus NJ sales tax) for an individual:\n• Fitness: $53 a month\n• Fitness, classes and lap swimming: $75 a month\n\nMonthly memberships are month to month and billed on the first of each month. To purchase one, email a request to the team.",
        follow: "Can I try a workout first?",
        capture: true },
      { topic: "Workout passes", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "single workout", "one visit", "visit pass", "workout pass", "pass", "punch", "guest"],
        a: "Visit passes: 1 visit is $12, 4 visits $40, 8 visits $72 and 12 visits $96. Passes expire 2 months from date of purchase, and they work for classes and lap swimming too. They're purchased online through the Workout Passes page." },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "yoga", "pilates", "group fitness", "group exercise", "tai chi", "dance", "drums", "stretching", "strong"],
        a: "We run a range of group formats, including yoga, Pilates fusion, tai chi, Strong, dance moves, chair classes, total body strength and more. Pre-registration is required, and the registration link is posted every Thursday by noon for the following week. A participant waiver must be completed before your first class." },
      { topic: "Lap swim", weight: 3, keys: ["lap swim", "lap lane", "swim", "swimming", "lane", "laps", "pool"],
        a: "Adult lap swim is $10 per lane, per hour, and workout passes can be used for it. It's included in the monthly membership that has fitness, classes and lap swimming. One person per lane, and advance registration is required. Registration for the following Monday-Sunday opens every Thursday at noon." },
      { topic: "Aqua fitness", weight: 3, keys: ["aqua", "water aerobics", "water fitness", "warm water", "aquatic", "joint"],
        a: "Aqua Fitness is taught by experienced instructors in a warm water pool, in partnership with Schafer Sports Center. Classes are 55 minutes and limited to 18 participants, on Tuesdays and Thursdays at 9am, Thursdays at 7pm, Fridays at 9am and Saturdays at 7:45am. Pre-registration is required." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "coach", "consultation", "consult"],
        a: "Personal training is $70 an hour or $40 for 30 minutes. For more information or to schedule an initial consultation, the team handles it by email or phone.\n\nI'll have them reach out. What's your name?",
        capture: true },
      { topic: "Age", weight: 3, keys: ["how old", "age limit", "age requirement", "teen", "kids", "child", "children", "minor", "under 18", "under 14"],
        a: "The facilities are available to individuals over the age of 14, unless they're in a supervised program or class." },
      { topic: "What to bring", weight: 3, keys: ["bring", "towel", "water bottle", "mat", "waiver", "what to wear"],
        a: "For classes, bring your own water bottle, towel and workout mat. Hand sanitizer and disinfectant wipes are provided. A participant waiver must be completed before your first workout." },
      { topic: "Cancel", weight: 2, keys: ["refund", "cancel", "cancellation", "credit"],
        a: "Refunds or credits are not issued with less than 24 hours notice of cancellation for a class. Monthly memberships are month to month, billed on the first of every month." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "graphics drive", "schafer", "ewing", "parking"],
        a: "We're inside Schafer Sports Center at 5 Graphics Drive, Ewing, NJ 08628. Call 215 801-7777." }
    ]
  },

  bts: {
    sampleTopic: "Free trial workout",
    recentLeads: [["Dana Whitfield", "Website form · Free trial workout", "Booked"], ["Marcus Lowell", "Website chat · Fitness and classes membership", "Joined"], ["Priya Raman", "Website chat · Lap swim", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in SimplyFit! {asked}\n\nWe're inside Schafer Sports Center at 5 Graphics Drive, Ewing. The fitness center is open Mon-Thu 6am-9pm, Fri 6am-7pm and Sat-Sun 7am-1pm. Reply with a day and time that works and we'll set up your trial workout.\n\nSee you soon,\nSimplyFit\n215 801-7777"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how memberships and workout passes work.”"],
      ["Day 3", "“Want to try it first, {first}? Pick a time for your complimentary trial workout.”"],
      ["Day 7", "“Classes and lap swim registration opens every Thursday at noon. Want us to save you a spot?”"]
    ],
    report: [["38", "new enquiries"], ["17", "tried a workout or took a pass"], ["9", "new members"], ["$477", "in new monthly dues (9 × Fitness)"]],
    cta: {
      title: "Want this running at SimplyFit?",
      text: "Memberships, passes, classes, lap swim and aqua each have their own path today. Switchboard answers every question in seconds and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
