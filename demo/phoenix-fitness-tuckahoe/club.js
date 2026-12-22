/* Phoenix Fitness, 135 Marbledale Road, Tuckahoe NY 10707. One location.
   Facts from phoenixfit.com (/, /about-us, /personal-training-group-fitness,
   /class-schedule with its Styled Calendar embed, /contact-us), checked
   2026-12-21. "Charlie, the owner" comes from a Google review the club shows
   on its home page. No prices or email are published. Photos and logo are the
   club's own. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "phoenix-fitness-tuckahoe",
  name: "Phoenix Fitness",
  shortName: "Phoenix",
  monogram: "PF",
  logo: "img/logo.png",
  contactPerson: "the Phoenix team",
  website: "phoenixfit.com",

  colors: {
    ink: "#111010", "ink-2": "#4a4644", "ink-3": "#807a76",
    paper: "#ffffff", soft: "#f3f1ee", line: "#e2ded9",
    accent: "#b32a22", "accent-ink": "#ffffff"
  },
  fonts: { heading: "Josefin Sans", body: "Mulish", headingWeight: 700, headingTrack: "0.02em", headingCase: "uppercase" },

  nav: [["The gym", "#gym"], ["Training", "#services"], ["Schedule", "#schedule"], ["Saunas", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Tuckahoe, New York",
    title: "A locally owned gym since 2001.",
    sub: "Strength and cardio equipment, personal training, group classes and saunas at 135 Marbledale Road.",
    image: "img/hero.jpg",
    alt: "The Phoenix Fitness training floor seen from the mezzanine, with red benches and Believe, Commit, Conquer painted on the wall",
    position: "50% 55%",
    cta: "Schedule a visit",
    secondary: ["Class schedule", "#schedule"],
    meta: "Mon to Thu 5am–10pm · Fri 5am–9pm · Sat 7am–6:30pm · Sun 7am–5:30pm"
  },

  offer: null,

  services: {
    eyebrow: "Training and classes",
    title: "Personal training and group classes.",
    sub: "Group classes are for all fitness levels. Personal training is built around your goals, schedule and fitness level.",
    items: [
      { title: "Personal training", text: "Work directly with an experienced coach who designs each session around your goals, fitness level and progress.", meta: "One on one" },
      { title: "Spin", text: "Coach-led classes that build endurance and let you ride at your own intensity.", meta: "Mon and Thu 6pm" },
      { title: "Strength and sculpting", text: "A total-body workout that builds strength and improves conditioning from start to finish.", meta: "Wed and Fri mornings" },
      { title: "HIIT, abs and core", text: "Strength, endurance and conditioning with a focus on the core, for stability and power.", meta: "Group class" }
    ],
    gallery: [
      ["img/pt.jpg", "A trainer coaching a member through a dumbbell raise"],
      ["img/spin.jpg", "An instructor leading a spin class"],
      ["img/class.jpg", "A trainer coaching a member through a floor exercise"]
    ]
  },

  schedule: {
    eyebrow: "Class schedule",
    title: "The week in classes.",
    sub: "The regular week from the club's class calendar. Check with the front desk around holidays.",
    days: [
      { day: "Monday", classes: [["9:00am", "Virtual Lower Body Abs"], ["9:15am", "Total Body Conditioning"], ["6:00pm", "Spin"]] },
      { day: "Tuesday", classes: [["6:00am", "Total Body Conditioning"], ["9:00am", "Virtual Strength Superset"]] },
      { day: "Wednesday", classes: [["9:15am", "Strength and Sculpt"], ["6:30pm", "Virtual Pilates"]] },
      { day: "Thursday", classes: [["9:15am", "Strength and Conditioning"], ["6:00pm", "Spin"]] },
      { day: "Friday", classes: [["9:00am", "Strength Sculpt and Stretch"], ["9:15am", "Strength Sculpt and Stretch"], ["9:15am", "Virtual Strength Superset"]] },
      { day: "Saturday", classes: [["9:15am", "Total Body Conditioning"]] },
      { day: "Sunday", classes: [["9:30am", "Virtual Yoga"]] }
    ]
  },

  about: {
    eyebrow: "About Phoenix",
    title: "Members are known by name.",
    paragraphs: [
      "Phoenix Fitness is a full-service gym in Westchester County, established in 2001. It is not a franchise.",
      "It was built for people looking for a clean, focused place to train, without the crowds or pressure of large chains."
    ],
    chips: ["Locally owned", "Open since 2001", "Not a franchise"],
    image: "img/sign.jpg",
    alt: "The brass Phoenix Fitness emblem on a red tiled wall"
  },

  pricing: null,

  amenities: {
    eyebrow: "After the workout",
    title: "Saunas and locker rooms.",
    items: ["Infrared sauna", "Traditional saunas", "Spacious, clean locker rooms", "Fully equipped showers"]
  },

  quotes: {
    eyebrow: "From members",
    title: "What people say.",
    items: [
      ["“Was a member here for 10 years... moved one town over and tried all the surrounding gyms. Decided to come back.”", "Jonathan Giahn, Google review"],
      ["“Best gym in the area for a mixture of workout types in a comfortable setting.”", "Nicholas Donato, Google review"],
      ["“Best spin class! Emily is awesome. Always a great class, great music!”", "Marilyn Ketterling, Google review"]
    ]
  },

  book: {
    eyebrow: "Visit",
    title: "Stop in and see the space.",
    sub: "Ask about memberships, personal training or classes and the team will get back to you.",
    formTitle: "Schedule a visit",
    interests: ["Membership information", "Personal training", "Group class information", "Other"],
    submit: "Send"
  },

  contact: {
    address: "135 Marbledale Road, Tuckahoe, NY 10707",
    phone: "(914) 961-6900",
    hours: ["Mon–Thu 5am–10pm", "Fri 5am–9pm", "Sat 7am–6:30pm", "Sun 7am–5:30pm"]
  },

  chat: {
    tip: "Questions about classes, hours or memberships? Ask here.",
    greeting: "Hi! I'm the Phoenix Fitness assistant. Ask me about classes, personal training, the saunas, hours or memberships.",
    suggestions: ["How much is a membership?", "What are your hours?", "Do you have a sauna?", "When is spin?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have someone at Phoenix get back to you.",
    done: "Got it, {first}! I've passed this to the Phoenix team and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "how much", "price", "cost", "monthly", "rates", "fees", "sign up", "contract", "cancel"],
        a: "Membership rates aren't listed online, so I don't want to guess. I can have someone send them to you. What's your name?", capture: true },
      { topic: "Day pass", weight: 3, keys: ["day pass", "guest", "drop in", "drop-in", "trial", "try it"],
        a: "I don't have guest or day pass details, but you're welcome to stop in and see the space. I can also have someone get back to you. What's your name?", capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "weekend", "holiday"],
        a: "Our hours:\n• Monday to Thursday 5am to 10pm\n• Friday 5am to 9pm\n• Saturday 7am to 6:30pm\n• Sunday 7am to 5:30pm" },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "located", "directions", "marbledale"],
        a: "We're at 135 Marbledale Road in Tuckahoe, NY 10707. Phone (914) 961-6900." },
      { topic: "Saunas", weight: 3, keys: ["sauna", "infrared", "recovery"],
        a: "Yes. Members have access to traditional saunas and an infrared sauna, plus locker rooms and showers." },
      { topic: "Locker rooms", weight: 2, keys: ["locker", "shower", "changing"],
        a: "We have spacious, clean locker rooms and fully equipped showers." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach"],
        a: "Personal training is one on one with an experienced coach, built around your goals, schedule and fitness level. I can have someone set up a conversation. What's your name?", capture: true },
      { topic: "Spin", weight: 3, keys: ["spin", "cycling", "cycle", "bike class"],
        a: "Spin is on Mondays and Thursdays at 6:00pm." },
      { topic: "Yoga and Pilates", weight: 3, keys: ["yoga", "pilates"],
        a: "Virtual Yoga is Sunday at 9:30am and Virtual Pilates is Wednesday at 6:30pm." },
      { topic: "Group classes", keys: ["class", "schedule", "hiit", "conditioning", "strength class"],
        a: "Classes include Total Body Conditioning, Strength and Sculpt, Spin, and virtual Pilates and Yoga. Ask me about a day, like \"what's on Thursday?\"" },
      { topic: "Equipment", weight: 2, keys: ["equipment", "weights", "dumbbell", "barbell", "cardio", "treadmill", "machines"],
        a: "The gym has a full strength floor with dumbbells, barbells and machines, plus cardio equipment." },
      { topic: "Beginners", weight: 2, keys: ["beginner", "new to", "first time", "never been"],
        a: "Beginners are welcome. Group classes are designed for all fitness levels, and personal training is built around where you are now." },
      { topic: "About", weight: 2, keys: ["franchise", "who owns", "owner", "how long", "since when"],
        a: "Phoenix Fitness is locally owned, not a franchise, and has been open since 2001." }
    ]
  },

  bts: {
    sampleTopic: "Membership information",
    recentLeads: [["Dana Feld", "Website form · Personal training", "Booked"], ["Luis Ortega", "Website chat · Group class information", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}",
      body: "Hi {first},\n\nThanks for getting in touch with Phoenix Fitness. {asked}\n\nYou're welcome to stop in and see the space at 135 Marbledale Road. We're open from 5am on weekdays and 7am on weekends.\n\nPhoenix Fitness\n(914) 961-6900"
    },
    followups: [
      ["Day 1", "“Hi {first}, here's this week's class schedule.”"],
      ["Day 3", "“Want to see the gym? Tell us a time that works.”"],
      ["Day 7", "“Still thinking it over, {first}? We're happy to answer anything.”"]
    ],
    report: [["40", "new enquiries"], ["16", "came in for a visit"], ["7", "new members"], ["5", "personal training conversations started"]],
    cta: {
      title: "Want this running at Phoenix?",
      text: "Switchboard answers, follows up and tracks every enquiry, on your site or a new one like this.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
