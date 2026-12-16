/* Signature Fitness, 471 Cortlandt St, Belleville NJ 07109. 24/7 "fitness resort".
   Facts come from signaturefitnessnj.com (/, /about/trainers/, /offerings/,
   /signature-restore/, /yoga-pilates/, /sc/, /signature-gives/) checked 2026-12-16.
   Phone 973-751-6999, info@signaturefitnessnj.com, owner/CEO Warren Feldman.
   Membership prices are NOT published; the home page
   "Join Our Fitness Community Today" button points to /memberships-pricing, which returns a 404 (checked 2026-12-16).
   Home page also says both "over 55,000 sq ft" and "50,000 + Square Feet".
   Media: the club's promo film (YouTube ztTNFIKdkVM, SignatureFitnessTV) and its
   3D virtual tour (my.mpskin.com/tour/1fgrmawny) are embedded by extra.js.
   Stills: the club's own site photos, the tour cover, and frames from the film's
   YouTube thumbnails. Logo from the site. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "signature-fitness-nj",
  name: "Signature Fitness",
  shortName: "Signature",
  monogram: "SF",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "Warren and the front desk",
  website: "signaturefitnessnj.com",

  colors: {
    ink: "#141414",
    "ink-2": "#454545",
    "ink-3": "#8a8a8a",
    paper: "#faf9f7",
    soft: "#efedea",
    line: "#e1ded9",
    accent: "#e41c2d",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Barlow Condensed", body: "Inter", headingWeight: 700, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["Film & tour", "#watch"], ["Offerings", "#services"], ["Team", "#about"], ["Memberships", "#pricing"]],

  hero: {
    eyebrow: "Belleville, NJ · Open 24/7",
    title: "A fitness resort, not just a gym.",
    sub: "Over 55,000 sq ft of equipment, 60+ classes, a recovery center, a juice bar and childcare under one roof. Watch the film, then walk the floor in 3D.",
    image: "img/hero.jpg",
    alt: "The boxing area at Signature Fitness",
    position: "50% 40%",
    cta: "Take a tour",
    secondary: ["Watch the film", "#watch"],
    meta: "471 Cortlandt St, Belleville · 973-751-6999"
  },

  offer: {
    label: "Try CrossFit",
    title: "Your first CrossFit class is free.",
    sub: "Beginner or advanced, Signature CrossFit welcomes you. Ask us how to book it.",
    cta: "Ask about it"
  },

  services: {
    eyebrow: "Offerings",
    title: "Everything under one roof.",
    sub: "Signature calls itself a fitness resort: fitness, relaxation and recreation in one place.",
    items: [
      { title: "Group fitness", text: "Over 60 classes, seven days a week, including Zumba, Yoga, Spinning, HIIT Bootcamps, Circuit Training and Sculpting. Classes are included in your membership.", meta: "Included in membership" },
      { title: "Signature Restore", text: "A recovery center with a cold plunge, infrared sauna and red light therapy, plus steam rooms and cedar saunas in the locker rooms.", meta: "Cold plunge · Infrared · Red light" },
      { title: "Yoga & Pilates", text: "A quiet studio just beyond the main floor with Yoga Flow, Hot Pilates, heated and non-heated classes, and sound meditation.", meta: "Heated and non-heated" },
      { title: "Training", text: "Personal, group and buddy training with certified trainers, plus Signature CrossFit and a Strength + Conditioning Center for performance members.", meta: "Personal · Group · Buddy" }
    ],
    gallery: [
      ["img/hero.jpg", "The boxing area at Signature Fitness"],
      ["img/yoga.jpg", "Signature Yoga studio"],
      ["img/lounge.jpg", "The lounge area"],
      ["img/mural.jpg", "A mural on the gym floor"],
      ["img/yoga2.jpg", "A member in the yoga studio"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Meet the team",
    title: "Run by people on the floor.",
    paragraphs: [
      "Warren Feldman is Owner and CEO. Chris Dinapoli is General Manager and PT Director, and Kenny Reilly is Head Trainer and CrossFit Director.",
      "The club's trainers and instructors are held to high standards in exercise physiology, nutrition, program design and fitness assessment, working with everyone from athletes to seniors and members getting back into shape."
    ],
    chips: ["Personal training", "Group fitness", "CrossFit", "Women's only area"],
    image: "img/film2.jpg",
    alt: "A Signature Fitness team member in the club's film"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Premium and Performance.",
    sub: "Membership rates are quoted by the club. Ask the chat or call 973-751-6999.",
    groups: [
      { name: "Premium Membership", note: "Gym, classes and amenities", rows: [["Group fitness classes", "Included"], ["Childcare", "$10 / month per child"]] },
      { name: "Performance Membership", note: "For athletes training in the Strength + Conditioning Center", rows: [["Childcare", "Free"], ["Strength + Conditioning Center", "5,000 sq ft training facility"]] },
      { name: "Hours", note: "Gym open 24 hours, 7 days a week", rows: [["Childcare, Mon-Fri", "9am-2pm, 4pm-8pm"], ["Childcare, Saturday", "9am-2pm"], ["Childcare, Sunday", "Closed"]] }
    ],
    fine: "Childcare is for ages 9 months to 12 years. Membership prices are not listed here; ask the club."
  },

  amenities: {
    eyebrow: "At the club",
    title: "What's inside.",
    items: [
      "Open 24/7", "400+ pieces of equipment", "Women's only workout area", "Steam rooms and cedar saunas",
      "Cold plunge", "Infrared sauna", "Red light therapy", "24/7 juice bar with ready-to-go meals",
      "Complimentary inBody", "Childcare", "Tanning", "On-site supplement store"
    ]
  },

  quotes: {
    eyebrow: "Members",
    title: "In their words.",
    items: [
      ["Best gym in the area hands down! Friendly staff, very clean and you never have to wait for any equipment.", "Eric T."],
      ["I live in NYC and this gym is so amazing that I travel to it despite the distance!", "Joel A."],
      ["Love, Love, Love the Group Fitness classes.", "Eddie C."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll set up a tour or get you the membership details.",
    formTitle: "Book a tour",
    interests: ["A tour", "Membership pricing", "Personal training", "CrossFit free class", "Yoga & Pilates", "Signature Restore", "Childcare", "Group fitness"],
    submit: "Send"
  },

  contact: {
    address: "471 Cortlandt St, Belleville, NJ",
    phone: "973-751-6999",
    email: "info@signaturefitnessnj.com",
    hours: ["Gym: 24 hours, 7 days a week", "Childcare: Mon-Fri 9am-2pm & 4pm-8pm, Sat 9am-2pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Signature: tours, classes, recovery, childcare…",
    greeting: "Hi! I'm the Signature Fitness assistant. Ask me about the club, classes, Signature Restore, childcare, or book a tour.",
    suggestions: ["Can I take a tour?", "What classes do you have?", "Do you have childcare?", "What's in Signature Restore?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Warren or the front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to the team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "contract", "premium", "performance"],
        a: "We have Premium and Performance memberships. I don't have the current rates to quote, so I'll have someone send you the details and the best option for you. What's your name?",
        capture: true },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit"],
        a: "We'd love to show you around! You can also walk through the club in 3D from the Film & tour section on this page. Want a tour in person? What's your name?",
        capture: true },
      { topic: "Virtual tour", weight: 3, keys: ["virtual", "3d", "online tour", "walkthrough", "walk through", "video", "film"],
        a: "Scroll up to \"Watch it. Then walk it.\" for our film and a 3D virtual tour of the facility, no appointment needed. If you'd like to see it in person, I can set up a tour too." ,
        follow: "Can I take a tour?" },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24/7", "24 7", "24 hour", "late night", "early morning", "what time"],
        a: "The gym is open 24 hours, 7 days a week. Childcare runs Mon-Fri 9am-2pm and 4pm-8pm, and Saturday 9am-2pm." },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "zumba", "spin", "spinning", "hiit", "circuit", "sculpt", "group fitness", "bootcamp"],
        a: "We offer over 60 classes, seven days a week, like Zumba, Yoga, Spinning, HIIT Bootcamps, Circuit Training and Sculpting. All classes are included in your gym membership at no additional cost." },
      { topic: "Signature Restore", weight: 3, keys: ["restore", "recovery", "cold plunge", "plunge", "sauna", "infrared", "red light", "steam", "massage", "contrast"],
        a: "Signature Restore is our recovery center: cold plunge, infrared sauna and red light therapy, with contrast therapy and massage as part of the experience. There are also steam rooms and cedar saunas in the locker rooms." },
      { topic: "Yoga & Pilates", weight: 3, keys: ["yoga", "pilates", "meditation", "reiki", "hot pilates"],
        a: "Signature Yoga is a quiet studio just beyond the main floor. Classes include Yoga Flow, Yoga Slow Burn (warmed), Yoga for Strength (heated), Hot Pilates, Yoga HIIT and LIIT Fusion, Sound Meditation, and Sound Meditation + Reiki." },
      { topic: "Childcare", weight: 3, keys: ["childcare", "child care", "kids", "babysit", "daycare", "my child", "children"],
        a: "Childcare is for ages 9 months to 12 years. Hours are Mon-Fri 9am-2pm and 4pm-8pm, Saturday 9am-2pm, closed Sunday. It's $10 a month per child on the Premium Membership and free on the Performance Membership." },
      { topic: "CrossFit", weight: 3, keys: ["crossfit", "cross fit", "kettlebell", "olympic", "strength and conditioning", "performance"],
        a: "Signature CrossFit is open to beginners and advanced athletes, and your first class is free. We also have a 5,000 sq ft Strength + Conditioning Center for performance members.\n\nWant me to have someone help you book the free class? What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "buddy", "coach", "consultation"],
        a: "We offer personal, group and buddy training with certified trainers. I'll have someone reach out about options and pricing. What's your name?",
        capture: true },
      { topic: "Women's area", weight: 3, keys: ["women", "womens", "women's", "ladies", "female", "private"],
        a: "Yes, we have a women's only workout area with Life Fitness weight machines, free weights and cardio equipment." },
      { topic: "Juice bar & more", weight: 2, keys: ["juice", "smoothie", "meal prep", "protein", "supplement", "inbody", "tanning", "tan"],
        a: "The juice bar is open 24/7 with breakfast, lunch and dinner options, meal prep and protein snacks. We also have an on-site supplement store, complimentary inBody, and tanning (call the gym for pricing)." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "cortlandt", "belleville", "parking"],
        a: "We're at 471 Cortlandt St in Belleville, NJ. Call us at 973-751-6999." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Dana Whitfield", "Website chat · Tour", "Booked"], ["Marcus Bell", "Website form · Personal training", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Signature Fitness! {asked}\n\nWe're open 24/7 at 471 Cortlandt St in Belleville. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nSignature Fitness\n973-751-6999"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's a look at everything inside, from classes to Signature Restore.”"],
      ["Day 3", "“Want to see it in person? We'll set up a tour whenever works for you.”"],
      ["Day 7", "“Your first CrossFit class is free. Want us to save you a spot?”"]
    ],
    report: [["38", "new enquiries"], ["16", "toured the club"], ["8", "new members"], ["24/7", "answers, even at 2am"]],
    cta: {
      title: "Want this running at Signature?",
      text: "Right now, the home page's “Join Our Fitness Community Today” button points to /memberships-pricing, which returns a page-not-found. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
