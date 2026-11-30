/* A3 Fitness, 211 N Main St Unit 4, Andover MA 01810. Private personal
   training studio founded by three certified trainers; Charlie Ross is one
   of the owners (charlieross@a3fitnessandover.com). Trainers named publicly:
   Audra, Charlie, Jackie, Michelle. Phone (978) 377-1345.
   Facts come from a3fitnessandover.com (WordPress/Elementor) and the Google
   Business Profile (5.0, 14 reviews; hours below), checked 2026-11-29.
   Booking is Mindbody (site 449800). The contact page DOES have a form (a
   Mindbody prospect form loaded by JavaScript - not in the raw HTML).
   Pitch angles: no prices anywhere on the site; "first time users should
   contact us prior to purchasing" and new clients must email Charlie or use
   the form before booking; leftover placeholder text on the home page ("This
   is the A3 Fitness Ticker"); copyright 2019. Not published: any prices,
   group class schedule. Don't add claims that aren't on their site. */
window.CLUB = {
  slug: "a3-fitness-andover",
  name: "A3 Fitness",
  shortName: "A3",
  monogram: "A3",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "Charlie",
  website: "a3fitnessandover.com",

  colors: {
    ink: "#26292d",
    "ink-2": "#585d63",
    "ink-3": "#94999e",
    paper: "#faf8f6",
    soft: "#f6ebe2",
    line: "#e8e1da",
    accent: "#d9662a",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 700, headingTrack: "-0.01em", headingCase: "none" },

  nav: [["Training", "#services"], ["Our trainers", "#about"], ["Options", "#pricing"], ["Reviews", "#reviews"]],

  hero: {
    eyebrow: "Andover, MA · Private training studio",
    title: "Personal training for every age and fitness level.",
    sub: "A dedicated private studio serving Andover and Essex County, with certified trainers who get to know you and build a program that fits you, not someone else.",
    image: "img/hero.jpg",
    alt: "A3 Fitness trainers with clients at the studio",
    position: "50% 40%",
    cta: "Book a free evaluation",
    secondary: ["See training options", "#pricing"],
    meta: "211 N Main St, Andover · Mon–Thu 6:30am–8pm"
  },

  offer: {
    label: "New clients",
    title: "Start with a complimentary fitness evaluation.",
    sub: "Meet a trainer, talk through your goals, and find the training option that fits you best.",
    cta: "Book my evaluation"
  },

  services: {
    eyebrow: "Attitude · Accountability · Action",
    title: "Training built around you.",
    sub: "Exercise programs are not one-size-fits-all. A fitness journey is a marathon, not a sprint, and we're in your corner every step of the way.",
    items: [
      { title: "1:1 personal training", text: "Your trainer's #1 priority, with a plan built for your goals, whether that's losing weight, building muscle or moving better.", meta: "30 or 60 minutes" },
      { title: "Semi-private training", text: "The benefits of 1:1 training at a fraction of the cost, with no more than two other clients on the same trainer.", meta: "Up to 3:1" },
      { title: "Pilates Reformer", text: "Trainer-led Reformer classes for every level, for core strength, flexibility, posture and endurance.", meta: "Small classes" },
      { title: "Small group training", text: "Trainer-led group classes in a private space used only for training, so you can focus on yourself.", meta: "Trainer-led" }
    ],
    gallery: [
      ["img/training.jpg", "Clients training at A3 Fitness"],
      ["img/personal.jpg", "A client on the cable machine"],
      ["img/semiprivate.jpg", "Suspension training"],
      ["img/reformer.jpg", "A Pilates Reformer session"],
      ["img/smallgroup.jpg", "Small group training"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Our trainers",
    title: "Certified trainers who know you by name.",
    paragraphs: [
      "Audra is an ACSM-certified personal trainer and a certified yoga, Barre, Mat Pilates and Reformer instructor who specializes in senior, prenatal and kids' yoga. Charlie, one of A3's owners, has an exercise science degree and is NCSF-certified, a Sports Nutrition Specialist and a Precision Nutrition coach.",
      "Together with Jackie and Michelle, our team works with clients of every age, from seniors building balance and strength to clients recovering from injury, and connects you with local physical therapists and nutritionists when you need them."
    ],
    chips: ["Certified trainers", "All ages", "PT affiliate"],
    image: "img/coaching.jpg",
    alt: "A trainer coaching a client at A3 Fitness"
  },

  pricing: {
    eyebrow: "Training options",
    title: "Find the right fit.",
    sub: "Sessions come in packs of 1, 5 or 10, and every additional 5 lowers your per-session rate.",
    groups: [
      { name: "Start here", note: "New clients", rows: [["Fitness evaluation", "Complimentary"], ["Trial session", "Ask us"]] },
      { name: "Personal training", note: "With a certified trainer", rows: [["1:1 training", "30 or 60 min"], ["Semi-private training", "Up to 3 clients"], ["Session packs", "1, 5 or 10"]] },
      { name: "Classes", note: "Trainer-led", rows: [["Pilates Reformer", "Small classes"], ["Small group training", "Trainer-led"], ["Booking", "Mindbody app"]] }
    ],
    fine: "We accept Visa, MasterCard, American Express, check or cash. Ask us about current package rates."
  },

  amenities: {
    eyebrow: "The studio",
    title: "A private space just for training.",
    items: [
      "Private training studio", "Certified trainers", "1:1 & semi-private", "Pilates Reformers",
      "Small group classes", "Clean & never crowded", "All ages & levels", "Injury-aware programming",
      "Nutrition coaching", "Physical therapy affiliate", "Mindbody app booking", "Andover & Essex County"
    ]
  },

  quotes: {
    eyebrow: "5.0 on Google",
    title: "What our clients say.",
    items: [
      ["Amazing place with amazing staff! The gym is kept very clean and organized, you never have to worry about it getting loud and overcrowded.", "Olivia E."],
      ["I love the 1v1 attention I get from the personal trainers and the Pilates Reformer group classes with Audra are my favorite workout for toning!", "Leah P."],
      ["Charlie is a master on developing individual programs that strengthen areas of your body that are prone to injury or pain. Feeling stronger than ever!", "Aaron C."]
    ]
  },

  book: {
    eyebrow: "Ready to start?",
    title: "Book your free fitness evaluation.",
    sub: "Tell us a little about your goals and we'll set up a time to meet.",
    formTitle: "Book a free evaluation",
    interests: ["1:1 personal training", "Semi-private training", "Pilates Reformer", "Small group training", "Training after an injury", "Not sure yet"],
    submit: "Send"
  },

  contact: {
    address: "211 N Main St, Unit 4, Andover, MA 01810",
    phone: "(978) 377-1345",
    email: "charlieross@a3fitnessandover.com",
    hours: ["Mon–Thu 6:30am–8pm", "Fri 6:30am–6pm · Sat 6:30am–1pm", "Closed Sunday"]
  },

  chat: {
    tip: "Hi! Ask me anything about A3: training, Pilates, pricing…",
    greeting: "Hi! I'm the A3 Fitness assistant. Ask me about personal training, semi-private training, Pilates Reformer, our trainers, or how to get started.",
    suggestions: ["How much is personal training?", "Do you do Pilates Reformer?", "I'm recovering from an injury", "How do I get started?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Charlie get back to you directly.",
    done: "Got it, {first}! I've passed this to Charlie, and you'll have an email from us in a minute. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Pricing", weight: 2, keys: ["how much", "price", "cost", "rate", "package", "per session", "afford", "pay"],
        a: "Sessions come in packs of 1, 5 or 10, and every additional 5 lowers your per-session rate. Semi-private training gives you the benefits of 1:1 at a fraction of the cost.\n\nThe best first step is a complimentary fitness evaluation, and I'll have Charlie send you current rates. What's your name?",
        capture: true },
      { topic: "Getting started", weight: 2, keys: ["get started", "start", "new client", "first time", "evaluation", "consult", "trial", "sign up", "join", "book"],
        a: "New clients start with a complimentary fitness evaluation: you meet a trainer, talk through your goals, and find the training option that fits. Let's set yours up. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 2, keys: ["personal train", "1:1", "1 on 1", "one on one", "private session", "trainer"],
        a: "With 1:1 personal training you're your trainer's #1 priority. Together you'll build a plan for your goals, whether that's losing weight, building muscle or improving mobility, with the right mix of cardio and strength. Sessions are 30 or 60 minutes." },
      { topic: "Semi-private", weight: 2, keys: ["semi", "small group", "partner", "friend", "group training", "cheaper"],
        a: "Semi-private training puts you with no more than two other clients on the same trainer, so you still get a plan built for you at a fraction of the cost of 1:1, and two people cheering you on." },
      { topic: "Pilates", weight: 2, keys: ["pilates", "reformer", "barre", "yoga", "core strength", "flexib"],
        a: "Our trainer-led Pilates Reformer classes work for every level and build core strength, flexibility, posture and endurance. Audra is a certified Barre, Mat Pilates and Reformer instructor, and her Reformer classes are a client favorite." },
      { topic: "Injury & seniors", weight: 2, keys: ["injur", "surgery", "back pain", "shoulder", "knee", "rehab", "physical therap", "senior", "older", "balance", "arthritis", "recover"],
        a: "That's a lot of what we do. Our trainers build programs that strengthen areas prone to injury or pain, work with seniors on balance and functional strength, and can connect you with our physical therapy affiliate. I'll have Charlie reach out to talk through it. What's your name?",
        capture: true },
      { topic: "Trainers", weight: 3, keys: ["who", "trainers", "audra", "charlie", "jackie", "michelle", "certif", "qualif", "experience"],
        a: "Our team includes Audra (ACSM-certified trainer and certified yoga, Barre and Pilates Reformer instructor), Charlie (one of the owners, NCSF-certified with an exercise science degree and nutrition certifications), Jackie and Michelle." },
      { topic: "Nutrition", weight: 2, keys: ["nutrition", "diet", "meal", "weight loss", "lose weight"],
        a: "Charlie is a Sports Nutrition Specialist and Precision Nutrition coach, and we can connect you with local nutritionists, so your training and eating work together." },
      { topic: "Booking classes", weight: 2, keys: ["schedule", "class", "mindbody", "register", "cancel"],
        a: "Members book classes and sessions in the Mindbody app. Classes have limited spots, so register at least an hour ahead; the night before is best." },
      { topic: "Membership", weight: 2, keys: ["membership", "gym membership", "open gym", "drop in", "day pass", "work out on my own"],
        a: "We're a private studio used only for personal training and trainer-led classes, so instead of an open-gym membership you train with a certified trainer: 1:1, semi-private (up to 3 clients), or in Pilates Reformer and small group classes. A free fitness evaluation is the best way to find your fit." },
      { topic: "Hours", keys: ["hour", "open", "close", "early", "morning", "evening", "saturday", "sunday"],
        a: "We're open Monday–Thursday 6:30am–8pm, Friday 6:30am–6pm and Saturday 6:30am–1pm. We're closed Sunday." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "andover", "main st"],
        a: "We're at 211 N Main St, Unit 4, in Andover, serving Andover and Essex County. Call us at (978) 377-1345." }
    ]
  },

  bts: {
    sampleTopic: "Getting started",
    recentLeads: [["Karen Walsh", "Website chat · Pilates Reformer", "Booked"], ["Tom Becker", "Website form · Training after an injury", "Evaluation set"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in A3 Fitness! {asked}\n\nThe best way to start is a complimentary fitness evaluation: we'll talk through your goals and find the training option that fits you, whether that's 1:1, semi-private or Pilates Reformer.\n\nTalk soon,\nCharlie\nA3 Fitness\n(978) 377-1345"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's what our clients say about training at A3.”"],
      ["Day 3", "“Your fitness evaluation is free, and takes the guesswork out. Want to pick a time?”"],
      ["Day 7", "“Semi-private training gets you a custom plan at a fraction of the cost of 1:1. Want to try it?”"]
    ],
    report: [["24", "new enquiries"], ["13", "booked an evaluation"], ["7", "new clients"], ["68%", "of enquiries answered after hours"]],
    cta: {
      title: "Want this running at A3?",
      text: "Right now, there are no prices anywhere on a3fitnessandover.com, and new clients have to email or message you before they can book their first session. Switchboard answers every question in seconds, day or night, books the free evaluation, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
