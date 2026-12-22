/* MatchPoint Tennis, 1717 Route 17M, Goshen NY 10924. (MatchPoint also runs programs at
   Warwick Valley Country Club and Monroe Tennis Club; this demo is the Goshen complex.)
   Facts from matchpointsports.com, checked 2026-12-21: home, /locations, /contact-us,
   /lesson-pricing, /staff, /camps, /about-matchpoint-tennis, /adult-tennis, /junior-tennis, /membership, /services-4, /pickle-ball,
   /programs-1, /lessons-and-clinics.
   "Lesson booking" on the home page goes to the general /contact-us message form.
   Session dates are left out on purpose so nothing goes stale. */
window.CLUB = {
  slug: "match-point-tennis-goshen",
  name: "MatchPoint Tennis",
  shortName: "MatchPoint",
  monogram: "MP",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the MatchPoint team",
  website: "matchpointsports.com",

  colors: {
    ink: "#0b2540",
    "ink-2": "#41566d",
    "ink-3": "#8494a6",
    paper: "#f8faf7",
    soft: "#eef3e8",
    line: "#dce4d6",
    accent: "#004a8d",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Archivo", headingWeight: 800, headingTrack: "-0.015em", headingCase: "none" },

  nav: [["Programs", "#services"], ["Clinic times", "#schedule"], ["Coaches", "#about"], ["Prices", "#pricing"], ["Visit", "#book"]],

  hero: {
    eyebrow: "MatchPoint Tennis Complex · Goshen, NY",
    title: "Tennis and pickleball, indoors and out.",
    sub: "Private lessons, junior and adult clinics, summer camp and open play, on Route 17M in Goshen.",
    image: "img/hero.jpg",
    alt: "The indoor hard courts at the MatchPoint Tennis Complex in Goshen during a junior session",
    position: "50% 62%",
    cta: "Book a lesson",
    secondary: ["See clinic times", "#schedule"],
    meta: "4 indoor and 3 outdoor hard courts · 845-294-0017"
  },

  offer: {
    label: "Lessons",
    title: "Private lessons from $40 a half hour.",
    sub: "Semi-private and group rates too, with discounts on lesson packages.",
    cta: "Book a lesson"
  },

  services: {
    eyebrow: "Programs",
    title: "Something on court for every age.",
    sub: "Instruction for recreational players and for players who want to compete in USTA tournaments.",
    items: [
      { title: "Private lessons", text: "One-on-one, semi-private or in a group of three or four, for an hour or an hour and a half.", meta: "All ages" },
      { title: "Junior tennis", text: "A clear path from Pip Squeak and Red and Orange ball through high school, varsity and national training.", meta: "Ages 4 and up" },
      { title: "Adult clinics", text: "Mornings, evenings and Saturdays in Goshen, including a beginner-only class. USTA teams too.", meta: "Sign up by 4pm the day before" },
      { title: "Pickleball", text: "Permanent courts in a dedicated area, with lessons, drop-in clinics, leagues and open play.", meta: "Book on yourcourts.com" },
      { title: "Summer camp", text: "Indoor and outdoor groups in Goshen, plus a Har-Tru camp at Warwick Valley Country Club.", meta: "Goshen: 7 to 17 · Warwick: 5 to 13" },
      { title: "Open play", text: "No partner, no problem. Reserve a spot and come play, grouped by level for pickleball.", meta: "Members free · Non-members $20" }
    ],
    gallery: [
      ["img/juniors.jpg", "A coach running a junior drill with young players"],
      ["img/forehand.jpg", "A junior player waiting on a forehand on the indoor courts"],
      ["img/pickleball.jpg", "A pickleball rally on the permanent courts"]
    ]
  },

  schedule: {
    eyebrow: "Goshen clinic times",
    title: "A week at MatchPoint.",
    sub: "Junior clinics run in sessions, so ask for the next start date. Some levels need approval.",
    days: [
      { day: "Monday", classes: [["5:00–6:15", "Red ball juniors"], ["5:00–6:30", "Orange ball juniors"], ["5:00–6:30", "Futures Green"], ["5:30–6:30", "Pickleball strategy"], ["6:30–7:30", "Pickleball basics"]] },
      { day: "Tuesday", classes: [["9:30–11:00am", "Adult clinic"], ["4:00–5:30", "High school training"], ["4:00–6:00", "Varsity training"]] },
      { day: "Wednesday", classes: [["4:30–6:00", "Futures Green"], ["4:30–6:00", "Satellite juniors"], ["7:00–8:30pm", "Adult clinic"]] },
      { day: "Thursday", classes: [["12:00–1:30", "Adult clinic"], ["4:00–5:30", "High school training"], ["4:00–6:00", "Varsity training"]] },
      { day: "Friday", classes: [["11:30–12:30", "Pickleball strategy"], ["4:30–6:00", "Futures Green"], ["4:30–6:00", "Satellite juniors"], ["6:00–7:30pm", "Adult clinic, advanced"]] },
      { day: "Saturday", classes: [["9:00–10:00am", "Pickleball strategy"], ["9:30–11:00am", "Adult clinic"], ["9:30–11:00am", "Adult beginners"], ["9:30–11:00am", "Girls JV and varsity"], ["11:00–12:30", "Satellite juniors"], ["12:30–1:30", "Pip Squeak, ages 4–6"], ["12:30–1:45", "Red ball juniors"], ["12:30–2:00", "Orange ball juniors"], ["12:30–2:00", "Futures Green"]] },
      { day: "Sunday", classes: [["10:30–12:00", "High school training"]] }
    ]
  },

  about: {
    eyebrow: "Coaches",
    title: "Teaching tennis in Orange County since 2001.",
    paragraphs: [
      "Founder Ari Roberts is a USTA National Coach and oversees a junior program of more than 200 juniors a week.",
      "Jenny Schnitzer, formerly Executive Director of USTA Eastern, directs the junior pathway and adult programming. Joseph Ojatson directs high performance, and Laura Gabella directs pickleball and teaches tennis.",
      "Clinics are split into small groups so each player gets attention. The aim is for students to think for themselves on court, gain confidence and have fun."
    ],
    chips: ["Ari Roberts, Founder", "Jenny Schnitzer, Juniors and adults", "Joseph Ojatson, High performance", "Laura Gabella, Pickleball"],
    image: "img/team.jpg",
    alt: "A group of junior players touching racquets together in a circle"
  },

  pricing: {
    eyebrow: "Prices",
    title: "Lessons and memberships.",
    sub: "Memberships include unlimited court reservations and discounts on lessons and clinics.",
    groups: [
      { name: "Private lesson, 1 hour", note: "Member / non-member", rows: [["Ari Roberts", "$90 / $100"], ["Jenny, Justin or Joseph", "$80 / $90"], ["Other MatchPoint pros", "$74 / $80"]] },
      { name: "Shared lesson, 1 hour", note: "Per player, from. Member / non-member", rows: [["Semi-private", "$40 / $45"], ["Group of three", "$30 / $35"], ["Group of four", "$25 / $30"]] },
      { name: "Tennis membership", note: "Includes league play", rows: [["Adult, annual", "$1,015"], ["Adult, monthly for 12 months", "$94"], ["Family, per month", "$188"], ["Junior, monthly for 12 months", "$70"]] },
      { name: "Pickleball membership", note: "Dedicated courts by level", rows: [["Tennis members, annual", "$549"], ["Pickleball only, annual", "$649"], ["Pickleball only, 6 months", "$549"]] }
    ],
    fine: "Lesson prices shown are the cash or check price; 1.5 hour lessons are also offered. Pickleball drop-in clinics are $15 for members and $20 for non-members."
  },

  amenities: {
    eyebrow: "The courts",
    title: "Where you'll play.",
    items: ["4 indoor hard courts in Goshen", "3 outdoor hard courts in Goshen", "Permanent pickleball courts", "Tennis pro shop", "4 Har-Tru courts at Warwick Valley Country Club", "Lessons and clinics at Monroe Tennis Club"]
  },
  quotes: null,

  book: {
    eyebrow: "Book a lesson",
    title: "Get on court.",
    sub: "Tell us who the lesson is for and what you're after. You can also call 845-294-0017.",
    formTitle: "Book a lesson",
    interests: ["Private lesson", "Semi-private or group lesson", "Junior clinics", "Adult clinics", "Pickleball", "Summer camp", "Membership"],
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
