/* ONE Strong RI, 401 Putnam Pike, Chepachet RI 02814. Boutique indoor
   cycling, strength, kickboxing and yoga studio (formerly One Cycle RI: the
   Facebook page, Twitter and g.page links still use "onecycleri").
   Owner: Ashlee (Ashlee Barton on Mindbody; "As owner of ONE Strong RI" on
   /instructors-2/). Phone 401-480-4732, info@onestrongri.com.
   Facts come from onestrongri.com (WordPress/GeneratePress): /, /classes/,
   /faqs/, /contact/, /instructors-2/, the Mindbody schedule widget on
   /schedule/ (studio 921218) and the Google Business Profile (4.9, 126
   reviews, hours below), checked 2026-12-05.
   Schedule is the week of Dec 7, 2026 from Mindbody, first names only; one
   cancelled Friday 8:30am yoga left out. It changes, so it's labelled
   "a typical week".
   Pitch angles: the contact page has an email link and phone number but no
   form; studio hours aren't on the site (only on Google); the pricing page
   still says "*Starting January 2026 coaching calls will be four times a
   month". The site does have an Attentive "10% OFF" email pop-up. Photos are
   the club's own, from the site. Don't add claims that aren't in those
   sources. */
window.CLUB = {
  slug: "one-strong-ri",
  name: "ONE Strong RI",
  shortName: "ONE Strong",
  monogram: "ONE",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "Ashlee",
  website: "onestrongri.com",

  colors: {
    ink: "#111214",
    "ink-2": "#4a4d52",
    "ink-3": "#8b8f95",
    paper: "#f6f7f8",
    soft: "#e9eef2",
    line: "#dce1e6",
    accent: "#0679b8",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "0", headingCase: "uppercase" },

  nav: [["Classes", "#services"], ["Schedule", "#schedule"], ["Pricing", "#pricing"], ["Reviews", "#reviews"]],

  hero: {
    eyebrow: "Chepachet, RI · 4.9 on Google (126 reviews)",
    title: "Stronger as one.",
    sub: "Indoor cycling, strength training, kickboxing and yoga in Chepachet, with a team backed by 25+ years of experience. Every class meets you where you are.",
    image: "img/hero.jpg",
    alt: "A packed indoor cycling class at ONE Strong RI",
    position: "50% 45%",
    cta: "Claim $30 for 30 days",
    secondary: ["See classes & pricing", "#pricing"],
    meta: "401 Putnam Pike, Chepachet · Classes 7 days a week"
  },

  offer: {
    label: "New client special",
    title: "Unlimited classes for 30 days, $30.",
    sub: "Cycling, Let's Lift, Bootcamp, kickboxing, yoga: try all of it for a month. One-time payment, nothing auto-renews.",
    cta: "Start my 30 days"
  },

  services: {
    eyebrow: "Classes & programs",
    title: "Sweat, smile, repeat.",
    sub: "From the most challenging ride to your most restorative yoga pose, there's never a shortage of laughter, motivation and teamwork.",
    items: [
      { title: "Indoor cycling", text: "Real-world riding on the bike, with 45, 60 and 90-minute classes, plus Intro to Cycling for brand-new riders.", meta: "20 bikes" },
      { title: "Strength & kickboxing", text: "Let's Lift programs, Bootcamp, CycleCamp, Kickboxing Trifecta, Cycle & Box and Cardio Kickboxing.", meta: "45–60 min" },
      { title: "Yoga & barre", text: "Slow-to-moderate flow yoga with an emphasis on alignment and breath, plus NamaCycle, CycleCore Flow and Cycle & Barre.", meta: "All levels" },
      { title: "Nutrition & training", text: "Small group nutrition coaching, 12 or 16-week 1:1 coaching, and private or semi-private personal training.", meta: "Free consultation" }
    ],
    gallery: [
      ["img/studio.jpg", "The ONE Strong cycling studio"],
      ["img/ride.jpg", "Riders mid-class"],
      ["img/kickboxing.jpg", "ONE Strong instructors with boxing gloves"],
      ["img/yoga.jpg", "Yoga at ONE Strong"],
      ["img/community.jpg", "The ONE Strong community"]
    ]
  },

  schedule: {
    eyebrow: "Schedule",
    title: "A typical week.",
    sub: "Reserve your spot in the Mindbody app or online, up to 30 days ahead. Times can change week to week, so check the app before you come.",
    days: [
      { day: "Monday", classes: [["5:30am", "Cycling", "Ashlee"], ["6:30am", "Let's Lift", "Val"], ["8:30am", "Cycling", "Darren"], ["9:30am", "Yoga", "Mary"], ["4:00pm", "Let's Lift", "Ashlee"], ["5:00pm", "METCON", "Ashlee"], ["6:00pm", "Let's Lift", "Ashlee"]] },
      { day: "Tuesday", classes: [["5:30am", "Bootcamp", "Ashlee"], ["9:00am", "Cycling", "Elise"], ["10:00am", "Let's Lift", "Charisse"], ["4:00pm", "Let's Lift", "Trisha"], ["5:00pm", "Let's Lift", "Trisha"], ["6:00pm", "Cycling", "Val"]] },
      { day: "Wednesday", classes: [["5:30am", "Cycling", "Susan"], ["6:30am", "Let's Lift", "Susan"], ["9:00am", "Cycling", "Kate"], ["4:15pm", "CycleCamp", "Ashlee"], ["5:30pm", "Yoga", "Mary"]] },
      { day: "Thursday", classes: [["5:30am", "Bootcamp", "Susan"], ["9:00am", "Cycling", "Elise"], ["10:00am", "Let's Lift", "Charisse"], ["4:00pm", "Let's Lift", "Ashlee"], ["5:30pm", "Let's Lift", "Ashlee"]] },
      { day: "Friday", classes: [["5:30am", "Cycling", "Ashlee"], ["6:30am", "Let's Lift", "Val"], ["4:00pm", "Cycling", "Bella"]] },
      { day: "Saturday", classes: [["7:00am", "Bootcamp", "Ashlee"], ["8:15am", "Cycling", "Kate"], ["9:30am", "CycleCamp", "Kate"]] },
      { day: "Sunday", classes: [["7:30am", "Kickboxing Trifecta", "Kelly"], ["8:45am", "CycleCore Flow", "Kelly"]] }
    ]
  },

  about: {
    eyebrow: "The team",
    title: "Instructors who know your name.",
    paragraphs: [
      "Ashlee, ONE Strong's owner, calls the bike her place of meditation. Her rides are built on an eclectic mix of music, and she knows she's done her part when the energy in the room gives her goosebumps.",
      "She's joined by a team including Kelly (Mad Dogg, Keiser and 200-hour Yoga Alliance certified), Susan, Kate, Mary, Val, Elise, Darren and Trisha, who make it their job to know each rider, understand your goals and build a fitness journey that's progressive and fun."
    ],
    chips: ["Owner-led", "Certified instructors", "25+ years of experience"],
    image: "img/ashlee.jpg",
    alt: "Ashlee, owner of ONE Strong RI"
  },

  pricing: {
    eyebrow: "Classes & pricing",
    title: "Pick your pace.",
    sub: "Every class is booked through Mindbody. Start with the new client special, then choose what fits.",
    groups: [
      { name: "Start here", note: "One-time payments", rows: [["New client: 30 days unlimited", "$30"], ["Single class", "$25"], ["10-class pack", "$210"]] },
      { name: "Unlimited", note: "Includes nutrition coaching & 2 guest passes a month", rows: [["Monthly unlimited (auto-renews)", "$125/mo"], ["6 months, prepaid", "$720"], ["12 months, prepaid", "$1,395"], ["One month, no auto-renew", "$149"]] },
      { name: "Coaching", note: "Call for a free consultation", rows: [["Small group nutrition call", "$25"], ["Personal training (private or semi-private)", "Call us"], ["1:1 nutrition, 12 or 16 weeks", "Call us"]] }
    ],
    fine: "Monthly unlimited, 6-month and yearly memberships include small group nutrition coaching, unlimited body analysis and 2 guest passes a month. Call for family-plan pricing. Gift cards available for any amount."
  },

  amenities: {
    eyebrow: "At the studio",
    title: "Everything you need to show up.",
    items: [
      "20 indoor cycling bikes", "SPD clips or sneakers", "Strength & kickboxing", "Yoga & barre",
      "Classes 7 days a week", "Mindbody app booking", "Waitlist alerts", "Nutrition coaching",
      "Body analysis", "Guest passes", "Personal training", "Gift cards"
    ]
  },

  quotes: {
    eyebrow: "4.9 on Google · 126 reviews",
    title: "What members say.",
    items: [
      ["Absolutely LOVE ONE Strong!! Everything about it is amazing! The instructors, the variety of classes and the all around positive vibe is just the best!", "Robin E."],
      ["The owner, Ashlee, is inspiring and the team of instructors is amazing. They are all committed to motivating and encouraging you.", "Donna D."],
      ["Best place to improve your health. Truly an inspirational environment. Friendly and supportive community.", "Karen W."]
    ]
  },

  book: {
    eyebrow: "Join us",
    title: "Come ride with us.",
    sub: "Tell us what you'd like to try and we'll help you pick a class, set up your bike and get you started.",
    formTitle: "Start with $30 for 30 days",
    interests: ["New client special", "Indoor cycling", "Strength & Let's Lift", "Kickboxing", "Yoga", "Nutrition coaching", "Personal training"],
    submit: "Send"
  },

  contact: {
    address: "401 Putnam Pike, Chepachet, RI 02814",
    phone: "401-480-4732",
    email: "info@onestrongri.com",
    hours: ["Mon–Thu 5am–7:30pm · Fri 5am–6:30pm", "Sat 6–11:30am · Sun 7–11:30am"]
  },

  chat: {
    tip: "Hi! Ask me anything about ONE Strong: classes, pricing, the schedule…",
    greeting: "Hi! I'm the ONE Strong RI assistant. Ask me about the new client special, memberships, cycling, strength, yoga, or what's on the schedule.",
    suggestions: ["What's the new client special?", "How much is unlimited?", "I've never done a spin class", "What's on Saturday?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Ashlee get back to you directly.",
    done: "Got it, {first}! I've passed this to Ashlee, and you'll have an email from us in a minute. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["price", "cost", "how much", "membership", "unlimited", "join", "monthly", "per month", "$"],
        a: "Monthly unlimited is $125 a month (auto-renews) and includes small group nutrition coaching, unlimited body analysis and 2 guest passes a month. You can also prepay 6 months for $720 or a year for $1,395, or get one month unlimited with no auto-renew for $149.\n\nNew here? Start with unlimited classes for 30 days for $30.",
        follow: "What's the new client special?" },
      { topic: "New client special", weight: 3, keys: ["new client", "special", "intro", "first month", "30 days", "try it", "trial", "offer", "discount"],
        a: "New clients get unlimited classes for 30 days for $30. It's a one-time payment, so nothing auto-renews, and you can try every class: cycling, Let's Lift, Bootcamp, kickboxing and yoga." },
      { topic: "Drop-in & class packs", weight: 2, keys: ["single class", "drop in", "drop-in", "one class", "class pack", "10 class", "punch card", "package"],
        a: "A single class is $25 and a 10-class pack is $210, both one-time payments. Drop-ins and packs include all regularly scheduled classes." },
      { topic: "Indoor cycling", weight: 2, keys: ["cycling", "spin class", "spinning", "bikes", "indoor bike", "cycle", "clips", "cycling shoes", "never done"],
        a: "Our indoor cycling classes are 45, 60 or 90 minutes of real-world riding. Brand new? Intro to Cycling covers bike setup, safety and every position on the bike. Our 20 bikes fit SPD clip shoes or regular sneakers, and an instructor will set up your bike for your height. Just arrive 15 minutes early.",
        follow: "What should I bring to my first class?" },
      { topic: "Strength & kickboxing", weight: 2, keys: ["strength", "let s lift", "lifting", "weights", "bootcamp", "kickbox", "boxing", "metcon", "cyclecamp", "muscle", "toning"],
        a: "Strength classes include Let's Lift (5, 8 or 9-week programs, resistance training only), Bootcamp and CycleCamp. For kickboxing there's Kickboxing Trifecta (limited to 12), Cycle & Box and Cardio Kickboxing. For kickboxing, bring your own hand wraps or boxing gloves." },
      { topic: "Yoga & barre", weight: 2, keys: ["yoga", "barre", "stretch", "namacycle", "core flow", "pelvic floor", "flexib"],
        a: "Yoga is 60–75 minutes of slow-to-moderate flow with an emphasis on alignment and breath, with modifications for every level. We also mix it up with NamaCycle (cycling + yoga), CycleCore Flow and Cycle & Barre. Bring your own mat." },
      { topic: "First class", weight: 3, keys: ["first class", "what to bring", "should i bring", "beginner", "new to", "first time", "never been"],
        a: "Welcome! Arrive at least 15 minutes early so an instructor can set up your bike or equipment. Bring a towel and water (we sell water for $1), and your own mat for yoga. Expect to leave sweaty, with a great community behind you." },
      { topic: "Booking & cancelling", weight: 2, keys: ["booking", "how do i book", "book a", "reserve", "reservation", "mindbody", "sign up for", "waitlist", "wait list", "cancel", "class is full"],
        a: "Book every class in the Mindbody app (search ONE STRONG RI) or online. You can register up to 30 days ahead and up to 15 minutes before class. Cancel at least 3 hours before class to get the class back on your account. If a class is full, Mindbody puts you on the waitlist and texts or emails you when a spot opens." },
      { topic: "Nutrition coaching", weight: 2, keys: ["nutrition", "macro", "meal plan", "weight loss", "lose weight", "body analysis"],
        a: "Our nutrition program is built around balancing macros for your goal: fat loss, maintenance or building muscle. Small group coaching calls are $25 (via Google Meet, and included with unlimited memberships), or choose 12 or 16 weeks of 1:1 coaching.\n\nConsultations are free. I'll have Ashlee reach out. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "one on one", "1 on 1", "private session", "semi private", "semi-private"],
        a: "We offer private and semi-private personal training in 45–60 minute sessions, as single sessions or 10-session packages, built around your goals. Pricing depends on the package, so I'll have Ashlee reach out. What's your name?",
        capture: true },
      { topic: "Guest passes & gift cards", weight: 2, keys: ["guest", "bring a friend", "gift card", "gift certificate"],
        a: "Unlimited members get 2 guest passes every month, so bring a friend! We also sell gift cards for any amount." },
      { topic: "Instructors", weight: 2, keys: ["instructor", "ashlee", "owner", "who teaches", "coaches", "kelly", "susan"],
        a: "ONE Strong is owned by Ashlee, who teaches cycling, Let's Lift and Bootcamp. The team includes Kelly, Susan, Kate, Mary, Val, Elise, Darren, Trisha and more, with certifications from Mad Dogg, Keiser, Schwinn, ACE, Les Mills and Yoga Alliance." },
      { topic: "Hours", keys: ["hour", "open", "close", "early", "morning", "evening", "weekend"],
        a: "The studio is open Monday–Thursday 5am–7:30pm, Friday 5am–6:30pm, Saturday 6–11:30am and Sunday 7–11:30am. The earliest classes start at 5:30am on weekdays." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "chepachet", "glocester", "putnam"],
        a: "We're at 401 Putnam Pike in Chepachet, RI. Call us at 401-480-4732 or email info@onestrongri.com." }
    ]
  },

  bts: {
    sampleTopic: "New client special",
    recentLeads: [["Megan Sullivan", "Website chat · New client special", "Booked"], ["Rachel Dumont", "Website form · Nutrition coaching", "Consult set"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in ONE Strong! {asked}\n\nThe easiest way to start is our new client special: unlimited classes for 30 days for $30. Book in the Mindbody app (search ONE STRONG RI) and come 15 minutes early so we can set up your bike.\n\nSee you in class,\nAshlee\nONE Strong RI\n401-480-4732"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's schedule. Pick any class.”"],
      ["Day 3", "“Never been on a spin bike? We'll set you up. Just come 15 minutes early.”"],
      ["Day 7", "“Your $30 for 30 days is still waiting. Want us to save you a bike?”"]
    ],
    report: [["38", "new enquiries"], ["19", "started the 30-day special"], ["9", "became unlimited members"], ["$1,125", "in new monthly dues"]],
    cta: {
      title: "Want this running at ONE Strong?",
      text: "Right now, the contact page on onestrongri.com offers an email link and a phone number but no form, your studio hours only appear on Google, and the pricing page still says “Starting January 2026 coaching calls will be four times a month.” Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they're in class.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
