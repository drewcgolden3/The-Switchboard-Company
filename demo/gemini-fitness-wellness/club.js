/* Gemini Fitness & Wellness, 11 E. Main St., Granville, NY 12832.
   Small family-run fitness center. Phone 518-642-2550. No public email
   address: the site's "Click Here to Send an Email" links to its contact
   form. Facts come from geminifitnesswellness.com (home, About, Services,
   Member Benefits, Rates, contact) and the club's own rate flyers (JPG
   images on the Rates and service pages: membership 2025-2026, family
   plans, personal training), checked 2026-12-11. Personal trainers named on
   the About page: Schuyler Schieffelin (Managing General Partner), Lindsay
   B. Schieffelin (Partner), Lindsay Schieffelin Sr. Photos and logo are the
   club's own uploads. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "gemini-fitness-wellness",
  name: "Gemini Fitness & Wellness",
  shortName: "Gemini",
  monogram: "GFW",
  logo: "img/logo.jpg",
  logoName: true,
  contactPerson: "Schuyler and the Gemini team",
  website: "geminifitnesswellness.com",

  colors: {
    ink: "#13213f",
    "ink-2": "#445069",
    "ink-3": "#8590a3",
    paper: "#f8f8f5",
    soft: "#eceef2",
    line: "#dcdfe6",
    accent: "#1b3871",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Poppins", body: "Inter", headingWeight: 700, headingTrack: "-0.02em" },

  nav: [["Training", "#services"], ["Memberships", "#pricing"], ["The gym", "#amenities"], ["Team", "#about"]],

  hero: {
    eyebrow: "Granville, NY · A family-run gym where we know your name",
    title: "Get it back.",
    sub: "A small, clean, friendly fitness center in Granville with Nationally Certified Personal Trainers on the floor every day. Beginners, seniors and everyone in between are welcome.",
    image: "img/hero.jpg",
    alt: "The strength floor at Gemini Fitness & Wellness",
    position: "50% 50%",
    cta: "Book a tour",
    secondary: ["See memberships", "#pricing"],
    meta: "11 E. Main St., Granville · 518-642-2550"
  },

  offer: {
    label: "Try it first",
    title: "Three 30-minute training sessions for $75.",
    sub: "A one-time trial package with a Nationally Certified Personal Trainer. Or start with a $13 day pass, or a free 10-minute sample stretch.",
    cta: "Ask about a trial"
  },

  services: {
    eyebrow: "What we do",
    title: "Help for wherever you're starting.",
    sub: "Personal training, small groups, senior fitness and hands-on stretching, from people who have worked with every kind of physical and health challenge.",
    items: [
      { title: "Personal training", text: "One-on-one sessions built around your goals, health history and any physical or health challenges. Strength, cardio, balance, agility and sports-specific work.", meta: "3 sessions / $75 to start" },
      { title: "Small group training", text: "Fun, interactive and more affordable than one-on-one, with rates based on the number of regular members in the group.", meta: "Ask for group rates" },
      { title: "Senior fitness", text: "Strength, balance, fall prevention, posture and footwork for seniors and anyone new to a fitness center.", meta: "Our specialty" },
      { title: "Advanced Flexibility", text: "A trainer stretches you, 30 minutes for upper or lower body or 60 minutes for the full body. Free 10-minute sample stretches.", meta: "Free sample" }
    ],
    gallery: [
      ["img/floor.jpg", "The strength floor at Gemini Fitness"],
      ["img/cardio.jpg", "Cardio decks facing the strength areas"],
      ["img/lower.jpg", "The lower body circuit room"],
      ["img/pt.jpg", "The personal training area"],
      ["img/restore.jpg", "A restoration zone with a massage chair"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Meet the team",
    title: "A family business. We know every member by name.",
    paragraphs: [
      "Managing General Partner Schuyler Schieffelin is a Nationally Certified Personal Trainer and Deep Muscle Relief Specialist, with a degree in Human Services from Lynn University and years of study in physical therapy protocols and techniques.",
      "His brother Lindsay B. Schieffelin, also a Nationally Certified Personal Trainer and partner, and their father Lindsay Schieffelin Sr., a Nationally Certified Personal Trainer and Certified Brain Health Trainer, round out the team. Together they have over 40 years of combined experience."
    ],
    chips: ["Nationally Certified trainers", "Deep Muscle Relief", "Seniors welcome", "No judgement zone"],
    image: "img/pt.jpg",
    alt: "The personal training area at Gemini Fitness"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Simple rates. No chain pricing.",
    sub: "Taxes included. Cash saves about 5%. Full details are on the club's rate sheets.",
    groups: [
      { name: "Month to month", note: "No contract · taxes included", rows: [["Under 65", "$55"], ["65 & over", "$47"], ["Military, veterans, police & EMS", "$47"], ["Day pass", "$13"], ["One week", "$17"]] },
      { name: "EFT plans", note: "Saves about 20% over month to month", rows: [["12-month contract, under 65", "$45/mo"], ["12-month contract, 65 & over", "$39/mo"], ["6-month contract, under 65", "$47/mo"], ["6-month contract, 65 & over", "$41/mo"]] },
      { name: "Students & families", note: "Family members must live at one address", rows: [["High school", "$31"], ["College / grad (18-24)", "$37"], ["Family, 1st + 2nd person, under 65", "$93/mo"], ["Family maximum", "$109/mo"]] }
    ],
    fine: "Prices are month to month unless noted, include taxes and are subject to change. Paid-in-full 3, 6 and 12 month options are also available. Anyone 15 or older may work out independently; ages 13-14 must be accompanied by a responsible adult in the fitness center."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Three strength areas, two cardio decks, four restoration zones.",
    items: [
      "Squat rack", "Color-coded upper body circuit", "Color-coded lower body circuit", "Selectorized lower body machines",
      "Dumbbell racks", "Dual-cable machines", "Stability balls & Bosus", "Matrix and Precor treadmills",
      "Ellipticals & Nu-Step", "Private stretching room", "Chair massage", "Precor Stretching Machine"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll set up a tour, a trial session or your first visit.",
    formTitle: "Book a tour",
    interests: ["A tour", "Membership questions", "Personal training trial", "Small group training", "Senior fitness", "Advanced Flexibility", "Family plan"],
    submit: "Send"
  },

  contact: {
    address: "11 E. Main St., Granville, NY 12832",
    phone: "518-642-2550",
    email: "",
    hours: ["Mon-Fri 5am-1pm & 4-7pm", "Saturday 8am-1pm", "Closed Sunday"]
  },

  chat: {
    tip: "Hi! Ask me about memberships, training, or book a tour…",
    greeting: "Hi! I'm the Gemini Fitness & Wellness assistant. Ask me about memberships, personal training, hours, or I can set up a tour or a trial for you.",
    suggestions: ["How much is a membership?", "Can I book a tour?", "I'm new to the gym", "How much is personal training?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Schuyler or the team get back to you directly.",
    done: "Got it, {first}! I've passed this to Schuyler and the team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "member", "join", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "contract"],
        a: "Month to month, taxes included:\n• Under 65: $55\n• 65 and over: $47 (also the rate for military, veterans, police and EMS)\n• High school $31, college/grad school $37\n\nEFT plans save about 20%: $45/mo under 65 or $39/mo 65 and over on a 12-month contract. Cash saves about 5%.\n\nWant a tour before you decide? I can set one up.",
        follow: "Can I book a tour?" },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit", "come in", "orientation"],
        a: "We'd love to show you around! You also get a free orientation on all the equipment when you join. Tell us when works and we'll set up a tour. What's your name?",
        capture: true },
      { topic: "Trial session", weight: 3, keys: ["trial", "try it", "try out", "free sample", "sample stretch", "first session", "get started", "new package"],
        a: "A few easy ways to try us:\n• A one-time 3-session, 30-minute personal training package for $75\n• A $13 day pass or $17 one-week pass\n• A free 10-minute sample stretch\n\nI'll have the team set one up. What's your name?",
        capture: true },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "daily", "weekly pass", "one week", "guest"],
        a: "A day pass is $13 and a one-week pass is $17, taxes included. Want to see the gym first? I can set up a tour.",
        follow: "Can I book a tour?" },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "private session", "sessions", "training rates", "training prices"],
        a: "One-on-one sessions with a Nationally Certified Personal Trainer, built around your goals and health history. To start, a one-time 3-session, 30-minute package is $75. After that, 30-minute sessions run $29 each in a 6-pack ($174) or $26 each in a 12-pack ($312). 60-minute sessions are $41 each in a 6-pack ($246).\n\nI can have the team reach out to plan yours. What's your name?",
        capture: true },
      { topic: "Small group training", weight: 3, keys: ["small group", "group training", "group rate", "friends train", "train with"],
        a: "Small group training is fun, interactive and more affordable than one-on-one. Rates depend on the number of regular members in the group.\n\nI'll have the team follow up with rates and options. What's your name?",
        capture: true },
      { topic: "Beginners and seniors", weight: 3, keys: ["beginner", "new to", "i'm new", "im new", "new here", "nervous", "scared", "out of shape", "anxious", "never been", "first time", "haven't been", "senior", "older", "over 65", "elderly", "intimidat", "judg", "fall prevention", "balance"],
        a: "You'll fit right in. Gemini specializes in beginners, seniors and people who haven't been to a gym in years, with Nationally Certified Personal Trainers walking the floor and helping members every day. It's a no-judgement, high-encouragement zone.\n\nWant a tour or a free orientation? What's your name?",
        capture: true },
      { topic: "Physical and health challenges", weight: 3, keys: ["injury", "injured", "back pain", "low back", "knee", "shoulder", "arthritis", "diabetes", "blood pressure", "stroke", "heart", "osteoporosis", "pain", "physical challenge", "health challenge", "rehab"],
        a: "Yes. The trainers have experience with low back, shoulders, hips, knees, ankles, spine issues and injuries, plus health challenges like high blood pressure, diabetes, arthritis, osteoporosis and recovery after a stroke or heart attack.\n\nI'll have Schuyler or the team reach out to talk through your situation. What's your name?",
        capture: true },
      { topic: "Advanced Flexibility", weight: 3, keys: ["stretch", "flexib", "tight muscle", "deep muscle", "massage", "sore", "muscle relief"],
        a: "In Advanced Flexibility a trainer stretches you: 30 minutes for upper or lower body, or 60 minutes for the full body. They also offer free 10-minute sample stretches.\n\nWant to book a sample? What's your name?",
        capture: true },
      { topic: "Family and student discounts", weight: 3, keys: ["family", "spouse", "wife", "husband", "partner", "couple", "student", "college", "high school", "military", "veteran", "police", "emt", "paramedic", "discount"],
        a: "Family plans start at $55 for the first person and $38 for the second (under 65), and max out at $109 a month for the whole family. All must live at one address. Students pay $31 (high school) or $37 (college/grad school, ages 18-24). Military, veterans, police and EMS get the 65-and-over rate.\n\nWant to come in and set it up? I can book a tour." ,
        follow: "Can I book a tour?" },
      { topic: "Age requirements", weight: 3, keys: ["age limit", "minimum age", "my son", "my daughter", "teen", "kid", "youth", "child", "how old", "under 18", "under 14"],
        a: "Anyone 15 or older can work out independently. Ages 13-14 must be accompanied by a responsible adult in the fitness center, and nobody under 14 may be in the fitness center on their own. Applicants under 18 need parental approval. Youth personal training is also available.",
        follow: "How much is personal training?" },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closed", "sunday", "saturday", "what time", "early morning"],
        a: "Monday to Friday 5am to 1pm and 4 to 7pm, Saturday 8am to 1pm, and closed Sunday." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "main st", "granville", "parking"],
        a: "We're at 11 E. Main St. in Granville, NY 12832. Call us at 518-642-2550." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Linda Carver", "Website chat · Senior fitness tour", "Joined"], ["Tom Reyes", "Website chat · Personal training trial", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Gemini Fitness & Wellness! {asked}\n\nWe're at 11 E. Main St. in Granville, open Monday to Friday 5am to 1pm and 4 to 7pm, and Saturday 8am to 1pm. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nGemini Fitness & Wellness\n518-642-2550"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's how to get started with us.”"],
      ["Day 3", "“Want a look around first? We'll set up a tour whenever works for you.”"],
      ["Day 7", "“Our 3-session trial is $75. Want us to save you a time?”"]
    ],
    report: [["30", "new enquiries"], ["13", "toured or tried a session"], ["8", "new members"], ["$440", "in new dues every month (8 members at $55)"]],
    cta: {
      title: "Want this running at Gemini?",
      text: "Right now, prices live on flyer images: the Member Benefits page says “Please see our rate sheets for details.”, and the Personal Training page says “See the Personal Training flyer for rates and more information.” The contact form asks a visitor to type a verification code before sending. Switchboard answers every question in seconds, day or night, captures every tour and trial request, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
