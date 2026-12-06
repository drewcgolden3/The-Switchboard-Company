/* Supersets Gym, Bethlehem location: 2450 Schoenersville Rd, Allentown PA
   18109 (the club calls it "Bethlehem"; Google/Facebook use the Allentown
   mailing address). Lehigh Valley, PA, NOT New England. A four-gym local
   chain: Bethlehem (Schoenersville Rd), Easton (2417 Nazareth Rd), South Mall
   (3300 Lehigh St, Allentown) and Schnecksville (5350 PA-873). This demo is
   built for the Bethlehem/Schoenersville gym, the original location (its
   Facebook page is facebook.com/SuperSetsBethlehem).
   Owner: Ed Frack (Lehigh Valley Style, Feb 2020; the site's blog author is
   "edfrack"). Not named on the current site, so alerts go to "the Supersets
   team". Phone (610) 849-2255 (site + Google). Email SuperSetsGym@gmail.com
   (Facebook About; Facebook also lists (484) 541-5372 and supersetsgym.com,
   which doesn't resolve).
   Facts come from supersetsgyms.info (Wix: home, /tour-signup, /day-pass,
   /pricing-plans/list, /book-online), Instagram @supersetsgyms bio, the
   Facebook page and the Google Business Profile (3.7, 122 reviews; hours
   Mon-Fri 7am-10pm, Sat-Sun 8am-4pm), checked 2026-12-05.
   No prices are published anywhere current (an owner reply on Google from
   ~2 years ago mentions $44.99 month-to-month; too old to use).
   Pitch angles: /pricing-plans/list says "No plans available" and
   /book-online says "Nothing to book right now"; the free-tour form only
   asks for the best time to call; Google shows the gym "Closed" overnight
   while the site says 24/7. Photos are from the Bethlehem Google profile plus
   the site's own photo of the Schoenersville sign. Logo is the script
   wordmark cut from the site's header banner. Don't add claims that aren't in
   those sources. */
