/* The Infinity Club, 10 Edison Road, Mahwah NJ 07430.
   Facts come from theinfinityclubmahwah.com, checked 2026-12-19: /membership,
   /faq, /contact, /pilates, /classpackages, /about, /team. (/test is an old draft
   with different prices and is deliberately ignored.) There is no "Infinite Plus"
   tier: the four are Limitless, Infinite, Eternity and Infinity. No tier is
   advertised with unlimited Pilates. Saturday closing time differs on the site
   (4pm on the homepage, 5pm on /faq and /contact), so the chat asks to confirm it.
   Don't add claims beyond those sources. */
window.CLUB = {
  slug: "infinity-club-mahwah-nj",
  name: "The Infinity Club",
  shortName: "Infinity Club",
  monogram: "IC",
  logo: "img/logo.png",
  contactPerson: "Cassandra",
  website: "theinfinityclubmahwah.com",

  colors: {
    ink: "#282828",
    "ink-2": "#4f5656",
    "ink-3": "#8a9292",
    paper: "#f8f8f7",
    soft: "#eceeed",
    line: "#dcdfdf",
    accent: "#2f7071",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Poppins", body: "Poppins", headingWeight: 600, headingTrack: "0.01em" },

  nav: [],

  hero: {
    eyebrow: "Mahwah, NJ · Fit for life",
    title: "Fit for life.",
    sub: "Training, recovery and recreation in one space: Pilates, semi-private training, red light sauna, cold plunge, a golf simulator and a basketball court.",
    image: "img/hero.jpg",
    alt: "The training floor at The Infinity Club in Mahwah",
    position: "50% 55%",
    cta: "Book a free tour",
    secondary: ["See memberships", "#pricing"],
    meta: "10 Edison Road, Mahwah, NJ · (201) 351-0005"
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
    formTitle: "Schedule a tour"
  },

  book: {
    eyebrow: "Schedule a tour",
    title: "Schedule your Infinity Club experience.",
    sub: "Tell us what you're interested in and we'll be in touch. Not ready to join? Pick \"Just keeping in touch\".",
    formTitle: "Schedule a tour",
    interests: ["A tour of the club", "Limitless membership", "Infinite membership", "Eternity membership", "Infinity membership", "Pilates class packages", "Semi-private training", "Just keeping in touch"],
    submit: "Request my tour"
  },

  contact: {
    address: "10 Edison Road, Mahwah, NJ 07430",
    phone: "(201) 351-0005",
    email: "members@theinfinityclubmahwah.com",
    hours: ["Mon–Thu 4:45am–9:30pm", "Fri 4:45am–8pm", "Sat from 6am", "Sun 7am–3pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about The Infinity Club: memberships, Pilates, recovery…",
    greeting: "Hi! I'm The Infinity Club's assistant. Ask me about memberships, Pilates, the sauna and cold plunge, the golf simulator, or scheduling a tour.",
    suggestions: ["How do I schedule a tour?", "Which membership includes sauna and cold plunge?", "Does membership include unlimited Pilates?", "Can I use the golf simulator?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Infinity Club team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Infinity Club team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Schedule a tour", weight: 3, keys: ["tour", "visit", "look around", "come by", "stop by", "see the club", "see the gym", "show me around"],
        a: "We'd love to have you in. To schedule your Infinity Club experience, call (201) 351-0005 or email members@theinfinityclubmahwah.com. I can also pass your details to the team right now. What's your name?",
        capture: true },
      { topic: "Infinite Plus / comparing tiers", weight: 3, keys: ["infinite plus", "difference between", "compare", "infinite and eternity", "infinite vs"],
        a: "We don't list an \"Infinite Plus\" membership. The tiers are Limitless, Infinite, Eternity and Infinity.\n\nThe step up from Infinite ($288/month) is Eternity ($388/month), which adds classes (5 Pilates classes or 2 semi-privates a week, one class a day) and a second 3DFit scan each month. Prices are plus tax." },
      { topic: "Unlimited Pilates", weight: 3, keys: ["unlimited pilates", "unlimited class", "pilates included", "include pilates", "includes pilates", "pilates membership", "membership include pilates"],
        a: "I wouldn't call it unlimited. Pilates is included with two tiers:\n• Eternity ($388/month): 5 Pilates classes a week, or 2 semi-privates a week instead\n• Infinity ($488/month): Pilates classes\nBoth are limited to one class per day. Prices are plus tax." },
      { topic: "Sauna and cold plunge", weight: 3, keys: ["sauna", "cold plunge", "plunge", "red light", "recovery"],
        a: "Red light sauna and cold plunge come with Infinite ($288/month) and above: Infinite, Eternity and Infinity. Those tiers also list two 25-minute Ammortal sessions. Limitless doesn't include them. Prices are plus tax." },
      { topic: "Golf simulator", weight: 3, keys: ["golf", "golf simulator", "simulator"],
        a: "Yes. It's available year-round and golf clubs are included.\n• Limitless: 2 hours a month\n• Infinite and Eternity: unlimited\n• Infinity: golf simulator access included" },
      { topic: "Membership pricing", weight: 2, keys: ["price", "pricing", "cost", "how much", "membership", "monthly", "rates", "tiers"],
        a: "There are four memberships, per month plus tax:\n• Limitless $138\n• Infinite $288\n• Eternity $388\n• Infinity $488\nThere's also a $98 annual enhancement fee. Call (201) 351-0005 to talk through which fits you." },
      { topic: "Limitless membership", weight: 3, keys: ["limitless"],
        a: "Limitless is $138/month plus tax: first floor access, cardio and strength, basketball 5:30–7:30am, 2 hours a month on the golf simulator, the Technogym Biocircuit, one 3DFit scan a month, showers and changing room, and an introductory 45-minute personal assessment. There's a $98 annual enhancement fee." },
      { topic: "Infinite membership", weight: 2, keys: ["infinite"],
        a: "Infinite is $288/month plus tax: everything on the first floor, basketball 5:30–7:30am, unlimited golf simulator, one 3DFit scan a month, red light sauna and cold plunge, two 25-minute Ammortal sessions and an introductory assessment. There's a $98 annual enhancement fee." },
      { topic: "Eternity membership", weight: 2, keys: ["eternity"],
        a: "Eternity is $388/month plus tax. Choose 5 Pilates classes or 2 semi-privates a week (one class a day), plus unlimited golf simulator, two 3DFit scans a month, red light sauna and cold plunge, and two 25-minute Ammortal sessions. There's a $98 annual enhancement fee." },
      { topic: "Infinity membership", weight: 2, keys: ["infinity membership", "infinity tier", "infinity plan", "in infinity", "the infinity include", "does infinity"],
        a: "Infinity is $488/month plus tax: Pilates classes (one a day), first floor access, basketball 5:30–7:30am, golf simulator, two 3DFit scans a month, red light sauna and cold plunge, and two 25-minute Ammortal sessions. There's a $98 annual enhancement fee." },
      { topic: "Pilates classes", weight: 2, keys: ["pilates", "reformer", "tower", "mat class", "class pack", "drop in class"],
        a: "We run Reformer, Tower and Mat Pilates. Without a membership that includes it, a Pilates drop-in is $50, 5 classes are $225 and 10 are $400. Grip socks are required." },
      { topic: "Fitness classes", weight: 2, keys: ["fitness class", "yoga", "barre", "trx", "group class", "class schedule", "classes"],
        a: "Classes include Pilates, barre, strength, yoga and TRX. They're included starting at the Eternity tier. Fitness class packs are $35 drop-in, $150 for 5 and $280 for 10." },
      { topic: "Semi-private training", weight: 3, keys: ["semi private", "personal train", "trainer", "coaching", "one on one"],
        a: "We offer semi-private training, and Eternity members can choose 2 semi-privates a week. I can have the team follow up about training options. What's your name?",
        capture: true },
      { topic: "Day pass", weight: 3, keys: ["day pass", "guest pass", "trial", "try it"],
        a: "There's a day pass page on our website. I can also have the team send you the details. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "saturday", "sunday", "weekend"],
        a: "Monday–Thursday 4:45am–9:30pm, Friday 4:45am–8pm, Sunday 7am–3pm. Saturday opens at 6am; please call (201) 351-0005 to confirm closing time. Holiday hours may differ." },
      { topic: "Basketball", weight: 3, keys: ["basketball"],
        a: "Every membership lists basketball from 5:30am to 7:30am, 7 days a week." },
      { topic: "Cafe", weight: 2, keys: ["cafe", "coffee", "smoothie", "shake", "snack", "food"],
        a: "The Infinity Café has freshly made smoothies, coffee and healthy snacks." },
      { topic: "Location and parking", keys: ["where", "address", "location", "parking", "direction", "mahwah"],
        a: "We're at 10 Edison Road, Mahwah, NJ 07430, with on-site parking for members." },
      { topic: "Cancel or freeze", weight: 3, keys: ["cancel", "freeze", "contract", "commitment", "joining fee"],
        a: "I don't want to guess on membership terms. I can have the team answer you directly. What's your name?",
        capture: true }
    ]
  },

  bts: {
    sampleTopic: "Schedule a tour",
    recentLeads: [["Dana Whitfield", "Website form · A tour of the club", "Booked"], ["Marcus Lowell", "Website chat · Eternity membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in The Infinity Club! {asked}\n\nWe're at 10 Edison Road in Mahwah. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nThe Infinity Club\n(201) 351-0005"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our four memberships compare.”"],
      ["Day 3", "“Want to see the club first, {first}? Pick a time for a tour.”"],
      ["Day 7", "“Still thinking it over, {first}? Ask us anything about Pilates, recovery or the golf simulator.”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured the club"], ["9", "new members"], ["$2,592", "in new monthly dues (9 × Infinite)"]],
    cta: {
      title: "Want this running at Infinity Club?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
