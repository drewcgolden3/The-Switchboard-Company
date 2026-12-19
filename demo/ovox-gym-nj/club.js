/* Ovox Gym & Training Center, 65 Route 34, Morganville NJ 07751.
   Facts from ovoxgym.com, checked 2026-12-19: home (VIP week rules), /about-page,
   /personal-training (+policies, training-profile, trainers), /classes (+book-your-class),
   /ovox-training/ovox-small-group, /wellness/*, /support/download-forms, /support/late-payments.
   Email info@ovoxmorganville.com from the club's Facebook About page.
   No hours or prices are published, so the chat hands those to a person. */
window.CLUB = {
  slug: "ovox-gym-nj",
  name: "Ovox Gym & Training Center",
  shortName: "Ovox",
  monogram: "OV",
  logo: "img/logo.png",
  contactPerson: "Stu",
  website: "ovoxgym.com",

  colors: {
    ink: "#17131a",
    "ink-2": "#4b4450",
    "ink-3": "#8d8692",
    paper: "#faf8fa",
    soft: "#f0ebf0",
    line: "#e1d9e1",
    accent: "#a3196b",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Poppins", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Morganville, NJ · Gym & Training Center",
    title: "Start with a free VIP week.",
    sub: "Strength floor, the Red Room, TOUGH and TONE classes, and trainers matched to your goals.",
    image: "img/hero.jpg",
    alt: "Racks and benches in the Red Room at Ovox Gym",
    position: "50% 55%",
    cta: "Get my free VIP week",
    meta: "65 Route 34, Morganville · (732) 218-9489"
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
    formTitle: "Get your free VIP week"
  },

  book: {
    eyebrow: "Free VIP week",
    title: "Seven days on us.",
    sub: "Tell us what you're after and we'll set it up. First time visitors, NJ residents with ID.",
    formTitle: "Get your free VIP week",
    interests: ["Free VIP week", "Personal trainer match", "TOUGH-N-TONE classes", "Small group training", "Nutrition consultation", "Just keeping in touch"],
    submit: "Request my VIP week"
  },

  contact: {
    address: "65 Route 34, Morganville, NJ 07751",
    phone: "(732) 218-9489",
    email: "info@ovoxmorganville.com",
    hours: []
  },

  chat: {
    tip: "Hi! Ask me about the free VIP week, trainers or classes…",
    greeting: "Hi! I'm the Ovox assistant. Ask me about the free VIP week, getting matched with a personal trainer, classes, or anything else.",
    suggestions: ["How does the free VIP week work?", "Can you match me with a trainer?", "What classes do you have?", "Do you sell training packages?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Ovox team get back to you directly. What's your name?",
    done: "Got it, {first}! I've passed this to the Ovox team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free VIP week", weight: 3, keys: ["vip", "free week", "free pass", "week pass", "trial", "try the gym", "guest pass", "day pass", "visit", "tour"],
        a: "First time visitors get 7 consecutive days of all access, free. You need to be a NJ resident with ID, 18 or older (or have a parent do your paperwork), one pass per person. Bring a towel: no towel, no lift.\n\nWant me to set yours up? What's your name?",
        capture: true },
      { topic: "Trainer match", weight: 4, keys: ["match", "find me a trainer", "which trainer", "get a trainer", "my trainer", "female trainer", "male trainer"],
        a: "We don't just assign the next available trainer. We match you on your goals, schedule, past experience, any injuries, and whether you'd prefer a male or female trainer. Members get a free session.\n\nLet's get started. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "one on one", "1 on 1", "duo", "coach", "free session", "injury", "injuries"],
        a: "Ovox personal training is one on one or duos, and members get a free session. Trainers include Kat, Sabrina, Marianna, Susan, Jina, Alex, Mike, Erik, Briana, Ryan and Kay. We match you to the right one for your goals. Want to set that up? What's your name?",
        capture: true },
      { topic: "Training packages", weight: 4, keys: ["package", "10 pack", "20 pack", "10-pack", "bundle", "sessions up front", "locked in"],
        a: "No packages. Ovox doesn't sell blocks of sessions, so you're never locked into training. Each session stands on its own." },
      { topic: "Training cancellation", weight: 4, keys: ["cancel a session", "cancel my session", "cancel training", "24 hour notice", "24-hour notice", "reschedule", "miss a session"],
        a: "Training appointments need 24 hours' notice to cancel, or a paid session is billed (medical and family emergencies excepted). If your trainer cancels late, your next session is complimentary." },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "kickboxing", "obox", "bootcamp", "boot camp", "barre", "yoga", "toning", "tough", "tone room", "group fitness"],
        a: "Two studios. The TOUGH Room has OBOX kickboxing, Body Change bootcamp and more. The TONE Room has Mind/Body Fusion, Upper & Lower Body Express, toning and more." },
      { topic: "Booking a class", weight: 4, keys: ["book a class", "book class", "reserve", "spin", "sign up for a class"],
        a: "Most classes need no booking, just come in. Booking is suggested for Spin because bikes are limited, and you can book up to three days ahead from your online account." },
      { topic: "Small group training", weight: 4, keys: ["small group", "glp", "glp-1", "intro class", "gym floor", "target train"],
        a: "Jina runs a 30-minute Gym Floor Intro and a 45-minute strength and nutrition session for people on GLP-1 medications. Marianna runs Target Train resistance groups. Want details? What's your name?",
        capture: true },
      { topic: "Nutrition", weight: 3, keys: ["nutrition", "diet", "meal plan", "macros", "weight loss", "lose weight"],
        a: "Jina is a NASM Certified Nutrition Coach and offers a complimentary nutrition consultation. Shall I request one for you? What's your name?",
        capture: true },
      { topic: "3D body scan", weight: 4, keys: ["3d", "body scan", "scan", "body fat", "body composition"],
        a: "Members get a free 3D body scan once every 6 weeks, and extra scans are $40. Scans are typically Monday to Thursday, 10am to 7pm." },
      { topic: "Freeze or cancel", weight: 3, keys: ["freeze", "pause", "cancel my membership", "cancel membership", "contract", "commitment"],
        a: "You can freeze your membership (for more than 30 days away) with the freeze form, and students have their own. Cancellations use the cancellation form. 12-month commitment memberships must be paid in full and can't be cancelled early." },
      { topic: "Membership pricing", keys: ["membership", "join", "how much", "price", "pricing", "cost", "monthly", "rates", "fee"],
        a: "I don't have current rates to quote here, so I'll have someone send them to you. The free VIP week is a good way to try the gym first. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time"],
        a: "I don't want to guess at today's hours. Call (732) 218-9489, or leave your name and the team will confirm. What's your name?",
        capture: true },
      { topic: "About Ovox", weight: 2, keys: ["owner", "history", "how long", "who runs", "stu"],
        a: "Ovox is run by Stu Rosenstein, who started in the gym business with his father around 1983. The current Morganville location opened in 2017." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "route 34", "marlboro", "matawan"],
        a: "We're at 65 Route 34, Morganville, NJ 07751, near Marlboro, Matawan, Aberdeen, Holmdel and Colts Neck. Phone (732) 218-9489." }
    ]
  },

  bts: {
    sampleTopic: "Free VIP week",
    recentLeads: [["Dana Whitfield", "Website form · Free VIP week", "Booked"], ["Marcus Lowell", "Website chat · Trainer match", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Your Ovox VIP week, {first}",
      body: "Hi {first},\n\nThanks for reaching out to Ovox! {asked}\n\nWe're at 65 Route 34 in Morganville. Reply with the day you'd like to start, and bring your ID and a towel.\n\nSee you soon,\nOvox Gym & Training Center\n(732) 218-9489"
    },
    followups: [
      ["Day 1", "“Ready to start your free week, {first}? Tell us which day works.”"],
      ["Day 3", "“Want a trainer matched to your goals, {first}? Members get a free session.”"],
      ["Day 7", "“How was the week, {first}? Happy to go over membership options.”"]
    ],
    report: [["38", "new enquiries"], ["17", "started a VIP week"], ["9", "new members"], ["5", "trainer matches requested"]],
    cta: {
      title: "Want this running at Ovox?",
      text: "Every VIP week request answered right away and followed up until they join.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
