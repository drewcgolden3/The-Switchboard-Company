/* Westerly Fitness, 231 High Street, Westerly RI 02891. Independent 18+ gym,
   open since 2012. 401-315-0115, contact@westerlyfitness.com.
   Facts come from westerlyfitness.com (Mailchimp website builder): /,
   /passholder, /family, /shorttermpass, /coaching, /classes, /movingsilver,
   /accesspolicies, checked 2026-12-05. The class schedule is two images on
   the site: the Group Fitness Schedule on /classes and the Moving Silver
   schedule on /movingsilver (they disagree on Saturday Zumba: 8:45am vs
   9:00am; the demo uses 8:45am from the main schedule). Class booking is on
   Setmore, tours on Calendly, joining on GymAssistant (club 2978).
   No owner named on the site. A Google review mentions "the owner Mike" and
   an owner reply names "Michelle", so the demo uses "the front desk".
   Photos: Google Business Profile photos uploaded by Westerly Fitness
   (hero, tire, corebags, lounge, lockers, training) plus the gym-floor photo
   from the website. Almost every other image on the site is stock.
   Quotes: Sara L. is from /family; Gina P. and Christine S. are Google reviews.
   Pitch angles: family passes can't be bought online without emailing and
   waiting up to 24 hours; staff are on site about 50 of the 111 open hours.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "westerly-fitness",
  name: "Westerly Fitness",
  shortName: "Westerly Fitness",
  monogram: "WF",
  logo: "img/logo.png",
  contactPerson: "the front desk",
  website: "westerlyfitness.com",

  colors: {
    ink: "#161317",
    "ink-2": "#4a454b",
    "ink-3": "#8c878d",
    paper: "#f8f7f6",
    soft: "#efecea",
    line: "#e2dedc",
    accent: "#cd0505",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "DM Sans", headingWeight: 600, headingTrack: "0.005em", headingCase: "uppercase" },

  nav: [["The club", "#services"], ["Classes", "#schedule"], ["Passes", "#pricing"], ["Reviews", "#reviews"]],

  hero: {
    eyebrow: "Westerly, RI · Since 2012",
    title: "Clean. Well-kept. Never overcrowded.",
    sub: "An 18+ training facility on High Street with two weight rooms, cardio, an athletic training zone and a full schedule of strength, boxing, yoga and Zumba classes.",
    image: "img/hero.jpg",
    alt: "The Athletic Zone at Westerly Fitness, with heavy bags and plyo boxes",
    position: "50% 55%",
    cta: "Schedule a tour",
    secondary: ["See passes", "#pricing"],
    meta: "231 High Street, Westerly · Weekdays 4:30am–10pm · Weekends 5am–5pm"
  },

  offer: {
    label: "Just visiting?",
    title: "Day, week and month passes.",
    sub: "Day $20, week $45, month $85 or three months $225. Sign up online and you're in within minutes using mobile QR entry. Passes don't auto-renew.",
    cta: "Ask about a pass"
  },

  services: {
    eyebrow: "Proudly serving our community since 2012",
    title: "More than a gym membership.",
    sub: "Westerly Fitness is built for adults who want a clean, well-maintained and never overcrowded place to train.",
    items: [
      { title: "Two weight rooms + cardio", text: "Plenty of space, with separate rooms for cardio and weights, plus a dedicated lower-body zone with five machines for glute and leg training.", meta: "Open 364 days a year" },
      { title: "Group fitness", text: "UBOX, UBUILD, Barbell Pump, Full Body Burn, Power & Plyo, Yoga Flow, Zumba and more, in the Athletic Zone and the Group Fitness Studio.", meta: "Included with every pass" },
      { title: "Coaching & nutrition", text: "One-on-one training and 16-week nutrition programs with in-app accountability and a monthly InBody 380 body-composition scan.", meta: "Free consultation" },
      { title: "Moving Silver", text: "SilverSneakers, Renew Active and Silver & Fit members train here at no cost, with 45-minute classes built for balance, strength and mobility.", meta: "Insurance memberships" }
    ],
    gallery: [
      ["img/floor.jpg", "Cybex machines on the strength floor"],
      ["img/tire.jpg", "Tire flip machine in the Athletic Zone"],
      ["img/corebags.jpg", "Core bags and training equipment"],
      ["img/lounge.jpg", "The lounge and Passholder merchandise"],
      ["img/lockers.jpg", "The locker room"]
    ]
  },

  schedule: {
    eyebrow: "Group fitness",
    title: "A full week of classes.",
    sub: "Classes are 45 minutes (Zumba is 60) and open to all fitness levels. Book up to 14 days ahead. Moving Silver classes are marked.",
    dayNote: "Classes are included with All Access, Premier and short-term passes. Book up to 14 days ahead, and cancel at least 2 hours before class.",
    days: [
      { day: "Monday", classes: [["9:00am", "Strength", "Melissa W."], ["9:00am", "Zumba Gold · Moving Silver", "Julie A."], ["10:00am", "Circuits · Moving Silver", "Melissa W."], ["5:30pm", "Full Body Burn", "Melissa"], ["6:30pm", "Zumba", "Julie"]] },
      { day: "Tuesday", classes: [["8:00am", "UBUILD", "Ashley"], ["9:00am", "UBOX", "Ashley"], ["10:00am", "Strength & Agility · Moving Silver", "Ashley"], ["5:30pm", "Barbell Pump", "Melissa L."]] },
      { day: "Wednesday", classes: [["8:00am", "Barbell Pump", "Josh"], ["9:00am", "UBOX", "Ashley"], ["10:00am", "Circuits · Moving Silver", "Ashley"], ["5:30pm", "Yoga Flow", "Vanessa"], ["6:00pm", "Build & Burn", "Beth"]] },
      { day: "Thursday", classes: [["8:00am", "UBUILD", "Ashley"], ["9:00am", "UBOX", "Ashley"], ["9:00am", "Full Body Strength · Moving Silver", "Melissa W."], ["10:00am", "Yoga Flow", "Nikki"]] },
      { day: "Friday", classes: [["9:00am", "Power & Plyo", "Ashley"], ["10:00am", "Balance & Mobility · Moving Silver", "Melissa W."]] },
      { day: "Saturday", classes: [["8:00am", "Strength", "Josh"], ["8:45am", "Zumba", "Julie"], ["9:00am", "UBOX", "Vanessa"]] }
    ]
  },

  about: {
    eyebrow: "Passholder status",
    title: "You're not just a member. You're a Passholder.",
    paragraphs: [
      "Passholder status is about more than access to the gym. All Access and Premier Passholders get exclusive merchandise, special offers, events, challenges and programs throughout the year, plus a complimentary InBody assessment and club credit when they join.",
      "Your consistency matters, too. Active Passholders earn recognition for visit milestones, our way of celebrating the people who make Westerly Fitness part of their routine."
    ],
    chips: ["18+ facility", "Towel service", "Guest privileges", "Mobile QR entry"],
    image: "img/training.jpg",
    alt: "A member training on the leg extension at Westerly Fitness"
  },

  pricing: {
    eyebrow: "Passes",
    title: "Choose your pass.",
    sub: "Every pass includes both weight rooms, cardio, the Athletic Zone and all group fitness classes. Ages 18+.",
    groups: [
      { name: "Passholder", note: "Weekdays 4:30am–10pm · weekends 5am–5pm", rows: [["All Access (1-year agreement)", "$69/mo"], ["Premier (2-year agreement)", "$65/mo"], ["Club credit when you join", "$25 / $50"], ["Guest privilege", "Fri–Sun / Fri–Mon"]] },
      { name: "Family Pass", note: "All Access or Premier, same price", rows: [["Family of 2", "$125/mo"], ["Family of 3", "$179/mo"], ["Family of 4", "$219/mo"]] },
      { name: "Short-term", note: "No auto-renew · photo ID required", rows: [["Day pass", "$20"], ["Week pass", "$45"], ["Month pass", "$85"], ["3-month pass", "$225"]] }
    ],
    fine: "Family plans carry a $29 club upgrade fee in January and July for the primary member. SilverSneakers, Renew Active and Silver & Fit members get base-level access and can add All Access for $20 a month. Corporate Passes are available for local schools, municipal departments, police and fire, hospitals, military and Electric Boat."
  },

  amenities: {
    eyebrow: "At the club",
    title: "Everything you need to train.",
    items: [
      "Two weight rooms", "Cardio area", "Athletic / functional training zone", "Group Fitness Studio",
      "Lower-body training zone", "InBody 380 scanner", "Towel service", "Mobile QR entry",
      "Locker rooms", "Water refill stations", "Lounge & merchandise", "Open 364 days a year"
    ]
  },

  quotes: {
    eyebrow: "From our members",
    title: "Why people stay.",
    items: [
      ["My husband and I joined along with my stepson and it's honestly been one of the best decisions we've made. We feel better and we actually enjoy coming here.", "Sara L."],
      ["Westerly Fitness is a fantastic gym with convenient hours, great instructors, and a clean, welcoming environment.", "Gina P., Google review"],
      ["This is a well-run gym with a lot of equipment and generous hours to accommodate all sorts of schedules.", "Christine S., Google review"]
    ]
  },

  book: {
    eyebrow: "See it for yourself",
    title: "Come take a tour.",
    sub: "Tell us what you're interested in and we'll get right back to you with a time that works.",
    formTitle: "Schedule a tour",
    interests: ["All Access Pass", "Premier Pass", "Family Pass", "Short-term pass", "Insurance / Moving Silver", "Coaching & nutrition", "Corporate Pass"],
    submit: "Send"
  },

  contact: {
    address: "231 High Street, Westerly, RI 02891",
    phone: "401-315-0115",
    email: "contact@westerlyfitness.com",
    hours: ["Weekdays 4:30am–10pm", "Weekends 5am–5pm", "Staffed: weekdays 8am–12pm & 3–7pm, weekends 7am–12pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Westerly Fitness: passes, classes, hours…",
    greeting: "Hi! I'm the Westerly Fitness assistant. Ask me about passes, family plans, classes, insurance memberships, coaching or hours.",
    suggestions: ["How much is a membership?", "Do you take SilverSneakers?", "I'm visiting for a week", "How does the Family Pass work?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to the front desk, and you'll have an email from us in a minute. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "rates", "sign up", "all access", "premier"],
        a: "We have two Passholder memberships:\n• All Access: $69 a month on a 1-year agreement\n• Premier: $65 a month on a 2-year agreement\n\nBoth include both weight rooms, cardio and all group fitness classes, with access weekdays 4:30am–10pm and weekends 5am–5pm. You also get a complimentary InBody assessment and club credit ($25 All Access, $50 Premier). You can join online in minutes.",
        follow: "Can I come in for a tour?" },
      { topic: "Short-term passes", weight: 3, keys: ["day pass", "week pass", "month pass", "visiting", "vacation", "in town", "short term", "drop in", "one day", "for a week", "few days", "summer"],
        a: "Perfect for visitors! Short-term passes:\n• Day pass $20\n• Week pass $45 (7 days)\n• Month pass $85\n• 3-month pass $225\n\nSign up online and you're in within minutes with mobile QR entry. All classes are included, passes don't auto-renew, and you'll need to be 18+ with a photo ID and a credit or debit card." },
      { topic: "Family Pass", weight: 4, keys: ["family", "husband", "wife", "spouse", "partner", "household", "together", "couple"],
        a: "Family Passes cover 2–4 adults (18+): $125 a month for 2, $179 for 3, $219 for 4. Same price for All Access (1-year) or Premier (2-year), so most families pick Premier. There's a $29 club upgrade fee in January and July for the primary member.\n\nYou can sign up at the front desk during staffed hours with everyone present. Want us to set it up for you? What's your name?",
        capture: true },
      { topic: "Insurance memberships", weight: 3, keys: ["silversneakers", "silver sneakers", "renew active", "silver and fit", "silver fit", "insurance", "moving silver", "senior", "medicare", "active and fit", "active fit", "active "],
        a: "Yes! We accept SilverSneakers, Renew Active and Silver & Fit. That covers weights and cardio, our Moving Silver classes plus morning Yoga and Zumba Gold, and one free intro training session, weekdays 7am–7pm and weekends 7am–12pm. Add All Access for $20 a month for extended hours and every class.\n\nWe're not taking new Active & Fit enrollments. Want help getting signed up? What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "staffed", "christmas", "holiday", "early", "late night", "sunday hours", "saturday hours"],
        a: "Members can train weekdays 4:30am–10pm and weekends 5am–5pm, 364 days a year (closed Christmas). Staff are on site weekdays 8am–12pm and 3–7pm, and weekends 7am–12pm." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "see the gym", "stop by", "come in", "visit the"],
        a: "We'd love to show you around! Stop in during staffed hours (weekdays 8am–12pm and 3–7pm, weekends 7am–12pm) or book a time in advance. What's your name? I'll have the front desk reach out.",
        capture: true },
      { topic: "Classes", weight: 2, keys: ["class", "schedule", "ubox", "ubuild", "zumba", "yoga", "barbell pump", "plyo", "full body burn", "boxing", "group fitness"],
        a: "We run UBOX, UBUILD, Barbell Pump, Full Body Burn, Build & Burn, Power & Plyo, Strength, Yoga Flow and Zumba, Monday through Saturday. Classes are 45 minutes (Zumba is 60), open to all fitness levels and included with every pass. Book up to 14 days ahead.\n\nAsk me about a day, like \"What's on Tuesday?\"" },
      { topic: "Coaching & nutrition", weight: 3, keys: ["personal train", "trainer", "coach", "nutrition", "diet", "lose weight", "weight loss", "inbody", "one on one"],
        a: "Our coaching starts with a free consultation, with no pushy sales. Programs:\n• 16-week nutrition coaching: $49 a week\n• 16-week training + nutrition: from $89 a week (30-minute sessions 1–3x a week)\n\nBoth include in-app tracking and a monthly InBody scan (a one-time scan is $50). Want to book your free consultation? What's your name?",
        capture: true },
      { topic: "Guests", weight: 3, keys: ["guest", "bring a friend", "friend"],
        a: "All Access Passholders can bring one guest (18+) Friday to Sunday, and Premier Passholders Friday to Monday. First-time guests check in with staff before working out." },
      { topic: "Corporate Pass", weight: 3, keys: ["corporate", "electric boat", "police", "firefighter", "teacher", "nurse", "hospital", "military", "veteran", "employee", "discount"],
        a: "We offer Corporate Passes for employees of local schools, municipal departments, police and fire departments, hospitals, active and retired military, and Electric Boat. Proof of employment or service is required. I'll have the front desk send you your enrollment link. What's your name?",
        capture: true },
      { topic: "Agreements", weight: 3, keys: ["contract", "agreement", "commit", "cancel", "auto renew", "lock in"],
        a: "All Access is a 1-year agreement and Premier is a 2-year agreement (Premier gets the lower monthly rate). Not ready to commit? Short-term passes, from a $20 day pass to a $225 3-month pass, never auto-renew.\n\nFor questions about an existing account, the front desk can help at 401-315-0115." },
      { topic: "Location", keys: ["where", "address", "location", "directions", "parking", "high street"],
        a: "We're at 231 High Street in Westerly, RI. Call 401-315-0115 or email contact@westerlyfitness.com." }
    ]
  },

  bts: {
    sampleTopic: "Family Pass",
    recentLeads: [["Karen Lombardi", "Website chat · Family Pass", "Joined"], ["Dave Sullivan", "Website form · Week pass", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Westerly Fitness! {asked}\n\nThe easiest next step is a quick tour: stop in during staffed hours (weekdays 8am–12pm and 3–7pm, weekends 7am–12pm), or reply with a time and we'll be ready for you.\n\nSee you soon,\nWesterly Fitness\n401-315-0115"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Premier is $65 a month and includes $50 in club credit. Want the details?”"],
      ["Day 7", "“Come see the club. We're staffed weekdays 8–12 and 3–7. Want us to save you a time?”"]
    ],
    report: [["42", "new enquiries"], ["23", "answered outside staffed hours"], ["9", "new Passholders"], ["$621", "in new monthly dues"]],
    cta: {
      title: "Want this running at Westerly Fitness?",
      text: "Right now, a family that wants to join online has to email you and then “allow up to 24 hours for registration links.” And the club is open about 111 hours a week, with staff on site for 50 of them. Switchboard answers every question in seconds, day or night, captures the lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
