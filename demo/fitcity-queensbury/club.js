/* FitCity, Mt. Royal Plaza, 959 US Route 9, Queensbury NY 12804.
   Facts come from fitcitynewyork.com only (home, /gym-membership, /our-team,
   /personal-training, /nutritional-packages, /spa-services, /classes and the
   schedule, massage and athletic-training images on those pages), checked 2026-12-21.
   Main phone (518) 502-1900. No club email is published.
   The posted class schedule ends 1/11/27, so class times are not listed here.
   Photo and logo are the club's own. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "fitcity-queensbury",
  name: "FitCity",
  shortName: "FitCity",
  monogram: "FC",
  logo: "img/logo.png",
  contactPerson: "the FitCity team",
  website: "fitcitynewyork.com",

  colors: {
    ink: "#14282e",
    "ink-2": "#455a60",
    "ink-3": "#86979b",
    paper: "#f7f9f9",
    soft: "#e9f0f0",
    line: "#d7e3e3",
    accent: "#226e70",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Barlow", body: "Roboto", headingWeight: 800, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Queensbury, NY · 24/7 for members",
    title: "Healthy lives here.",
    sub: "24/7 gym access for members, group classes, personal training, massage and an infrared sauna dome.",
    image: "img/hero.jpg",
    alt: "Squat racks, turf and a painted mountain mural inside FitCity",
    position: "50% 55%",
    cta: "Plan a visit",
    secondary: ["See memberships", "#pricing"],
    meta: "959 US Route 9, Queensbury · (518) 502-1900"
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
    title: "Come see FitCity.",
    sub: "Tell us what you're interested in and the team will get back to you.",
    formTitle: "Plan a visit",
    interests: ["Basic membership", "Unlimited membership (with classes)", "Personal training", "Massage", "Nutrition consultation", "Just keeping in touch"],
    submit: "Send my request"
  },

  contact: {
    address: "959 US Route 9, Queensbury, NY 12804",
    phone: "(518) 502-1900",
    email: "",
    hours: ["24/7 for gym members", "Staffed Mon–Thu 8am–7:30pm", "Staffed Fri 8am–3pm, Sat 8am–1pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about FitCity: memberships, classes, 24/7 access…",
    greeting: "Hi! I'm the FitCity assistant. Ask me about memberships, classes, personal training, massage or day passes.",
    suggestions: ["How much is a membership?", "How do I sign up?", "Is it open 24/7?", "Do you have a day pass?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the FitCity team get back to you directly.",
    done: "Got it, {first}! I've passed this to the FitCity team. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Signing up", weight: 3, keys: ["sign up", "signup", "sign-up", "enroll", "how do i join", "want to join", "i'd like to join", "become a member", "join online", "register"],
        a: "I can get that started. Tell me who you are and the team will follow up to set up your membership. What's your name?",
        capture: true },
      { topic: "Membership pricing", weight: 2, keys: ["membership", "how much", "price", "pricing", "cost", "monthly", "per month", "yearly", "annual", "rates", "plans", "member"],
        a: "Basic (full gym access, drop-in classes available):\n• Individual: $45/month\n• Corporate: $35/month\n\nUnlimited (full gym access and unlimited classes):\n• Individual: $70/month or $600/year\n• Corporate: $60/month or $500/year\n\nOne-year memberships have a $50 sign-up fee, which includes a consultation.",
        follow: "How do I sign up?" },
      { topic: "Contracts & cancelling", weight: 3, keys: ["contract", "commitment", "cancel", "cancellation", "month to month", "month-to-month", "sign-up fee", "sign up fee", "joining fee"],
        a: "One-year memberships have a $50 sign-up fee. Ending before one year costs $50 on a regular membership or $100 on an unlimited one. After a year it's month to month and you can cancel any time." },
      { topic: "24/7 access & hours", weight: 3, keys: ["24/7", "24 7", "24 hour", "24-hour", "hours", "what time", "open", "close", "staffed", "front desk", "late night", "sunday", "weekend"],
        a: "Members have 24/7 access. Staffed hours:\n• Mon–Thu: 8am–7:30pm\n• Fri: 8am–3pm\n• Sat: 8am–1pm\n• Sun: 9am–1pm from Memorial Day to Columbus Day weekend, otherwise not staffed" },
      { topic: "Passes", weight: 3, keys: ["day pass", "daypass", "week pass", "drop in", "drop-in", "visitor", "guest", "punch card", "punchcard", "one month", "1 month", "vacation"],
        a: "Visitor passes:\n• Day: $15\n• Week: $60\n• 1 month: $100 (regular) or $120 (unlimited)\n• Punchcard, 10 visits + 2 free: $150, used during business hours" },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "spin", "group fitness", "shred camp", "body sculpt", "bootcamp", "schedule", "cardio"],
        a: "Group classes include Spin, Spin & Core, Bike and Burn, Shred Camp, Body Sculpt, Tone, Build & Burn, Build a Butt and Abs and Cardio Core. Unlimited memberships include them all. The schedule changes, so I can have the team send you the current one. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "coach", "one on one", "1 on 1", "six pack", "6 pack", "intro package", "doubles"],
        a: "New personal training clients can start with the Introductory 6 Pack: 6 sessions for $199 (no workout program included). Packages also come in 12, 24, 36 and 72, plus doubles. A trainer goes over pricing in a consultation. What's your name?",
        capture: true },
      { topic: "Massage", weight: 3, keys: ["massage", "deep tissue", "swedish", "sports massage"],
        a: "Licensed massage therapist Rachel Woehlke offers:\n• Deep tissue: $80 member, $90 non-member\n• Sports: $85 member, $95 non-member\n• Swedish: $70 member, $80 non-member\n\n10% off your first massage. Want the team to help you book? What's your name?",
        capture: true },
      { topic: "Athletic trainer", weight: 3, keys: ["athletic train", "injury", "injured", "physical therapy", "cupping", "rehab"],
        a: "Rick Knizek, a Certified Athletic Trainer, does one-on-one 60-minute sessions at FitCity for $50, for full-time members. I can pass along your request. What's your name?",
        capture: true },
      { topic: "Sauna & tanning", weight: 3, keys: ["sauna", "infrared", "tanning", "tan bed", "spa"],
        a: "Infrared sauna dome, member rate: $20 for 30 minutes, $30 for an hour, $75/month unlimited. Non-members: $30, $40, $150.\nTanning: $5 a session; unlimited is $15/month for members, $50 for non-members." },
      { topic: "Nutrition", weight: 3, keys: ["nutrition", "meal plan", "diet", "weight loss", "lose weight"],
        a: "FitCity offers customized meal plans. A nutritional consultation is $50, with owner Tara Silzer. Want the team to set one up? What's your name?",
        capture: true },
      { topic: "Student memberships", weight: 3, keys: ["student", "college", "high school"],
        a: "Student memberships with no contract: $35 for students and $45 for college students." },
      { topic: "Visit", weight: 3, keys: ["tour", "look around", "come by", "stop by", "see the gym", "check it out", "visit the gym", "can i visit"],
        a: "Come see us. Tell me a bit about you and the team will follow up to set a time. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "located", "direction", "route 9", "parking"],
        a: "FitCity is in Mt. Royal Plaza, 959 US Route 9, Queensbury, NY 12804. Phone (518) 502-1900." }
    ]
  },

  bts: {
    sampleTopic: "Unlimited membership",
    recentLeads: [["Dana Whitfield", "Website form · Personal training", "Booked"], ["Marcus Lowell", "Website chat · Basic membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in FitCity! {asked}\n\nWe're in Mt. Royal Plaza at 959 US Route 9, staffed Monday to Thursday 8am–7:30pm, with 24/7 access for members. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nFitCity\n(518) 502-1900"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our Basic and Unlimited memberships compare.”"],
      ["Day 3", "“Want to see the gym first, {first}? Pick a time to stop in.”"],
      ["Day 7", "“New to personal training? Our 6 Pack is a simple way to start. Want the details?”"]
    ],
    report: [["38", "new enquiries"], ["17", "visited or took a pass"], ["9", "new members"], ["$405", "in new monthly dues (9 × Basic)"]],
    cta: {
      title: "Want this running at FitCity?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
