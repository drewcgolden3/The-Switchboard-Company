/* Moorestown Tennis Club, 15 Twosome Drive, Moorestown NJ 08057.
   Facts come from moorestowntennisclubnj.com (http only), checked 2026-12-19:
   home, membershiprates2026, adultfall2026, winterjuniorprogramming27, Pickleball27, Staff25.
   Junior prices on the site conflict between blocks, so the chat does not quote them.
   Hours are not published. Photo and logo are the club's own. */
window.CLUB = {
  slug: "moorestown-tennis-club-nj",
  name: "Moorestown Tennis Club",
  shortName: "Moorestown Tennis",
  monogram: "MT",
  logo: "img/logo.jpg",
  contactPerson: "the Moorestown Tennis Club team",
  website: "moorestowntennisclubnj.com",

  colors: {
    ink: "#141f4d",
    "ink-2": "#46527a",
    "ink-3": "#8a93ad",
    paper: "#f8f9fb",
    soft: "#ebeef6",
    line: "#dbe0ec",
    accent: "#1f7a43",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Open Sans", headingWeight: 700, headingTrack: "0", headingCase: "none" },

  nav: [],

  hero: {
    eyebrow: "Moorestown, NJ",
    title: "Tennis for every age and level.",
    sub: "Junior and adult programs, lessons, court rental and pickleball.",
    image: "img/hero.jpg",
    alt: "A junior tennis group with their coaches on court at Moorestown Tennis Club",
    position: "50% 60%",
    cta: "Book a free evaluation",
    secondary: ["See memberships", "#pricing"],
    meta: "15 Twosome Drive, Moorestown · 856-234-8484"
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
    formTitle: "Book a free evaluation"
  },

  book: {
    eyebrow: "Book a free evaluation",
    title: "Come play.",
    sub: "Request a free evaluation and tour, and tell us what you're interested in.",
    formTitle: "Book a free evaluation",
    interests: ["Free evaluation and tour", "Junior programs", "Adult clinics and leagues", "Private lessons", "Pickleball", "Court rental", "Just keeping in touch"],
    submit: "Request my evaluation"
  },

  contact: {
    address: "15 Twosome Drive, Moorestown, NJ 08057",
    phone: "856-234-8484",
    email: "moorestowntennisclubnj@gmail.com",
    hours: []
  },

  chat: {
    tip: "Hi! Ask me anything about Moorestown Tennis Club: juniors, clinics, court rates…",
    greeting: "Hi! I'm the Moorestown Tennis Club assistant. Ask me about memberships, junior and adult programs, court rental, pickleball, or a free evaluation.",
    suggestions: ["How much is a court?", "Are there adult clinics?", "What does membership cost?", "Can I get a free evaluation?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the club get back to you directly.",
    done: "Got it, {first}! I've passed this to the club, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free evaluation", weight: 3, keys: ["evaluation", "evaluate", "tour", "assessment", "placement", "try it", "come by", "stop by", "visit", "first time"],
        a: "We offer a free evaluation and tour of the club, and new memberships include a free evaluation with one of our certified pros. I can set that up. What's your name?",
        capture: true },
      { topic: "Court rental", weight: 3, keys: ["court", "rent a court", "court time", "book a court", "reserve", "per hour", "prime time", "senior"],
        a: "Court rental per hour:\n• Prime time $60: Mon–Fri 9am–12pm and 4–8pm, weekends until 2pm\n• Non-prime $50: Mon–Fri 7–9am, 12–4pm and 8–10pm, weekends from 2pm\n• Seniors 65+ $40: Mon–Fri 1–3pm\n\nNon-member guests pay a $10 fee. Call 856-234-8484 to reserve." },
      { topic: "Membership", weight: 2, keys: ["membership", "member", "join", "how much is a membership", "family plan", "family membership"],
        a: "2026–27 memberships:\n• Adult: $200\n• Junior (orange ball and above): $150\n• Family: $450\n\nNew memberships include a free evaluation with a certified pro.",
        follow: "Can I get a free evaluation?" },
      { topic: "Adult clinics", weight: 3, keys: ["adult", "clinic", "drop in", "drop-in", "drill", "live ball", "10 pack", "ten pack"],
        a: "Adult drop-in clinics run year round at $40 for members (plus a $10 guest fee for non-members). Members can buy a 10-pack for $350.\n\n• Mon 9–10:30am (3.0+)\n• Tue 7–8:30pm (3.5+)\n• Thu 9–10:30am and 7–8:30pm (3.0+)\n• Sat 8:30–10am (3.0–4.5)\n• Sun 10:30am–12pm (3.0+)" },
      { topic: "Private lessons", weight: 3, keys: ["private", "lesson", "one on one", "1 on 1", "coaching"],
        a: "Private lessons are $105 for an hour or $60 for half an hour, and a 10-hour package is $1,000. I can have the club match you with a pro. What's your name?",
        capture: true },
      { topic: "Junior programs", weight: 3, keys: ["junior", "kid", "child", "daughter", "my son", "youth", "red ball", "orange ball", "green ball", "beginner child", "years old"],
        a: "We run junior programs from red ball for young beginners through orange, green and yellow ball up to an invite-only performance group. The club will confirm the right class, times and price. What's your name?",
        capture: true },
      { topic: "Leagues", weight: 3, keys: ["league", "ladder", "usta", "doubles", "singles", "match play", "matchplay", "partner"],
        a: "We have in-house leagues and ladders plus USTA play, in singles, doubles and mixed doubles. I can have the club get you set up. What's your name?",
        capture: true },
      { topic: "Pickleball", weight: 3, keys: ["pickleball", "pickle ball", "open play", "paddle"],
        a: "Pickleball open play:\n• Mon 10:30am–12:30pm (3.5)\n• Tue 11:30am–12:30pm (beginners)\n• Wed 10:30am–12:30pm (3.5)\n\nTo sign up, contact our pickleball coordinator, Denise Donald, at 856-425-5656." },
      { topic: "Tournaments & socials", weight: 3, keys: ["tournament", "round robin", "social", "event", "showcase", "championship"],
        a: "We hold USTA and UTR junior tournaments, junior showcases, adult round robins and annual club championships. I can have the club send you what's coming up. What's your name?",
        capture: true },
      { topic: "Summer", weight: 3, keys: ["summer", "camp", "june", "july", "august"],
        a: "From mid-June through the end of August, no membership is required and there are no guest fees. For summer programs, leave your name and the club will send details. What's your name?",
        capture: true },
      { topic: "Coaches", weight: 3, keys: ["coach", "pros", "staff", "instructor", "director", "who teaches"],
        a: "George Crouse is our Head Tennis Director and oversees adult and junior programs. The pro team also includes Ike Johnson, Dustin Broom, JT Taylor and Joey Del Valle." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "located", "phone", "call"],
        a: "We're at 15 Twosome Drive, Moorestown, NJ 08057. Call us at 856-234-8484." }
    ]
  },

  bts: {
    sampleTopic: "Free evaluation",
    recentLeads: [["Dana Whitfield", "Website form · Free evaluation", "Booked"], ["Marcus Lowell", "Website chat · Adult clinics", "Joined"], ["Priya Raman", "Website chat · Junior programs", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Moorestown Tennis Club! {asked}\n\nWe're at 15 Twosome Drive. Reply with a day and time that works and we'll set up your free evaluation.\n\nSee you on the courts,\nMoorestown Tennis Club\n856-234-8484"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our programs and memberships work.”"],
      ["Day 3", "“Want a free evaluation, {first}? Pick a time that suits you.”"],
      ["Day 7", "“Still thinking it over, {first}? We're happy to help you find the right class.”"]
    ],
    report: [["38", "new enquiries"], ["17", "came in for an evaluation"], ["9", "new members"], ["$1,800", "in new memberships (9 × Adult)"]],
    cta: {
      title: "Want this running at Moorestown Tennis?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
