/* Legacy Training Center LLC, 749 Saybrook Road #116B, Middletown CT 06457.
   24/7 gym with bootcamp group sessions, semi-private and personal training.
   Owners (about page): Katie Sanzari (Owner/Manager), Trey "Tré" Brown
   (Owner/Head Trainer), Shaun Boughton (Owner). Phone (860) 894-6097,
   Legacytrainingcenterllc@gmail.com, Instagram @legacytrainingct.
   Facts come from legacytrainingct.com (Wix): /, /services, /plans-pricing-1,
   /about, the "Large Group Sessions Schedule" image on /services, and the
   Google Business Profile (5.0, 48 reviews, "Open 24 hours", suite #116B),
   checked 2026-12-06. Joining runs through GymMaster
   (legacytrainingct.gymmasteronline.com). Personal/semi-private training
   prices are not published ("Please email us for pricing").
   Pitch angles: training pricing and tours both go to email only; the home
   page "Join Now" button opens the GymMaster "Member Log In" screen.
   Photos are frames from the club's own promo video on the home page
   (storefront signage and neon logo confirm the location). Logo from the
   site. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "legacy-training-ct",
  name: "Legacy Training Center",
  shortName: "Legacy",
  monogram: "LTC",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "Katie and Tré",
  contactPlural: true,
  website: "legacytrainingct.com",

  colors: {
    ink: "#1f2129",
    "ink-2": "#4a4d58",
    "ink-3": "#8a8d96",
    paper: "#f7f6f3",
    soft: "#eeece7",
    line: "#dfdcd5",
    accent: "#f38b45",
    "accent-ink": "#1f2129"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 800, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Bootcamp", "#schedule"], ["Pricing", "#pricing"], ["Team", "#about"]],

  hero: {
    eyebrow: "Middletown, CT · Open 24/7 · 5.0 on Google",
    title: "Train on your terms. Any hour.",
    sub: "Middletown's 24/7 gym, with coached bootcamp sessions, semi-private and personal training, and a community that shows up for each other.",
    image: "img/hero.jpg",
    alt: "A coached bootcamp session at Legacy Training Center",
    position: "50% 45%",
    cta: "Book a tour",
    secondary: ["See pricing", "#pricing"],
    meta: "749 Saybrook Road, Middletown · (860) 894-6097"
  },

  offer: {
    label: "Try it first",
    title: "Day passes are $15.",
    sub: "Full 24/7 access for the day, no signup fee. Come lift, take a look around, and see if Legacy fits.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Legacy Training Center",
    title: "More than a place to work out.",
    sub: "A state-of-the-art facility with experienced, certified trainers, kept safe, clean and friendly, and open around the clock.",
    items: [
      { title: "24/7 gym", text: "Free weights, racks, machines and cardio, open 24 hours a day, 7 days a week, so you can train whenever it fits your life.", meta: "From $35.99 / 4 weeks" },
      { title: "Group training", text: "Trainer-led bootcamp sessions through the week, plus Glute Camp on Thursdays. A shared, sweaty, effective workout.", meta: "Unlimited with Platinum" },
      { title: "Semi-private training", text: "Sessions for 2–3 people with a certified trainer. Expertise, guidance and support, and more accountability together.", meta: "Email for pricing" },
      { title: "Personal training", text: "Personalized programs built around your goals, whether that's losing, strengthening or maintaining.", meta: "By consultation" }
    ],
    gallery: [
      ["img/floor.jpg", "Dumbbell racks and the strength floor at Legacy"],
      ["img/bootcamp.jpg", "Members in a bootcamp session"],
      ["img/neon.jpg", "The Legacy Training Center neon sign"],
      ["img/machines.jpg", "Strength machines on the gym floor"],
      ["img/community.jpg", "The Legacy community after a group session"]
    ]
  },

  schedule: {
    eyebrow: "Large group sessions",
    title: "Bootcamp, six days a week.",
    sub: "Trainer-led group sessions from early morning to after work. Unlimited group sessions come with the Platinum Membership.",
    dayNote: "Unlimited group sessions are included with the Platinum Membership.",
    days: [
      { day: "Monday", classes: [["6:30am", "Bootcamp", ""], ["8:00am", "Bootcamp", ""], ["5:30pm", "Bootcamp", ""]] },
      { day: "Tuesday", classes: [["7:00am", "Bootcamp", ""], ["12:00pm", "Bootcamp", ""]] },
      { day: "Wednesday", classes: [["6:30am", "Bootcamp", ""], ["8:00am", "Bootcamp", ""], ["5:30pm", "Bootcamp", ""]] },
      { day: "Thursday", classes: [["7:00am", "Bootcamp", ""], ["12:00pm", "Glute Camp", ""]] },
      { day: "Friday", classes: [["7:00am", "Bootcamp", ""]] },
      { day: "Saturday", classes: [["8:30am", "Bootcamp", ""]] }
    ]
  },

  about: {
    eyebrow: "Meet the team",
    title: "Built by people who live it.",
    paragraphs: [
      "Owner and manager Katie Sanzari is a certified personal trainer, group fitness instructor and prenatal/postpartum specialist, a mom of three who has run 4 full marathons and 26 half marathons.",
      "Owner and head trainer Tré Brown (\"Tré The Trainer\") is a certified personal trainer, nutrition and health coach and Pro Natural Bodybuilder. Co-owner Shaun Boughton is set on building a community known for its camaraderie and shared commitment to excellence."
    ],
    chips: ["Certified trainers", "Prenatal & postpartum", "Nutrition coaching"],
    image: "img/coaching.jpg",
    alt: "A Legacy trainer leading a session"
  },

  pricing: {
    eyebrow: "Plans & pricing",
    title: "Two memberships. Open 24/7.",
    sub: "Billed every 4 weeks. Both include round-the-clock access.",
    groups: [
      { name: "Standard", note: "$45 signup fee · 1-year minimum term", rows: [["Every 4 weeks", "$35.99"], ["24/7 access", "Included"]] },
      { name: "Platinum", note: "$45 signup fee · 1-year minimum term", rows: [["Every 4 weeks", "$99.99"], ["24/7 access", "Included"], ["Unlimited group sessions", "Included"], ["Nutrition guidance", "Included"]] },
      { name: "Passes & savings", note: "In-person signup for family plan and discounts", rows: [["Day pass (no signup fee)", "$15"], ["Family plan", "2 memberships / $180"], ["Students", "20% off"], ["First responders & military", "20% off"]] }
    ],
    fine: "Day passes must be used on the day of purchase. Student, first responder and military discounts apply to any membership and need in-person signup with a valid ID. Personal and semi-private training are priced on consultation."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything under one roof.",
    items: [
      "Open 24/7", "Free weights", "Dumbbells", "Strength machines", "Cardio", "Bootcamp sessions",
      "Glute Camp", "Semi-private training", "Personal training", "Nutrition guidance", "Day passes", "Student & military discounts"
    ]
  },

  quotes: {
    eyebrow: "5.0 on Google · 48 reviews",
    title: "What members say.",
    items: [
      ["The gym is always clean and has a lot of equipment options. Katie and Trey have built and maintained an environment where if you put in the effort you can definitely better yourself.", "Gary T."],
      ["Very clean, modern and the vibe is awesome. It's 24 hours and I feel safe to go at any time.", "Andrea O."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll set up a tour, a consultation or your first visit.",
    formTitle: "Book a tour",
    interests: ["A tour", "Standard membership", "Platinum membership", "Day pass", "Bootcamp", "Personal training", "Semi-private training", "Family plan"],
    submit: "Send"
  },

  contact: {
    address: "749 Saybrook Road #116B, Middletown, CT 06457",
    phone: "(860) 894-6097",
    email: "Legacytrainingcenterllc@gmail.com",
    hours: ["Open 24/7", "Instagram: @legacytrainingct"]
  },

  chat: {
    tip: "Hi! Ask me anything about Legacy: prices, bootcamp, training…",
    greeting: "Hi! I'm the Legacy Training Center assistant. Ask me about memberships, day passes, bootcamp times, personal training or booking a tour.",
    suggestions: ["How much is a membership?", "When is bootcamp?", "How much is personal training?", "Can I get a day pass?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Katie or Tré get back to you directly.",
    done: "Got it, {first}! I've passed this to Katie and Tré, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "contract"],
        a: "There are two memberships, both billed every 4 weeks with 24/7 access:\n• Standard: $35.99\n• Platinum: $99.99, adding unlimited group sessions and nutrition guidance\n\nEach has a $45 signup fee and a 1-year minimum term. Want to try it first? A day pass is $15.",
        follow: "Can I get a day pass?" },
      { topic: "Platinum membership", weight: 3, keys: ["platinum", "unlimited class", "unlimited group", "classes included"],
        a: "Platinum is $99.99 every 4 weeks: 24/7 access plus unlimited group sessions and nutrition guidance. There's a $45 signup fee and a 1-year minimum term." },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "visiting", "guest", "try it"],
        a: "A day pass is $15 with 24/7 access and no signup fee. It has to be used on the day you buy it." },
      { topic: "Bootcamp schedule", weight: 3, keys: ["bootcamp", "boot camp", "group session", "group class", "classes", "class schedule", "glute camp", "schedule"],
        a: "Bootcamp runs six days a week:\n• Mon & Wed: 6:30am, 8:00am, 5:30pm\n• Tue: 7:00am, 12:00pm\n• Thu: 7:00am, plus Glute Camp at 12:00pm\n• Fri: 7:00am\n• Sat: 8:30am\n\nUnlimited group sessions come with the Platinum Membership." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "consultation", "semi-private", "semi private", "small group"],
        a: "We offer one-on-one personal training and semi-private sessions for 2–3 people, with certified trainers and a program built around your goals. Pricing is set at a consultation.\n\nI'll have Katie or Tré reach out to set one up. What's your name?",
        capture: true },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around"],
        a: "We'd love to show you around! Tell us when works and we'll set up a tour. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "late night", "early morning", "what time"],
        a: "We're open 24/7, every day. Train whenever it fits your schedule." },
      { topic: "Discounts", weight: 3, keys: ["student", "discount", "military", "veteran", "first responder", "police", "firefighter", "nurse", "deal"],
        a: "Students, first responders and military get 20% off any membership. Sign up in person with a valid ID." },
      { topic: "Family plan", weight: 3, keys: ["family", "spouse", "wife", "husband", "partner", "couple", "two memberships"],
        a: "Our family plan is 2 memberships for $180. Family plans are set up in person at the gym." },
      { topic: "Nutrition", weight: 3, keys: ["nutrition", "diet", "meal plan", "macros", "weight loss", "lose weight"],
        a: "Nutrition guidance is included with the Platinum Membership ($99.99 every 4 weeks), and head trainer Tré is a certified nutrition and health coach." },
      { topic: "Prenatal & postpartum", weight: 3, keys: ["prenatal", "postpartum", "pregnant", "pregnancy", "after baby", "new mom"],
        a: "Yes. Owner Katie Sanzari is a certified personal trainer and prenatal/postpartum specialist.\n\nI'll have Katie reach out about a consultation. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "saybrook", "middletown"],
        a: "We're at 749 Saybrook Road #116B in Middletown, CT 06457. Call us at (860) 894-6097." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Melissa Grant", "Website chat · Platinum membership", "Joined"], ["Jordan Pierce", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Legacy Training Center! {asked}\n\nWe're open 24/7, memberships start at $35.99 every 4 weeks, and a day pass is $15 if you'd like to try us first. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nLegacy Training Center\n(860) 894-6097"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's bootcamp schedule.”"],
      ["Day 3", "“Want a look around first? We'll set up a tour whenever works for you.”"],
      ["Day 7", "“Open 24/7 from $35.99 every 4 weeks. Want us to get you set up?”"]
    ],
    report: [["36", "new enquiries"], ["15", "toured or bought a day pass"], ["9", "new members"], ["$516", "in new dues every 4 weeks (6 Standard, 3 Platinum)"]],
    cta: {
      title: "Want this running at Legacy?",
      text: "Right now, someone asking about training reads “Please email us for pricing and to setup a consultation!”, and the home page's “Join Now” button opens the GymMaster “Member Log In” screen. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
