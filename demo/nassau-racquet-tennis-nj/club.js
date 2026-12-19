/* Nassau Racquet and Tennis Club, 1800 US Highway 206, Skillman NJ 08558.
   Facts from nassautennis.ai, checked 2026-12-19: /about-us, /membership, /book-court-time,
   /junior-group-lessons, /adult-group-lessons, /private-tennis-lessons-1, /open-play-1,
   /pickleball-lessons, /tennis-birthday-parties, /contract-courts, /free-tennis-evaluation.
   Photo (/DSC00530) and logo are the club's own. No prices or claims beyond those pages.
   Seasonal dates and limited-time specials left out on purpose. */
window.CLUB = {
  slug: "nassau-racquet-tennis-nj",
  name: "Nassau Racquet and Tennis Club",
  shortName: "Nassau Tennis",
  monogram: "NT",
  logo: "img/logo.png",
  contactPerson: "the Nassau Tennis team",
  website: "nassautennis.ai",

  colors: {
    ink: "#15240f",
    "ink-2": "#48583f",
    "ink-3": "#85927d",
    paper: "#fafbf7",
    soft: "#eef3e8",
    line: "#dde5d5",
    accent: "#35761a",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "EB Garamond", body: "Roboto", headingWeight: 600, headingTrack: "0em", headingCase: "none" },

  nav: [],

  hero: {
    eyebrow: "Skillman, near Princeton · Since 1971",
    title: "Year-round tennis and pickleball.",
    sub: "10 indoor courts, 5 outdoor Har-Tru courts and 8 permanent pickleball courts on 12 acres in Skillman.",
    image: "img/hero.jpg",
    alt: "Junior players training on an outdoor court at Nassau Racquet and Tennis Club",
    position: "50% 50%",
    cta: "Book a free evaluation",
    secondary: ["See memberships", "#pricing"],
    meta: "1800 US Highway 206, Skillman, NJ 08558 · (908) 359-8730"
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
    title: "Find the right class.",
    sub: "Request a free evaluation with a Director and tell us what you're interested in.",
    formTitle: "Book a free evaluation",
    interests: ["Free evaluation (adult)", "Free evaluation (junior)", "Membership", "Pickleball", "Private lesson", "Summer camp", "Birthday party", "Just keeping in touch"],
    submit: "Request my evaluation"
  },

  contact: {
    address: "1800 US Highway 206, Skillman, NJ 08558",
    phone: "(908) 359-8730",
    email: "Info@nassautennis.net",
    hours: ["Indoor court bookings from 6am to 10pm on weekdays"]
  },

  chat: {
    tip: "Hi! Ask me about court rates, clinics, pickleball or a free evaluation…",
    greeting: "Hi! I'm the Nassau Tennis assistant. Ask me about court time, memberships, junior and adult clinics, pickleball, or a free evaluation.",
    suggestions: ["How much is a court?", "Do you have junior clinics?", "Is there pickleball open play?", "Can I get a free evaluation?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Nassau Tennis team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Nassau Tennis team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free evaluation", weight: 3, keys: ["evaluation", "evaluate", "assessment", "what level", "my level", "which class", "which program", "tour", "visit", "try it"],
        a: "Evaluations with a Director are free, and all programming needs one so you're placed in the right class. I can pass your request along. What's your name?",
        capture: true },
      { topic: "Court rates", weight: 2, keys: ["court", "court time", "court rate", "court rental", "rent", "book a court", "reserve", "indoor rate", "hourly"],
        a: "Indoor court rates per hour (member / non-member):\n• Weekdays 6–9am: $40 / $44\n• Weekdays 9am–5pm: $50 / $54\n• Weekdays 5–10pm: $66 / $70\n• Weekends: $66 / $70\n\nBook online or call (908) 359-8730. Please give 48 hours notice to cancel." },
      { topic: "Outdoor courts", weight: 3, keys: ["outdoor", "clay", "har-tru", "har tru", "hartru"],
        a: "We have 5 outdoor Har-Tru (clay) courts. In season, outdoor rates run $22–$24 an hour for members and $26–$28 for non-members." },
      { topic: "Membership", keys: ["membership", "join", "member", "sign up", "signup", "how much", "price", "cost", "rates", "fee"],
        a: "Annual memberships cover tennis and pickleball (card on file / no card):\n• Junior: $35 / $70\n• Adult: $50 / $100\n• Family (up to 4): $75 / $150\n• High Performance: $195 / $225\n\nMembers get preferred pricing, pro shop discounts and member-only events." },
      { topic: "Junior clinics", weight: 3, keys: ["junior", "kids", "kid", "child", "children", "my son", "my daughter", "pee wee", "youth", "years old"],
        a: "Junior clinics include Pee Wee (ages 5–9), Skill Builder (8–12) and Advancer (9–15), up through tournament training and high school hitting. Pee Wee and Skill Builder are $39 a class for members, $44 for non-members. Want a free evaluation to find the right level? What's your name?",
        capture: true },
      { topic: "Adult clinics", weight: 3, keys: ["adult", "clinic", "beginner", "group lesson", "drill", "intermediate", "rusty"],
        a: "Adult clinics run from Adult Starter for beginners to Adult Workshop, Drill & Kill and Team Drill, with 6 players per court. Our Adult Director, Tony Pizzulli, gives free evaluations." },
      { topic: "Private lessons", weight: 3, keys: ["private lesson", "private", "one on one", "1 on 1", "coach", "lesson package"],
        a: "Private tennis lessons run $115 to $175 an hour (member rates), depending on the pro. Members can buy prepaid 5-lesson packages. I can have the team set one up. What's your name?",
        capture: true },
      { topic: "Pickleball open play", weight: 3, keys: ["open play", "pickleball", "pickle ball", "pickle", "paddle"],
        a: "Pickleball open play in fall, winter and spring is $12 for members, $15 for non-members:\n• Mon and Thu 2–4pm\n• Tue and Fri 1–3pm\n• Wed 1–3pm (ladies only)\n• Sat 10–11:30am\n\nWe have 8 permanent-line pickleball courts." },
      { topic: "Birthday parties", weight: 3, keys: ["birthday", "party", "parties"],
        a: "Tennis birthday parties are $190 for the first 10 children ($12 each after that): 1 hour on court with a pro and 1 hour upstairs for a parent-supervised party. Want the team to check a date? What's your name?",
        capture: true },
      { topic: "Summer camp", weight: 3, keys: ["camp", "summer"],
        a: "We run junior summer camp on indoor and outdoor Har-Tru courts, plus an adult summer camp. I can have the team send you details. What's your name?",
        capture: true },
      { topic: "Contract courts & leagues", weight: 3, keys: ["contract", "season court", "same time every week", "league", "usta", "team", "round robin"],
        a: "You can contract a court for a set day and time for the indoor season, and we run in-house leagues and USTA and CNJ teams. Email leagues@nassautennis.net or call (908) 359-8730." },
      { topic: "Hours", weight: 2, keys: ["hours", "open today", "what time", "close", "closing"],
        a: "Indoor court rates cover 6am to 10pm on weekdays. For front desk hours on a particular day, call (908) 359-8730." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "skillman", "princeton"],
        a: "We're at 1800 US Highway 206, Skillman, NJ 08558, near Princeton. Phone (908) 359-8730." }
    ]
  },

  bts: {
    sampleTopic: "Free evaluation",
    recentLeads: [["Dana Whitfield", "Website form · Free evaluation", "Booked"], ["Marcus Lowell", "Website chat · Membership", "Joined"], ["Priya Raman", "Website chat · Junior clinics", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Nassau Racquet and Tennis Club! {asked}\n\nWe're at 1800 US Highway 206 in Skillman. Reply with a day and time that works and we'll set up your free evaluation.\n\nSee you on court,\nNassau Racquet and Tennis Club\n(908) 359-8730"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our clinics and memberships work.”"],
      ["Day 3", "“Ready for your free evaluation, {first}? Pick a time with a Director.”"],
      ["Day 7", "“Still thinking about it, {first}? We can help you find the right class or court time.”"]
    ],
    report: [["38", "new enquiries"], ["17", "evaluations booked"], ["9", "new members"], ["$450", "in new memberships (9 × Adult)"]],
    cta: {
      title: "Want this running at Nassau Tennis?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
