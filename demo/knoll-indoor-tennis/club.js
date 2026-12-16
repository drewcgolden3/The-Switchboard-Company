/* Knoll Indoor Tennis Club, 1130 Knoll Road, Lake Hiawatha (Boonton), NJ 07034.
   Facts come only from knolltennis.com, checked 2026-12-16: /, /contract-time-and-membership-rates,
   /learn-to-play-classes, /court-reserve-app, /contact and the Summer Camp 2026 page.
   The site is long paragraphs; this demo breaks them into courts, programs, memberships and camps.
   Court rates, clinic schedules and registration forms are PDFs or "call/email", so they are not
   reproduced. The one photo is the club's own aerial shot of its four blue courts (cropped).
   No logo file, so wordmark. Don't add claims that aren't in those pages. */
window.CLUB = {
  slug: "knoll-indoor-tennis",
  name: "Knoll Indoor Tennis Club",
  shortName: "Knoll Tennis",
  monogram: "KITC",
  logo: null,
  logoName: true,
  contactPerson: "the club",
  website: "knolltennis.com",

  colors: {
    ink: "#0e2233",
    "ink-2": "#44566a",
    "ink-3": "#8493a3",
    paper: "#f6f9fc",
    soft: "#e8f0f7",
    line: "#d5e1ec",
    accent: "#1181c8",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["Courts & programs", "#services"], ["Camp day", "#schedule"], ["Memberships", "#pricing"], ["Get in touch", "#book"]],

  hero: {
    eyebrow: "Lake Hiawatha (Boonton), NJ · Indoor tennis",
    title: "Four indoor courts. Find what you need in seconds.",
    sub: "Courts, Learn-to-Play clinics, memberships and summer camp, each on its own card with the facts the club publishes and a quick way to ask.",
    image: "img/hero.jpg",
    alt: "Aerial view of the four blue indoor courts at Knoll Indoor Tennis Club",
    position: "50% 50%",
    cta: "Ask about contract time",
    secondary: ["See programs", "#services"],
    meta: "1130 Knoll Road, Lake Hiawatha · 973-335-6200"
  },

  offer: {
    label: "2026-2027 season",
    title: "Contract times are still available.",
    sub: "Reserve a time for the full 34-week season. Availability is limited, so call or email to secure your spot.",
    cta: "Ask about a time"
  },

  services: {
    eyebrow: "Courts, coaching, memberships and camp",
    title: "Everything at Knoll, at a glance.",
    sub: "The club's long pages, broken into clear cards. Tap a topic in the chat for the details.",
    items: [
      { title: "4 indoor courts", text: "Four well-maintained blue indoor courts, always air-conditioned. Book a court in the CourtReserve app.", meta: "CourtReserve app · free" },
      { title: "Contract time", text: "Reserve seasonal court time for 34 weeks of play, from Thursday, September 10, 2026 to Sunday, May 20, 2027.", meta: "Call or email to secure a spot" },
      { title: "Learn-to-Play clinics", text: "A year-round program for kids and adults, led by PTR-certified coach Mitch Rubenstein and his team. Groundstrokes, serves, volleys and overheads, for every level.", meta: "Kids & adult clinics" },
      { title: "Four ability levels", text: "Beginner, Advanced Beginner, Intermediate and Advanced, so every player is placed where they will learn the most.", meta: "Placed by readiness" },
      { title: "Annual membership", text: "Required with contract time. Includes the option to reserve seasonal time, clubhouse use at all times and exclusive invites to member events.", meta: "Individual $75 · Family $150" },
      { title: "Summer camp", text: "An annual camp run for over 19 years with coach Gene Molina, now with coach Justin Cook. Ages 9-18, beginner to intermediate, half or full day by the week.", meta: "Weekly sessions, mid-June to mid-August" }
    ],
    gallery: [
      ["img/hero.jpg", "The four blue indoor courts, seen from above"],
      ["img/court-1.jpg", "Court one with players on it"],
      ["img/court-2.jpg", "Courts two and three"],
      ["img/court-3.jpg", "Court three and four with players"],
      ["img/court-4.jpg", "Players on the far courts"]
    ]
  },

  schedule: {
    eyebrow: "Summer camp",
    title: "A camp day, hour by hour.",
    sub: "The structure of the club's annual camp, from the 2026 camp page. Camp runs weekly, Monday to Friday, with half-day and full-day options.",
    dayNote: "Full day is 9am-3pm Monday to Thursday; half day is 9am-1pm. Fridays are 12pm-3pm for both. Lunch is not provided.",
    days: [
      { day: "Monday-Thursday", classes: [
        ["9-10am", "Warm up", "short-court drills and games"],
        ["10-11am", "Groundstroke development", "forehand and backhand drills"],
        ["11am-1pm", "Singles and doubles", "groundstroke games, serve and return"],
        ["1-2pm", "Lunch and video games", "full day only; courts open too"],
        ["2-3pm", "Match play and games", "full day only; incl. dodgeball and pickleball"]
      ] },
      { day: "Friday", classes: [["12-3pm", "Tournament match play", "all campers"]] }
    ]
  },

  about: {
    eyebrow: "Coaching",
    title: "Built around fundamentals.",
    paragraphs: [
      "Learn-to-Play runs all year for kids and adults, led by PTR-certified coach Mitch Rubenstein with a team of coaches and assistant coaches.",
      "Advancement is a decision based on readiness, not a reward. Students move up when they have a strong foundation and can show the skills required at their current level."
    ],
    chips: ["Kids & adults", "Beginner to Advanced", "PTR-certified lead coach", "Runs all year"],
    image: "img/court-5.jpg",
    alt: "The indoor courts at Knoll Indoor Tennis Club"
  },

  pricing: {
    eyebrow: "Memberships and camp",
    title: "Membership fees at a glance.",
    sub: "The annual membership is required when you purchase contract time. Contract time rates are not posted; call or email for them.",
    groups: [
      { name: "Annual membership", note: "Required with contract time", rows: [["Individual", "$75"], ["Family (2 adults & children under 18)", "$150"], ["Seniors 60 & over", "$35"], ["Parsippany residents", "Free"]] },
      { name: "Membership privileges", note: "Included", rows: [["Reserve seasonal court time", "Option"], ["Clubhouse facilities", "At all times"], ["Member events", "Exclusive invites"]] },
      { name: "Contract season 2026-2027", note: "34 weeks of play", rows: [["Starts", "Thu, Sept 10, 2026"], ["Ends", "Sun, May 20, 2027"], ["Off for contracts", "Nov 26, and Dec 19 to Jan 1"]] },
      { name: "Summer camp 2026", note: "Per student per week, registered before June 22", rows: [["Half day", "$500"], ["Full day", "$600"], ["After June 22: half / full", "$550 / $650"]] }
    ],
    fine: "Contract days off are available on an open time basis. Camp rates are from the 2026 camp page; ask the club about the next summer."
  },

  amenities: {
    eyebrow: "At the club",
    title: "What's on offer.",
    items: ["4 indoor courts", "Air-conditioned courts", "CourtReserve booking app", "Contract time", "Learn-to-Play clinics", "Kids & adult programs", "Summer camp", "Clubhouse for members", "Member events"]
  },

  quotes: null,

  book: {
    eyebrow: "Get in touch",
    title: "Tell us what you're looking for.",
    sub: "Pick a topic and the club will reply with the details, so you aren't scrolling through long pages or PDFs.",
    formTitle: "Ask the club",
    interests: ["Contract time", "Annual membership", "Learn-to-Play (kids)", "Learn-to-Play (adults)", "Summer camp", "Booking a court"],
    submit: "Send"
  },

  contact: {
    address: "1130 Knoll Road, Lake Hiawatha, Boonton, NJ 07034",
    phone: "973-335-6200",
    email: "knolltennisclub@gmail.com",
    hours: ["Call or email to ask about contract times"]
  },

  chat: {
    tip: "Hi! Ask me about courts, clinics, memberships or camp…",
    greeting: "Hi! I'm the Knoll Indoor Tennis Club assistant. Ask me about courts, Learn-to-Play clinics, memberships or summer camp.",
    suggestions: ["How much is a membership?", "Tell me about the kids clinics", "How do I book a court?", "What's summer camp like?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the club get back to you directly.",
    done: "Got it, {first}! I've passed this to the club, and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Annual membership", weight: 3, keys: ["membership", "annual", "member fee", "family membership", "senior", "parsippany", "resident", "how much is a membership"],
        a: "The annual membership is required when you purchase contract time:\n• Individual: $75\n• Family (2 adults and children under 18): $150\n• Seniors 60 and over: $35\n• Parsippany residents: free\n\nIt includes the option to reserve seasonal time, clubhouse use at all times and exclusive invites to member events.",
        follow: "How does contract time work?" },
      { topic: "Contract time", weight: 3, keys: ["contract", "seasonal", "season", "reserve time", "34 week", "34-week", "reserved time", "contract time"],
        a: "Contract time gives you a reserved time for a full 34 weeks of play, from Thursday, September 10, 2026 to Sunday, May 20, 2027. Contracts are off Thanksgiving (Nov 26) and from Dec 19 to Jan 1, but those days are available on an open time basis.\n\nThe club says contract times are still available but limited. Contract time rates aren't posted, so I'll have the club send them. What's your name?",
        capture: true },
      { topic: "Booking a court", weight: 3, keys: ["book a court", "court reserve", "courtreserve", "app", "book court", "reserve a court", "download", "play tonight"],
        a: "Download the free CourtReserve app from the Apple App Store or Google Play, make an account, then look up Knoll Indoor Tennis Club in the club locator. Done!" },
      { topic: "Courts", weight: 2, keys: ["courts", "how many courts", "air condition", "indoor", "surface", "blue"],
        a: "Knoll has four well-maintained blue indoor courts, always air-conditioned." },
      { topic: "Learn-to-Play clinics", weight: 3, keys: ["clinic", "clinics", "learn to play", "learn-to-play", "lessons", "lesson", "kids clinic", "adult clinic", "coaching", "coach"],
        a: "The Learn-to-Play clinics run all year for kids and adults, led by PTR-certified coach Mitch Rubenstein and his team. They cover groundstrokes, serves, volleys and overheads for players at every level.\n\nWinter 2027 kids and adult schedules and registration forms are posted as PDFs, and some spots are still available. Want the club to reach out? What's your name?",
        capture: true },
      { topic: "Ability levels", weight: 3, keys: ["level", "levels", "beginner", "intermediate", "advanced", "my level", "ability", "move up", "advance", "advancement"],
        a: "Clinics use four levels: Beginner, Advanced Beginner, Intermediate and Advanced. Students move up when they have a strong foundation and can consistently show the skills required at their current level. Advancement is a decision based on readiness, not a reward." },
      { topic: "Summer camp", weight: 3, keys: ["camp", "summer", "ages", "half day", "full day", "campers", "gene", "justin", "week of camp"],
        a: "The club's annual summer camp has run for over 19 years with coach Gene Molina, now with coach Justin Cook. It's for ages 9-18, beginner to intermediate, on the four indoor courts. You pick half day or full day by the week.\n\nLast summer's camp ran from June 22 to August 14, with 2026 weekly rates of $500 half day and $600 full day if registered early. Want the club to send next summer's details? What's your name?",
        capture: true },
      { topic: "Camp day", weight: 3, keys: ["camp day", "camp schedule", "lunch", "video game", "dodgeball", "pickleball", "friday tournament", "camp hours"],
        a: "Camp runs Monday to Thursday, 9am-1pm for half day and 9am-3pm for full day. Fridays are 12pm-3pm for everyone, with tournament-style match play. Full-day campers get lunch and video games from 1-2pm (lunch is not provided), then match play and games like dodgeball and pickleball from 2-3pm." },
      { topic: "Camp pricing", weight: 3, keys: ["camp cost", "camp price", "camp rate", "how much is camp", "camp fee"],
        a: "The 2026 camp was $500 per student per week for half day and $600 for full day if registered before June 22; after that it was $550 and $650. I'll have the club send current camp details. What's your name?",
        capture: true },
      { topic: "Coaching team", weight: 2, keys: ["mitch", "rubenstein", "coaches", "who teaches", "staff", "ptr"],
        a: "Learn-to-Play is led by PTR-certified coach Mitch Rubenstein with a team of coaches and assistant coaches. Summer camp is run by teaching pros Gene Molina and Justin Cook, both certified U.S.P.T.A. professionals." },
      { topic: "Location and contact", keys: ["where", "address", "location", "directions", "phone", "call", "email", "contact", "boonton", "lake hiawatha"],
        a: "We're at 1130 Knoll Road, Lake Hiawatha (Boonton), NJ 07034. Call 973-335-6200 or email knolltennisclub@gmail.com." }
    ]
  },

  bts: {
    sampleTopic: "Contract time",
    recentLeads: [["Karen Whitfield", "Website chat · Contract time", "Booked"], ["Dan Ostrowski", "Website form · Learn-to-Play (kids)", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Knoll Indoor Tennis Club! {asked}\n\nContract times for the 2026-2027 season are limited, so reply with the days and times you'd like and we'll tell you what's open.\n\nSee you on court,\nKnoll Indoor Tennis Club\n973-335-6200"
    },
    followups: [
      ["Day 1", "“Still looking for a time, {first}? Here's how contract time and membership work.”"],
      ["Day 3", "“Want help picking a clinic level? Tell us about your player and we'll point you to one.”"],
      ["Day 7", "“We'd love to get you on court. Want us to hold a time?”"]
    ],
    report: [["28", "new enquiries"], ["12", "asked about contract time"], ["7", "joined a clinic or contract"], ["$525", "in new annual memberships (7 × $75 individual)"]],
    cta: {
      title: "Want this running at Knoll Tennis?",
      text: "Your camp page still says “Sign up before June 22nd for a discounted price!” while the menu says “Was A Great Success! See you Next Summer!”, and the membership page says “call or email to secure your spot!” Switchboard answers those questions the moment they're asked, captures the lead, and follows up, day or night.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
