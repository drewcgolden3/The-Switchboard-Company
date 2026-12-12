/* Coastal Fitness, 75 US Route 1 BYP, Kittery, ME 03904. (207) 438-0888,
   letschat.coastal@gmail.com. Facts come from coastalfitnessonline.com (Wix):
   /, /memberships-pricing, /contact, /class-descriptions, /personal-training-1,
   /small-group-training, /coastalfitnesspolicies, /services-5, checked 2026-12-11.
   The class schedule page is an embedded/image view, so schedule is omitted;
   Rip Tide Group Strength times are published as text and live in the chat.
   Membership purchases run through coastal.thememberspot.com.
   Photos and logo are from the club's own site. Don't add claims that aren't
   in those sources. */
window.CLUB = {
  slug: "coastal-fitness",
  name: "Coastal Fitness",
  shortName: "Coastal",
  monogram: "CF",
  logo: "img/logo.png",
  contactPerson: "the front desk",
  website: "coastalfitnessonline.com",

  colors: {
    ink: "#0f2a2e",
    "ink-2": "#405559",
    "ink-3": "#84969a",
    paper: "#fbf9f4",
    soft: "#f1ede2",
    line: "#e1dccb",
    accent: "#13868f",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Amenities", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Kittery, ME · Key fob access 3am to midnight",
    title: "Your gym on the Maine coast.",
    sub: "Open gym, group classes, Rip Tide group strength and personal training, plus sauna, hydromassage and tanning, all in one membership.",
    image: "img/hero.jpg",
    alt: "The strength floor at Coastal Fitness in Kittery",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "75 US Route 1 BYP, Kittery · (207) 438-0888"
  },

  offer: {
    label: "Try it first",
    title: "A day pass is $20.",
    sub: "Includes group strength, classes, open gym, sauna, tanning and hydromassage. Purchased in the club.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Coastal Fitness",
    title: "Everything you need to train.",
    sub: "Cardio and strength equipment, group fitness classes, personal training and recovery amenities in Kittery.",
    items: [
      { title: "Open gym", text: "Everything you need for cardio and strength training, with an outdoor fitness area too.", meta: "Included in every membership" },
      { title: "Group fitness classes", text: "Classes for all fitness levels, from HIIT, cycle and HardCORE to heated power yoga, plus low-impact options.", meta: "High Tide and Rip Tide" },
      { title: "Rip Tide Group Strength", text: "A circuit-based strength program with warm-up, two strength rounds and a cardio ender, led by instructors who coach your form.", meta: "Rip Tide membership" },
      { title: "Personal training", text: "Customized workouts with experienced trainers. Single sessions, 6 and 12 session packs, and 2-person packages.", meta: "Contact the front desk" }
    ],
    gallery: [
      ["img/hero.jpg", "The strength floor at Coastal Fitness"],
      ["img/cardio.jpg", "Cardio equipment facing the TVs"],
      ["img/racks.jpg", "Squat racks and the lifting platform"],
      ["img/training.jpg", "A trainer coaching a client with dumbbells"],
      ["img/dumbbells.jpg", "The dumbbell rack"]
    ]
  },

  schedule: null,

  about: null,

  pricing: {
    eyebrow: "Memberships",
    title: "Low Tide, High Tide, Rip Tide.",
    sub: "Three levels, each with open gym, sauna, tanning and hydromassage. Fire, police, veteran, student and senior (65+) discounts available, signed up in person.",
    groups: [
      { name: "Monthly", note: "Per month", rows: [["Low Tide: open gym", "$60"], ["High Tide: adds classes", "$90"], ["Rip Tide: adds group strength", "$120"]] },
      { name: "Paid in full, 12 months", note: "Pay once for the year", rows: [["Low Tide", "$660"], ["High Tide", "$990"], ["Rip Tide", "$1,320"]] },
      { name: "Short term & passes", note: "Pack expiry is 1 year", rows: [["Low Tide 7 day", "$50"], ["30 day: Low / High / Rip Tide", "$79 / $109 / $139"], ["5 pack / 10 pack", "$80 / $150"], ["1 day pass (in club)", "$20"], ["Tanning membership", "$30/mo"], ["Key fob add-on (needs a membership)", "$10/mo"]] }
    ],
    fine: "Discounted monthly rates for fire, police, veteran and students are $5 off each level and require in-person signup. Cancellations and freezes must be made in person or by certified mail."
  },

  amenities: {
    eyebrow: "At the club",
    title: "Recovery included.",
    items: ["Open gym", "Group fitness classes", "Rip Tide group strength", "Personal training", "Sauna", "Hydromassage", "Tanning", "Showers", "Outdoor fitness area", "Key fob access 3am to midnight", "Keiser cycle bikes", "Member discounts at local shops"]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and the front desk will get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Day pass", "Low Tide membership", "High Tide membership", "Rip Tide membership", "Personal training", "Group classes", "Tanning"],
    submit: "Send"
  },

  contact: {
    address: "75 US Route 1 BYP, Kittery, ME 03904",
    phone: "(207) 438-0888",
    email: "letschat.coastal@gmail.com",
    hours: ["Front desk: Mon-Fri 5am-8pm", "Sat & Sun 7am-2pm", "Key fob access: 3am-midnight, 365 days"]
  },

  chat: {
    tip: "Hi! Ask me anything about Coastal: prices, classes, hours…",
    greeting: "Hi! I'm the Coastal Fitness assistant. Ask me about memberships, classes, Rip Tide group strength, personal training or hours.",
    suggestions: ["How much is a membership?", "What are your hours?", "How much is personal training?", "Can I try it for a day?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to the front desk, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "low tide", "high tide"],
        a: "There are three monthly memberships, all with open gym, sauna, tanning and hydromassage:\n• Low Tide: $60\n• High Tide: $90 (adds classes)\n• Rip Tide: $120 (adds group strength)\n\nPaid-in-full 12 month options are $660, $990 and $1,320. Want to try it first? A day pass is $20.",
        follow: "Can I try it for a day?" },
      { topic: "Rip Tide", weight: 3, keys: ["rip tide", "riptide", "group strength", "strength class"],
        a: "Rip Tide is $120 a month and includes group strength, classes, open gym, sauna, tanning and hydromassage. Group Strength runs:\n• Mon (upper body): 6:00, 7:15, 8:15, 9:15am, 5:45pm\n• Tue (lower body): 6:00, 7:15, 8:15, 9:15am, 4:45pm\n• Wed (upper body): 6:00, 7:15, 8:15am, 4:45pm\n• Sat (full body): 8:00am" },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "visiting", "guest", "try it", "try out", "trial"],
        a: "A 1 day pass is $20 and includes group strength, classes, open gym, sauna, tanning and hydromassage. Day passes are purchased in the club. There's also a 7 day Low Tide membership for $50." },
      { topic: "Short term options", weight: 3, keys: ["30 day", "7 day", "week", "10 pack", "5 pack", "punch", "pack"],
        a: "Short-term options:\n• Low Tide 7 day: $50\n• 30 day: Low Tide $79, High Tide $109, Rip Tide $139\n• 5 pack $80 and 10 pack $150, both valid for 1 year" },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "yoga", "hiit", "cycle", "spin", "trx", "sculpt", "ripped", "hardcore", "low impact", "low-impact"],
        a: "Classes at Coastal include HardCORE, HardCORE X Mobility, Cycle, Functional Strength, Heated Power Yoga, HIIT, RIPPED and TRX, plus low-impact options like Cardio Strength, Gentle Yoga, RECOVER, Sculpt and Step & Core. Classes are included with High Tide and Rip Tide." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "private", "training session", "pt"],
        a: "We have experienced personal trainers, with single sessions, 6 and 12 session packages, and 2-person packages. Pricing isn't published online, so I'll have the front desk reach out with details. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "front desk", "key fob", "fob", "late", "early", "sunday", "saturday"],
        a: "Front desk hours are Mon-Fri 5am-8pm and Sat & Sun 7am-2pm. With a key fob ($10/mo add-on, needs a membership) you can train 3am to midnight, 365 days a year." },
      { topic: "Amenities", weight: 2, keys: ["sauna", "tanning", "tan", "hydromassage", "hydro", "massage", "shower", "amenities", "outdoor"],
        a: "Every membership includes sauna, tanning and hydromassage, and there are showers and an outdoor fitness area. A tanning-only membership is $30/mo." },
      { topic: "Discounts", weight: 3, keys: ["student", "discount", "military", "veteran", "senior", "police", "fire", "firefighter", "deal"],
        a: "Fire, police, veteran, student and senior (65+) discounts are available and must be signed up in person. Monthly rates drop $5, for example Low Tide $55, High Tide $85, Rip Tide $115." },
      { topic: "Age policy", weight: 3, keys: ["kid", "child", "teen", "minor", "how old", "age limit", "under 18", "my son", "my daughter", "14", "13"],
        a: "Ages 11-13 can join if a parent or guardian with a Coastal membership is with them at all times. Ages 14-17 need a parent or guardian to sign the membership agreement or day pass waiver." },
      { topic: "Cancel or freeze", weight: 3, keys: ["cancel", "freeze", "pause", "hold my"],
        a: "Cancellations and freezes must be made in person or by certified mail. Requests received after the 20th of the month are subject to one additional monthly payment. A freeze is $10/mo." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around"],
        a: "We'd love to show you around! Tell us when works and the front desk will set it up. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "kittery", "parking", "route 1"],
        a: "We're at 75 US Route 1 BYP in Kittery, ME 03904. Call (207) 438-0888." }
    ]
  },

  bts: {
    sampleTopic: "Day pass",
    recentLeads: [["Melissa Grant", "Website chat · Rip Tide membership", "Joined"], ["Jordan Pierce", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Coastal Fitness! {asked}\n\nMemberships start at $60 a month, and a day pass is $20 if you'd like to try us first. The front desk is open Mon-Fri 5am-8pm and Sat & Sun 7am-2pm, so stop by whenever works.\n\nSee you soon,\nCoastal Fitness\n(207) 438-0888"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's what each membership level includes.”"],
      ["Day 3", "“Want a look around first? Stop by the front desk and we'll show you the gym.”"],
      ["Day 7", "“Memberships start at $60 a month. Want us to get you set up?”"]
    ],
    report: [["40", "new enquiries"], ["16", "came in for a visit"], ["7", "new members"], ["$570", "in new monthly dues (3 Low Tide, 3 High Tide, 1 Rip Tide)"]],
    cta: {
      title: "Want this running at Coastal?",
      text: "Right now, someone asking about personal training reads “Contact the front desk or email” with no prices, and the front desk closes at 8pm on weekdays and 2pm on weekends. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
