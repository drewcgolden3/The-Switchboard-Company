/* Chiseled Health & Fitness, 1280 North Avenue, Plainfield NJ 07062.
   Facts come from chiseledhealthandfitness.com (home + /directions), checked 2026-12-19:
   no contracts, 6,300 sq ft lifting area, 750 sq ft cardio room, equipment list,
   founded 2013, trainers Hiroshi Powell (Owner/Trainer), Tom Hughes, Chris Loomis,
   hours, address, phone 908.956.5938. Joining is via Mindbody (studio 35478).
   No prices or day-pass terms are published, so the chat captures those.
   Email info@chiseledhealthandfitness.com is from the club's Facebook page only; the
   domain had no MX record on 2026-12-19, so check before relying on it.
   Pitch angle: the header button "Join Us Now: Click on the Mindbody link below"
   links to "/" and just reloads the home page.
   Photo is the club's own, from its site. Name is set in type. */
window.CLUB = {
  slug: "chiseled-health-fitness-nj",
  name: "Chiseled Health & Fitness",
  shortName: "Chiseled",
  monogram: "CHF",
  logo: null,
  contactPerson: "Hiroshi",
  website: "chiseledhealthandfitness.com",

  colors: {
    ink: "#161616",
    "ink-2": "#4a4a4a",
    "ink-3": "#8c8c8c",
    paper: "#f8f7f6",
    soft: "#eeecea",
    line: "#dedbd8",
    accent: "#d60a1a",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Work Sans", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Plainfield, NJ · No contracts",
    title: "More chalk. Less talk.",
    sub: "A hardcore neighborhood gym with serious equipment and no contracts.",
    image: "img/hero.jpg",
    alt: "A lifter on the platform behind a rack of bumper plates at Chiseled Health & Fitness",
    position: "50% 50%",
    cta: "Plan a visit",
    secondary: null,
    meta: "1280 North Avenue, Plainfield · Mon–Fri 6am–10pm · (908) 956-5938"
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
    formTitle: "Plan a visit"
  },

  book: {
    eyebrow: "Plan a visit",
    title: "Come see the gym.",
    sub: "Tell us what you're training for and we'll set up a time to stop in.",
    formTitle: "Plan a visit",
    interests: ["A visit to the gym", "Membership", "Personal training", "Powerlifting or Olympic lifting", "Weight loss or nutrition", "Just keeping in touch"],
    submit: "Request my visit"
  },

  contact: {
    address: "1280 North Avenue, Plainfield, NJ 07062",
    phone: "(908) 956-5938",
    email: "info@chiseledhealthandfitness.com",
    hours: ["Mon–Fri 6am–10pm", "Saturday 6am–5pm", "Sunday 6am–2pm"]
  },

  chat: {
    tip: "Hi! Ask me about Chiseled: contracts, equipment, hours, trainers…",
    greeting: "Hi! I'm the Chiseled Health & Fitness assistant. Ask me about contracts, equipment, hours, training, or stopping in.",
    suggestions: ["Do you have contracts?", "What equipment do you have?", "Do you offer personal training?", "What are your hours?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Chiseled team get back to you directly. What's your name?",
    done: "Got it, {first}! I've passed this to the Chiseled team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Visit", weight: 3, keys: ["tour", "visit", "come by", "stop by", "stop in", "see the gym", "look around", "check it out", "try it out"],
        a: "Come see us at 1280 North Avenue. I'll pass your details to the team so they're expecting you. What's your name?",
        capture: true },
      { topic: "Contracts", weight: 3, keys: ["contract", "commitment", "cancel", "month to month", "month-to-month", "locked in", "lock in"],
        a: "No. Chiseled has no contracts.",
        follow: "Can I stop in?" },
      { topic: "Pricing", keys: ["price", "pricing", "how much", "cost", "rates", "membership", "per month", "monthly", "dues", "fees"],
        a: "There are no contracts. I don't want to quote you a wrong number, so I'll have the team send you current pricing. What's your name?",
        capture: true },
      { topic: "Joining", weight: 2, keys: ["join", "sign up", "signup", "sign-up", "become a member", "mindbody", "register"],
        a: "You can join through our Mindbody page (clients.mindbodyonline.com, studio 35478), or I can have the team help you get set up. What's your name?",
        capture: true },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "guest", "one day", "week pass"],
        a: "I don't have day pass details to hand, so I'll have the team get back to you with them. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "weekend", "saturday", "sunday"],
        a: "Monday to Friday 6am–10pm, Saturday 6am–5pm and Sunday 6am–2pm." },
      { topic: "Equipment", weight: 3, keys: ["equipment", "machines", "dumbbell", "dumbell", "free weight", "barbell", "platform", "cybex", "hammer strength", "eleiko", "squat rack", "how big", "weight room"],
        a: "The lifting area is 6,300 sq ft with Cybex, Hammer Strength, Icarian, Body Masters, Ivanko, Werksan and Eleiko equipment, dumbbells to 170 lbs, over 20,000 lbs of free weights, and platforms for squat, deadlift, snatch and clean and jerk." },
      { topic: "Cardio", weight: 3, keys: ["cardio", "treadmill", "elliptical", "stairmaster", "rower", "rowing", "ski erg"],
        a: "Our 750 sq ft cardio room has treadmills, ellipticals, Stairmasters, Concept rowers and ski ERG machines." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "coach", "one on one", "1 on 1", "private training", "group program"],
        a: "Yes. Our trainers include Hiroshi Powell (owner), Tom Hughes and Chris Loomis, who offers private personal training and group adult programs. I'll have the team follow up about rates and times. What's your name?",
        capture: true },
      { topic: "Powerlifting & Olympic lifting", weight: 3, keys: ["powerlift", "power lift", "olympic", "weightlifting", "strongman", "deadlift", "bodybuilding", "compete", "competition"],
        a: "That's home turf. Tom Hughes is a USAW Sports Performance coach, Chris Loomis works strongman and powerlifting into training, and owner Hiroshi Powell has competed in powerlifting and bodybuilding. There are platforms for squat, deadlift, snatch and clean and jerk." },
      { topic: "Beginners & goals", weight: 2, keys: ["beginner", "new to", "never lifted", "weight loss", "lose weight", "nutrition", "get in shape"],
        a: "We help with general health and wellness, weight loss, nutrition, powerlifting and bodybuilding, and design a program around your needs. Want the team to reach out? What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "located", "plainfield", "terrill", "phone"],
        a: "We're at 1280 North Avenue, Plainfield, NJ 07062, just off Terrill Road. Phone (908) 956-5938." }
    ]
  },

  bts: {
    sampleTopic: "Visit",
    recentLeads: [["Dana Whitfield", "Website form · Visit", "Booked"], ["Marcus Lowell", "Website chat · Membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Chiseled Health & Fitness! {asked}\n\nWe're at 1280 North Avenue in Plainfield, open 6am–10pm on weekdays, and there are no contracts. Reply with a day and time that works and stop in.\n\nSee you soon,\nChiseled Health & Fitness\n(908) 956-5938"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. No contracts, so come see if it fits.”"],
      ["Day 3", "“Want to see the lifting floor, {first}? Pick a time to stop in.”"],
      ["Day 7", "“Still training for something, {first}? We can build a program around it.”"]
    ],
    report: [["38", "new enquiries"], ["17", "visited"], ["9", "new members"], ["31", "follow-ups sent"]],
    cta: {
      title: "Want this running at Chiseled?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
