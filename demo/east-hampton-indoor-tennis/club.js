/* East Hampton Indoor Tennis, 174 Daniels Hole Road, East Hampton NY 11937.
   Facts come from the club's own site (ehit.club redirects to ehindoortennis.com)
   and its linked PDFs, checked 2026-12-22: home, /about, /membership,
   /court-rentals, /adult-clinics, /junior-clinics, /lessons, /leagues, /facility,
   and the 2026-27 Off-Peak Membership Application PDF.
   Outdoor membership prices are the 2026 summer season; 2027 is not published.
   Indoor hourly court rates on the site are labelled 25-26, so they are not quoted. */
window.CLUB = {
  slug: "east-hampton-indoor-tennis",
  name: "East Hampton Indoor Tennis",
  shortName: "EHIT",
  monogram: "EH",
  logo: "img/logo.png",
  contactPerson: "the EHIT team",
  website: "ehit.club",

  colors: {
    ink: "#1c1f3a",
    "ink-2": "#474b6b",
    "ink-3": "#8a8ea8",
    paper: "#f8f8fb",
    soft: "#eceef6",
    line: "#dcdfec",
    accent: "#243e90",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Libre Baskerville", body: "Inter", headingWeight: 700, headingTrack: "0", headingCase: "none" },

  nav: [],

  hero: {
    eyebrow: "East Hampton, NY · Since 1995",
    title: "A full-service tennis destination.",
    sub: "6 indoor and 16 outdoor Har-Tru courts, plus platform tennis, pickleball and padel.",
    image: "img/hero.jpg",
    alt: "The East Hampton Indoor Tennis clubhouse entrance",
    position: "50% 60%",
    cta: "Ask about membership",
    secondary: ["See memberships", "#pricing"],
    meta: "174 Daniels Hole Road, East Hampton · Open 7 days, 7am–9pm · 631.537.8012"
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
    formTitle: "Ask about membership"
  },

  book: {
    eyebrow: "Ask about membership",
    title: "Come play.",
    sub: "Tell us what you're interested in and the team will get back to you.",
    formTitle: "Ask about membership",
    interests: ["Outdoor membership", "Off-Peak indoor membership", "Court rental", "Private lessons", "Junior programs", "Adult clinics or leagues"],
    submit: "Send my request"
  },

  contact: {
    address: "174 Daniels Hole Road, East Hampton, NY 11937",
    phone: "631.537.8012",
    email: "tennis@ehit.club",
    hours: ["Open 7 days a week, 7am–9pm", "Open 365 days a year, including major holidays"]
  },

  chat: {
    tip: "Hi! Ask me anything about EHIT: memberships, courts, lessons, juniors…",
    greeting: "Hi! I'm the East Hampton Indoor Tennis assistant. Ask me about memberships, court time, lessons, clinics or leagues.",
    suggestions: ["Do I need to be a member to play?", "What's the Off-Peak membership?", "How much are lessons?", "Do you have junior programs?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the EHIT team get back to you directly.",
    done: "Got it, {first}! I've passed this to the EHIT team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Non-members", weight: 3, keys: ["non-member", "nonmember", "non member", "be a member", "without a membership", "open to the public", "public"],
        a: "No, we're open to the public. Non-members can rent courts, take lessons and join clinics. Members get discounts on lessons, clinics and indoor court time." },
      { topic: "Off-Peak membership", weight: 3, keys: ["off-peak", "off peak", "offpeak", "weekday indoor", "daytime"],
        a: "The Off-Peak Weekday Indoor Membership runs September 21, 2026 to June 14, 2027 and is $625. Member court time then starts at $32 an hour (Monday–Thursday, 12–4pm), booked same day after 9am.\n\nWant the team to send you the application? What's your name?",
        capture: true },
      { topic: "Outdoor summer membership", weight: 2, keys: ["outdoor membership", "summer membership", "summer member", "family plan", "family membership", "single membership", "weekday membership"],
        a: "The 2026 summer rates were:\n• Family Plan: $10,000\n• Single Full: $2,800\n• Weekday (Mon–Fri, plus Sunday after 12pm): $2,100\n• After 11am, all week: $1,800\n• After 11am, Mon–Thu: $1,000\n\nI can have the team send you details for next summer. What's your name?",
        capture: true },
      { topic: "Membership", weight: 1, keys: ["membership", "join", "member", "how much", "price", "cost", "rates", "sign up", "benefits"],
        a: "We offer indoor and outdoor tennis memberships, plus platform tennis in fall and winter. Members get discounts on lessons, clinics and indoor courts, game arranging and more. Tell me your name and the team will help you pick one.",
        capture: true },
      { topic: "Lessons", weight: 3, keys: ["lesson", "private", "coach", "instructor", "semi-private", "semi private"],
        a: "Indoor season 2026–27 private lessons, per hour:\n• Weekday: $195 member, $215 non-member\n• Weekend or holiday: $225 member, $260 non-member\n\nSemi-private is $10 more per added player. Please give 48 hours' notice to cancel." },
      { topic: "Court rental", weight: 2, keys: ["court", "rent", "rental", "reserve", "book a court", "court time", "seasonal"],
        a: "Members and non-members can both rent courts by the hour, with a 24-hour cancellation policy. I'll have the team confirm the current rate and availability. What's your name?",
        capture: true },
      { topic: "Junior programs", weight: 3, keys: ["junior", "kids", "child", "children", "teen", "davis cup", "quickstart", "youth", "camp", "after school"],
        a: "Yes. We run QuickStart for ages 3–6, Teen Tennis for ages 13–18, indoor after-school clinics, and the Davis Cup junior academy in summer. Tell me your name and the team will send times for your player.",
        capture: true },
      { topic: "Adult clinics", weight: 3, keys: ["clinic", "adult"],
        a: "We run adult clinics through the year for all levels. Members can book 2 weeks ahead, non-members 1 week ahead, and cancellations need 24 hours' notice." },
      { topic: "Leagues", weight: 3, keys: ["league", "match play", "find a game", "partner", "game arranging", "tournament"],
        a: "Yes, we run tennis leagues, and members can have the club arrange a game for them. Want the league application? Tell me your name.",
        capture: true },
      { topic: "Pickleball, platform and padel", weight: 3, keys: ["pickleball", "padel", "pádel", "platform", "paddle"],
        a: "We have platform/pickleball courts and padel courts. Pickleball and platform court rental is $100 an hour. For padel, I can have the team send details. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "holiday"],
        a: "We're open 7 days a week, 7am to 9pm, all year, including major holidays." },
      { topic: "Courts and facility", weight: 2, keys: ["how many courts", "indoor courts", "outdoor courts", "surface", "clay", "har-tru", "pro shop", "facility", "clubhouse"],
        a: "6 indoor and 16 outdoor Har-Tru courts, platform/pickleball and padel courts, a full-service pro shop and a clubhouse with 7,500 square feet of viewing deck." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "daniels hole"],
        a: "We're at 174 Daniels Hole Road, East Hampton, NY 11937. You can reach us at 631.537.8012 or tennis@ehit.club." }
    ]
  },

  bts: {
    sampleTopic: "Off-Peak membership",
    recentLeads: [["Dana Whitfield", "Website form · Outdoor membership", "Replied"], ["Marcus Lowell", "Website chat · Private lessons", "Booked"], ["Priya Raman", "Website chat · Junior programs", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in East Hampton Indoor Tennis! {asked}\n\nWe're at 174 Daniels Hole Road, open 7 days a week from 7am to 9pm. Reply with what you'd like to play and when, and we'll take it from there.\n\nSee you on court,\nEast Hampton Indoor Tennis\n631.537.8012"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our memberships and court time work.”"],
      ["Day 3", "“Want to see the club first, {first}? Tell us a good time to stop by.”"],
      ["Day 7", "“Still thinking it over, {first}? We're happy to help with lessons, clinics or arranging a game.”"]
    ],
    report: [["38", "new enquiries"], ["17", "booked a court or lesson"], ["6", "new members"], ["100%", "followed up"]],
    cta: {
      title: "Want this running at EHIT?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up automatically.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
