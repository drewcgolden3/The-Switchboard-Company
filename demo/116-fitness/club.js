/* 116 Fitness, 22 Commerce St, Unit 9, Hinesburg, VT 05461.
   Facts come from 116fitness.com (/, /facility, /membership, /personal-training,
   /restore, /contact) and the club's own RhinoFit store embedded on /membership
   (my.rhinofit.ca/store/index/7b4de2f8), checked 2026-12-11. Memberships and day
   passes are bought through that RhinoFit store; the buyer gets an emailed
   access code and a key fob. Phone (802) 482-5900, info@116fitness.com.
   No owner name is published. No class schedule is published.
   Pitch: /personal-training says the schedule is still being built and to fill
   in a waitlist form, while /facility says "Our certified personal trainer
   creates one-on-one programs".
   Photos: the club's own gallery images (squat rack under the hex lighting is
   the hero). Logo from the site. */
window.CLUB = {
  slug: "116-fitness",
  name: "116 Fitness",
  shortName: "116 Fitness",
  monogram: "116",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the 116 Fitness team",
  website: "116fitness.com",

  colors: {
    ink: "#101513",
    "ink-2": "#434b47",
    "ink-3": "#848c88",
    paper: "#f6f7f5",
    soft: "#ebeeeb",
    line: "#dbe0dc",
    accent: "#11664e",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Join online", "https://my.rhinofit.ca/store/index/7b4de2f8"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Hinesburg, VT · Open 24/7 · Key card access",
    title: "Your gym, whenever you are.",
    sub: "A small public gym in Hinesburg with power racks, plenty of plates and dumbbells, and a door that's yours around the clock.",
    image: "img/hero.jpg",
    alt: "The power rack under the hex lighting at 116 Fitness",
    position: "50% 30%",
    cta: "Plan your visit",
    secondary: ["Join online", "https://my.rhinofit.ca/store/index/7b4de2f8"],
    meta: "22 Commerce St, Unit 9, Hinesburg · (802) 482-5900"
  },

  offer: {
    label: "Try it first",
    title: "Day passes are $12.",
    sub: "Buy online, get an emailed access code, and walk in. A 7-day pass is $35.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "116 Fitness",
    title: "All the weight, and then some.",
    sub: "Power racks, monkey bars, dumbbells from 5 to 100 pounds, over 1,300 pounds of plates and a plethora of cable and weight machines.",
    items: [
      { title: "Strength training", text: "Power racks, monkey bars, dumbbells ranging from 5 to 100 pounds, over 1,300 pounds of plates, and cable and weight machines for every goal.", meta: "Open 24/7" },
      { title: "Cardio", text: "Sole treadmills that incline and decline, heavy-duty spin bikes with adjustable resistance, a rower, a stair climber and more.", meta: "Open 24/7" },
      { title: "Personal training", text: "One-on-one programs built around you and your schedule. The trainer schedule is still being built, so there's a waitlist.", meta: "Join the waitlist" },
      { title: "116 Restore", text: "Cold plunge and sauna contrast therapy next door, with its own entrance. Add it to a membership or day pass.", meta: "Add-on available" }
    ],
    gallery: [
      ["img/hero.jpg", "The power rack under the hex lighting"],
      ["img/rack.jpg", "Colored plates racked beside the squat platform"],
      ["img/floor.jpg", "The strength floor with dumbbells and benches"],
      ["img/machines.jpg", "Plate-loaded machines and the dumbbell rack"],
      ["img/cardio.jpg", "Treadmills and the rower on the cardio side"]
    ]
  },

  schedule: null,

  about: null,

  pricing: {
    eyebrow: "Memberships",
    title: "Simple plans. Open 24/7.",
    sub: "All memberships and day passes are bought online. You'll get an emailed access code, and members get key fob instructions.",
    groups: [
      { name: "Membership", note: "$25 setup fee · renews monthly", rows: [["Monthly", "$61.50 / mo"], ["Monthly + 116 Restore", "$86.50 / mo"]] },
      { name: "Annual", note: "$25 setup fee · renews yearly", rows: [["Annual", "$676.25 / yr"], ["Annual + 116 Restore", "$913.00 / yr"]] },
      { name: "Passes", note: "No setup fee · does not renew", rows: [["Day pass", "$12"], ["Gym + Restore day pass", "$25"], ["7-day pass", "$35"]] }
    ],
    fine: "Doors are locked 24/7, so your access code or key fob is needed to get in. Join online at my.rhinofit.ca/store/index/7b4de2f8."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "What's inside.",
    items: [
      "Open 24/7", "Key card access", "Power racks", "Dumbbells 5 to 100 lb", "1,300+ lb of plates", "Cable machines",
      "Incline/decline treadmills", "Spin bikes", "Rower", "Stair climber", "Personal training waitlist", "116 Restore sauna & cold plunge"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you. You can also join or grab a pass online any time.",
    formTitle: "Plan your first visit",
    interests: ["Day pass", "Monthly membership", "Annual membership", "Personal training", "116 Restore", "Just a question"],
    submit: "Send"
  },

  contact: {
    address: "22 Commerce St, Unit 9, Hinesburg, VT 05461",
    phone: "(802) 482-5900",
    email: "info@116fitness.com",
    hours: ["Open 24/7 with key card access", "116 Restore is next door in Unit 10"]
  },

  chatSource: "116 Fitness's own website and online membership store",

  chat: {
    tip: "Hi! Ask me anything about 116 Fitness: prices, day passes, hours…",
    greeting: "Hi! I'm the 116 Fitness assistant. Ask me about memberships, day passes, 24/7 access, personal training or 116 Restore.",
    suggestions: ["How much is a membership?", "How do I get in at night?", "Do you have personal training?", "Can I get a day pass?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the 116 Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the 116 Fitness team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates"],
        a: "Memberships are bought online and include 24/7 access:\n• Monthly: $61.50/month (renews monthly)\n• Annual: $676.25/year\n\nEach has a $25 setup fee. Want to try it first? A day pass is $12.",
        follow: "Can I get a day pass?" },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "visiting", "guest", "try it", "7 day", "7-day", "week pass"],
        a: "Day pass: $12 (no setup fee, doesn't renew).\n7-day pass: $35.\nGym + 116 Restore day pass: $25.\n\nYou buy online and get an emailed access code to enter." },
      { topic: "Access and key fob", weight: 3, keys: ["key fob", "fob", "key card", "keycard", "access code", "get in", "let in", "door", "entry", "enter", "locked", "night"],
        a: "The doors are locked 24/7, so you'll need an access code or key fob. After you buy a membership or day pass online, you get an email with a temporary access code. Members' email also includes instructions to get a key fob for ongoing access." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "late night", "early morning", "what time"],
        a: "116 Fitness is open 24/7 with key card access, so you can train whenever it fits your day." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach", "waitlist", "wait list", "training"],
        a: "Personal training is one-on-one programming built around you and your schedule. The trainer schedule is still being built, so we're taking a waitlist and will reach out when appointments open.\n\nI'll pass your info along. What's your name?",
        capture: true },
      { topic: "116 Restore", weight: 3, keys: ["restore", "sauna", "cold plunge", "plunge", "contrast", "recovery", "ice bath"],
        a: "116 Restore is next door (Unit 10, its own entrance) and offers contrast therapy: cold plunge and sauna. You can add it to a membership: Monthly + Restore is $86.50/month, Annual + Restore is $913.00/year. A gym + Restore day pass is $25." },
      { topic: "Equipment", weight: 3, keys: ["equipment", "weights", "dumbbell", "rack", "squat", "plates", "machines", "cable", "treadmill", "bike", "rower", "cardio", "stair"],
        a: "Strength: power racks, monkey bars, dumbbells from 5 to 100 pounds, over 1,300 pounds of plates, and plenty of cable and weight machines.\nCardio: Sole treadmills that incline and decline, heavy-duty spin bikes, a rower, a stair climber and more." },
      { topic: "Annual membership", weight: 3, keys: ["annual", "yearly", "per year", "year"],
        a: "Annual membership is $676.25 per year, or $913.00 with the 116 Restore add-on. There's a $25 setup fee, and it renews after each year." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around"],
        a: "We'd love to show you around! Tell us when works and we'll get back to you. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "commerce", "hinesburg", "parking"],
        a: "We're at 22 Commerce St, Unit 9, Hinesburg, VT 05461. Call (802) 482-5900 or email info@116fitness.com." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Melissa Grant", "Website chat · Monthly membership", "Joined"], ["Jordan Pierce", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in 116 Fitness! {asked}\n\nWe're open 24/7 with key card access, a day pass is $12 if you'd like to try us first, and you can join any time online at my.rhinofit.ca/store/index/7b4de2f8.\n\nSee you soon,\n116 Fitness\n(802) 482-5900"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? A $12 day pass is an easy way to try the gym.”"],
      ["Day 3", "“Want a look around first? Let us know when works and we'll set it up.”"],
      ["Day 7", "“Open 24/7 from $61.50 a month. Want help getting set up?”"]
    ],
    report: [["30", "new enquiries"], ["13", "came in on a day pass"], ["8", "new members"], ["$492", "in new monthly dues (8 × $61.50)"]],
    cta: {
      title: "Want this running at 116 Fitness?",
      text: "Right now, the personal training page says “We’re currently building our personal training schedule while we find the right person to join 116 Fitness” and asks people to fill in a waitlist form, while the Facility page says “Our certified personal trainer creates one-on-one programs”. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
