/* Body Tech (Body Tech Fitness / Body Tech Gym), two gyms: 460 Pantigo Road,
   East Hampton NY 11937 and 240 Edgemere Street (Montauk Playhouse), Montauk NY 11954.
   Est. 1986, "longest running gym in the Hampton's". Phones: East Hampton
   631-267-8222, Montauk 631-238-5311, text 631-834-3511. Email on every page
   footer: bodytechfit@yahoo.com. Facts come from bodytechclub.com (Weebly):
   /, /about, /east-hampton, /montauk, /memberships, /hours, /classes, /trainers,
   checked 2026-12-11. A browser render found NO form on any page (contact page
   only has two map iframes); the only sign-up is a "Guest Register" link out to
   bodytechfit.cshape.net, which did not answer when tested.
   Membership rates are NOT published ("Please call front desk for membership
   rates and trainer bookings."). Home and memberships pages disagree on
   discounts (15% vs 10%) and on independent-trainer fees, so the chat sends
   those to the front desk. Photos are the club's own (home-page gallery images). */
window.CLUB = {
  slug: "body-tech-club",
  name: "Body Tech",
  shortName: "Body Tech",
  monogram: "BT",
  logo: "img/logo.png",
  contactPerson: "the front desk",
  website: "bodytechclub.com",

  colors: {
    ink: "#0b1426",
    "ink-2": "#44506a",
    "ink-3": "#8892a6",
    paper: "#f8f7f4",
    soft: "#eeece7",
    line: "#dedad2",
    accent: "#d3141b",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 800, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["Two gyms", "#services"], ["Passes & rates", "#pricing"], ["Team", "#about"], ["Plan a visit", "#book"]],

  hero: {
    eyebrow: "East Hampton & Montauk, NY · Est. 1986",
    title: "The classic gym of the Hamptons.",
    sub: "Two fully equipped gyms, open to the public, with experienced trainers and every kind of membership. Ask us anything, any hour, and we'll get you in the door.",
    image: "img/hero.jpg",
    alt: "The strength and cardio floor at Body Tech",
    position: "50% 55%",
    cta: "Ask about membership",
    secondary: ["Passes & rates", "#pricing"],
    meta: "East Hampton 631-267-8222 · Montauk 631-238-5311"
  },

  offer: {
    label: "Try it first",
    title: "10-pack for $315, and it's transferable.",
    sub: "Day passes, multi-day and week passes are available too, and a day pass can be applied to any term membership.",
    cta: "Ask about passes"
  },

  services: {
    eyebrow: "Body Tech · since 1986",
    title: "Two gyms. One membership feel.",
    sub: "Use of both locations, free weights and Cybex circuit machines, kettlebells, rowers, TRX, boxing and sleds. Open to the public.",
    items: [
      { title: "East Hampton", text: "460 Pantigo Road, across from Franey Wines. Stairmaster, bikes, ellipticals and treadmills, three racks for powerlifting and squatting, plus dumbbells, kettlebells, TRX, bosu and stability balls. Parking in rear.", meta: "631-267-8222" },
      { title: "Montauk", text: "In the Montauk Playhouse, 240 Edgemere Street. Stair climbers, spin and recumbent bikes, Life Fitness and Precor ellipticals, Concept 2 rowers, racks, free weights, lockers, showers and ample parking.", meta: "631-238-5311" },
      { title: "Personal training", text: "Experienced trainers for in-gym or home sessions, matched to your goals, with a focus on safe training that leaves you stronger for life.", meta: "Text 631-834-3511" },
      { title: "Independent trainers welcome", text: "Bring your own trainer for a low fee. Both trainer and client sign in before the session.", meta: "Front desk confirms fees" }
    ],
    gallery: [
      ["img/floor.jpg", "The cardio and strength floor at Body Tech"],
      ["img/east.jpg", "Cardio and machines at Body Tech"],
      ["img/montauk.jpg", "Rowers and cardio by the windows at Body Tech"],
      ["img/coaching.jpg", "A trainer coaching a client at the dumbbell rack"],
      ["img/squat.jpg", "A young lifter squatting under a barbell"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Why Body Tech",
    title: "The longest-running gym in the Hamptons.",
    paragraphs: [
      "Body Tech Health & Fitness has been here since 1986, with two locations, a full line of cardio and strength machines, free weights, core rooms, TRX and kettlebells, and lockers and showers at the Montauk facility. The club says it offers the lowest rates of any gym in the area and promises to beat any gym's membership prices.",
      "The trainers are some of the most experienced in the Hamptons, with a safe, realistic approach: Edwin Garcia, NASM-certified, is head trainer at Montauk, and Sarah Focarino has been a member since 1995 and a trainer for 21 years."
    ],
    chips: ["Est. 1986", "Two locations", "Open to the public", "Experienced trainers"],
    image: "img/beach.jpg",
    alt: "A Body Tech outdoor beach workout"
  },

  pricing: {
    eyebrow: "Passes & rates",
    title: "Every kind of membership.",
    sub: "Memberships for students, seniors, couples and families, plus daily, weekly and monthly options. Rates are confirmed with the front desk, and the chat can set that up for you.",
    groups: [
      { name: "Passes", note: "Both locations", rows: [["10-pack (transferable)", "$315"], ["Day, multi-day and week passes", "Available"], ["Day pass credit toward a term membership", "Yes"]] },
      { name: "Memberships", note: "Students, seniors, couples, families", rows: [["Daily, weekly and monthly", "Ask for rates"], ["Use of both locations", "Included"], ["High school students", "25% off"], ["Family of 2 or more joining together", "10% off"]] },
      { name: "Hours", note: "Check back for updates", rows: [["East Hampton Mon–Fri", "6am–9pm"], ["Montauk Mon–Fri", "6am–8pm"], ["Both Saturday", "7am–6pm"], ["Sunday (East Hampton / Montauk)", "7–5:30 / 7–4"]] }
    ],
    fine: "Senior, college, military and first responder discounts are offered; the front desk confirms the current amounts. Independent trainer fees are confirmed at the front desk."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "Everything you need to train.",
    items: [
      "Free weights", "Cybex circuit machines", "Squat and power racks", "Kettlebells", "TRX", "Rowers and ergs",
      "Boxing and sleds", "Core and stretch room", "Lockers and showers (Montauk)", "Free parking", "Personal training", "Open to the public"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Skip the phone tag.",
    sub: "Tell us what you're interested in and which gym, and the front desk gets back to you with rates and a time to stop in.",
    formTitle: "Membership inquiry or tour",
    interests: ["A tour", "Membership rates", "Day or week pass", "10-pack", "Personal training", "Bring my own trainer", "East Hampton", "Montauk"],
    submit: "Send"
  },

  contact: {
    address: "460 Pantigo Road, East Hampton, NY 11937 · 240 Edgemere Street (Montauk Playhouse), Montauk, NY 11954",
    phone: "East Hampton 631-267-8222 · Montauk 631-238-5311",
    email: "bodytechfit@yahoo.com",
    hours: ["East Hampton: Mon–Fri 6am–9pm, Sat 7am–6pm, Sun 7am–5:30pm", "Montauk: Mon–Fri 6am–8pm, Sat 7am–6pm, Sun 7am–4pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Body Tech: rates, passes, hours, a tour…",
    greeting: "Hi! I'm the Body Tech assistant. Ask me about memberships, passes, hours at East Hampton or Montauk, personal training, or setting up a tour.",
    suggestions: ["How much is a membership?", "Can I set up a tour?", "What are your hours?", "Can I bring my own trainer?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to the front desk, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership rates", weight: 2, keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "inquiry", "enroll"],
        a: "Body Tech has every type of membership, for students, seniors, couples and families, with daily, weekly and monthly options, and use of both gyms. Rates are confirmed by the front desk, so I'll have them send you the current numbers. Want a 10-pack ($315, transferable) in the meantime? What's your name?",
        capture: true },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit"],
        a: "We'd love to show you around either gym. Tell us which location and what time works and the front desk will confirm. What's your name?",
        capture: true },
      { topic: "Passes", weight: 3, keys: ["day pass", "daypass", "week pass", "multi day", "multi-day", "drop in", "drop-in", "10 pack", "10-pack", "ten pack", "pass", "try it"],
        a: "Day passes are available, plus multi-day and week passes. The 10-pack is $315 and it's transferable, and a day pass can be applied to any term membership. I'll have the front desk send current day and week pass rates. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "sunday", "saturday", "weekend"],
        a: "East Hampton: Mon–Fri 6am–9pm, Sat 7am–6pm, Sun 7am–5:30pm.\nMontauk: Mon–Fri 6am–8pm, Sat 7am–6pm, Sun 7am–4pm.\n\nThe club asks you to check back for up-to-date hours." },
      { topic: "Locations", weight: 2, keys: ["where", "address", "location", "locations", "direction", "parking", "pantigo", "edgemere", "playhouse", "east hampton", "montauk"],
        a: "Two gyms:\n• East Hampton: 460 Pantigo Road, across from Franey Wines, 631-267-8222. Parking in rear.\n• Montauk: 240 Edgemere Street in the Montauk Playhouse, 631-238-5311. Lots of parking.\n\nOne membership gives you use of both." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "private session", "home training", "training"],
        a: "Body Tech's trainers are some of the most experienced in the Hamptons, with in-gym and home training available. I'll have the front desk match you with one and send rates. What's your name?",
        capture: true },
      { topic: "Independent trainers", weight: 5, keys: ["my own trainer", "bring my trainer", "independent trainer", "outside trainer", "i'm a trainer", "i am a trainer", "trainer fee"],
        a: "Independent trainers are welcome for a low fee, and both trainer and client sign in before the session. Fees are listed two different ways on our site, so I'll have the front desk confirm the current one. What's your name?",
        capture: true },
      { topic: "Discounts", weight: 3, keys: ["discount", "senior", "military", "veteran", "first responder", "student", "college", "high school", "lifeguard", "family", "couple", "deal"],
        a: "Yes. High school students get 25% off, and a family of 2 or more joining together gets 10% off. Seniors, college students, military and first responders are also discounted, and the front desk will confirm the exact amount for you. What's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machines", "free weights", "squat", "rack", "cardio", "kettlebell", "trx", "treadmill", "rower", "sled", "boxing", "cybex", "bench"],
        a: "Both gyms have free weights, Cybex circuit machines, squat and power racks, kettlebells, TRX, rowers, and cardio equipment including treadmills, bikes and ellipticals. East Hampton has three racks; Montauk adds lockers and showers." },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "yoga", "instructor", "group fitness"],
        a: "Classes at Body Tech Montauk are run by independent instructors at the Montauk Playhouse community center, so there's no single schedule. Call Montauk at 631-238-5311 for what's running." },
      { topic: "About", keys: ["since", "history", "how long", "established", "1986", "about", "best price", "lowest"],
        a: "Body Tech has been here since 1986, the longest-running gym in the Hamptons, and promises to beat any gym's membership prices." },
      { topic: "Contact", keys: ["email", "phone", "call", "text", "contact", "reach"],
        a: "East Hampton 631-267-8222, Montauk 631-238-5311, or text 631-834-3511 with any questions. Or leave your name here and the front desk will get back to you." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Dana Whitfield", "Website chat · Membership inquiry", "Joined"], ["Marcus Lowell", "Website form · Tour, Montauk", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Body Tech! {asked}\n\nWe have two gyms, East Hampton and Montauk, with use of both, and a 10-pack is $315 if you'd like to try us first. Reply with the location and a time that works and we'll show you around.\n\nSee you soon,\nBody Tech\nEast Hampton 631-267-8222 · Montauk 631-238-5311"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here are our hours at East Hampton and Montauk.”"],
      ["Day 3", "“Want to look around first? Pick a gym and a time and we'll show you.”"],
      ["Day 7", "“A 10-pack is $315 and transferable. Want us to get you set up?”"]
    ],
    report: [["30", "new enquiries"], ["12", "toured or bought a pass"], ["7", "new members"], ["11", "answered after hours, before the front desk opened"]],
    cta: {
      title: "Want this running at Body Tech?",
      text: "Right now the Memberships page says “Please call front desk for membership rates and trainer bookings.” and the discounts differ between pages (“Seniors - 10% off” on Memberships, 15% for seniors on the home page). Switchboard answers every question in seconds, captures each membership inquiry and tour request, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
