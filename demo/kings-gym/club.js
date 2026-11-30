/* King's Gym (King's Gym Inc), 330 Chapman St, Greenfield MA 01301.
   Family-owned gym, 25 years in 2026 (on Main Street from 2001, moved to
   Chapman St in Dec 2018). Phone (413) 774-6878. No email published
   anywhere. Facebook: facebook.com/p/Kings-Gym-100051339776570 ; Instagram
   @kingsgymgreenfield. Owner not named on the club's own pages (a 2018
   Greenfield Recorder article names Sean King and his wife Robin as
   co-owners), so alerts go to "the King's Gym team".
   Facts come from kingsgymonline.com (one-page "under construction"
   WordPress page: hours, phone, address, free week trial), the Facebook page
   (intro, 25th anniversary post, smoothie deal, seasonal vehicle storage
   post) and the Google Business Profile (4.7, 69 reviews), checked
   2026-11-30. No prices are published anywhere official, so there is no
   pricing section; the chat captures pricing questions instead.
   Pitch angles: the website is an "under construction" page (since about
   2023) with no prices and no way to send a question; WordPress's default
   "Hello world!" post (2023) is still live at /hello-world/.
   Photos: building + gym-floor shots from their Facebook page (Jan 2020
   album and cover photo), entrance photo from their site. Don't add claims
   that aren't in those sources. */
