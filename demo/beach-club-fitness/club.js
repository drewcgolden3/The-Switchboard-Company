/* Beach Club Fitness, 105 Elm St, Old Saybrook CT 06475 (Old Saybrook
   Shopping Center). Single location. Independent 24/7 key-card gym with
   staffed hours, NASM-certified personal trainers and a tanning bed.
   Phone (860) 339-3138. No email address published anywhere; the site only
   has contact forms. Owner not named by the club (a Google review mentions
   "the owner, Ramon"), so alerts go to "the Beach Club team".
   Facts come from beachclubfitness.com (GoDaddy Website Builder): /,
   /membership, /tanning, /training, /contact-us, /about-us, /gallery; the
   ClubReady join pages linked from the home page (6531/365671 individual
   monthly, 6531/596921 day pass); and the Google Business Profile
   (4.8, 47 reviews), checked 2026-12-05.
   Staff hours (contact page): Mon-Fri 6am-8pm, Sat-Sun 7am-3pm; gym open
   24/7 with access card. Couples, family, corporate, student and senior
   plans exist but are "contact us" only, so no prices given for them.
   Pitch angles: the membership page's Reviews section says "Reviews coming
   soon!" while Google shows 4.8 from 47 reviews; the contact page's map
   shows "Oops! Something went wrong." Photos are their own, from the site
   (home hero + gallery). Quotes are the testimonials on their own site.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "beach-club-fitness",
  name: "Beach Club Fitness",
  shortName: "Beach Club",
  monogram: "BCF",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the Beach Club team",
  website: "beachclubfitness.com",

  colors: {
    ink: "#111111",
    "ink-2": "#4a4848",
    "ink-3": "#8c8888",
    paper: "#f8f6f5",
    soft: "#efe9e8",
    line: "#e0d9d8",
    accent: "#780707",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Roboto Slab", body: "Poppins", headingWeight: 800, headingTrack: "-0.01em" },

  nav: [["The gym", "#services"], ["Training", "#about"], ["Memberships", "#pricing"], ["Reviews", "#reviews"]],

  hero: {
    eyebrow: "Old Saybrook, CT · 4.8 on Google (47 reviews)",
    title: "Lift your beach vibes. Any hour.",
    sub: "A 24/7 gym on the shoreline: racks, plate-loaded machines, free weights and cardio, NASM-certified trainers, and staff on hand to guide you, for $44.99 a month.",
    image: "img/hero.jpg",
    alt: "Squat racks and plate-loaded machines on the Beach Club Fitness floor",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "105 Elm St, Old Saybrook · Open 24/7 with key card"
  },

  offer: {
    label: "Try it first",
    title: "A day pass for $15.",
    sub: "Full gym access for the day during staff hours. Bring a photo ID and come in at least an hour before staff hours end.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Beach Club Fitness",
    title: "Everything you need to train.",
    sub: "A clean, well-equipped local gym where people come before profit. Staff talk to members every day, and someone is always available to guide you through the exercises.",
    items: [
      { title: "24/7 access", text: "Train whenever it suits you. Staff are in Mon–Fri 6am–8pm and weekends 7am–3pm, and your key card gets you in around the clock.", meta: "Key card access" },
      { title: "Strength & cardio", text: "Squat racks, plate-loaded machines, benches, dumbbells, kettlebells and a full cardio line, with no time limit on the cardio machines.", meta: "$44.99/mo" },
      { title: "Personal training", text: "NASM-certified trainers, some of them competitive powerlifters, who work with everyone from middle schoolers and Division 1 athletes to people with joint replacements.", meta: "First 30-min session included" },
      { title: "Tanning", text: "An indoor tanning bed, with single sessions and monthly plans. Unlimited tanning for non-gym members is $59.", meta: "Members and non-members" }
    ],
    gallery: [
      ["img/floor.jpg", "Strength machines by the front windows"],
      ["img/benches.jpg", "Benches and dumbbell racks"],
      ["img/kettlebells.jpg", "Kettlebells lined up on the floor"],
      ["img/cardio.jpg", "Stair climbers and cardio machines"],
      ["img/plates.jpg", "Plate-loaded equipment"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Personal training",
    title: "Trainers who meet you where you are.",
    paragraphs: [
      "Our trainers are NASM-certified, some are competitive powerlifters, and they've been strength training for decades. They specialize in functional strength and tailor every program to your goals and everyday needs, whether that's weight loss, getting back to hiking and skiing, or coming back from a joint replacement.",
      "Our Athletic Development Program helps young athletes build a foundation for the future: fewer injuries, better sports performance, more strength and more self-esteem. Every membership includes one 30-minute personal training session to get you started."
    ],
    chips: ["NASM-certified", "One on one training", "Athletic Development Program"],
    image: "img/rack.jpg",
    alt: "Squat rack loaded with bumper plates"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "$44.99 a month, open around the clock.",
    sub: "Every membership includes 24/7 key-card access and one 30-minute personal training session.",
    groups: [
      { name: "Individual monthly", note: "12-month membership, billed monthly", rows: [["Individual monthly", "$44.99/mo"], ["Initial fee", "$5"], ["Includes", "24/7 access + 30-min PT session"]] },
      { name: "Day pass", note: "Used the day you buy it, during staff hours", rows: [["Day pass", "$15"], ["Bring", "Photo ID"]] },
      { name: "Other plans", note: "Ask us for the plan that fits", rows: [["Couples monthly", "Ask us"], ["Family monthly", "Ask us"], ["Students & seniors", "Ask us"], ["Corporate groups", "Ask us"]] }
    ],
    fine: "Individual memberships are a 12-month contract billed monthly; a $70 cancellation fee applies if you cancel before the term ends. Day passes are final sale and must be used at least one hour before staff hours end. Prices plus tax."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "What's on the floor.",
    items: [
      "24/7 key-card access", "Staffed 7 days a week", "Squat racks", "Plate-loaded machines", "Benches & dumbbells", "Kettlebells & medicine balls",
      "Stair climbers & cardio", "No cardio time limits", "NASM-certified trainers", "Athletic Development Program", "Tanning bed", "Couples & family plans"
    ]
  },

  quotes: {
    eyebrow: "From our members",
    title: "What members say.",
    items: [
      ["The best Fitness Center on the Shoreline! It's clean, has all the equipment you need to train and even has group training which is key! Love this place!", "Melissa B."],
      ["After a year of working together I am in the best shape I have been in for well over a decade and am back to fully enjoying hiking and skiing.", "Denise D."],
      ["Great place! Personal and fun atmosphere! Great location and people....the shoreline best trainers!", "Lauren M."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you with the best way to start.",
    formTitle: "Plan your first visit",
    interests: ["Day pass", "Individual membership", "Couples or family plan", "Student or senior plan", "Personal training", "Athletic Development Program", "Tanning"],
    submit: "Send"
  },

  contact: {
    address: "105 Elm St, Old Saybrook, CT 06475",
    phone: "(860) 339-3138",
    email: "",
    hours: ["Gym open 24/7 with key card", "Staff: Mon–Fri 6am–8pm", "Staff: Sat–Sun 7am–3pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Beach Club: prices, day passes, training…",
    greeting: "Hi! I'm the Beach Club Fitness assistant. Ask me about memberships, day passes, 24/7 access, personal training, tanning, or anything else.",
    suggestions: ["How much is a membership?", "Can I get a day pass?", "Are you open 24/7?", "Do you have personal trainers?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Beach Club team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Beach Club team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates"],
        a: "An individual membership is $44.99 a month, billed monthly on a 12-month membership, plus a $5 initial fee. It includes 24/7 key-card access and one 30-minute personal training session.\n\nIf you cancel before the 12 months are up there's a $70 cancellation fee. You can sign up online in a couple of minutes.",
        follow: "Can I get a day pass?" },
      { topic: "Day pass", weight: 3, keys: ["day pass", "drop in", "drop-in", "one day", "single visit", "visiting", "guest", "try it", "try the gym", "trial"],
        a: "Yes! A day pass is $15 (plus tax) and you can buy it online. It's good for the day you buy it, during staff hours, and you'll need to come in at least an hour before staff hours end with a photo ID.\n\nStaff hours are Mon–Fri 6am–8pm and Sat–Sun 7am–3pm." },
      { topic: "24/7 access", weight: 3, keys: ["24/7", "24 7", "24 hour", "late night", "early morning", "anytime", "any time", "key card", "keycard", "access card"],
        a: "Yes. Members can get in 24/7 with their key card. Outside of staff hours (Mon–Fri 6am–8pm, Sat–Sun 7am–3pm) the gym is key-card access only." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "staffed", "weekend", "saturday", "sunday"],
        a: "The gym is open 24/7 for members with a key card. Staff are in Monday to Friday 6am–8pm and Saturday and Sunday 7am–3pm." },
      { topic: "Couples & family plans", weight: 3, keys: ["couple", "family", "spouse", "wife", "husband", "partner", "student", "senior", "corporate", "company", "employer", "discount"],
        a: "We have couples monthly, family monthly, student, senior and corporate group plans. Pricing depends on the plan, so the team will put together the right one for you.\n\nWhat's your name? I'll have them reach out.",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "coach", "one on one", "1 on 1", "pt session", "nasm", "powerlift", "will"],
        a: "Our trainers are NASM-certified, some are competitive powerlifters, and they work with every age and level, from Division 1 athletes to people coming back from joint replacements. Every membership includes one 30-minute session to get you started.\n\nWant me to have a trainer reach out about one on one training? What's your name?",
        capture: true },
      { topic: "Athletic Development Program", weight: 3, keys: ["athletic development", "athlete", "sports performance", "kids", "teen", "middle school", "high school", "my son", "my daughter", "youth"],
        a: "Our Athletic Development Program helps athletes build a foundation for the future: reducing injuries, improving sports performance, building strength and self-esteem. Our trainers work with clients from middle school up.\n\nI'll have a trainer get in touch with the details. What's your name?",
        capture: true },
      { topic: "Tanning", weight: 3, keys: ["tan", "tanning", "tanning bed", "sunbed", "uv"],
        a: "We have an indoor tanning bed with single sessions and monthly plans. Unlimited tanning for non-gym members is $59. Prices can change, so the front desk can confirm current member rates." },
      { topic: "Getting started", weight: 2, keys: ["beginner", "new to", "never been", "guide me", "show me", "help me", "nervous", "first time", "how to use"],
        a: "You're in good hands. A staff member is always available during staff hours to guide you through the exercises, and every membership includes a 30-minute personal training session to get you set up." },
      { topic: "Cardio", weight: 2, keys: ["cardio", "treadmill", "stair", "elliptical", "bike", "time limit"],
        a: "We have a full line of cardio, including stair climbers, and there's no time limit: stay on a machine as long as you like." },
      { topic: "Cancel", weight: 2, keys: ["cancel", "cancellation", "contract", "commitment", "freeze"],
        a: "The individual membership is a 12-month membership billed monthly. If you cancel before the 12 months are up there's a $70 cancellation fee. For anything else, call us at (860) 339-3138." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "elm st", "shopping center"],
        a: "We're at 105 Elm St in Old Saybrook, in the Old Saybrook Shopping Center. Call us at (860) 339-3138." }
    ]
  },

  bts: {
    sampleTopic: "Day pass",
    recentLeads: [["Kevin Doherty", "Website chat · Couples plan", "Joined"], ["Laura Bennett", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Beach Club Fitness! {asked}\n\nThe easiest way to see the gym is a $15 day pass during staff hours (Mon–Fri 6am–8pm, Sat–Sun 7am–3pm). Just bring a photo ID. Memberships are $44.99 a month with 24/7 key-card access and a 30-minute personal training session included.\n\nSee you soon,\nBeach Club Fitness\n(860) 339-3138"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? A $15 day pass is the easiest way to see the gym.”"],
      ["Day 3", "“Every membership comes with a 30-minute session with one of our NASM-certified trainers.”"],
      ["Day 7", "“$44.99 a month, open 24/7. Want us to get you set up?”"]
    ],
    report: [["36", "new enquiries"], ["15", "came in for a visit"], ["8", "new members"], ["$360", "in new monthly dues"]],
    cta: {
      title: "Want this running at Beach Club?",
      text: "Your membership page has a Reviews section that still says “Reviews coming soon!”, even though you have 4.8 stars from 47 reviews on Google, and the map on your contact page shows “Oops! Something went wrong.” instead of directions. Switchboard answers every visitor in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
