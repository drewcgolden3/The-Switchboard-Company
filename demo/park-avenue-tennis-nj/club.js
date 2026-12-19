/* Park Avenue Tennis Center (PATC), 615 West Park Ave, Oakhurst NJ 07755.
   Facts from parkavenuetennis.com, checked 2026-12-19: home page (hours, court
   fees, adult fall/winter clinic flyer, NETA junior flyer, AceSpace sign-up flyer,
   2026-2027 contract application), /contact-us, /our-club, /meet_our_pros,
   /pickleball, /book-a-party. Junior programs are run by NorthEast Tennis Academy.
   The older PDFs on /flyers list different adult prices and are not used here.
   Summer camp and private lesson prices are not published. Holiday hours are left
   out because they go stale. */
window.CLUB = {
  slug: "park-avenue-tennis-nj",
  name: "Park Avenue Tennis Center",
  shortName: "Park Avenue Tennis",
  monogram: "PA",
  logo: "img/logo.jpg",
  contactPerson: "the Park Avenue Tennis team",
  website: "parkavenuetennis.com",

  colors: {
    ink: "#14224f",
    "ink-2": "#46527a",
    "ink-3": "#8a93ae",
    paper: "#f7f9f6",
    soft: "#eaf0ea",
    line: "#d8e1da",
    accent: "#1f6b39",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 700, headingTrack: "0em", headingCase: "none" },

  nav: [],

  hero: {
    eyebrow: "Indoor tennis and pickleball · Oakhurst, NJ",
    title: "Where champions train.",
    sub: "Indoor courts, adult clinics, junior programs and pickleball in Monmouth County.",
    image: "img/hero.jpg",
    alt: "Indoor courts and viewing balcony at Park Avenue Tennis Center",
    position: "50% 55%",
    cta: "Get court and program info",
    secondary: ["See programs", "#pricing"],
    meta: "615 West Park Ave, Oakhurst · Mon–Sat 8am–10pm, Sun 8am–7pm · 732-359-8800"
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
    formTitle: "Ask about courts and programs"
  },

  book: {
    eyebrow: "Courts and programs",
    title: "Get on court.",
    sub: "Tell us what you're interested in and the team will follow up.",
    formTitle: "Ask about courts and programs",
    interests: ["Court booking", "Adult clinics", "Junior programs", "Private lesson", "Pickleball", "Contract court time", "Party or event", "Summer camp"],
    submit: "Send my request"
  },

  contact: {
    address: "615 West Park Ave, Oakhurst, NJ 07755",
    phone: "732-359-8800",
    email: "generalinfo@parkavenuetennis.com",
    hours: ["Mon–Sat 8am–10pm", "Sun 8am–7pm"]
  },

  chat: {
    tip: "Hi! Ask me about courts, clinics, junior programs or pickleball.",
    greeting: "Hi! I'm the Park Avenue Tennis Center assistant. Ask me about booking a court, adult clinics, junior programs, pickleball or contract time.",
    suggestions: ["How do I book a court?", "What adult clinics do you run?", "Do you have junior programs?", "How much is pickleball?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Park Avenue Tennis team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Park Avenue Tennis team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Booking a court", weight: 3, keys: ["book a court", "book court", "reserve", "reservation", "court time", "book online", "booking"],
        a: "You can book a court online at acespacecourts.com/locations/1/reservations, or call 732-359-8800 to reserve court time." },
      { topic: "Court rates", weight: 2, keys: ["court rate", "court fee", "rental", "how much is a court", "court cost", "court price", "price", "cost", "how much", "rates"],
        a: "Tennis court rental is $55, 8am–10pm (we close at 7pm on Sundays). A lesson court with a pro is $65. Pickleball is $30 per net per hour. Which are you looking for?" },
      { topic: "Contract court time", weight: 3, keys: ["contract", "season court", "seasonal court", "permanent court", "36 week", "36-week", "weekly court", "same time every week"],
        a: "Contract time for 2026–2027 is a 36-week season. Per court hour: $1,790 Mon–Thu 7am–4pm, $1,980 Mon–Thu 4pm–10pm, and $1,980 Fri–Sun. A $500 non-refundable deposit secures the court. I can have the team check which times are open. What's your name?",
        capture: true },
      { topic: "Adult clinics", weight: 3, keys: ["adult", "clinic", "ladies", "drill", "men's", "mens ", "womens", "women's"],
        a: "Fall and winter adult tennis:\n• Ladies, Mon 9–11am (adv. beginner to intermediate): $50\n• Ladies, Wed 9–11am (intermediate): $50\n• Ladies, Fri 9–11am (advanced): $50\n• All levels, Mon 8–9:30pm: $45\n• Men's, Wed 8–9:30pm (intermediate to advanced): $45\n\nReserve your spot 7 days in advance, online through AceSpace or at 732-359-8800." },
      { topic: "Signing up online", weight: 3, keys: ["sign up", "signup", "register", "registration", "enroll", "acespace", "account"],
        a: "For clinics: sign in or create an account at acespacecourts.com, choose Browse facilities, open Park Avenue Tennis Center, click Programs, pick your program and date, then pay. Junior programs register separately through the playbypoint app (search NETA/PATC)." },
      { topic: "Junior programs", weight: 4, keys: ["junior", "kids", "kid", "child", "daughter", "my son", "teen", "youth", "high school", "middle school", "year old", "neta", "academy"],
        a: "Juniors train with NorthEast Tennis Academy (NETA) at PATC, Sept 2026 through May 2027: Juniors (6 and under), Champions (7–10), Middle School (11–14) and High School (13–18), plus Junior Elite and Elite Performance by evaluation. Monthly tuition starts at $165 for one day a week.\n\nRegister in the playbypoint app (search NETA/PATC), or call 732-927-3405." },
      { topic: "Private lessons", weight: 3, keys: ["private", "lesson", "one on one", "1 on 1", "coach", "instructor", "semi-private"],
        a: "You can schedule a private with our pros, including Alex Bogomolov Jr. (Director of Tennis), Grace Cashman, Emer Cruz, Hector Molina and Patrick Smith. I'll have the team set it up. What's your name?",
        capture: true },
      { topic: "Pickleball", weight: 3, keys: ["pickleball", "pickle ball"],
        a: "Yes, we have pickleball. The court rate is $30 per net per hour, and we have certified pickleball pros. Call 732-359-8800 to book a court." },
      { topic: "Parties and events", weight: 3, keys: ["party", "parties", "birthday", "mitzvah", "corporate", "fundrais", "event"],
        a: "We host birthday and tennis parties, bar and bat mitzvahs, holiday parties, fundraisers and corporate events. I'll have the team help with arrangements. What's your name?",
        capture: true },
      { topic: "Summer camp", weight: 4, keys: ["camp", "summer"],
        a: "I don't have summer camp dates or pricing to quote, so let me have the team send you the details. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time"],
        a: "We're open Monday to Saturday 8am–10pm and Sunday 8am–7pm. Holiday hours can differ, so call 732-359-8800 to check." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "indoor", "oakhurst"],
        a: "We're at 615 West Park Ave, Oakhurst, NJ 07755, near the Garden State Parkway and Route 35, with indoor courts. Phone: 732-359-8800." }
    ]
  },

  bts: {
    sampleTopic: "Junior programs",
    recentLeads: [["Dana Whitfield", "Website chat · Junior programs", "Booked"], ["Marcus Lowell", "Website form · Contract court time", "Joined"], ["Priya Raman", "Website chat · Adult clinics", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Park Avenue Tennis Center! {asked}\n\nWe're at 615 West Park Ave in Oakhurst, open Mon–Sat 8am–10pm and Sun 8am–7pm. Reply with the days and times that suit you and we'll help you get on court.\n\nSee you soon,\nPark Avenue Tennis Center\n732-359-8800"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how to book a court or sign up for a clinic online.”"],
      ["Day 3", "“Which days work best for you, {first}? We can point you to the right program.”"],
      ["Day 7", "“Still thinking about it, {first}? Reply and we'll help you pick a time.”"]
    ],
    report: [["38", "new enquiries"], ["17", "booked a court or clinic"], ["9", "new program sign-ups"], ["6", "still being followed up"]],
    cta: {
      title: "Want this running at Park Avenue Tennis?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up automatically.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
