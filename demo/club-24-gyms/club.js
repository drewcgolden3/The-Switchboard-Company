/* Club 24 Concept Gyms, a 7-location Connecticut chain (Wallingford,
   Middletown, Brookfield, Ridgefield, Newtown, Torrington, New Milford).
   This demo is built for the WALLINGFORD club: 920 South Colony Rd (Route 5),
   Wallingford CT 06492, 203-303-7281. Corporate contact on the site is a
   mailto button to club24contactus@gmail.com ("Our corporate team will
   respond ... within 24 hours"). No owner or manager named on the site.
   Facts come from club24gyms.com (/, /wallingford, /gyms-near-me,
   /wallingforddollarjoin, /join?club=9557, /freegymmembership,
   /guest-policy, /holiday-hours, /movies, /results) and the Wallingford
   Google profile (4.3, 535 reviews), checked 2026-12-06.
   Prices: Base $2.99/week + $69 enrollment, 6-month minimum (plan card on
   /wallingforddollarjoin). Base Plus $11.68 and Orange Elite (Plus) $13.80
   every 2 weeks, tax included, 10 payments (6 months) then ongoing (the
   join checkout's "See full pricing"). $59 club enhancement fee 30 days
   after joining, then yearly ($62.75 with tax). The current "$1 to join"
   promo carries an end date, so it is NOT used here.
   Guest rules conflict on the site: the Orange Elite Plus card says "Bring
   Up to 2 Guests Each Visit", /guest-policy says one free guest per visit.
   The chat avoids a number. Photos: hero from the Wallingford page, the rest
   are business-uploaded photos on the Wallingford Google profile (plates.jpg
   is a crop of one). Quotes are from the club's own home page; Jessica B.
   names Wallingford, Lisamarie F. names no club.
   Pitch angles: contact is a mailto button with a 24-hour reply promise;
   /passes-for-friends still says "HURRY, OFFER ENDS OCTOBER 31ST!".
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "club-24-gyms",
  name: "Club 24 Concept Gyms",
  shortName: "Club 24",
  monogram: "C24",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Club 24 Wallingford team",
  website: "club24gyms.com",

  colors: {
    ink: "#1e1e1e",
    "ink-2": "#4c4c4f",
    "ink-3": "#8c8c90",
    paper: "#f6f6f4",
    soft: "#fdeee8",
    line: "#e2e0dc",
    accent: "#ef4b24",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em", headingCase: "none" },

  nav: [["The club", "#services"], ["Memberships", "#pricing"], ["Amenities", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Club 24 Wallingford · Open 24/7/365",
    title: "Real gyms. Real goals. Real results.",
    sub: "Premium strength and cardio, multiple turf training zones, a Cardio Cinema and recovery suites, on a clean, modern floor that never closes. Orange Elite Plus gets you all 7 Club 24 locations.",
    image: "img/hero.jpg",
    alt: "The main training floor at Club 24 Wallingford",
    position: "50% 60%",
    cta: "Get a free week",
    secondary: ["See memberships", "#pricing"],
    meta: "920 South Colony Rd (Route 5), Wallingford · 203-303-7281"
  },

  offer: {
    label: "Try us free",
    title: "Get a free one-week pass.",
    sub: "Full access to every Club 24 location and unlimited massage zone access for a week, during staffed hours.",
    cta: "Send me a free pass"
  },

  services: {
    eyebrow: "Better clubs, better price, always open",
    title: "A serious gym with a real community.",
    sub: "Club 24 Wallingford is built for people who actually train: real equipment, room to move, and coaches on the floor when you want a hand.",
    items: [
      { title: "Strength & cardio", text: "Premium strength and cardio equipment, racks and platforms, and multiple turf training zones on a clean, modern floor.", meta: "Open 24/7/365" },
      { title: "Personal training", text: "Efficient 30-minute 1-on-1 sessions with a certified coach. Start with a free Goal Session: we measure, we listen and we map your target.", meta: "30-minute sessions" },
      { title: "Recovery suites", text: "HydroMassage lounges, Human Touch massage chairs, Normatec compression and Hyperice percussion therapy, so you bounce back faster.", meta: "Available 24/7" },
      { title: "Cardio Cinema", text: "Big-screen feature films with surround sound while you rack up the miles. A new movie every Monday, Wednesday and Friday.", meta: "Films daily" }
    ],
    gallery: [
      ["img/floor.jpg", "Racks and strength machines at Club 24 Wallingford"],
      ["img/plates.jpg", "Plates and squat racks on the training floor"],
      ["img/rack.jpg", "A plate-loaded rack station"],
      ["img/recovery.jpg", "A massage chair and percussion therapy station in the recovery zone"],
      ["img/platform.jpg", "A lifting station by the windows"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Train with a coach",
    title: "You bring the goal. We bring the plan.",
    paragraphs: [
      "Our certified coaches build a plan around your body, your goal and your schedule, with clear phases, weekly targets and progress tracked every visit. Sessions are 30 minutes, 1-on-1, and you can train mornings, late nights or any time in between.",
      "Prefer a group? Our H.Y.P.E. small group training is a heart-rate-based program that mixes functional strength and cardio intervals. Ask a team member about a complimentary session."
    ],
    chips: ["Free Goal Session", "NASM preferred facility", "AFAA preferred facility"],
    image: "img/hero.jpg",
    alt: "The training floor at Club 24 Wallingford"
  },

  pricing: {
    eyebrow: "Memberships · Wallingford",
    title: "Pick your plan.",
    sub: "Current online prices for Club 24 Wallingford. Base Plus and Orange Elite Plus are billed every two weeks (tax included), with a 6-month minimum.",
    groups: [
      { name: "Orange Elite Plus", note: "Our most popular membership", rows: [["Every 2 weeks", "$13.80"], ["Access", "24/7/365, all 7 locations"], ["Recovery zones", "Included"], ["Extras", "Guest visits, Vitabot, YANGA water"]] },
      { name: "Base Plus", note: "A flexible home club membership", rows: [["Every 2 weeks", "$11.68"], ["Access", "Home club, staffed hours"], ["Guests", "Free weekend guest visits"]] },
      { name: "Base", note: "A home club membership", rows: [["Per week", "$2.99"], ["Enrollment", "$69"], ["Minimum", "6 months"], ["Access", "Home club, staffed hours"]] }
    ],
    fine: "A $59 club enhancement fee is billed 30 days after you join, then yearly. Online-only join specials change often, so ask us for this month's offer. Guest day passes are $25."
  },

  amenities: {
    eyebrow: "What's inside",
    title: "Member-winning extras.",
    items: [
      "Open 24/7/365", "Premium strength & cardio", "Multiple turf training zones", "Racks & lifting platforms",
      "Cardio Cinema", "HydroMassage lounges", "Normatec compression", "Hyperice percussion therapy",
      "30-minute 1-on-1 training", "H.Y.P.E. small group training", "Vitabot nutrition program", "All-club access (7 locations)"
    ]
  },

  quotes: {
    eyebrow: "From our members",
    title: "Clean, friendly, never a wait.",
    items: [
      ["The Wallingford gym is very clean, the machines have a good layout, there is a nice area where movies are played and I especially enjoy the woman's section. My current work out takes about an hour and I have never had to wait for any machines.", "Jessica B."],
      ["I think that this is a great gym, the staff is so very helpful. I think the gym has everything I could need and I love the new Leg Lab. I feel very comfortable. Very happy I found this gym!", "Lisamarie F."]
    ]
  },

  book: {
    eyebrow: "Get started",
    title: "Come try Club 24 Wallingford.",
    sub: "Tell us what you're interested in and we'll get right back to you, with a free week pass if you want one.",
    formTitle: "Plan your first visit",
    interests: ["Free one-week pass", "Orange Elite Plus", "Base / Base Plus", "Personal training", "Small group training", "A tour of the club"],
    submit: "Send"
  },

  contact: {
    address: "920 South Colony Rd, Wallingford, CT 06492",
    phone: "203-303-7281",
    email: "club24contactus@gmail.com",
    hours: ["Open 24/7/365 (Orange Elite Plus)", "Staffed Mon–Fri 8am–9pm", "Staffed Sat–Sun 8am–3pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Club 24 Wallingford: prices, 24/7 access, free passes…",
    greeting: "Hi! I'm the Club 24 Wallingford assistant. Ask me about memberships, 24/7 access, the free week pass, personal training, recovery zones or anything else.",
    suggestions: ["How much is a membership?", "Can I try it free?", "Are you open 24/7?", "What's in the recovery zone?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Club 24 Wallingford team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Club 24 Wallingford team, and you'll have an email from us in a minute. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "contract", "plans"],
        a: "Here are our current online prices at Wallingford:\n• Orange Elite Plus (most popular): $13.80 every 2 weeks, with 24/7/365 access to all 7 clubs, recovery zones, guest visits, Vitabot nutrition and unlimited YANGA sports water\n• Base Plus: $11.68 every 2 weeks, home club during staffed hours, free weekend guest visits\n• Base: $2.99 a week plus $69 enrollment, home club during staffed hours\n\nBase Plus and Orange Elite Plus prices include tax. All three have a 6-month minimum, plus a $59 club enhancement fee 30 days after joining, then yearly. We often run online-only join specials, so ask us for this month's offer!",
        follow: "Can I try it free?" },
      { topic: "Free week pass", weight: 3, keys: ["free pass", "free week", "free trial", "trial", "try it", "try the gym", "try you", "day pass", "guest pass", "for free"],
        a: "Yes! Our free one-week pass gives you full access to every Club 24 location, plus unlimited massage zone access. The free pass can be used during staffed hours (Mon–Fri 8am–9pm, weekends 8am–3pm).\n\nWant me to send you one? What's your name?",
        capture: true },
      { topic: "24/7 access", weight: 3, keys: ["24/7", "24 7", "24 hour", "24-hour", "open 24", "always open", "all night", "late night", "overnight", "anytime", "around the clock", "midnight", "after hours", "holiday", "christmas", "thanksgiving", "5am", "4am", "11pm", "10pm"],
        a: "Yes. Club 24 is open 24/7/365, holidays included, for Orange Elite Plus members. Base and Base Plus memberships work out during staffed hours: Monday to Friday 8am–9pm and weekends 8am–3pm. Staffed hours are shorter on some holidays." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "staffed", "front desk", "sunday", "saturday", "weekend"],
        a: "The club is open 24/7/365 for Orange Elite Plus members. We're staffed Monday to Friday 8am–9pm and Saturday and Sunday 8am–3pm." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "coach", "one on one", "1-on-1", "goal session", "lose weight", "weight loss"],
        a: "Our certified coaches run efficient 30-minute 1-on-1 sessions, built around your body, your goal and your schedule. It starts with a free Goal Session: we measure, we listen and we map your target.\n\nWant to book yours? What's your name?",
        capture: true },
      { topic: "Small group training", weight: 3, keys: ["small group", "group training", "hype", "h.y.p.e", "class", "classes", "bootcamp", "group workout"],
        a: "Our H.Y.P.E. small group training is a heart-rate-based program combining functional strength intervals and cardio conditioning. Our small group clients often get results quicker than most members!\n\nI'll have a coach set you up with a complimentary session. What's your name?",
        capture: true },
      { topic: "Recovery zone", weight: 3, keys: ["recovery", "massage", "hydromassage", "normatec", "compression", "hyperice", "percussion", "sore", "massage chair"],
        a: "Our recovery suite has HydroMassage lounges and Human Touch massage chairs, Normatec leg compression and Hyperice percussion therapy. It's included with Orange Elite Plus and open 24/7, so you can use it after a workout or on an off day." },
      { topic: "Cardio Cinema", weight: 3, keys: ["movie", "cinema", "film", "theater", "theatre", "big screen"],
        a: "Our Cardio Cinema plays feature films on a big screen with surround sound. We start a new movie every Monday, Wednesday and Friday: Monday's runs Monday and Tuesday, Wednesday's runs Wednesday and Thursday, and Friday's runs through the weekend." },
      { topic: "Guests", weight: 3, keys: ["guest", "bring a friend", "bring my", "friend", "visitor"],
        a: "Guest visits are $25 a day. Orange Elite Plus members can bring guests for free, and Base Plus members can bring a free guest on weekends, all during staffed hours. Guests must be 18 or older, or 14+ with a parent or guardian." },
      { topic: "Other locations", weight: 2, keys: ["other location", "locations", "middletown", "brookfield", "ridgefield", "newtown", "torrington", "new milford", "all clubs", "all locations"],
        a: "Club 24 has 7 Connecticut clubs: Wallingford, Middletown, Brookfield, Ridgefield, Newtown, Torrington and New Milford. Orange Elite Plus includes unlimited use of all of them, so you can stay consistent wherever you are." },
      { topic: "Cancelling", weight: 3, keys: ["cancel", "cancellation", "end my membership"],
        a: "You can cancel in person at any Club 24 location with any staff member, or send a cancellation request online. To protect your account, we verify your identity first, then send written confirmation with your confirmation code and effective date.\n\nWant the team to help you with it? What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "colony", "route 5", "wallingford"],
        a: "We're at 920 South Colony Rd (Route 5) in Wallingford, CT 06492. Call us during staffed hours at 203-303-7281." }
    ]
  },

  bts: {
    sampleTopic: "Free week pass",
    recentLeads: [["Kevin Marchetti", "Website chat · Free week pass", "Joined"], ["Danielle Ortiz", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Club 24 Wallingford! {asked}\n\nYour free one-week pass works at all 7 Club 24 locations during staffed hours (Mon–Fri 8am–9pm, weekends 8am–3pm). Stop in and we'll show you around, including the recovery suite and Cardio Cinema.\n\nSee you soon,\nClub 24 Wallingford\n203-303-7281"
    },
    followups: [
      ["Day 1", "“Did your free pass come through, {first}? Here's what to try first.”"],
      ["Day 3", "“Have you tried the recovery suite yet? HydroMassage, Normatec and Hyperice are waiting.”"],
      ["Day 6", "“Your free week ends tomorrow. Want to lock in this month's online offer?”"]
    ],
    report: [["48", "new enquiries"], ["21", "answered outside staffed hours"], ["11", "new members"], ["$329", "in new monthly dues"]],
    cta: {
      title: "Want this running at Club 24?",
      text: "Right now, a question on your site goes through a “Click here for web requests” email button, with the promise that “our corporate team will respond … within 24 hours.” And the Send Passes to Friends page still says “Hurry, offer ends October 31st!” Switchboard answers every question in seconds, day or night, sends each lead to the right club, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
