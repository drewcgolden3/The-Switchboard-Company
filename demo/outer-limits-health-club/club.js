/* Outer Limits Health Club, 76 Cotton Mill Hill, Brattleboro VT 05301.
   24-hour access gym, staffed Mon-Fri 9am-4:30pm. Under new ownership since
   2018 (home page), open since 1990. Owner Michael Heiden, co-owner Melissa
   Heiden, manager Ali Stuart (staff page). Phone 802-257-2348,
   outerlimitshealthclub@gmail.com (mailto matches visible text).
   Facts come from outerlimitshealthclub.com (Wix): /, /memberships, /classes,
   /staff, /personal-trainers, /corporate-deals, /gallery, /contact, and the
   club's own Gymdesk signup page (outer-limits-health-club.gymdesk.com/signup)
   for prices (+7% tax), checked 2026-12-08. The /memberships page itself only
   has SIGN-UP HERE and RENEW HERE buttons; no prices on the Wix pages.
   Note: the chalkboard price-list photo on /memberships shows different
   numbers than the signup page; the demo uses the signup page.
   Personal training prices are not published (trainers are contacted directly).
   Photos are the club's own (gallery panoramas, entrance photo). Don't add
   claims that aren't in those sources. */
window.CLUB = {
  slug: "outer-limits-health-club",
  name: "Outer Limits Health Club",
  shortName: "Outer Limits",
  monogram: "OL",
  logo: "img/logo.png",
  contactPerson: "Michael",
  website: "outerlimitshealthclub.com",

  colors: {
    ink: "#1b1b1b",
    "ink-2": "#4a4a48",
    "ink-3": "#8a8984",
    paper: "#f6f4ef",
    soft: "#ece9e2",
    line: "#dcd8cf",
    accent: "#b3282d",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Pricing", "#pricing"], ["Team", "#about"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Brattleboro, VT · 24-hour access · Since 1990",
    title: "Your family, your friends, your gym.",
    sub: "A Brattleboro health club since 1990, now open 24 hours a day, 7 days a week, with staffed hours on weekdays and an affordable price.",
    image: "img/hero.jpg",
    alt: "The strength floor at Outer Limits Health Club",
    position: "55% 50%",
    cta: "Plan your first visit",
    secondary: ["See pricing", "#pricing"],
    meta: "76 Cotton Mill Hill, Brattleboro · 802-257-2348"
  },

  offer: {
    label: "Try it first",
    title: "A day pass is $12.47.",
    sub: "Plus 7% tax. Come train, look around, and see if Outer Limits is your kind of place.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Outer Limits Health Club",
    title: "A clean, stress-free place to train.",
    sub: "Equipment, expert guidance and a friendly crowd, open around the clock and staffed Monday to Friday, 9am to 4:30pm.",
    items: [
      { title: "24-hour access", text: "Train whenever it fits your life, 24 hours a day, 7 days a week.", meta: "Staffed Mon–Fri 9am–4:30pm" },
      { title: "Group classes", text: "Bootcamp-style strength training, HIIT Fat Burner, and Tai Chi & Qi Gong, with a suggested donation or sliding-scale price.", meta: "From $5 suggested" },
      { title: "Personal training", text: "Work one-on-one with a personal trainer from our team and get a plan built around your goals.", meta: "Contact a trainer" },
      { title: "Corporate memberships", text: "Offer your employees discounted gym memberships through a corporate program.", meta: "Register your business" }
    ],
    gallery: [
      ["img/hero.jpg", "The strength floor and machines"],
      ["img/studio.jpg", "The classroom and cardio space"],
      ["img/building.jpg", "The mill building on Cotton Mill Hill"],
      ["img/entrance.jpg", "The Outer Limits entrance"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Meet the team",
    title: "Locally run since 2018.",
    paragraphs: [
      "Since 1990, Outer Limits has given members the tools, equipment and expert guidance they need to reach their fitness goals. Under new ownership since 2018, the club keeps that commitment with a clean, stress-free environment at an affordable price.",
      "Michael Heiden is the owner, an instructor and a personal trainer. Melissa Heiden is co-owner, and Ali Stuart manages the club. The personal training team also includes Micah, Renee, Danielle, Avery and Ethan."
    ],
    chips: ["Since 1990", "24-hour access", "Personal trainers"],
    image: "img/studio.jpg",
    alt: "The classroom and cardio space at Outer Limits"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Passes and memberships, open 24/7.",
    sub: "Prices as shown when you sign up online. All plus 7% tax.",
    groups: [
      { name: "Monthly", note: "Unlimited access", rows: [["Monthly Withdrawal", "$39 / month"], ["Year Contract", "$33 / month"], ["One Month", "$52"]] },
      { name: "Longer passes", note: "Unlimited access", rows: [["Three Month", "$124"], ["Six Months", "$226"], ["Year", "$411"]] },
      { name: "Short stays", note: "Try before you commit", rows: [["Day Pass", "$12.47"], ["One Week", "$27"], ["Two Week", "$34"], ["10 Passes", "$100"]] }
    ],
    fine: "All prices plus 7% tax. Sign up and renew online. Personal training is arranged directly with a trainer."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "What's inside.",
    items: [
      "24-hour access", "Strength machines", "Free weights", "Cardio", "Classroom", "Bootcamp-style strength",
      "HIIT Fat Burner", "Tai Chi & Qi Gong", "Personal trainers", "Corporate memberships", "Day passes", "Outer Limits merch"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get back to you.",
    formTitle: "Plan your first visit",
    interests: ["Day pass", "Monthly membership", "Year contract", "Group classes", "Personal training", "Corporate membership"],
    submit: "Send"
  },

  contact: {
    address: "76 Cotton Mill Hill, Brattleboro, VT 05301",
    phone: "802-257-2348",
    email: "outerlimitshealthclub@gmail.com",
    hours: ["24-hour access, 7 days a week", "Staffed Mon–Fri 9am–4:30pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Outer Limits: prices, classes, hours…",
    greeting: "Hi! I'm the Outer Limits Health Club assistant. Ask me about memberships, day passes, classes, hours or personal training.",
    suggestions: ["How much is a membership?", "What classes do you have?", "When is the gym staffed?", "Can I get a day pass?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Michael get back to you directly.",
    done: "Got it, {first}! I've passed this to Michael, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "contract", "withdrawal"],
        a: "All memberships are unlimited access, plus 7% tax:\n• Monthly Withdrawal: $39 / month\n• Year Contract: $33 / month\n• One Month: $52\n• Three Month: $124\n• Six Months: $226\n• Year: $411\n\nWant to try it first? A day pass is $12.47.",
        follow: "Can I get a day pass?" },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "visiting", "guest", "try it", "one week", "two week", "10 pass", "ten pass"],
        a: "Short-stay options, all plus 7% tax:\n• Day Pass: $12.47\n• One Week: $27\n• Two Week: $34\n• 10 Passes: $100\n\nYou can sign up online." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "late night", "early morning", "what time", "staffed", "front desk"],
        a: "The gym is open 24 hours a day, 7 days a week. It's staffed Monday to Friday, 9am to 4:30pm." },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "bootcamp", "boot camp", "hiit", "fat burner", "tai chi", "qi gong", "gi gong", "group", "schedule"],
        a: "We offer:\n• Strength Training, Bootcamp Style with Avery: Mon & Wed 6:30am and Sat 9:00am, $5 suggested\n• HIIT Fat Burner with Michael at 6:00am\n• Tai Chi & Qi Gong with Claudia on Fridays, $10 sliding scale" },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach", "training"],
        a: "Our personal trainers include Michael, Micah, Renee, Danielle, Avery and Ethan. Pricing is set with the trainer you work with.\n\nI'll have Michael reach out to match you with one. What's your name?",
        capture: true },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit"],
        a: "We'd love to show you around! The front desk is staffed Monday to Friday, 9am to 4:30pm. Tell us when works and we'll set it up. What's your name?",
        capture: true },
      { topic: "Corporate", weight: 3, keys: ["corporate", "employee", "employer", "company", "business", "workplace", "group rate"],
        a: "Yes, we offer discounted memberships for employees through a corporate program. Discount details aren't posted, so I'll have Michael follow up with you. What's your name?",
        capture: true },
      { topic: "Women's room", weight: 3, keys: ["women", "womens", "women's", "ladies"],
        a: "Yes, the club has a women's only room. Want a tour? I'll have Michael set it up. What's your name?",
        capture: true },
      { topic: "Merch", weight: 3, keys: ["merch", "shirt", "hoodie", "sweatshirt", "hat", "beanie", "sticker", "mug", "water bottle", "store"],
        a: "We have an online merch shop with t-shirts, hoodies, hats, beanies, stickers, mugs and more. A unisex t-shirt is $22.21 and a hoodie is $39.89." },
      { topic: "Renew", weight: 3, keys: ["renew", "renewal", "login", "log in"],
        a: "You can renew online from the Memberships page on our site, any time." },
      { topic: "About", weight: 2, keys: ["owner", "owners", "history", "since", "who runs", "manager", "ownership"],
        a: "Outer Limits has served Brattleboro since 1990 and has been under new ownership since 2018. Michael Heiden is the owner, Melissa Heiden is co-owner and Ali Stuart manages the club." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "cotton mill", "brattleboro", "parking"],
        a: "We're at 76 Cotton Mill Hill, Brattleboro, VT 05301. Call us at 802-257-2348." }
    ]
  },

  bts: {
    sampleTopic: "Day pass",
    recentLeads: [["Dana Whitfield", "Website chat · Monthly membership", "Joined"], ["Colby Reyes", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Outer Limits Health Club! {asked}\n\nWe're open 24 hours a day, a day pass is $12.47 plus tax, and the front desk is staffed Monday to Friday, 9am to 4:30pm. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nOuter Limits Health Club\n802-257-2348"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class lineup.”"],
      ["Day 3", "“Want a look around first? Stop by when the desk is staffed, Mon–Fri 9am–4:30pm.”"],
      ["Day 7", "“Open 24 hours, from $33 a month on a year contract. Want us to get you set up?”"]
    ],
    report: [["30", "new enquiries"], ["12", "came in for a visit or day pass"], ["7", "new members"], ["$261", "in new monthly dues (5 on Monthly Withdrawal, 2 on Year Contract, before tax)"]],
    cta: {
      title: "Want this running at Outer Limits?",
      text: "Right now, the Memberships page shows only “SIGN-UP HERE” and “RENEW HERE” buttons, so prices only appear once someone starts the signup form, and the footer reads “© 20203 by THE GYM.” Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
