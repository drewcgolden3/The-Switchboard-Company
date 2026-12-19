/* East Brunswick Racquet Club (EBRC), 225 Route 18 South, East Brunswick NJ 08816.
   (The partner club BHTC / Brunswick Hills is NOT covered by this demo.)
   Facts come from ebrctennis.com, checked 2026-12-19: /our-story, /junior-clinics/leagues,
   /high-performance, /court-time-and-rates, /private-lessons, /adult-leagues,
   /online-booking, /club-policies, /recovery-studio, /pro-shop, /meet-our-pros and the
   winter adult clinic flyer on the home page. Phone (732) 247-1700,
   frontdesk@ebrctennis.com. The junior page lists levels by age but no days, times or
   prices; registration for clinics and camps is by contacting the club (online booking
   is open court time only). Weekly opening hours are not stated here on purpose.
   Don't add claims beyond those sources. */
window.CLUB = {
  slug: "east-brunswick-racquet-nj",
  name: "East Brunswick Racquet Club",
  shortName: "EBRC",
  monogram: "EB",
  logo: "img/logo.png",
  contactPerson: "the EBRC team",
  website: "ebrctennis.com",

  colors: {
    ink: "#0f1f4d",
    "ink-2": "#44517a",
    "ink-3": "#8791ae",
    paper: "#f7f8fb",
    soft: "#eaedf6",
    line: "#d9ddec",
    accent: "#1f46a0",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Barlow Condensed", body: "Inter", headingWeight: 700, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "East Brunswick, NJ · Indoor tennis",
    title: "Tennis for every age and level.",
    sub: "Seven indoor courts, junior clinics from age 3, adult clinics, leagues and private lessons.",
    image: "img/hero.jpg",
    alt: "Players on the indoor courts",
    position: "50% 55%",
    cta: "Ask about junior clinics",
    secondary: ["Court rates", "#pricing"],
    meta: "225 Route 18 South, East Brunswick · (732) 247-1700"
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
    formTitle: "Ask about clinics"
  },

  book: {
    eyebrow: "Ask about clinics",
    title: "Find the right level.",
    sub: "Tell us who's playing and what you're looking for. Not ready to sign up? Pick \"Just keeping in touch\".",
    formTitle: "Ask about clinics",
    interests: ["Junior clinics", "Adult clinics", "Private lessons", "High performance", "Camps", "Court time", "Just keeping in touch"],
    submit: "Send my request"
  },

  contact: {
    address: "225 Route 18 South, East Brunswick, NJ 08816",
    phone: "(732) 247-1700",
    email: "frontdesk@ebrctennis.com",
    hours: ["Call the club for current hours"]
  },

  chat: {
    tip: "Hi! Ask me about junior clinics, lessons, leagues or court time…",
    greeting: "Hi! I'm the East Brunswick Racquet Club assistant. Ask me about junior and adult clinics, lessons, leagues or court rates.",
    suggestions: ["What junior level fits my 7 year old?", "How much is court time?", "How do I register for a clinic?", "Do you offer private lessons?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the EBRC team get back to you directly.",
    done: "Got it, {first}! I've passed this to the EBRC team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Junior levels", weight: 3, keys: ["junior", "kids", "kid", "child", "children", "son", "daughter", "year old", "years old", "youth", "red ball", "orange ball", "green ball", "yellow ball", "tots", "beginner child"],
        a: "Junior clinics are weekly group lessons with a 6:1 player to coach ratio, grouped like this:\n• Parent-Tots: age 3\n• Red Ball: ages 4–7\n• Orange Ball: ages 8–9\n• Green Ball: ages 9–10\n• Yellow Ball: ages 11 and up\n• Performance Academy: by coach invitation\n\nI can have the team confirm the right level and open times. What's your name?",
        capture: true },
      { topic: "Junior clinic times & prices", weight: 4, keys: ["junior price", "junior cost", "junior clinic cost", "junior schedule", "junior time", "what days", "which days", "clinic times", "junior fee", "how much are junior", "how much is junior", "kids clinic cost", "how much are kids"],
        a: "I don't want to guess on junior days, times or prices, so I'll have the team send you the current ones for your child's level. What's your name?",
        capture: true },
      { topic: "Registration", weight: 4, keys: ["register", "registration", "sign up", "signup", "enroll", "enrol", "how do i join"],
        a: "Clinics, camps and tournaments are registered through the club, and clinics must be paid in full to register. Online booking is for open court time only. I can pass your request to the team now. What's your name?",
        capture: true },
      { topic: "Make-ups & refunds", weight: 3, keys: ["make up", "make-up", "makeup", "miss a class", "missed", "refund", "credit", "doctor"],
        a: "Up to two make-ups per season, with 24 hours' notice. They aren't guaranteed if a class is full (6 players per court). There are no refunds; a credit is only given with a doctor's note." },
      { topic: "Court rates", weight: 2, keys: ["court time", "court rate", "court fee", "rent a court", "book a court", "reserve a court", "open court", "how much", "price", "cost", "rates"],
        a: "Open court time:\n• Weekdays until 4pm: $40/hour\n• Weekdays 4pm to close: $60/hour\n• Weekends: $60/hour\n• Seniors 60+, weekdays 12–4pm: $30/hour\n\nCard payments carry a 3.25% processing fee. Courts can be reserved up to a week ahead." },
      { topic: "Online booking", weight: 3, keys: ["online booking", "book online", "club automation", "cancel a court", "cancellation"],
        a: "Open court time can be booked online through Club Automation, up to one week in advance. Cancel at least 24 hours ahead or the court is charged at the full rate." },
      { topic: "Contract courts", weight: 4, keys: ["contract court", "contract time", "seasonal court", "season court", "permanent court", "weekly court"],
        a: "Contract courts run for the September to June season. Hourly rates are $35 weekdays 7am–4pm, $60 weekdays 4–10pm and $60 weekends. I can have the front desk check what's open. What's your name?",
        capture: true },
      { topic: "Adult clinics", weight: 3, keys: ["adult clinic", "adult class", "adult lesson", "adults", "for adults", "i'm a beginner", "adult beginner"],
        a: "Adult clinics run seven days a week, from Beginner to Advanced, with a 6:1 player to coach ratio. This winter's published season prices range from $560 to $1,200 depending on the class. Want the team to match you to a time? What's your name?",
        capture: true },
      { topic: "Private lessons", weight: 3, keys: ["private lesson", "private", "one on one", "1 on 1", "coach", "pro "],
        a: "Private lessons are available for children and adults of all levels, with outdoor lessons June through September at a reduced rate. I'll have the team match you with a pro. What's your name?",
        capture: true },
      { topic: "High performance", weight: 4, keys: ["high performance", "utr", "tournament player", "competitive", "performance academy", "advanced junior"],
        a: "The High Performance program requires a 3.0+ UTR, and Club Director Greg Chilson confirms eligibility. I can pass your player's details along. What's your name?",
        capture: true },
      { topic: "Leagues & doubles", weight: 3, keys: ["league", "doubles", "match play", "match maker", "singles"],
        a: "Friday Match-Maker doubles is 11am–1pm, $20 per player (contact the club for weekly availability). There are also Saturday and Sunday singles leagues for 3.5+ players." },
      { topic: "Camps", weight: 3, keys: ["camp", "summer", "school's out", "schools out", "holiday"],
        a: "EBRC runs School's Out tennis camps and a summer tennis camp. I'll have the team send you current dates and pricing. What's your name?",
        capture: true },
      { topic: "Courts & facilities", weight: 2, keys: ["how many courts", "indoor", "surface", "facility", "facilities", "locker", "shower", "lounge", "party"],
        a: "Seven indoor, climate-controlled courts with Rebound Ace surface, a court-viewing lounge, kitchen facilities for parties, locker rooms with showers, a yoga studio and massage therapy." },
      { topic: "Stringing", weight: 3, keys: ["string", "restring", "pro shop", "racquet", "grip"],
        a: "The pro shop re-strings with 24 hour turnaround. Strings run $30 to $85, or bring your own and pay $25 labor." },
      { topic: "Recovery Studio", weight: 3, keys: ["recovery", "cryo", "sauna", "red light", "compression"],
        a: "The Recovery Studio inside EBRC offers cryotherapy, red light therapy, infrared sauna and more. Staffed Tue, Thu and Sat 9am–1pm, other times by appointment. Your first visit is complimentary. Call or text 732-426-3159." },
      { topic: "Location & contact", weight: 2, keys: ["where", "address", "location", "direction", "phone", "call", "email", "hours", "open", "close"],
        a: "We're at 225 Route 18 South, East Brunswick, NJ 08816. Call (732) 247-1700 or email frontdesk@ebrctennis.com, including for current hours." }
    ]
  },

  bts: {
    sampleTopic: "Junior levels",
    recentLeads: [["Dana Whitfield", "Website chat · Junior clinics", "Registered"], ["Marcus Lowell", "Website form · Adult clinics", "Trial set"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in East Brunswick Racquet Club! {asked}\n\nTell us the player's age and experience and the days that work, and we'll suggest a level.\n\nSee you on court,\nEast Brunswick Racquet Club\n(732) 247-1700"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our clinic levels work.”"],
      ["Day 3", "“Which days work best, {first}? We'll check for an open spot.”"],
      ["Day 7", "“Still looking for tennis this season, {first}? We're happy to help you find a level.”"]
    ],
    report: [["38", "new enquiries"], ["17", "placed in a level"], ["9", "clinic sign-ups"], ["6", "still in follow-up"]],
    cta: {
      title: "Want this running at EBRC?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they sign up.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
