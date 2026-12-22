/* MatchPoint Tennis, 1717 Route 17M, Goshen NY 10924. (MatchPoint also runs programs at
   Warwick Valley Country Club and Monroe Tennis Club; this demo is the Goshen complex.)
   Facts from matchpointsports.com, checked 2026-12-21: home, /locations, /contact-us,
   /lesson-pricing, /adult-tennis, /junior-tennis, /membership, /services-4, /pickle-ball,
   /programs-1, /lessons-and-clinics.
   "Lesson booking" on the home page goes to the general /contact-us message form.
   Session dates are left out on purpose so nothing goes stale. */
window.CLUB = {
  slug: "match-point-tennis-goshen",
  name: "MatchPoint Tennis",
  shortName: "MatchPoint",
  monogram: "MP",
  logo: "img/logo.png",
  contactPerson: "the MatchPoint team",
  website: "matchpointsports.com",

  colors: {
    ink: "#0b2540",
    "ink-2": "#44586e",
    "ink-3": "#8494a6",
    paper: "#f8faf7",
    soft: "#eef3e8",
    line: "#dce4d6",
    accent: "#045184",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Barlow Condensed", body: "Open Sans", headingWeight: 700, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Goshen, NY · Indoor & outdoor tennis · Pickleball",
    title: "Tennis and pickleball in Goshen.",
    sub: "Lessons, clinics, memberships and open play at the MatchPoint Tennis Complex.",
    image: "img/hero.jpg",
    alt: "Players on the indoor courts at MatchPoint Tennis in Goshen",
    position: "50% 60%",
    cta: "Book a lesson",
    secondary: ["See memberships", "#pricing"],
    meta: "1717 Route 17M, Goshen · 845-294-0017"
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
    formTitle: "Book a lesson"
  },

  book: {
    eyebrow: "Book a lesson",
    title: "Get on court.",
    sub: "Tell us who the lesson is for and what you're after.",
    formTitle: "Book a lesson",
    interests: ["Private lesson", "Semi-private or group lesson", "Junior clinics", "Adult clinics", "Pickleball", "Membership"],
    submit: "Request my lesson"
  },

  contact: {
    address: "1717 Route 17M, Goshen, NY 10924",
    phone: "845-294-0017",
    email: "GoshenSportsComplex@yahoo.com",
    hours: ["Weekdays 7:30am–9:30pm", "Weekends 7:30am–8:00pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about MatchPoint: lessons, clinics, memberships, pickleball…",
    greeting: "Hi! I'm the MatchPoint Tennis assistant in Goshen. Ask me about lessons, junior and adult clinics, memberships or pickleball.",
    suggestions: ["How much is a private lesson?", "Can I book a lesson?", "Do you have junior clinics?", "What does membership cost?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the MatchPoint team get back to you directly.",
    done: "Got it, {first}! I've passed this to the MatchPoint team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Book a lesson", weight: 2, keys: ["book", "schedule a lesson", "sign up for a lesson", "reserve a lesson", "set up a lesson", "take a lesson", "want a lesson"],
        a: "Happy to help set up a private, semi-private or group lesson. Tell us who it's for and when you're free. What's your name?",
        capture: true },
      { topic: "Lesson pricing", weight: 3, keys: ["private lesson", "lesson price", "lesson cost", "lesson rate", "lessons cost", "how much is a lesson", "how much are lessons", "semi-private", "semi private"],
        a: "Lesson rates depend on the pro. A 1-hour private starts at $74 for members and $80 for non-members (cash/check price). Semi-private 1-hour starts at $40 each for members and $45 each for non-members. Lesson package discounts are available.",
        follow: "Can I book a lesson?" },
      { topic: "Junior clinics", weight: 3, keys: ["junior", "kids", "child", "children", "my son", "my daughter", "youth", "pip squeak", "high school", "varsity"],
        a: "Junior tennis starts with Pip Squeak (ages 4–6), then Learn to Play Red and Orange (6–9), Futures Green (8–12), Satellite, Girls JV/Varsity, High School, Varsity and National training. Some levels need approval. I can have the team suggest a level. What's your name?",
        capture: true },
      { topic: "Adult clinics", weight: 3, keys: ["adult clinic", "adult class", "adult lesson", "clinic", "beginner", "adults"],
        a: "Adult clinics in Goshen:\n• Tue 9:30–11am\n• Wed 7–8:30pm\n• Thu 12–1:30pm\n• Fri 6–7:30pm (advanced only)\n• Sat 9:30–11am, plus a beginner-only class\n\nSign up by 4pm the day before." },
      { topic: "Camps", weight: 3, keys: ["camp", "camps", "summer"],
        a: "The Goshen summer camp is for players 7 to 17, held both indoors and outdoors. There's also a camp at Warwick Valley Country Club for ages 5 to 13. Want the team to send details? What's your name?",
        capture: true },
      { topic: "Pickleball", weight: 3, keys: ["pickleball", "pickle ball", "open play", "paddle"],
        a: "We have permanent pickleball courts in a dedicated area, with lessons, clinics, leagues and open play. Open play is free for members and $20 for non-members. Please reserve a spot; non-member registration opens 24 hours ahead by contacting the club." },
      { topic: "Pickleball membership", weight: 4, keys: ["pickleball membership", "pickleball member"],
        a: "Pickleball memberships:\n• Tennis members: $549 a year\n• Pickleball only: $649 a year\n• Pickleball only: $549 for 6 months\n\nSpots at the annual prices are limited." },
      { topic: "Membership pricing", weight: 2, keys: ["membership", "member", "join", "monthly", "annual", "family package"],
        a: "Tennis memberships:\n• Adult annual: $1,015\n• Adult monthly: $94 a month for 12 months\n• Family: $188 a month\n• Junior: $70 a month for 12 months\n\nThey include unlimited court reservations and discounts on lessons and clinics." },
      { topic: "Courts", weight: 2, keys: ["courts", "indoor", "outdoor", "court time", "surface", "pro shop"],
        a: "The Goshen complex has 4 indoor hard courts, 3 outdoor hard courts and a tennis pro shop. For court time, call 845-294-0017 or leave your details and the team will get back to you." },
      { topic: "Hours", weight: 2, keys: ["hours", "open today", "what time", "when are you open", "closing"],
        a: "Weekdays 7:30am–9:30pm and weekends 7:30am–8:00pm. Holiday hours can differ." },
      { topic: "Pros", weight: 3, keys: ["coach", "instructor", "who teaches", "tennis pro", "staff"],
        a: "MatchPoint was founded in 2001 by Ari Roberts, a USTA National Coach. The team teaches juniors and adults at every level, in tennis and pickleball." },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "directions", "warwick", "monroe"],
        a: "The MatchPoint Tennis Complex is at 1717 Route 17M, Goshen, NY 10924. MatchPoint also runs lessons and clinics at Warwick Valley Country Club and Monroe Tennis Club. Phone 845-294-0017." }
    ]
  },

  bts: {
    sampleTopic: "Private lesson",
    recentLeads: [["Dana Whitfield", "Website form · Private lesson", "Booked"], ["Marcus Lowell", "Website chat · Junior clinics", "Enrolled"], ["Priya Raman", "Website chat · Membership", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in MatchPoint Tennis! {asked}\n\nWe're at 1717 Route 17M in Goshen. Reply with the days and times that work for you and we'll get you set up.\n\nSee you on court,\nMatchPoint Tennis\n845-294-0017"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. What days and times work best for a lesson?”"],
      ["Day 3", "“Still want to get on court, {first}? We can match you with a pro or a clinic.”"],
      ["Day 7", "“Lesson package discounts are available, {first}. Want the details?”"]
    ],
    report: [["38", "new enquiries"], ["17", "booked a lesson or clinic"], ["6", "new members"], ["$564", "in new monthly dues (6 × adult monthly)"]],
    cta: {
      title: "Want this running at MatchPoint?",
      text: "Every lesson and clinic enquiry gets an instant answer and a follow-up.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
