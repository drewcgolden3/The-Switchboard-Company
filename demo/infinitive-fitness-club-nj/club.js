/* Infinitive Fitness Club, 15 Church Street, Basking Ridge NJ 07920 (2nd floor of the
   Just Riding Along bike shop building). Facts come from www.liveinfinitive.com,
   checked 2026-12-19: home, /membership, /start-here, /personal-training, /classes,
   /programs, /teenclasses, /teensmallgrouptraining, /activeadults,
   /perimenopause-program, /fatblast, /runtrainingprograms, /inbody-assessments,
   /aboutme (owner Jennifer Baird), /contact. Limited-time offers are left out on purpose.
   Photo and logo are the club's own (logo recolored from white to dark). */
window.CLUB = {
  slug: "infinitive-fitness-club-nj",
  name: "Infinitive Fitness Club",
  shortName: "Infinitive",
  monogram: "IF",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Infinitive team",
  website: "liveinfinitive.com",

  colors: {
    ink: "#25343b",
    "ink-2": "#4a5b62",
    "ink-3": "#86959b",
    paper: "#fbfaf7",
    soft: "#f2efe8",
    line: "#e2ddd2",
    accent: "#2d7372",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Open Sans", headingWeight: 600, headingTrack: "0.01em", headingCase: "none" },

  nav: [],

  hero: {
    eyebrow: "Basking Ridge, NJ · Capped membership",
    title: "Fitness built around you.",
    sub: "Personal training, small classes and specialized programs.",
    image: "img/hero.jpg",
    alt: "The open gym floor at Infinitive Fitness Club in Basking Ridge",
    position: "50% 55%",
    cta: "Book a free consultation"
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
    formTitle: "Book a free consultation"
  },

  book: {
    eyebrow: "Free consultation",
    title: "Find the right place to start.",
    sub: "Tell us your goals and we'll point you toward a good fit. No commitment.",
    formTitle: "Book a free consultation",
    interests: ["A free consultation", "Gym membership", "Personal training", "Teen training", "60+ Strength & Balance", "Perimenopause program", "Fat Blast program", "Run training", "Just keeping in touch"],
    submit: "Request my consultation"
  },

  contact: {
    address: "15 Church Street, Basking Ridge, NJ 07920",
    phone: "908-229-7990",
    email: "info@liveinfinitive.com",
    hours: ["Mon–Fri 6am–8pm", "Sat–Sun 8am–1pm"]
  },

  chat: {
    tip: "Hi! Tell me your goals and I'll point you to a program.",
    greeting: "Hi! I'm the Infinitive assistant. Tell me your goals, age, experience and the times you can train, and I'll point you toward a program. You can also ask about memberships or classes.",
    suggestions: ["I'm new and not sure where to start", "I'm over 60 and want better balance", "Something for my teenager", "What does membership cost?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Infinitive team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Infinitive team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Teen training", weight: 5, keys: ["teen", "my son", "my daughter", "high school", "middle school", "i m 13", "i m 14", "i m 15", "i m 16", "i m 17", "youth"],
        a: "For middle and high school students:\n• Teen classes, 45 minutes: 4 for $160, 8 for $280, $45 drop-in\n• Teen small group training, max 4: Tue or Thu 6:30pm, 8 sessions $600\n• 8-week Teen Performance program, or one-on-one training\n\nAll levels are welcome. A free consultation will sort out which fits. What's your name?",
        capture: true },
      { topic: "60+ Strength & Balance", weight: 5, keys: ["over 60", "60 plus", "senior", "older adult", "active adult", "balance", "i m 6", "i m 7", "i am 6", "i am 7", "retired", "bone density", "osteo"],
        a: "The Active Adult program fits well: 45-minute classes for ages 60+ on strength, balance and mobility, Tuesdays and Thursdays at 2pm. All levels, including little or no experience. It's $299 for 6 weeks, or $160 for a 4-session try-me.\n\nWant a free consultation first? What's your name?",
        capture: true },
      { topic: "Perimenopause program", weight: 5, keys: ["menopaus", "perimeno", "hormone", "hot flash", "meno belly"],
        a: "The 10-week Perimenopause Program is built for women in peri, pre or post menopause: coaching, nutrition guidance, workouts, InBody check-ins, open gym and classes. Start any time. Core Support is $895, Total Support $1,325.\n\nWe can talk it through in a free consultation. What's your name?",
        capture: true },
      { topic: "Run training", weight: 4, keys: ["running", "runner", "marathon", "5k", "10k", "race", "jogging"],
        a: "Run training is coached by Len Huffman, a certified running coach, for first 5Ks through longer races. Plans include a gait evaluation and weekly check-ins: Essentials is $275 for the first month and race prep month, then $170. Plus is $325, then $220.\n\nWant a run consultation? What's your name?",
        capture: true },
      { topic: "GLP-1 support", weight: 5, keys: ["glp", "ozempic", "wegovy", "zepbound", "mounjaro", "semaglutide", "tirzepatide", "weight loss medication"],
        a: "We train GLP-1 patients: strength training and nutrition guidance to help keep muscle and improve energy during your medication. A free consultation is the place to start. What's your name?",
        capture: true },
      { topic: "Weight loss (Fat Blast)", weight: 3, keys: ["lose weight", "losing weight", "weight loss", "lose fat", "fat loss", "fat blast", "pounds", "slim down", "get in shape", "tone up"],
        a: "For weight loss with structure, look at Fat Blast: 10 weeks of workouts, nutrition guidance, check-ins, InBody scans, open gym and classes. Core Support (up to 3 visits a week) is $825, Total Support (unlimited) $1,225.\n\nA free consultation confirms the fit. What's your name?",
        capture: true },
      { topic: "Beginner: where to start", weight: 3, keys: ["beginner", "never lifted", "never worked out", "new to", "where to start", "where do i start", "not sure", "out of shape", "getting back", "been a while", "no experience", "intimidat"],
        a: "You're welcome at any level. Start with a free consultation, no commitment. From there many begin with a Starter Pack for first-timers ($159), with an InBody scan and a choice of sessions or classes. What's your main goal, and when can you train?",
        follow: "Book a free consultation" },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "private session", "small group training", "injury", "sport", "athlete", "performance", "experienced"],
        a: "Personal training is one-on-one, small group (up to 4) or remote by Zoom. Small group packs are 4 sessions for $299 or 6 for $429, after a required free assessment. I'll have the team set up a consultation about your goals and any injuries. What's your name?",
        capture: true },
      { topic: "Strength & classes", weight: 2, keys: ["class", "strength", "build muscle", "yoga", "core", "boot camp", "bootcamp", "hiit", "cardio", "conditioning"],
        a: "Classes are small (8-10 max) with modifications for all levels: Total Body Strength, Classic Lift, Core, Strength & Sculpt, Boot Camp, a 7am series and yoga. The class schedule on the website has current times.",
        follow: "What does membership cost?" },
      { topic: "Schedule & hours", weight: 2, keys: ["hours", "open", "close", "what time", "schedule", "morning", "evening", "afternoon", "weekend", "lunch", "after work", "before work"],
        a: "The club is open Mon–Fri 6am–8pm and Sat–Sun 8am–1pm. There's a 7am class series, 60+ classes are Tue and Thu at 2pm, and teen small group is Tue or Thu at 6:30pm. The class schedule on the website has the rest." },
      { topic: "Membership pricing", weight: 2, keys: ["membership", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "join", "rates"],
        a: "Monthly memberships:\n• Gym Access: $130 (open gym)\n• Fitness Passport: $260 (8 visits, classes or open gym)\n• Unlimited: $320 (classes and gym, quarterly InBody)\n\nThere's a one-time $130 initiation fee.",
        follow: "Is there a contract?" },
      { topic: "Cancel & hold", weight: 3, keys: ["contract", "commitment", "cancel", "pause", "freeze", "membership hold", "initiation"],
        a: "No long commitment: memberships bill monthly and you can cancel with 30 days' notice. You can hold a membership for up to 2 months. The one-time initiation fee is $130." },
      { topic: "Trial", weight: 3, keys: ["trial", "try it", "starter", "day pass", "week pass", "drop in", "visiting", "guest"],
        a: "First-time clients can use a Starter Pack: $159 (InBody scan, consultation and 2 picks) or Starter Pack Plus at $229 (3 picks). Day and week passes are also sold for short visits." },
      { topic: "InBody", weight: 3, keys: ["inbody", "body composition", "body fat", "body scan"],
        a: "The InBody 380 measures muscle, fat, water and more in about 30 seconds, and a trainer goes through the results with you. You can book an appointment on the website." },
      { topic: "Free consultation or visit", weight: 3, keys: ["consult", "tour", "visit", "come by", "stop by", "see the gym", "book a free", "appointment"],
        a: "Happy to set that up. It's a no-commitment conversation about your goals and the right next step. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where are you", "where is", "address", "location", "direction", "parking", "basking ridge"],
        a: "We're at 15 Church Street, Basking Ridge, on the 2nd floor of the Just Riding Along bike shop building. Call or text 908-229-7990." }
    ]
  },

  bts: {
    sampleTopic: "A free consultation",
    recentLeads: [["Dana Whitfield", "Website form · Free consultation", "Booked"], ["Marcus Lowell", "Website chat · Fat Blast program", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Infinitive Fitness Club! {asked}\n\nWe're at 15 Church Street in Basking Ridge. Reply with a day and time that works and we'll set up your free consultation.\n\nSee you soon,\nInfinitive Fitness Club\n908-229-7990"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how a free consultation works.”"],
      ["Day 3", "“What's the main goal, {first}? We can point you to a program that fits your week.”"],
      ["Day 7", "“New here, {first}? A Starter Pack is an easy, no-commitment way to begin.”"]
    ],
    report: [["38", "new enquiries"], ["17", "had a consultation"], ["9", "new members"], ["$2,880", "in new monthly dues (9 × Unlimited)"]],
    cta: {
      title: "Want this running at Infinitive?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
