/* Sport of Iron Fitness, Kingston NY.
   Facts from sportofiron.com, checked 2026-12-21: home, /about-1, /ataraxis,
   /contact-6, /group-classes, /meet-the-team-page-page, /personal-training,
   /schedule-consult. No prices are published. The site shows no street address
   or phone in visible text, so neither is quoted here. Photos and logo are the
   club's own. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "sport-of-iron-kingston",
  name: "Sport of Iron Fitness",
  shortName: "Sport of Iron",
  monogram: "SI",
  logo: "img/logo.jpg",
  logoWide: true,
  contactPerson: "the Sport of Iron team",
  website: "sportofiron.com",

  colors: {
    ink: "#242125",
    "ink-2": "#55505a",
    "ink-3": "#918c95",
    paper: "#f8f7f6",
    soft: "#eeebea",
    line: "#ded9d7",
    accent: "#b3261e",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Open Sans", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Kingston, NY · Strength training",
    title: "A culture of strength.",
    sub: "Strength training, one on one personal training, powerlifting and group fitness in Kingston, NY.",
    image: "img/hero.jpg",
    alt: "Loaded barbell with colored competition plates at Sport of Iron Fitness",
    position: "50% 55%",
    cta: "Schedule a consultation",
    secondary: null,
    meta: "Kingston, NY · Members 365 days a year, 4:30am–10:30pm, with an option for 24/7 access"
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
    formTitle: "Schedule a consultation"
  },

  book: {
    eyebrow: "Schedule a consultation",
    title: "Come see it for yourself.",
    sub: "Tell us your goals and we'll set up a time. Not ready to join? Pick \"Just keeping in touch\".",
    formTitle: "Schedule a consultation",
    interests: ["A consultation", "Membership", "Day pass", "Personal training", "Powerlifting", "Group fitness", "Just keeping in touch"],
    submit: "Request my consultation"
  },

  contact: {
    address: "Kingston, NY",
    phone: "",
    email: "sportofiron@gmail.com",
    hours: ["Members: 365 days a year, 4:30am–10:30pm", "Option for 24/7 access"]
  },

  chat: {
    tip: "Hi! Ask me anything about Sport of Iron: membership, day passes, training…",
    greeting: "Hi! I'm the Sport of Iron Fitness assistant. Ask me about membership, day passes, personal training, powerlifting or group fitness.",
    suggestions: ["Can I try a day pass?", "Do you have 24/7 access?", "How does personal training work?", "Can I book a consultation?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Sport of Iron team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Sport of Iron team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "try it", "try you", "try the", "guest", "visitor", "trial"],
        a: "Yes, come in on a day pass and check us out. If you love it, we put what you paid for the day pass toward your membership fee. I can have the team send you the details. What's your name?",
        capture: true },
      { topic: "Consultation", weight: 3, keys: ["consult", "tour", "visit", "come by", "stop by", "look around", "see the gym", "appointment", "book a"],
        a: "Happy to set that up. A consultation is 30 minutes. Tell me a bit about you and the team will confirm a time. What's your name?",
        capture: true },
      { topic: "Membership pricing", keys: ["membership", "join", "sign up", "signup", "how much", "price", "pricing", "cost", "monthly", "rates", "fee"],
        a: "We're a private gym with a membership cap, and we also have a walk-in membership option. I don't have prices to quote here, so I'll have the team send them to you. What's your name?",
        capture: true },
      { topic: "Membership cap", weight: 3, keys: ["cap", "waitlist", "wait list", "private gym", "any spots", "openings", "accepting", "new members", "crowded", "busy"],
        a: "Sport of Iron is a private gym with a membership cap. I can have the team tell you where things stand. What's your name?",
        capture: true },
      { topic: "Hours and 24/7 access", weight: 3, keys: ["hours", "24/7", "24 7", "24 hour", "24-hour", "what time", "open", "close", "holiday", "late night", "early morning"],
        a: "Members can train 365 days a year, 4:30am to 10:30pm, with an option for 24/7 access." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "personal coach", "trainer", "one on one", "one-on-one", "1:1", "1 on 1", "assessment"],
        a: "Personal training is 1:1, with a program built around your goals after a full assessment of your strengths and weaknesses. We match you with a trainer. Want the team to set up that first conversation? What's your name?",
        capture: true },
      { topic: "Powerlifting", weight: 3, keys: ["powerlift", "power lift", "ataraxis", "compete", "competition", "meet prep", "platform", "eleiko", "combo rack"],
        a: "Our Ataraxis powerlifting room has over 1,000 kg of calibrated plates (Eleiko and Rogue), 10 Ohio power barbells, 4 combo racks, 5 deadlift platforms and 2 competition platforms from Eleiko." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machines", "dumbbell", "belt squat", "leg press", "rack", "kettlebell", "rower", "assault bike", "sled", "prowler"],
        a: "You'll find gear from EliteFTS, Legend and Rogue: belt squat, power racks, plate loaded leg press and presses, reverse hyper, GHD, deadlift platform, dumbbells up to 150 lb, assault bikes, Concept2 rowers and a prowler." },
      { topic: "Group fitness", weight: 3, keys: ["group", "class", "classes", "hiit", "strong fusion", "xen", "schedule"],
        a: "Xen leads HIIT and STRONG Fusion group classes mixing cardio and strength with bodyweight, kettlebells, dumbbells, barbells and medicine balls. I can have the current class times sent to you. What's your name?",
        capture: true },
      { topic: "Coaches", weight: 2, keys: ["coach", "owner", "staff", "team", "matt", "carley", "trista", "who trains"],
        a: "Matthew Santiago is the owner and head powerlifting coach. The team also includes Carley Remsburger, Xen DaCosta and Trista Lukaszewski." },
      { topic: "Location", keys: ["where", "address", "location", "located", "direction", "kingston", "parking"],
        a: "We're in Kingston, NY. I can have the team send you directions and set a time to come by. What's your name?",
        capture: true }
    ]
  },

  bts: {
    sampleTopic: "Day pass",
    recentLeads: [["Dana Whitfield", "Website form · Consultation", "Booked"], ["Marcus Lowell", "Website chat · Membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Sport of Iron Fitness! {asked}\n\nYou're welcome to come in on a day pass, and if you join we put it toward your membership fee. Reply with a day and time that works for you.\n\nSee you soon,\nSport of Iron Fitness"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how a day pass works, and it counts toward your membership fee.”"],
      ["Day 3", "“Want to talk through your goals, {first}? Pick a time for a 30 minute consultation.”"],
      ["Day 7", "“Still thinking it over, {first}? We're happy to answer any questions.”"]
    ],
    report: [["24", "new enquiries"], ["11", "consults or day passes"], ["6", "new members"], ["100%", "of enquiries answered"]],
    cta: {
      title: "Want this running at Sport of Iron?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
