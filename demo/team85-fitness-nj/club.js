/* Team85 Fitness & Wellness, 8500 K. Johnson Blvd, Bordentown NJ 08505.
   (The lead sheet says Fieldsboro; the club's own site shows Bordentown everywhere.)
   Facts come from team85fitnessandwellness.com, checked 2026-12-17: home, /about,
   /fitness, /group-classes, /kids-family, /team-kids-center, /aquatics, /swim-lessons,
   /birthday-parties, /training, /contact-us. Phone (609) 298-8585,
   info@team85fitnessandwellness.com. Founder Kevin Johnson (former NFL wide receiver).
   Membership pricing is not on the site (the "See Pricing" button goes to the member
   portal, team85.clubautomation.com), so no prices here. Classes are registered in
   that same portal. Contact form asks what you're inquiring about, contract, type.
   Photo and logo are the club's own. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "team85-fitness-nj",
  name: "Team85 Fitness & Wellness",
  shortName: "Team85",
  monogram: "T85",
  logo: "img/logo.png",
  contactPerson: "Team85",
  website: "team85fitnessandwellness.com",

  colors: {
    ink: "#07245f",
    "ink-2": "#44547f",
    "ink-3": "#8892ad",
    paper: "#f7f8fb",
    soft: "#eaedf5",
    line: "#dce1ec",
    accent: "#d85d14",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Poppins", headingWeight: 800, headingTrack: "-0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Bordentown, NJ · Fitness, aquatics, field house and kids programs",
    title: "One campus for the whole family.",
    sub: "Fitness center, 100+ weekly group classes, an indoor pool, a field house and childcare, all under one roof.",
    image: "img/hero.jpg",
    alt: "Members pushing sleds on the turf at Team85 Fitness & Wellness",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "8500 K. Johnson Blvd, Bordentown · (609) 298-8585"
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
    formTitle: "Plan your first visit"
  },

  book: {
    eyebrow: "Plan your first visit",
    title: "Come see the campus.",
    sub: "Tell us what you're curious about and the Team85 team will be in touch.",
    formTitle: "Plan your first visit",
    interests: ["A membership", "Group classes", "Personal or small group training", "Swim lessons or aquatics", "Childcare (Team Kids Center)", "Birthday party", "Field house or rentals", "Just keeping in touch"],
    submit: "Request my visit"
  },

  contact: {
    address: "8500 K. Johnson Blvd, Bordentown, NJ 08505",
    phone: "(609) 298-8585",
    email: "info@team85fitnessandwellness.com",
    hours: ["Health club Mon–Fri 5am–midnight", "Health club Sat–Sun 6am–9pm", "Field house Mon–Fri 6am–10pm, Sat–Sun 8am–9pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Team85: classes, swim, childcare, parties…",
    greeting: "Hi! I'm the Team85 Fitness & Wellness assistant. Ask me about group classes, swim lessons, childcare, birthday parties, or planning a visit.",
    suggestions: ["What are your hours?", "Do you have childcare?", "How do swim lessons work?", "Can I book a birthday party?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Team85 team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Team85 team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Hours", weight: 3, keys: ["hours", "open", "close", "closing", "what time", "early", "late", "midnight", "weekend", "sunday", "saturday"],
        a: "The health club is open Mon–Fri 5am–midnight and Sat–Sun 6am–9pm. The field house is open Mon–Fri 6am–10pm and Sat–Sun 8am–9pm." },
      { topic: "Childcare", weight: 3, keys: ["childcare", "child care", "babysit", "daycare", "team kids", "kids center", "watch my kids", "watch my child", "drop off"],
        a: "The Team Kids Center on the first floor gives members up to 2 hours of free childcare while they work out. It takes children from 9 weeks to 12 years old. It's a perk for members only. Team Kids hours are Mon–Fri 8am–12pm and 3pm–8pm, Sat 8am–2pm and Sun 8am–12pm, and holiday hours vary." },
      { topic: "Swim lessons", weight: 3, keys: ["swim lesson", "swim lessons", "learn to swim", "swimming lesson", "private swim", "parent child", "toddler swim", "swim class"],
        a: "We offer parent–child classes (4–24 months), toddler, preschool and Pre-K classes, Levels 1–3 for ages 6 and up, plus private and semi-private lessons, and adult private lessons. Every instructor is CPR/First Aid certified and background-checked. To register, call (609) 298-8585 ext. 212 or email aquatics@team85fitnessandwellness.com.",
        capture: true },
      { topic: "Pool & aquatics", weight: 2, keys: ["pool", "lap swim", "lap pool", "lanes", "aqua", "aquatics", "splash", "swim team", "water"],
        a: "The indoor aquatics center has a 5-lane lap pool open year-round and a splash pool with water features that's open seasonally. We also run two low-impact aqua fitness classes, Aqua Logix and Aqua Cardio Strength, and rent lanes to schools, teams and organizations. For the swim team, call (609) 298-8585 ext. 212." },
      { topic: "Birthday parties", weight: 3, keys: ["birthday", "party", "parties", "celebrate", "nerf", "splash party", "bounce"],
        a: "We host Ultimate Sports, Splash, Basketball and Zumba Dance parties, plus the Ultimate Battle Zone Nerf party and the Epic Bounce Bash. Our event coordinator handles the planning. I'll pass your details along so they can reach out. What's your name?",
        capture: true },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "group fitness", "yoga", "pilates", "zumba", "cycle", "spin", "barre", "kickboxing", "hiit", "trx", "les mills", "bodypump", "schedule"],
        a: "There are over 100 group classes each week: aqua fitness, barre, cardio & sculpt, cycle, HIIT & bootcamp, Jersey Jumps, kickboxing, Les Mills, yoga and mind-body, Pilates, Run the Rack, step, TRX and Zumba. You register for classes through our member portal at team85.clubautomation.com." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "small group", "coach", "sports performance", "tlp"],
        a: "We offer personal training, small group training, and TLP (Train Like the Pros) sports performance training for youth athletes. Pricing isn't posted, so I'll have the team reach out about options. What's your name?",
        capture: true },
      { topic: "Membership", weight: 2, keys: ["membership", "join", "member", "sign up", "signup", "how much", "price", "cost", "rates", "monthly", "month to month", "contract"],
        a: "Memberships come as Individual, Senior (age 62+) and Family, and every membership includes the fitness center, pool, field house and amenities. I don't have current rates to quote, so I'll have the team send you pricing. What's your name?",
        capture: true },
      { topic: "Field house & rentals", weight: 3, keys: ["field house", "fieldhouse", "turf", "basketball", "pickleball", "volleyball", "rental", "rent", "batting cage", "court", "league", "leagues"],
        a: "The climate-controlled field house has full-sized turf fields, batting cages, strength training space and full-sized basketball courts, with indoor courts for pickleball and volleyball too. Hourly rentals are available for practices, games and events, and we run leagues. I can have the team follow up with availability. What's your name?",
        capture: true },
      { topic: "Summer camp", weight: 3, keys: ["summer camp", "camp", "campers", "counselor"],
        a: "Team85 Summer Camp uses our temperature-controlled field house, with counselors running activities all day to keep kids active and engaged. I'll have the team send you the details. What's your name?",
        capture: true },
      { topic: "Amenities", weight: 2, keys: ["sauna", "cafe", "café", "locker", "amenities", "recovery", "lounge"],
        a: "There are men's and women's locker room saunas, lounge areas and an on-site café for post-workout food. Your membership also covers the fitness center, pool and field house." },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "direction", "bordentown", "find you", "parking"],
        a: "We're at 8500 K. Johnson Blvd, Bordentown, NJ 08505. Call us at (609) 298-8585." }
    ]
  },

  bts: {
    sampleTopic: "A membership",
    recentLeads: [["Dana Whitfield", "Website form · A membership", "Booked"], ["Marcus Lowell", "Website chat · Birthday party", "Booked"], ["Priya Raman", "Website chat · Swim lessons", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Team85 Fitness & Wellness! {asked}\n\nWe're at 8500 K. Johnson Blvd in Bordentown. Reply with a day and time that works and we'll show you around the campus.\n\nSee you soon,\nTeam85 Fitness & Wellness\n(609) 298-8585"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's what's included in a Team85 membership.”"],
      ["Day 3", "“Want to see the campus first, {first}? Pick a time to stop in.”"],
      ["Day 7", "“Still thinking it over? Ask us anything about classes, swim or childcare.”"]
    ],
    report: [["52", "new enquiries"], ["21", "toured or booked a party or lessons"], ["12", "new members"], ["9", "swim and party bookings"]],
    cta: {
      title: "Want this running at Team85?",
      text: "Switchboard answers every question in seconds, captures every lead, and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
