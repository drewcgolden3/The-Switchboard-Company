/* Ultraflex Wilmington ("Ultraflex 24hrs Wilmington" / "Ultraflex Gym
   Wilmington" on Google), 196 Ballardvale St, Wilmington MA 01887.
   Phone (978) 447-5687; text line (857) 349-8832 (Wilmington page);
   email info@liftuf.com (header of the Wilmington Gymdesk sign-up portal).
   Second location of a two-club brand: Ultraflex Saugus, 1201 Broadway
   (Square One Mall), (781) 327-6659 / (781) 558-2110. One site covers
   both: ultraflexus.com (hibu website). Owner not named anywhere public,
   so alerts go to "the Ultraflex team".
   Facts come from ultraflexus.com/ultraflex-24hrs-wilmington (equipment,
   hours, capped memberships, discounts), /fitness-memberships (freezes,
   month-to-month, day passes), /request-tour-form (free tours), the
   Wilmington Gymdesk portal ultraflex-wilmington.gymdesk.com/signup
   (all prices) and the Wilmington Google profile (4.9, 55 reviews; hours
   Mon-Thu 24h, Fri 12am-10pm, Sat-Sun 7am-9pm), checked 2026-11-30.
   NOTE: the "Core" plans on the Wilmington portal are described as
   "single-club access to Ultraflex Saugus", so the demo calls them
   single-club plans and points to the Dual plans for both clubs.
   Pitch angles: the Memberships page says "Check out our pricing options
   below!" but no plans or prices render under "Membership Plans"; the
   Wilmington sign-up's Core plans describe Saugus access. Also seen: both
   "Get Directions" links are labelled "(Eric's Auto Shops)"; the contact
   page lists Wilmington as Mon-Fri 4am-10pm. Photos are the club's own,
   from the Wilmington page. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "ultraflex-wilmington",
  name: "Ultraflex Wilmington",
  shortName: "Ultraflex",
  monogram: "UF",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Ultraflex team",
  website: "ultraflexus.com",
  chatSource: "Ultraflex's website, Wilmington sign-up page and Google profile",

  colors: {
    ink: "#111111",
    "ink-2": "#474747",
    "ink-3": "#8a8a8a",
    paper: "#f6f5f3",
    soft: "#ebe9e6",
    line: "#dcd9d5",
    accent: "#cf1020",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 700, headingTrack: "0.005em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Reviews", "#reviews"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Wilmington, MA · 24 hours Mon–Thu",
    title: "Serious equipment. Never overcrowded.",
    sub: "Over 15,000 lbs of free weights, 40+ plate-loaded and selectorized machines, 18 cable stations and dumbbells up to 150 lbs, seconds off exit 35 on I-93. Memberships are capped so the floor stays comfortable.",
    image: "img/hero.jpg",
    alt: "The red-and-black strength floor at Ultraflex Wilmington",
    position: "50% 55%",
    cta: "Book a free tour",
    secondary: ["See memberships", "#pricing"],
    meta: "196 Ballardvale St, Wilmington · (978) 447-5687"
  },

  offer: {
    label: "New here?",
    title: "Free tours. See it before you join.",
    sub: "Come see the floor, the machines and the deadlift platforms before you join. Want to train first? A 7-day pass is $50.",
    cta: "Book my free tour"
  },

  services: {
    eyebrow: "The gym",
    title: "Built for people who lift.",
    sub: "Only equipment from elite manufacturers: Watson, Arsenal Strength, Legend, Rogue, Hammer Strength and Life Fitness, with First Responder and Student rates.",
    items: [
      { title: "Free weights", text: "Over 15,000 lbs of free weights and dumbbells up to 150 lbs, so you never wait on the heavy end of the rack.", meta: "15,000+ lbs" },
      { title: "Machines & cables", text: "Over 40 plate-loaded and selectorized machines, plus 18 cable stations.", meta: "40+ machines" },
      { title: "Platforms & turf", text: "Three custom deadlift platforms and functional turf for pulls, sleds and conditioning.", meta: "3 platforms" },
      { title: "24-hour weekdays", text: "Open from 4am Monday straight through to 10pm Friday, and 7am–9pm on weekends.", meta: "24h Mon–Thu" }
    ],
    gallery: [
      ["img/floor.jpg", "Rows of plate-loaded machines under the hexagon lights"],
      ["img/platforms.jpg", "Custom deadlift platforms with Legend racks"],
      ["img/cables.jpg", "A dual cable station"],
      ["img/machines.jpg", "Plate-loaded machines by the front windows"],
      ["img/bench.jpg", "Bench press station"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Why Ultraflex",
    title: "Capped memberships. Top-tier machines.",
    paragraphs: [
      "Ultraflex Wilmington is a performance-driven gym for bodybuilders, athletes and everyday members. We cap our membership before the gym gets uncomfortably crowded, so you can train without waiting on equipment.",
      "We're easy to reach from Woburn, Wilmington, Andover, Tewksbury, Reading and the surrounding towns, just seconds off exit 35 on I-93, with locker rooms, showers and day-use lockers, and supplements and pre-workout drinks on site."
    ],
    chips: ["Capped membership", "Off I-93 exit 35", "Heroes & student rates"],
    image: "img/storefront.jpg",
    alt: "The Ultraflex Gym storefront at night"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Month to month, or paid in full.",
    sub: "Monthly plans have a $50 sign-up fee. Paid-in-full passes have no monthly auto-drafts. Dual plans cover both Wilmington and Saugus.",
    groups: [
      { name: "Single club", note: "Monthly + $50 sign-up", rows: [["Open monthly", "$79.99/mo"], ["6-month commit", "$64.99/mo"], ["3 months, paid in full", "$200"], ["6 months, paid in full", "$375"], ["Annual, paid in full", "$700"]] },
      { name: "Local Heroes & Campus", note: "Students, first responders, nurses, teachers", rows: [["Open monthly", "$49.99/mo"], ["6-month commit", "$44.99/mo"], ["3 months, paid in full", "$180"], ["6 months, paid in full", "$270"], ["Annual, paid in full", "$520"]] },
      { name: "Dual: both clubs", note: "Wilmington + Saugus", rows: [["Open monthly", "$109.99/mo"], ["6-month commit", "$99.99/mo"], ["Annual, paid in full", "$990"], ["Heroes & Campus monthly", "$74.99/mo"], ["7-day pass", "$50"]] }
    ],
    fine: "Prices from the Ultraflex Wilmington online sign-up. Local Heroes & Campus rates need a valid ID at sign-up. 6-month commit plans convert to month-to-month afterwards. Freezes are available, and day passes are sold at the front desk. Personal training is available for an additional fee."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything a serious lifter needs.",
    items: [
      "15,000+ lbs free weights", "Dumbbells to 150 lbs", "40+ machines", "18 cable stations", "3 deadlift platforms", "Functional turf",
      "Watson · Arsenal · Rogue", "Legend · Hammer Strength", "24 hours Mon–Thu", "Locker rooms & showers", "Personal training", "Supplements on site"
    ]
  },

  quotes: {
    eyebrow: "4.9 on Google",
    title: "What members say.",
    items: [
      ["Great hours, great pricing, and tons of new equipment at both locations. I tried a day pass and signed up immediately.", "Michael A."],
      ["Beautifully expensive equipment that you can't find in most local gyms and they will be capping membership to keep it from getting too busy.", "NoFate247"]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see the floor.",
    sub: "Tell us what you're interested in and we'll set up your free tour.",
    formTitle: "Book a free tour",
    interests: ["Free gym tour", "Single-club membership", "Dual membership (both clubs)", "Local Heroes & Campus rate", "7-day pass", "Personal training"],
    submit: "Send"
  },

  contact: {
    address: "196 Ballardvale St, Wilmington, MA 01887",
    phone: "(978) 447-5687",
    email: "info@liftuf.com",
    hours: ["Mon from 4am – Fri 10pm, 24 hours", "Sat–Sun 7am–9pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Ultraflex: prices, hours, equipment…",
    greeting: "Hi! I'm the Ultraflex Wilmington assistant. Ask me about memberships, student and first-responder rates, hours, equipment, or booking a free tour.",
    suggestions: ["How much is a membership?", "Are you open 24 hours?", "Do you have a student discount?", "Can I get a day pass?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Ultraflex team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Ultraflex team, and you'll have an email from us in a minute. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates"],
        a: "A single-club membership is $79.99 a month open-ended, or $64.99 a month with a 6-month commitment (both have a $50 sign-up fee). Prefer to pay up front? It's $200 for 3 months, $375 for 6 months or $700 for a year, with no monthly drafts.\n\nStudents, first responders, nurses and teachers get Local Heroes & Campus rates from $44.99 a month.",
        follow: "Can I get a day pass?" },
      { topic: "Heroes & student rates", weight: 3, keys: ["student", "college", "first responder", "police", "firefighter", "nurse", "teacher", "military", "discount", "heroes", "campus"],
        a: "Yes! Local Heroes & Campus rates are for active college and trade students, first responders, nurses and teachers (bring a valid ID when you sign up): $49.99 a month open-ended, $44.99 a month on a 6-month commitment, or $520 for a full year paid in full." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24 hour", "24/7", "24 7", "late night", "what time", "weekend", "early"],
        a: "We open at 4am Monday and stay open 24 hours straight through to 10pm Friday. Saturday and Sunday we're open 7am–9pm." },
      { topic: "Day & week passes", weight: 3, keys: ["day pass", "drop in", "drop-in", "one day", "guest", "visiting", "7 day", "7-day", "week pass", "try it", "trial"],
        a: "Day passes are available at the front desk. In town a little longer? A 7-day pass is $50 for unlimited access that week. You're also welcome to a free tour first." },
      { topic: "Free tour", weight: 3, keys: ["tour", "visit", "come see", "look around", "check it out", "show me"],
        a: "We'd love to show you around. Tours are free: you'll see the free weights, the machines and the deadlift platforms. When works for you? What's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machine", "dumbbell", "free weight", "rack", "platform", "deadlift", "cable", "watson", "arsenal", "rogue", "hammer", "legend", "turf"],
        a: "Over 15,000 lbs of free weights, dumbbells up to 150 lbs, 40+ plate-loaded and selectorized machines, 18 cable stations, 3 custom deadlift platforms and functional turf. It's all from elite manufacturers: Watson, Arsenal Strength, Legend, Rogue, Hammer Strength and Life Fitness." },
      { topic: "Both locations", weight: 3, keys: ["saugus", "both", "dual", "two gyms", "other location", "square one"],
        a: "Our Dual membership covers both Ultraflex Wilmington and Ultraflex Saugus (1201 Broadway, Square One Mall): $109.99 a month open-ended, $99.99 a month on a 6-month commitment, or $990 for a year paid in full. Heroes & Campus Dual starts at $69.99 a month." },
      { topic: "Crowding", weight: 3, keys: ["crowd", "busy", "packed", "wait for", "capped", "cap on"],
        a: "We cap our membership before the gym gets uncomfortably crowded, so the floor stays comfortable and you're not waiting on equipment." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "coach", "one on one", "1 on 1", "competition prep", "bodybuilding prep"],
        a: "Personal training is available on request, for an additional fee. Tell us your goals, whether that's starting out, getting stronger, losing weight or competing, and we'll match you with a trainer. What's your name?",
        capture: true },
      { topic: "Contract & freezes", weight: 2, keys: ["contract", "cancel", "freeze", "pause", "commitment", "hold"],
        a: "You can go month to month with no long-term contract, or lock in a lower rate with a 6-month commitment (it converts to month-to-month afterwards). Freezes are available too, just contact us." },
      { topic: "Amenities", weight: 2, keys: ["locker", "shower", "changing", "supplement", "pre-workout", "protein", "parking"],
        a: "We have locker rooms, showers and day-use lockers, and supplements, pre-workout drinks and bars for sale on site." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "ballardvale", "exit 35", "i-93", "route 93"],
        a: "We're at 196 Ballardvale St in Wilmington, seconds off exit 35 on I-93, easy from Woburn, Andover, Tewksbury and Reading. Call us at (978) 447-5687." }
    ]
  },

  bts: {
    sampleTopic: "Membership pricing",
    recentLeads: [["Jason Moreau", "Website chat · Heroes & student rates", "Joined"], ["Kelly Brandt", "Website form · Free gym tour", "Tour booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Ultraflex Wilmington! {asked}\n\nThe best next step is a free tour: come see the free weights, machines and deadlift platforms for yourself. We're open 24 hours from Monday 4am to Friday 10pm, and 7am–9pm on weekends.\n\nSee you on the floor,\nUltraflex Wilmington\n(978) 447-5687"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Come see the floor on a free tour.”"],
      ["Day 3", "“Want to try it first? A 7-day pass is $50 for unlimited access.”"],
      ["Day 7", "“We cap memberships to keep the gym comfortable. Want us to hold yours?”"]
    ],
    report: [["46", "new enquiries"], ["21", "toured the gym"], ["11", "new members"], ["$880", "in new monthly dues"]],
    cta: {
      title: "Want this running at Ultraflex?",
      text: "Right now, your Memberships page says “Check out our pricing options below!”, but no plans or prices appear under Membership Plans, and the single-club plans on your Wilmington online sign-up still describe access to Ultraflex Saugus. Switchboard gives every visitor the right Wilmington answer in seconds, day or night, books the tour, and follows up until they join.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
