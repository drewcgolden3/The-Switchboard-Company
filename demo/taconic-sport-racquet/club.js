/* Taconic Sport & Racquet, 190 Old Sylvan Lake Road, Hopewell Junction, NY 12533.
   Facts come from taconicracquet.com only, checked 2026-12-21: /contact,
   /hours-of-operation, /membership, /court-rates, /private-lessons, /drop-in-tennis,
   /intro-to-tennis-for-adult-beginners, /tsr-junior-program, /court-kids, /tot-tennis,
   /pickleball, /pickleball-membership-2, /pickleball-court-rental-rates-and-hours,
   /season-courts, /pro-shop, /schedule-your-free-evaluation-now, /membership-cancellation.
   Court Rates page says the indoor non-member guest fee is $28; Policies page still
   says $25. The demo uses $28. Don't add claims beyond those pages.
   hero.jpg is the club's own "Free hitting session" graphic. */
window.CLUB = {
  slug: "taconic-sport-racquet",
  name: "Taconic Sport & Racquet",
  shortName: "Taconic",
  monogram: "TSR",
  logo: "img/logo.png",
  contactPerson: "the Taconic front desk",
  website: "taconicracquet.com",

  colors: {
    ink: "#0d1b33",
    "ink-2": "#46546e",
    "ink-3": "#8793a9",
    paper: "#f7f9fc",
    soft: "#e9eef7",
    line: "#d8e0ee",
    accent: "#0b4fb3",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [],

  hero: {
    eyebrow: "Hopewell Junction, NY · Tennis and pickleball",
    title: "More than just tennis.",
    sub: "6 indoor and 11 outdoor tennis courts, pickleball, lessons and junior programs, with a free hitting session for new tennis players.",
    image: "img/hero.jpg",
    alt: "Try Tennis: free 30-minute hitting session at Taconic Sport & Racquet",
    position: "50% 50%",
    cta: "Book a free hitting session",
    secondary: ["See memberships", "#pricing"],
    meta: "190 Old Sylvan Lake Road, Hopewell Junction · Courts 7am–10pm weekdays, 7:30am–10pm weekends · 845-226-8485"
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
    formTitle: "Book a free hitting session"
  },

  book: {
    eyebrow: "Free hitting session",
    title: "New to Taconic? Start with a free 30 minutes.",
    sub: "Tell us a bit about you and what you'd like to play. We'll reach out to set it up.",
    formTitle: "Book a free hitting session",
    interests: ["Free 30-minute hitting session", "Tennis membership", "Pickleball", "Junior Tennis Academy", "Court Kids (ages 3–7)", "Private or semi-private lesson", "Season court", "Just keeping in touch"],
    submit: "Request my session"
  },

  contact: {
    address: "190 Old Sylvan Lake Road, Hopewell Junction, NY 12533",
    phone: "845-226-8485",
    email: "info@taconicracquet.com",
    hours: ["Courts Mon–Fri 7am–10pm", "Courts Sat–Sun 7:30am–10pm"]
  },

  chat: {
    tip: "Hi! Ask me about courts, memberships, lessons, juniors or pickleball…",
    greeting: "Hi! I'm the Taconic Sport & Racquet assistant. Ask me about tennis, pickleball, junior programs, court time, or a free hitting session.",
    suggestions: ["Do I have to be a member to play?", "Is there a free trial?", "What's the junior program?", "How does pickleball work?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Taconic team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Taconic team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free hitting session", weight: 3, keys: ["free", "trial", "hitting session", "evaluation", "try tennis", "first time", "new player", "what level", "my level", "tour", "visit"],
        a: "Players new to Taconic get a free 30-minute tennis hitting session with a pro. Afterwards you're given a level and we help find the programs that fit. I'll get that set up. What's your name?",
        capture: true },
      { topic: "Non-members", weight: 3, keys: ["be a member", "non-member", "non member", "nonmember", "without a membership", "without membership", "guest", "public", "walk in"],
        a: "No, courts can be rented by members and non-members. Non-members pay a guest fee on top of the court fee: indoors $28 per person ($14 Monday–Friday 1:30–3pm), outdoors $40 per person per day. Non-members can book 48 hours ahead, members 7 days ahead." },
      { topic: "Tennis membership", weight: 2, keys: ["membership", "join", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "couple", "family"],
        a: "Tennis membership with a 12-month commitment:\n• Individual: $68.25 a month\n• Couple: $105\n• Family: $131.25\n\nNo-commitment (September to April): $90, $140 and $170. Junior membership is $50 a month. Members get free outdoor court time in summer (limits apply), free pickleball membership and summer pool use.",
        follow: "Is there a free trial?" },
      { topic: "Court rental", weight: 3, keys: ["court rate", "court rental", "rent a court", "book a court", "court time", "reserve", "indoor court", "outdoor court", "how many courts"],
        a: "We have 6 indoor and 11 outdoor hard courts. For members, indoor time is $46 an hour and outdoor is free. Non-members also pay a guest fee. Cancel at least 24 hours ahead to avoid being charged." },
      { topic: "Pickleball", weight: 3, keys: ["pickleball", "pickle ball", "paddle", "dink"],
        a: "We have indoor and outdoor pickleball courts, pick-up games and lessons. Annual pickleball membership is $225 individual or $400 couple, and it auto-renews. Indoor court time is $7.50 per person per hour for members and $15 for non-members (court minimums apply). Call 845-226-8485 to book a court." },
      { topic: "Junior Academy", weight: 3, keys: ["junior", "academy", "my son", "my daughter", "my kid", "kids", "child", "teen"],
        a: "The Junior Tennis Academy is for ages 7–18, no experience needed, following the USTA red, orange, green and yellow ball pathway. Players get an assigned class plus a free Friday Play Day. Ages 3–7 have Court Kids. I can pass your class inquiry to the team. What's your name?",
        capture: true },
      { topic: "Court Kids & tots", weight: 3, keys: ["court kids", "tot", "toddler", "preschool", "mommy", "little one", "year old", "age 3", "age 4", "age 5"],
        a: "Court Kids is for ages 3–7: a 10-week session is $225, with a free racquet for players new to the program. Mommy & Me Tot Tennis (any caregiver) is $20 per class with no commitment, Mondays and Thursdays 11–12 and Sundays 1–2." },
      { topic: "Adult beginners", weight: 3, keys: ["beginner", "never played", "learn to play", "intro", "starting out", "adult class", "clinic"],
        a: "Intro to Tennis is $20 a class for members and non-members, with no commitment: Thursdays 7–8pm, Fridays 11:30–12:30 and Saturdays 11–12. Loaner racquets are available. Call ahead to get on the roster, with a card on file." },
      { topic: "Private lessons", weight: 3, keys: ["private", "lesson", "coach", "semi-private", "one on one", "1 on 1", "instructor", "pro lesson"],
        a: "One-hour private lessons are $118 member / $138 non-member with a Staff Pro, and $150 / $180 with a Senior Pro. A 30-minute lesson with a Staff Pro is $71 / $83. Semi-private starts at $64 per player for members." },
      { topic: "Drop-ins", weight: 3, keys: ["drop-in", "drop in", "dropin", "live ball", "singles slam", "drill"],
        a: "Drop-ins are weekly drill-and-play sessions with no long-term commitment: $32 member / $48 non-member (Singles Slam $48 / $65). Register ahead; non-members go on a wait list first." },
      { topic: "Season courts", weight: 3, keys: ["season court", "season contract", "weekly court", "same time every week", "find a group"],
        a: "A season court locks in the same day and time every week, September to May (34 weeks). No group? The team can try to find one for you. I'll pass this along for availability and pricing. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "are you open", "open", "close", "closing", "what time"],
        a: "Courts can be reserved 7am–10pm Monday–Friday and 7:30am–10pm Saturday and Sunday. Opening and closing times can change with bookings and staffing." },
      { topic: "Pro shop & stringing", weight: 3, keys: ["pro shop", "string", "racquet", "racket", "grip", "demo"],
        a: "The lobby pro shop carries Babolat and Head racquets, balls and pickleball paddles. We do custom stringing and re-gripping, and you can demo racquets when you come to play." },
      { topic: "Cancelling", weight: 3, keys: ["cancel", "contract", "commitment", "freeze", "hold", "medical"],
        a: "No-commitment membership needs 30 days' written notice to info@taconicracquet.com. Annual members who leave early are back-charged the no-commitment rate. Holds are $15 a month (up to 3 months a year), and medical holds are free with a doctor's note." },
      { topic: "Pool", weight: 3, keys: ["pool", "swim"],
        a: "Tennis members get free use of the pool in summer. Junior memberships and pickleball memberships don't include it." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "hopewell", "phone"],
        a: "We're at 190 Old Sylvan Lake Road, Hopewell Junction, NY 12533. Phone 845-226-8485." }
    ]
  },

  bts: {
    sampleTopic: "Free hitting session",
    recentLeads: [["Dana Whitfield", "Website form · Free hitting session", "Booked"], ["Marcus Lowell", "Website chat · Tennis membership", "Joined"], ["Priya Raman", "Website chat · Junior Academy", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Taconic Sport & Racquet! {asked}\n\nWe're at 190 Old Sylvan Lake Road in Hopewell Junction, with courts from 7am weekdays and 7:30am weekends. Reply with a day and time that works and we'll get you on court.\n\nSee you soon,\nTaconic Sport & Racquet\n845-226-8485"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how lessons, drop-ins and membership work.”"],
      ["Day 3", "“Ready to hit, {first}? Pick a time for your free 30-minute session.”"],
      ["Day 7", "“Still thinking it over, {first}? We're happy to help you find the right program for your level.”"]
    ],
    report: [["38", "new enquiries"], ["17", "booked a hitting session"], ["9", "new members"], ["$614", "in new monthly dues (9 × Individual)"]],
    cta: {
      title: "Want this running at Taconic?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they get on court.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
