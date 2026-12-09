/* Kingdom Racquet & Fitness Club (K.R.F.C.), 102 Union Street, Newport VT 05855.
   Facts come from kingdomracquet.com (Wix): /, /racquetball, /tanning, /pro-shop,
   checked 2026-12-09. Phone 1-802-334-2777, kingdomracquet@comcast.net.
   No owner or manager is named on the site. Office hours are the only hours
   published; the club says it offers 24 hour access. Photos and logo are the
   club's own from the home page. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "kingdom-racquet-fitness",
  name: "Kingdom Racquet & Fitness Club",
  shortName: "Kingdom",
  monogram: "KRFC",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the Kingdom team",
  website: "kingdomracquet.com",

  colors: {
    ink: "#16130f",
    "ink-2": "#4a443b",
    "ink-3": "#8c857a",
    paper: "#f8f5ef",
    soft: "#efeadf",
    line: "#e0d9ca",
    accent: "#e0651b",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.01em", headingCase: "uppercase" },

  nav: [["The club", "#services"], ["Memberships", "#pricing"], ["Amenities", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Newport, VT · 24 hour access",
    title: "Train any hour. Play racquetball too.",
    sub: "The only local fitness club offering 24 hour access, with a full line-up of Nautilus Nitro Series equipment, two full-size racquetball courts, saunas and tanning.",
    image: "img/hero.jpg",
    alt: "Nautilus strength machines at Kingdom Racquet & Fitness Club",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "102 Union Street, Newport · 1-802-334-2777"
  },

  offer: {
    label: "Try it first",
    title: "Day pass $10.99. Week pass $34.",
    sub: "Full access to the equipment, racquetball courts, locker rooms, showers and saunas. Come in and see if Kingdom fits.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Kingdom Racquet & Fitness Club",
    title: "Everything under one roof.",
    sub: "Locally owned and operated, with a clean and comfortable environment and friendly, knowledgeable staff.",
    items: [
      { title: "Fitness floor", text: "A full line-up of Nautilus Nitro Series equipment, so whether you want to lose a couple pounds or get into better shape, you have what you need.", meta: "Included with membership" },
      { title: "Racquetball & walleyball", text: "Two full-size courts. Call ahead to reserve one; walk-ins are welcome but a court isn't guaranteed. Racquets, balls and eye protection are provided.", meta: "Included with membership" },
      { title: "24 hour access", text: "Members can train around the clock with an access card, 24/7/365.", meta: "Access card lease $58" },
      { title: "Tanning", text: "Call ahead to reserve a time. Walk-ins are welcome but availability isn't guaranteed.", meta: "Single tan $9" },
      { title: "Pro shop", text: "Stop by the office for supplements, racquets, balls, eyewear, tanning lotions and other retail items.", meta: "In the office" }
    ],
    gallery: [
      ["img/hero.jpg", "Strength machines under the Kingdom wall mural"],
      ["img/floor.jpg", "Plate-loaded machines and dumbbells"],
      ["img/weights.jpg", "Racks and free weights"],
      ["img/studio.jpg", "Open workout space with free weights"],
      ["img/exterior.jpg", "Kingdom Racquet & Fitness Club on Union Street"]
    ]
  },

  schedule: null,

  about: null,

  pricing: {
    eyebrow: "Membership rates",
    title: "Simple monthly rates.",
    sub: "Memberships include all equipment, racquetball courts, locker rooms, showers and saunas. Tanning is not included.",
    groups: [
      { name: "Monthly", note: "Per month", rows: [["Month-to-month", "$63.99"], ["6 month", "$58"], ["12 month", "$52"], ["Student", "$43.99"]] },
      { name: "Family & couples", note: "Family covers up to 4 immediate family members", rows: [["Family", "$115"], ["Family 12 month", "$104"], ["Couples 6 month", "$89"], ["Couples 12 month", "$79"]] },
      { name: "Passes & pay in full", note: "10% off for seniors, military and law enforcement", rows: [["Day pass", "$10.99"], ["Week pass", "$34"], ["12 months paid in full", "$624 + a free extra month"], ["6 months paid in full", "$348 + 4 free tans"]] },
      { name: "24/7/365 access card", note: "Cards are provided at the office", rows: [["Card lease", "$58"], ["Replacement card", "$39"], ["Card return deposit", "$20"]] }
    ],
    fine: "6% VT sales tax is added to all sales, and a 3% debit/credit card transaction fee applies. Online memberships are available; members fill out and sign the membership agreement, EFT/debit form and medical history, then return them to the office."
  },

  amenities: {
    eyebrow: "At the club",
    title: "What's included.",
    items: [
      "24 hour access", "Nautilus Nitro Series", "Two racquetball courts", "Walleyball", "Locker rooms", "Showers",
      "Saunas", "Tanning", "Pro shop", "Day & week passes", "Family & couples rates", "Senior, military & law enforcement discount"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Day pass", "Membership", "Family membership", "Racquetball court", "Tanning", "24 hour access card"],
    submit: "Send"
  },

  contact: {
    address: "102 Union Street, Newport, VT 05855",
    phone: "1-802-334-2777",
    email: "kingdomracquet@comcast.net",
    hours: ["Office: Mon–Fri 8am–6pm", "Sat 9am–noon · Sun closed"]
  },

  chat: {
    tip: "Hi! Ask me anything about Kingdom: rates, racquetball, tanning…",
    greeting: "Hi! I'm the Kingdom Racquet & Fitness Club assistant. Ask me about memberships, passes, racquetball, tanning or office hours.",
    suggestions: ["How much is a membership?", "Can I reserve a racquetball court?", "How much is tanning?", "Do you have 24 hour access?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Kingdom team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Kingdom team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "month to month"],
        a: "Monthly rates:\n• Month: $63.99/mth\n• 6 month: $58/mth\n• 12 month: $52/mth\n• Student: $43.99/mth\n\nMemberships include all equipment, racquetball courts, locker rooms, showers and saunas. 6% VT sales tax is added. Want to try it first? A day pass is $10.99.",
        follow: "Can I get a day pass?" },
      { topic: "Day and week pass", weight: 3, keys: ["day pass", "daypass", "week pass", "drop in", "drop-in", "one day", "visiting", "guest", "try it", "try out"],
        a: "A day pass is $10.99 and a week pass is $34. Racquetball is included if you come in for the day." },
      { topic: "Family and couples", weight: 3, keys: ["family", "spouse", "wife", "husband", "partner", "couple", "kids"],
        a: "Family is $115/mth, or $104/mth on a 12 month term, for up to 4 immediate family members. Couples is $89/mth for 6 months or $79/mth for 12 months." },
      { topic: "Discounts", weight: 3, keys: ["discount", "senior", "military", "veteran", "law enforcement", "police", "student"],
        a: "Seniors, military and law enforcement get 10% off. The student rate is $43.99/mth." },
      { topic: "Pay in full", weight: 3, keys: ["pay in full", "paid in full", "upfront", "up front", "prepay", "free month"],
        a: "Pay in full and save: 12 months is $624 with a free extra month, and 6 months is $348 with 4 free tans." },
      { topic: "24 hour access", weight: 3, keys: ["24 hour", "24/7", "24 7", "all night", "late night", "access card", "key card", "after hours", "around the clock", "24hr"],
        a: "Yes, we're the only local fitness club offering 24 hour access. The 24/7/365 access card is a $58 lease, a replacement is $39 and there's a $20 return deposit. Cards are provided at the office, during office hours." },
      { topic: "Racquetball", weight: 3, keys: ["racquetball", "racquet ball", "walleyball", "court", "squash", "reserve a court", "racquet"],
        a: "We have two full-size racquetball and walleyball courts, included with memberships or available to play for the day. Call ahead to reserve a court (1-802-334-2777). Walk-ins are welcome but a court isn't guaranteed. Racquets, balls and eye protection are provided." },
      { topic: "Tanning", weight: 3, keys: ["tan", "tanning", "tanning bed", "sunless", "lotion"],
        a: "Tanning rates:\n• Single tan: $9\n• 6 tans: $37\n• 15 tans: $58\n• Month unlimited: $68\n\nTanning isn't included with memberships. Call ahead to reserve a time; walk-ins are welcome but availability isn't guaranteed." },
      { topic: "Office hours", weight: 2, keys: ["office hours", "hours", "open", "close", "what time", "sunday", "saturday"],
        a: "Office hours are Monday to Friday 8am–6pm and Saturday 9am–noon, closed Sunday. Members with a 24/7/365 access card can train outside those hours." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machines", "nautilus", "weights", "cardio", "locker", "shower", "sauna", "amenities"],
        a: "The club has a full line-up of Nautilus Nitro Series equipment. Memberships include all equipment, racquetball courts, locker rooms, showers and saunas." },
      { topic: "Pro shop", weight: 3, keys: ["pro shop", "pro-shop", "supplements", "protein", "eyewear", "retail"],
        a: "Stop by the office for supplements and other retail items, plus racquets, balls, eyewear and tanning lotions." },
      { topic: "Joining online", weight: 3, keys: ["online", "forms", "paperwork", "agreement", "medical history", "sign up online"],
        a: "Online memberships are available. Download the membership agreement, EFT/debit form and medical history, sign all three and return them to the office. Please complete all contact information when purchasing online. A 3% debit/credit card transaction fee applies.",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "union street", "newport", "find you"],
        a: "We're at 102 Union Street, Newport, VT 05855, near the intersection of East Main and Union Street, across from the train underpass. Call 1-802-334-2777." }
    ]
  },

  bts: {
    sampleTopic: "Day pass",
    recentLeads: [["Dana Whitfield", "Website chat · Family membership", "Joined"], ["Marcus Ellery", "Website form · Racquetball", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Kingdom Racquet & Fitness Club! {asked}\n\nMonthly memberships start at $43.99 for students and $63.99 month to month, and a day pass is $10.99 if you'd like to try us first. Just reply or stop by the office and we'll show you around.\n\nSee you soon,\nKingdom Racquet & Fitness Club\n1-802-334-2777"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? A day pass is $10.99 if you'd like to try us.”"],
      ["Day 3", "“Want a court? Call ahead and we'll reserve racquetball time for you.”"],
      ["Day 7", "“We'd love to see you. Want us to get your membership set up?”"]
    ],
    report: [["32", "new enquiries"], ["14", "came in for a visit"], ["7", "new members"], ["$408", "in new monthly dues (5 at $63.99, 2 student at $43.99)"]],
    cta: {
      title: "Want this running at Kingdom?",
      text: "Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in, without adding work for the front desk.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