window.CLUB = {
  slug: "kings-gym",
  name: "King's Gym",
  shortName: "King's Gym",
  monogram: "KG",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the King's Gym team",
  website: "kingsgymonline.com",

  colors: {
    ink: "#1a1212",
    "ink-2": "#4f4444",
    "ink-3": "#8f8585",
    paper: "#f8f6f4",
    soft: "#efe8e5",
    line: "#e2d9d5",
    accent: "#8a1515",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 700, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Our story", "#about"], ["Reviews", "#reviews"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Greenfield, MA · Family owned since 2001",
    title: "Greenfield's home gym for 25 years.",
    sub: "A friendly, relaxed gym with an old-school vibe and the equipment to back it up: racks and platforms, turf, cardio, a sauna and fresh smoothies. New members can try it free for a week.",
    image: "img/hero.jpg",
    alt: "Power racks and lifting platforms at King's Gym",
    position: "50% 60%",
    cta: "Start your free week",
    secondary: ["See the gym", "#services"],
    meta: "330 Chapman St, Greenfield · (413) 774-6878"
  },

  offer: {
    label: "New members",
    title: "Try King's Gym free for a week.",
    sub: "Come in, use the gym, meet the people, and see why members call it down to earth, clean and welcoming.",
    cta: "Claim my free week"
  },

  services: {
    eyebrow: "The gym",
    title: "Built for real training.",
    sub: "Known for a friendly, relaxed atmosphere and some of the best equipment in the area.",
    items: [
      { title: "Strength", text: "Power racks with lifting platforms, plates, dumbbells and plenty of equipment for serious lifting.", meta: "Racks & platforms" },
      { title: "Turf & conditioning", text: "A turf lane for sled pushes, wall-ball targets, a heavy bag and room for conditioning work.", meta: "Sled · wall balls · bag" },
      { title: "Cardio", text: "Treadmills and cardio machines for warm-ups, conditioning or your daily miles.", meta: "Open 7 days" },
      { title: "Sauna & smoothies", text: "Finish with the sauna, then grab a smoothie or a snack before you head out.", meta: "Members' favourites" }
    ],
    gallery: [
      ["img/rack.jpg", "A power rack and lifting platform at King's Gym"],
      ["img/turf.jpg", "Turf lane with a sled"],
      ["img/boxing.jpg", "Heavy bag in the training room"],
      ["img/wallball.jpg", "Wall-ball targets and medicine balls"],
      ["img/entrance.jpg", "The front walk at 330 Chapman St"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Our story",
    title: "25 years of King's Gym.",
    paragraphs: [
      "King's Gym has been part of Greenfield since 2001, when it opened on Main Street. In 2018 the gym moved to a bigger, brighter home at 330 Chapman St.",
      "It's still family owned, with the same friendly, down-to-earth feel members have loved for 25 years: a clean, well-kept gym that keeps its old-school vibe."
    ],
    chips: ["Since 2001", "Family owned", "Free week trial"],
    image: "img/building.jpg",
    alt: "King's Gym at 330 Chapman St, Greenfield"
  },

  pricing: null,

  amenities: {
    eyebrow: "At the gym",
    title: "Everything you need, under one roof.",
    items: [
      "Power racks", "Lifting platforms", "Free weights", "Turf & sled",
      "Heavy bag", "Wall-ball targets", "Cardio machines", "Sauna",
      "Smoothies & snacks", "Open 7 days", "Free week trial", "Family owned"
    ]
  },

  quotes: {
    eyebrow: "4.7 on Google · 69 reviews",
    title: "What members say.",
    items: [
      ["Down to earth atmosphere, friendly staff, plenty of equipment and I love using the sauna. The monthly membership is very affordable.", "Alyssa, Google review"],
      ["Very clean and well kept while still maintaining the old school type of vibe.", "Google review"],
      ["I love this place I always get a great work out and staff are wonderful.", "Google review"]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Your first week is on us.",
    sub: "Tell us a little about what you're looking for and we'll get your free week set up.",
    formTitle: "Start your free week",
    interests: ["Free week trial", "Membership", "A tour of the gym", "Seasonal vehicle storage", "Something else"],
    submit: "Send"
  },

  contact: {
    address: "330 Chapman St, Greenfield, MA 01301",
    phone: "(413) 774-6878",
    email: "",
    hours: ["Mon–Fri 5am–9:30pm", "Sat–Sun 7am–6pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about King's Gym: free week, hours, the sauna…",
    greeting: "Hi! I'm the King's Gym assistant. Ask me about the free week trial, memberships, hours, equipment, the sauna or smoothies.",
    suggestions: ["Can I try it for free?", "What are your hours?", "Do you have a sauna?", "How much is a membership?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the King's Gym team get back to you directly.",
    done: "Got it, {first}! I've passed this to the King's Gym team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates"],
        a: "Members say our monthly membership is very affordable. Rates aren't posted online right now, so I'll have the King's Gym team send you current pricing. And remember, new members can try the gym free for a week first.\n\nWhat's your name?",
        capture: true, follow: "Can I try it for free?" },
      { topic: "Free week trial", weight: 3, keys: ["free", "trial", "try it", "try out", "free week", "guest pass", "first visit"],
        a: "Yes! New members can come into the gym for a free week trial. Use the equipment, try the sauna and see if it's the right fit.\n\nI'll get your free week set up. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "weekend", "early", "late"],
        a: "We're open Monday to Friday 5am–9:30pm, and Saturday and Sunday 7am–6pm." },
      { topic: "Sauna", weight: 3, keys: ["sauna", "steam", "recovery"],
        a: "Yes, we have a sauna. It's one of our members' favourite parts of the gym." },
      { topic: "Smoothies", weight: 3, keys: ["smoothie", "shake", "protein", "snack", "drink"],
        a: "Yes! We make smoothies and have snacks for sale right at the gym, so you can refuel on your way out." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "rack", "platform", "squat", "bench", "deadlift", "dumbbell", "barbell", "weights", "turf", "sled", "heavy bag", "cardio", "treadmill"],
        a: "We're known as one of the best-equipped gyms in the area: power racks with lifting platforms, free weights, a turf lane with a sled, wall-ball targets, a heavy bag, cardio machines and a sauna." },
      { topic: "Our story", weight: 2, keys: ["how long", "history", "family", "owner", "since", "anniversary", "main street"],
        a: "King's Gym is family owned and has been in Greenfield since 2001. We started on Main Street and moved to our bigger home at 330 Chapman St in 2018. This year we're celebrating 25 years!" },
      { topic: "Vehicle storage", weight: 3, keys: ["storage", "store my", "motorcycle", "vehicle", "winter storage", "bike storage"],
        a: "Yes, we offer seasonal vehicle storage, with options for standard motorcycles, larger bikes and small vehicles. Pricing depends on what you're storing, so I'll have the team get back to you with a quote.\n\nWhat's your name?",
        capture: true },
      { topic: "Tour", weight: 2, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym"],
        a: "We'd love to show you around! Stop in any time we're open, or tell us when works and we'll make sure someone's ready for you. What's your name?",
        capture: true },
      { topic: "Contact", weight: 2, keys: ["phone", "call", "number", "contact", "instagram", "facebook"],
        a: "You can call us at (413) 774-6878, or find us on Facebook and on Instagram at @kingsgymgreenfield." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "greenfield", "chapman"],
        a: "We're at 330 Chapman St in Greenfield, MA. Give us a call at (413) 774-6878 if you need directions." }
    ]
  },

  bts: {
    sampleTopic: "Free week trial",
    recentLeads: [["Tyler Brennan", "Website chat · Free week trial", "Joined"], ["Megan Foley", "Website form · Membership", "Booked"]],
    reply: {
      subject: "Your free week at King's Gym, {first}",
      body: "Hi {first},\n\nThanks for your interest in King's Gym! {asked}\n\nNew members can try the gym free for a week. We're open Mon–Fri 5am–9:30pm and Sat–Sun 7am–6pm at 330 Chapman St. Just reply with a day that works and we'll have everything ready.\n\nSee you soon,\nKing's Gym\n(413) 774-6878"
    },
    followups: [
      ["Day 1", "“Ready to start your free week, {first}? Come in any day, we're open 7 days.”"],
      ["Day 3", "“Don't forget the sauna and smoothies on your way out. When can we expect you?”"],
      ["Day 7", "“How was your week? Want us to get your membership set up?”"]
    ],
    report: [["36", "new enquiries"], ["18", "started a free week"], ["9", "new members"], ["4", "vehicle storage enquiries"]],
    cta: {
      title: "Want this running at King's Gym?",
      text: "Right now kingsgymonline.com is an “under construction” page with no prices and no way to send a question, so anyone curious about joining has to call during open hours to find out what it costs. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in for their free week.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