window.CLUB = {
  slug: "supersets-gym",
  name: "Supersets Gym",
  shortName: "Supersets",
  monogram: "SS",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Supersets team",
  website: "supersetsgyms.info",

  colors: {
    ink: "#111111",
    "ink-2": "#4b4b4b",
    "ink-3": "#8c8c8c",
    paper: "#f7f6f2",
    soft: "#efece2",
    line: "#dedbd0",
    accent: "#111111",
    "accent-ink": "#f2c230"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["About", "#about"], ["Ways to join", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Bethlehem · Schoenersville Rd · Lehigh Valley, PA",
    title: "Find a way or make one.",
    sub: "The Lehigh Valley's most unique training community: 24/7 access, top-of-the-line equipment, on-site supplements and personal training, without the corporate rules.",
    image: "img/hero.jpg",
    alt: "Members training on the floor at Supersets Gym",
    position: "50% 55%",
    cta: "Book my free tour",
    secondary: ["Ways to join", "#pricing"],
    meta: "2450 Schoenersville Rd · (610) 849-2255 · 24/7 access"
  },

  offer: {
    label: "New here?",
    title: "Book a free tour.",
    sub: "Leave your details and the Supersets team will reach out to set up a time to show you around.",
    cta: "Book my free tour"
  },

  services: {
    eyebrow: "Train here. Train hard.",
    title: "Your second home.",
    sub: "From early mornings to late nights, the doors are always open. Every Supersets gym offers 24/7 access, on-site supplements and personal training to take your fitness further.",
    items: [
      { title: "24/7 access", text: "Train on your schedule. Early mornings, late nights and everything in between.", meta: "Always open" },
      { title: "Top-of-the-line equipment", text: "Racks, plate-loaded and selectorized machines, a full run of Hammer Strength dumbbells and cardio, for lifting, sweating, or both.", meta: "Strength & cardio" },
      { title: "Personal training", text: "Work with a Supersets trainer to take your fitness further, whatever your starting point.", meta: "Every location" },
      { title: "Supplements & nutrition", text: "Supplements on site, plus nutrition plans to back up the work you put in on the floor.", meta: "On site" }
    ],
    gallery: [
      ["img/dumbbells.jpg", "The dumbbell rack at Supersets"],
      ["img/cardio.jpg", "Members on the treadmills"],
      ["img/machine.jpg", "A plate-loaded machine"],
      ["img/racks.jpg", "Members loading plates at the racks"],
      ["img/sign-day.jpg", "The Supersets sign"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "What we're about",
    title: "Not just a member. Family.",
    paragraphs: [
      "Supersets was built to be more than just another gym. In a fitness world full of corporate policies and cookie-cutter rules, the mission is simple: create a space where real people can train hard, feel supported, and build a healthier lifestyle.",
      "The culture is built on respect, accountability and results. Whether you're here to lift, sweat, or simply find a place that pushes you forward, Supersets isn't just where you train. It's where you belong."
    ],
    chips: ["Locally owned", "4 Lehigh Valley gyms", "24/7 access"],
    image: "img/sign.jpg",
    alt: "The Supersets sign on Schoenersville Rd at sunset"
  },

  pricing: {
    eyebrow: "Ways to join",
    title: "Start with a free tour.",
    sub: "See the gym, meet the team, and find the membership that fits how you train.",
    groups: [
      { name: "Membership", note: "Bethlehem · Schoenersville Rd", rows: [["Access", "24/7"], ["Free tour", "Book online"], ["Rates", "Ask the team"]] },
      { name: "Visiting", note: "Quick online check-in", rows: [["Day pass", "Ask the team"], ["Guest of a member", "Online"], ["Free Friday", "Online"]] },
      { name: "Extras", note: "At every location", rows: [["Personal training", "Ask us"], ["Nutrition plans", "Ask us"], ["Supplements", "On site"]] }
    ],
    fine: "Four Lehigh Valley gyms: Bethlehem, Easton, South Mall and Schnecksville. Follow @supersetsgyms for free passes, member deals and events."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything you need to train hard.",
    items: [
      "24/7 access", "Free weights", "Dumbbells", "Squat racks",
      "Plate-loaded machines", "Cable & selectorized machines", "Cardio", "Supplements on site",
      "Personal training", "Nutrition plans", "Free tours", "Day passes"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Book your free tour",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and the Supersets team will get right back to you.",
    formTitle: "Book my free tour",
    interests: ["Membership", "Day pass", "Personal training", "Nutrition plans", "A tour of the gym"],
    submit: "Send"
  },

  contact: {
    address: "2450 Schoenersville Rd, Allentown, PA 18109",
    phone: "(610) 849-2255",
    email: "SuperSetsGym@gmail.com",
    hours: ["24/7 access", "Posted hours: Mon–Fri 7am–10pm", "Sat–Sun 8am–4pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Supersets: memberships, day passes, hours…",
    greeting: "Hi! I'm the Supersets Gym assistant for the Bethlehem gym on Schoenersville Rd. Ask me about memberships, day passes, tours, personal training or our other locations.",
    suggestions: ["How much is a membership?", "Are you really open 24/7?", "Can I get a day pass?", "Where are your other gyms?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Supersets team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Supersets team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["how much", "price", "cost", "membership", "monthly", "per month", "dues", "rate", "join", "sign up", "contract"],
        a: "Membership rates aren't listed online, so I'll have the Supersets team send you the current options. Every Supersets gym has 24/7 access, and you can book a free tour to see it first.\n\nWhat's your name?",
        capture: true },
      { topic: "Free tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "visit first"],
        a: "Tours are free! Tell us when suits you and the Supersets team will show you around and walk you through membership. What's your name?",
        capture: true },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "one day", "single visit", "passing through", "visiting", "free friday"],
        a: "Yes! Day-pass visitors check in online before their workout: pick Day Pass, Guest With Member or Free Friday, and choose the Supersets gym you're visiting.\n\nWant the current day-pass price? I'll have the team send it over. What's your name?",
        capture: true },
      { topic: "Bringing a guest", weight: 3, keys: ["guest", "bring a friend", "bring my friend", "workout partner", "buddy"],
        a: "Bringing someone along? Your guest checks in online first as a \"Guest With Member\" and picks the gym you're training at." },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "24 7", "24 hour", "late", "early", "night", "weekend", "saturday", "sunday"],
        a: "Members have 24/7 access, so the doors are always open, from early mornings to late nights.\n\nOur posted hours are Monday–Friday 7am–10pm and Saturday–Sunday 8am–4pm." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "coach", "one on one", "1 on 1", "session"],
        a: "Every Supersets gym offers personal training to take your fitness further. I'll have the team match you with a trainer and send you the options. What's your name?",
        capture: true },
      { topic: "Nutrition & supplements", weight: 2, keys: ["supplement", "protein", "pre workout", "preworkout", "nutrition", "diet", "meal plan", "creatine"],
        a: "We carry supplements right at the gym, and we offer nutrition plans too. Ask the team next time you're in, or I can have the team reach out about a nutrition plan." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "rack", "squat", "bench", "deadlift", "dumbbell", "barbell", "machine", "plate", "cardio", "treadmill", "hammer strength"],
        a: "We've got top-of-the-line equipment: squat racks and benches, plate-loaded and cable machines, a full run of Hammer Strength dumbbells and a cardio area. Come take a free tour and see it for yourself." },
      { topic: "Other locations", weight: 3, keys: ["locations", "other gym", "other location", "easton", "south mall", "schnecksville", "nazareth", "lehigh st"],
        a: "There are four Supersets gyms in the Lehigh Valley:\n• Bethlehem: 2450 Schoenersville Rd, (610) 849-2255\n• Easton: 2417 Nazareth Rd, (484) 541-5277\n• South Mall: 3300 Lehigh St, Allentown, (484) 350-3610\n• Schnecksville: 5350 PA-873, (610) 760-3034\n\nEach one has 24/7 access, supplements and personal training." },
      { topic: "Deals", weight: 2, keys: ["deal", "special", "promo", "discount", "free pass", "student", "college"],
        a: "Free passes, member deals and events go out first on our Instagram, @supersetsgyms. Want me to have the team let you know about current specials? What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "bethlehem", "schoenersville"],
        a: "This gym is at 2450 Schoenersville Rd (Allentown, PA 18109 for GPS), on the Bethlehem side. Call us at (610) 849-2255." }
    ]
  },

  bts: {
    sampleTopic: "Free tour",
    recentLeads: [["Tyler Brennan", "Website chat · Membership", "Toured"], ["Alyssa Romano", "Website form · Personal training", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Supersets! {asked}\n\nThe easiest next step is a free tour: we'll show you the gym, walk you through membership, and get you set up with 24/7 access.\n\nSee you on the floor,\nSupersets Gym · Bethlehem\n(610) 849-2255"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Come see the gym on a free tour, any day this week.”"],
      ["Day 3", "“Want to try it first? Check in for a day pass and train with us.”"],
      ["Day 7", "“24/7 access, supplements on site and personal training. Want us to get you set up?”"]
    ],
    report: [["52", "new enquiries"], ["21", "came in for a tour or day pass"], ["11", "new members"], ["74%", "of enquiries answered outside posted hours"]],
    cta: {
      title: "Want this running at Supersets?",
      text: "Right now, the Plans & Pricing page on supersetsgyms.info says “No plans available” and Book Online says “Nothing to book right now”, so someone ready to join at 11pm can only leave a number and wait for a call. Switchboard answers every question in seconds, day or night, books the free tour, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
