/* Synergy Fitness Clubs, New York: one lite demo for five locations
   (Baldwin, Lynbrook, Long Beach, Upper East Side, Astoria).
   Facts come only from synergyfitclubsli.com (/faq, /contact-us, /locations/*,
   /group-fitness, /sign-up-online), synergylongbeach.com and synergyfitnyc.com
   (/ues, /astoria, /classes, /our-trainers), checked 2026-12-22.
   No membership prices are published. Class times are left out so nothing goes stale.
   Astoria's page says both "Open 24/7" and "Open 24/7 Mon-Fri", so weekends are
   sent to a phone call. Photo and logo are from synergyfitclubsli.com. */
window.CLUB = {
  slug: "synergy-fitness-clubs",
  name: "Synergy Fitness Clubs",
  shortName: "Synergy Fitness",
  monogram: "SF",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Synergy Fitness team",
  website: "synergyfitclubsli.com",

  colors: {
    ink: "#131313",
    "ink-2": "#4a4a4a",
    "ink-3": "#8a8a8a",
    paper: "#f8f7f6",
    soft: "#efedeb",
    line: "#e0ddda",
    accent: "#d81f26",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Open Sans", headingWeight: 800, headingTrack: "-0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Baldwin · Lynbrook · Long Beach · Upper East Side · Astoria",
    title: "Your fitness journey starts at Synergy.",
    sub: "Five New York clubs with cardio, strength, group classes and personal training.",
    image: "img/hero.jpg",
    alt: "Rowing machines and treadmills on a Synergy Fitness gym floor",
    position: "50% 50%",
    cta: "Get a guest pass",
    secondary: ["See memberships", "#pricing"],
    meta: "Long Island · Manhattan · Queens"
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
    formTitle: "Get a guest pass"
  },

  book: {
    eyebrow: "Guest pass",
    title: "Come try your Synergy.",
    sub: "Pick your club and tell us what you're interested in.",
    formTitle: "Get a guest pass",
    interests: ["Guest pass: Baldwin", "Guest pass: Lynbrook", "Guest pass: Long Beach", "Day pass: Upper East Side", "Day pass: Astoria", "Membership rates", "Personal training", "Just keeping in touch"],
    submit: "Request my visit"
  },

  contact: {
    address: "Baldwin · Lynbrook · Long Beach · Upper East Side · Astoria, NY",
    phone: "",
    email: "",
    hours: []
  },

  chat: {
    tip: "Hi! Ask me about any Synergy club: hours, guest passes, classes…",
    greeting: "Hi! I'm the Synergy Fitness assistant. Which club are you asking about: Baldwin, Lynbrook, Long Beach, Upper East Side or Astoria? You can also just ask your question.",
    suggestions: ["Baldwin", "Astoria", "Can I get a guest pass?", "What are your hours?", "Is there child care?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Synergy Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Synergy Fitness team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Baldwin club", weight: 4, keys: ["baldwin", "atlantic ave"],
        a: "Synergy Baldwin, 830 Atlantic Ave, Baldwin, NY 11510. (516) 771-1717.\nHours: Mon–Thu 5am–11pm, Fri 5am–9pm, Sat–Sun 6am–8pm.\nMultiple levels with cardio decks, free weights and machines, a spin room, a Pilates room, group classes, personal training and a private parking lot.\nFirst-time guest passes are free for one day (18+, living within 6 miles, valid ID)." },
      { topic: "Lynbrook club", weight: 4, keys: ["lynbrook", "merrick rd", "merrick road"],
        a: "Synergy Lynbrook, 640 Merrick Rd, Lynbrook, NY 11563. (516) 593-9100.\nHours: Mon–Fri 5am–11pm, Sat–Sun 7am–8pm.\nCardio and free weights, group classes, personal training, child care, private lockers and a private parking lot. A free one-day guest pass is offered." },
      { topic: "Long Beach club", weight: 4, keys: ["long beach", "longbeach", "park ave"],
        a: "Synergy Long Beach, 226 W Park Ave, Long Beach, NY 11561. (516) 432-6300.\nHours: Mon–Fri 5am–11pm, Sat–Sun 6am–8pm.\nTwo floors with 40+ pieces of cardio, plate-loaded and Hammer Strength machines, free weights, turf, group classes (including HIIT and hot yoga) and one-on-one personal training." },
      { topic: "Upper East Side club", weight: 4, keys: ["upper east", "2nd ave", "second ave", "manhattan", " ues "],
        a: "Synergy Upper East Side, 1781 2nd Ave, New York, NY 10128. (212) 426-0909.\nListed as open 24/7.\nClasses include HIIT, weighted Pilates, toning and yoga sculpt, and your first personal training session is free. You can request a complimentary day pass." },
      { topic: "Astoria club", weight: 4, keys: ["astoria", "queens", "broadway"],
        a: "Synergy Astoria, 23-35 Broadway, Astoria, NY 11106. (718) 267-7700.\nOpen 24/7 Monday to Friday. Please call to confirm weekend hours.\nClasses include Zumba, boxing, kickboxing and strength training, and your first personal training session is free. You can request a complimentary day pass." },
      { topic: "Guest or day pass", weight: 5, keys: ["guest pass", "day pass", "daypass", "free pass", "trial", "drop in", "drop-in", "try it", "visit", "tour"],
        a: "• Baldwin: free one-day guest pass for first-time guests 18+ living within 6 miles (valid ID)\n• Lynbrook: free one-day guest pass\n• Upper East Side and Astoria: complimentary day pass\n• Long Beach: the team will confirm pass details",
        follow: "Have someone set up my pass" },
      { topic: "Pass request", weight: 6, keys: ["set up my pass", "book a tour", "book a pass"],
        a: "Happy to set that up. What's your name?", capture: true },
      { topic: "Membership rates", weight: 5, keys: ["price", "pricing", "cost", "how much", "rates", "monthly", "per month", "membership fee", "enrollment", "dues"],
        a: "Rates depend on the club and plan, so I don't want to quote you the wrong one. I'll have the team send you current pricing. What's your name?",
        capture: true },
      { topic: "Joining", weight: 3, keys: ["join", "sign up", "signup", "become a member", "online"],
        a: "You can join at the club, and Baldwin, Lynbrook and Long Beach also have online sign-up. For the Upper East Side or Astoria, the team can get you started. Want someone to reach out?" },
      { topic: "Contracts", weight: 5, keys: ["contract", "commitment", "cancel", "month to month", "month-to-month", "how long is"],
        a: "At Baldwin and Lynbrook, memberships are a year contract. For terms at the other clubs, or anything about an existing membership, I can have the team follow up." },
      { topic: "Hours", weight: 3, keys: ["hours", "open", "close", "closing", "what time", "weekend"],
        a: "• Baldwin: Mon–Thu 5am–11pm, Fri 5am–9pm, Sat–Sun 6am–8pm\n• Lynbrook: Mon–Fri 5am–11pm, Sat–Sun 7am–8pm\n• Long Beach: Mon–Fri 5am–11pm, Sat–Sun 6am–8pm\n• Upper East Side: listed as open 24/7\n• Astoria: 24/7 Mon–Fri, call (718) 267-7700 for weekends" },
      { topic: "24-hour access", weight: 5, keys: ["24 hour", "24-hour", "24/7", "24 7", "open 24", "all night", "overnight", "late night"],
        a: "The Upper East Side club is listed as open 24/7, and Astoria is open 24/7 Monday to Friday. Baldwin, Lynbrook and Long Beach have set hours, with weekday doors open 5am." },
      { topic: "Personal training", weight: 4, keys: ["personal train", "trainer", "training session", "one on one", "1 on 1", "coach"],
        a: "All five clubs offer personal training. At the Upper East Side and Astoria your first session is free. On Long Island, trainers work with you one-on-one or in small group team training. Which club suits you?",
        follow: "Match me with a trainer" },
      { topic: "Trainer match", weight: 6, keys: ["match me"],
        a: "Great, the team will match you with a trainer. What's your name?", capture: true },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "yoga", "zumba", "spin", "pilates", "boxing", "hiit", "group fitness", "schedule"],
        a: "Every club has group classes:\n• Baldwin and Lynbrook: including Zumba, yoga, Pilates and spin\n• Long Beach: including HIIT, body building and hot yoga\n• Upper East Side: including HIIT, weighted Pilates and yoga sculpt\n• Astoria: including Zumba, boxing and kickboxing\nSchedules can change, so check your club's current one." },
      { topic: "Seniors", weight: 5, keys: ["senior", "65", "older adult"],
        a: "Our Long Island clubs offer several daytime Senior Fitness classes for members 65+. Which club is closest to you? I can have someone send the current times." },
      { topic: "Child care", weight: 5, keys: ["child care", "childcare", "daycare", "day care", "babysit", "kids"],
        a: "Child care is listed for our Lynbrook club, (516) 593-9100. For the other clubs, or for child care times, I can have the team confirm." },
      { topic: "Parking", weight: 5, keys: ["parking", "park my car", "where to park"],
        a: "Baldwin and Lynbrook have a full private off-street parking lot. For Long Beach, the Upper East Side or Astoria, I can have the team confirm your options." },
      { topic: "Family rates", weight: 6, keys: ["family", "spouse", "couple", "wife", "husband", "group discount", "partner"],
        a: "Baldwin and Lynbrook offer group and family discounted membership rates. The team can give you the details for your household. What's your name?",
        capture: true },
      { topic: "Locations", weight: 2, keys: ["where", "location", "locations", "address", "which gym", "near me", "closest"],
        a: "• Baldwin: 830 Atlantic Ave\n• Lynbrook: 640 Merrick Rd\n• Long Beach: 226 W Park Ave\n• Upper East Side: 1781 2nd Ave\n• Astoria: 23-35 Broadway\nWhich one is closest to you?" }
    ]
  },

  bts: {
    sampleTopic: "Guest pass: Baldwin",
    recentLeads: [["Dana Whitfield", "Website form · Guest pass: Lynbrook", "Booked"], ["Marcus Lowell", "Website chat · Membership rates", "Joined"], ["Elena Voss", "Website chat · Day pass: Astoria", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Synergy Fitness! {asked}\n\nReply with the club that's closest to you (Baldwin, Lynbrook, Long Beach, Upper East Side or Astoria) and a day that works, and we'll get your visit set up.\n\nSee you soon,\nSynergy Fitness Clubs"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's what your nearest Synergy club offers.”"],
      ["Day 3", "“Want to try the club first, {first}? Pick a day for your guest pass.”"],
      ["Day 7", "“Thinking about personal training, {first}? We can match you with a trainer.”"]
    ],
    report: [["64", "new enquiries"], ["29", "guest passes requested"], ["14", "new members"], ["5", "clubs in one inbox"]],
    cta: {
      title: "Want this running at Synergy Fitness?",
      text: "Switchboard answers questions for every club in seconds, captures each lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
