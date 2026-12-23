/* Table Rock Fitness, 107 Winney Hill Rd #4, Oneonta NY 13820.
   Facts from tablerockfitness.com (single-page Wix site), checked 2026-12-22.
   The site says online sign-ups are temporarily disabled and members sign up in person.
   3 month, 6 month and student semester prices are not published.
   Photo and logo are from the club's own site. */
window.CLUB = {
  slug: "table-rock-fitness",
  name: "Table Rock Fitness",
  shortName: "Table Rock",
  monogram: "TR",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the Table Rock Fitness team",
  website: "tablerockfitness.com",

  colors: {
    ink: "#1c1d19",
    "ink-2": "#4d5047",
    "ink-3": "#8c9084",
    paper: "#f8f9f5",
    soft: "#eef2e6",
    line: "#dde3d0",
    accent: "#4f7d1f",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Raleway", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Oneonta, NY · 24/7 extended access",
    title: "Strengthen yourself. Build our community.",
    sub: "A locally owned gym with over 9,000 square feet of equipment and 24/7 extended access for members.",
    image: "img/hero.jpg",
    alt: "Racks, benches and rowers on the gym floor at Table Rock Fitness",
    position: "50% 55%",
    cta: "Ask about membership",
    meta: "107 Winney Hill Rd #4, Oneonta · Front desk Mon–Fri 7am–8:30pm, Sat–Sun 8am–2:30pm · (607) 386-4064"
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
    formTitle: "Ask about joining"
  },

  book: {
    eyebrow: "Ask about joining",
    title: "Come train at The Rock.",
    sub: "Tell us what you're looking for and the team will get back to you.",
    formTitle: "Ask about joining",
    interests: ["Monthly membership", "Paid-in-full membership", "Student semester option", "Day or week pass", "Personal training", "Just keeping in touch"],
    submit: "Send my request"
  },

  contact: {
    address: "107 Winney Hill Rd #4, Oneonta, NY 13820",
    phone: "(607) 386-4064",
    email: "info@tablerockfitness.com",
    hours: ["Front desk Mon–Fri 7am–8:30pm", "Front desk Sat–Sun 8am–2:30pm", "24/7 extended access with an access card"]
  },

  chat: {
    tip: "Hi! Ask me anything about Table Rock: 24/7 access, prices, joining…",
    greeting: "Hi! I'm the Table Rock Fitness assistant. Ask me about memberships, 24/7 access, day passes or personal training.",
    suggestions: ["How much is a membership?", "Can I work out at night?", "Can I try it first?", "How do I join?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Table Rock team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Table Rock team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "How to join", weight: 3, keys: ["how do i join", "how to join", "sign up", "signup", "sign-up", "join online", "online", "become a member", "want to join"],
        a: "Sign-ups are done in person at the front desk, Mon–Fri 7am–8:30pm and Sat–Sun 8am–2:30pm. I can have the team get in touch before you come in. What's your name?",
        capture: true },
      { topic: "24/7 access", weight: 3, keys: ["24 hour", "24-hour", "24/7", "24 7", "at night", "overnight", "late night", "early morning", "after hours", "access card", "key card", "extended access"],
        a: "Yes. Members can get 24/7 extended access for training outside staffed hours. It's available on request and needs an access card. You must be 18 or older for unsupervised access." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "staffed", "front desk"],
        a: "Front desk hours are Mon–Fri 7am–8:30pm and Sat–Sun 8am–2:30pm. Doors are unlocked during those hours, and members with extended access can train any time." },
      { topic: "Membership pricing", keys: ["membership", "member", "how much", "price", "cost", "monthly", "per month", "rates", "plans", "fee", "annual", "year"],
        a: "Monthly recurring:\n• 12-month commitment: $30 a month\n• No long-term commitment: $38 a month\nBoth have a one-time $50 enrollment fee.\n\nPaid in full: $360 for a year, $50 for a month, $35 for a week.",
        follow: "Can I try it first?" },
      { topic: "Cancelling", weight: 3, keys: ["cancel", "cancellation", "contract", "commitment", "month to month", "month-to-month"],
        a: "Recurring memberships have a 30-day cancellation policy. The 12-month commitment has an early cancellation fee. The $38 monthly option has no long-term commitment." },
      { topic: "Day pass & trial", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "trial", "try it", "try the", "visitor", "week pass", "one day"],
        a: "A day pass is $15, and the fee may be credited against enrollment if you sign up for a month or longer within one week. A week paid in full is $35." },
      { topic: "Students & short terms", weight: 3, keys: ["student", "semester", "suny", "hartwick", "college", "3 month", "three month", "6 month", "six month"],
        a: "There are 3 month, 6 month and student semester options. I don't have those prices, so I'll have the team send them to you. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "coach"],
        a: "Table Rock partners with local certified personal trainers who can help with form, routines, endurance and strength. I'll have the team connect you. What's your name?",
        capture: true },
      { topic: "Age policy", weight: 3, keys: ["how old", "age limit", "teen", "kids", "child", "children", "minor", "under 18", "under 16"],
        a: "Children under 14 aren't permitted. A parent or guardian must be present to sign up anyone under 18. Under 16s need an adult on the premises, and unsupervised extended access is 18 and up." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "weights", "machines", "squat", "deadlift", "rogue", "hammer strength", "cardio"],
        a: "Over 9,000 square feet with equipment from Life Fitness, Hammer Strength, Rogue and more." },
      { topic: "Lockers & shoes", weight: 2, keys: ["locker", "shoes", "sneakers", "what to wear", "what to bring", "waiver"],
        a: "Lockers are free for day use. Bring clean gym shoes to change into at the door, wear a shirt, and you'll sign a waiver before using the facility." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "winney", "oneonta", "phone number"],
        a: "We're at 107 Winney Hill Rd #4, Oneonta, NY 13820. Phone (607) 386-4064, email info@tablerockfitness.com." }
    ]
  },

  bts: {
    sampleTopic: "Membership pricing",
    recentLeads: [["Dana Whitfield", "Website form · Monthly membership", "Followed up"], ["Marcus Lowell", "Website chat · Student semester option", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Table Rock Fitness! {asked}\n\nWe're at 107 Winney Hill Rd #4, with front desk hours Mon–Fri 7am–8:30pm and Sat–Sun 8am–2:30pm. Stop in whenever suits you, or reply with any questions.\n\nSee you at The Rock,\nTable Rock Fitness\n(607) 386-4064"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our memberships and 24/7 access work.”"],
      ["Day 3", "“Want to try the gym first, {first}? A day pass is $15.”"],
      ["Day 7", "“Any questions before you stop by the front desk, {first}?”"]
    ],
    report: [["38", "new enquiries"], ["17", "stopped in"], ["9", "new members"], ["$342", "in new monthly dues (9 × $38)"]],
    cta: {
      title: "Want this running at Table Rock?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
