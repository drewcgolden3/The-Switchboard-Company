/* Newport Swim & Fitness, 33 River Drive South, Jersey City NJ.
   Facts come only from newportsaf.com (home, /about, /facilities, /programs,
   /contact-us, mobile app page) and its join portal join.newportsaf.com,
   checked 2026-12-17. Phone (201) 626-3161. The site publishes no membership
   prices (no Memberships page; the join portal shows plans only mid-signup).
   Footer "Guest Registration" links to join.newportsaf.com; "Cancellation
   Request" is a mailto link to memberservices@newportamenity.com (no form).
   Photo is the club's own pool photo. The logo is white-on-transparent, so the
   name is set in type instead. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "newport-swim-fitness-nj",
  name: "Newport Swim & Fitness",
  shortName: "Newport Swim & Fitness",
  monogram: "NSF",
  logo: null,
  contactPerson: "the Newport Swim & Fitness team",
  website: "newportsaf.com",

  colors: {
    ink: "#12273a",
    "ink-2": "#4a5a6b",
    "ink-3": "#8a97a4",
    paper: "#f6f9fa",
    soft: "#e8f0f3",
    line: "#d5e1e6",
    accent: "#0b8aa6",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Open Sans", headingWeight: 700, headingTrack: "0.01em" },

  nav: [],

  hero: {
    eyebrow: "Jersey City · Indoor pool · 30,000 sq. ft.",
    title: "Where luxury meets community.",
    sub: "A three-story health and sports facility with a glass-covered indoor pool, group classes, sauna, steam room and outdoor courts.",
    image: "img/hero.jpg",
    alt: "The glass-covered indoor swimming pool at Newport Swim & Fitness",
    position: "50% 50%",
    cta: "Get a free guest pass",
    secondary: ["See memberships", "#pricing"],
    meta: "33 River Drive South, Jersey City · Mon–Fri 6am–10pm, Sat–Sun 8am–8pm · (201) 626-3161"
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
    formTitle: "Book a free guest pass"
  },

  book: {
    eyebrow: "Visit us",
    title: "Come see it for yourself.",
    sub: "Tell us what you're curious about and we'll get right back to you.",
    formTitle: "Book a free guest pass",
    interests: ["Free guest pass", "Membership", "Personal training", "Swim lessons", "Group classes", "Coworking space", "Just keeping in touch"],
    submit: "Request my guest pass"
  },

  contact: {
    address: "33 River Drive South, Jersey City, NJ 07310",
    phone: "(201) 626-3161",
    email: "memberservices@newportamenity.com",
    hours: ["Mon–Fri 6am–10pm", "Sat–Sun 8am–8pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Newport Swim & Fitness: the pool, classes, guest passes…",
    greeting: "Hi! I'm the Newport Swim & Fitness assistant. Ask me about the pool, classes, personal training, guest passes or memberships.",
    suggestions: ["Can I try it first?", "Do you have a pool?", "What classes do you offer?", "How do I cancel?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Newport Swim & Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Newport Swim & Fitness team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free guest pass", weight: 3, keys: ["guest pass", "free pass", "try it", "try us", "try out", "first visit", "first time", "trial", "tour", "look around", "check it out", "come by", "stop by", "visit"],
        a: "We offer a free guest pass for local first-time visitors: Newport residents only, and you'll need a photo ID for your first visit. Tell me a bit about you and I'll have the team get you set up. What's your name?",
        capture: true },
      { topic: "Not ready to join", weight: 3, keys: ["not ready", "just looking", "thinking about it", "keep in touch", "stay in touch", "send me info", "send info", "more info", "information", "maybe later", "not sure yet", "browsing"],
        a: "No pressure at all. I can have the team send you the details so you have them when you're ready. What's your name?",
        capture: true },
      { topic: "Pool", weight: 3, keys: ["pool", "swim", "swimming", "lap", "laps", "five lane", "5 lane", "glass"],
        a: "Yes. We have a five-lane swimming pool inside an elegant glass-covered indoor space, so you can swim year-round. We also offer individual and buddy swim lessons by appointment only, call (201) 626-3161 to schedule." },
      { topic: "Swim lessons", weight: 3, keys: ["swim lesson", "swim lessons", "learn to swim", "swimming lesson", "lessons", "buddy"],
        a: "Individual and buddy swim lessons are available by appointment only, for swimmers of all ages and skill levels, led by certified instructors. Want the team to reach out and schedule one? What's your name?",
        capture: true },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "group fitness", "group class", "yoga", "vinyasa", "zumba", "boxing", "bootcamp", "boot camp", "aqua", "schedule", "timetable"],
        a: "Group classes include vinyasa yoga, Zumba, cardio dance, boot-camp strength training, spinning, aqua-aerobics, boxing and more, led by certified instructors. The Group X schedule is on the Programs page of our website." },
      { topic: "Avatar Spin", weight: 3, keys: ["spin", "spinning", "avatar", "cycling", "bike class", "indoor cycling"],
        a: "Avatar Spin is our immersive indoor cycling experience with real-time performance data tracking and metrics. You can compete with friends, and there are classes for all levels." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "coach", "inbody", "body composition", "body fat"],
        a: "We offer personal training, and the InBody body-composition analyzer is available with PT training. Training pricing isn't posted online, so I'll have the team set up a consult. What's your name?",
        capture: true },
      { topic: "Sauna & steam", weight: 3, keys: ["sauna", "steam", "steam room", "lounge", "locker", "unwind", "relax"],
        a: "Yes. After a workout, members can unwind in the sauna, steam room or lounge area. We also have a sundeck with lounge chairs." },
      { topic: "Outdoor courts", weight: 3, keys: ["tennis", "basketball", "court", "courts", "outdoor", "sundeck", "deck"],
        a: "We have outdoor tennis and basketball courts, plus a sundeck with lounge chairs." },
      { topic: "Coworking", weight: 3, keys: ["cowork", "coworking", "co-working", "work space", "workspace", "remote work", "desk", "meeting room", "wifi", "internet"],
        a: "We have a coworking space with modern workstations, high-speed internet, meeting rooms and communal areas, for freelancers, startups and remote teams. Want the team to tell you more? What's your name?",
        capture: true },
      { topic: "Cancelling", weight: 3, keys: ["cancel", "cancellation", "quit", "end my membership", "stop my membership", "terminate", "freeze", "autopay"],
        a: "Cancellation requests go to our member services team at memberservices@newportamenity.com. Memberships renew automatically each month until cancelled under your membership agreement." },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans", "fee", "enrollment"],
        a: "Membership rates aren't posted on our website, so I don't want to guess. You can start joining online at join.newportsaf.com, or I can have the team get back to you with the details. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "weekend", "saturday", "sunday"],
        a: "We're open Monday to Friday 6am to 10pm and Saturday and Sunday 8am to 8pm." },
      { topic: "Mobile app", weight: 3, keys: ["mobile app", "the app", "download the app", "newportswimfit", "track workouts", "track meals"],
        a: "The NewportSwimFit app lets you track your workouts and meals, measure your progress, and get personalized guidance from your trainer." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "river drive", "jersey city", "parking", "newport"],
        a: "We're at 33 River Drive South, Jersey City, NJ. Call us at (201) 626-3161." }
    ]
  },

  bts: {
    sampleTopic: "Free guest pass",
    recentLeads: [["Dana Whitfield", "Website form · Free guest pass", "Booked"], ["Marcus Lowell", "Website chat · Swim lessons", "Scheduled"], ["Priya Raman", "Website chat · Coworking space", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Newport Swim & Fitness! {asked}\n\nWe're at 33 River Drive South, open Mon–Fri 6am–10pm and Sat–Sun 8am–8pm. Reply with a day and time that works and we'll get you in.\n\nSee you soon,\nNewport Swim & Fitness\n(201) 626-3161"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's what's inside: the pool, classes, sauna and steam room.”"],
      ["Day 3", "“Want to see it first, {first}? Pick a time for your free guest pass.”"],
      ["Day 7", "“Still thinking it over, {first}? Reply with any questions and we'll help.”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured or used a guest pass"], ["9", "new members"], ["100%", "of enquiries answered and followed up"]],
    cta: {
      title: "Want this running at Newport Swim & Fitness?",
      text: "Switchboard answers every question in seconds, captures every lead, and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
