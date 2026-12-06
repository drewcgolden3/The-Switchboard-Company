/* Steve's Gym & Fitness Center, 904 Boston Neck Rd (Route 1A), Narragansett
   RI 02882. Studio-style gym on two floors, opened in 1980 by owner Steve
   Koussa (URI phys-ed grad, personal trainer). Phone 401-789-7256 (the site
   says "Phone Only"). No email published anywhere. Facebook:
   facebook.com/stevesgymri.
   Facts come from stevesgym.weebly.com (Home, Why Steve's?, About the Owner,
   Pictures, Contact), the Facebook page intro, and the Google Business
   Profile (4.9, 10 reviews; hours Mon-Sat 10am-7pm, Sun closed), checked
   2026-12-05.
   No current prices are published: the only rate list is a Facebook post
   from Aug 2021 (drop-in $15 ... PT $45/session), and a Sept 2026 post says
   "Steve's Gym 1st Semester $99". Neither is used here, so there is no
   pricing section; the chat captures pricing questions instead.
   Pitch angles: the Facebook page's website link is "Stevesgym.com", which
   is an unrelated Steve's Gym in Bangalore, India; the site has no hours,
   prices, email or form ("Phone Only: 401.789.7256"). Also: the home page
   says the gym shares a complex with "Fuel Coffee Shop", the contact page
   says "Subway".
   Photos: hero and speed-bag shots from the Google profile; the rest from
   the site's Pictures, Home and About the Owner pages (400px originals).
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "steves-gym",
  name: "Steve's Gym & Fitness Center",
  shortName: "Steve's Gym",
  monogram: "SG",
  logo: null,
  contactPerson: "Steve",
  website: "stevesgym.weebly.com",

  colors: {
    ink: "#161414",
    "ink-2": "#4c4746",
    "ink-3": "#8d8786",
    paper: "#f8f7f4",
    soft: "#efebe6",
    line: "#e1dcd6",
    accent: "#b0281f",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 700, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Personal training", "#about"], ["Reviews", "#reviews"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Narragansett, RI · Since 1980 · 4.9 on Google",
    title: "No gimmicks. Just results.",
    sub: "A studio-style gym on two floors, with free weights, machines, heavy bags and a full line of cardio, and the personal attention of a warm, friendly gym run by its owner.",
    image: "img/hero.jpg",
    alt: "The free-weight floor at Steve's Gym, with benches, dumbbells and plates",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["Meet Steve", "#about"],
    meta: "904 Boston Neck Rd (Route 1A), Narragansett · Mon–Sat 10am–7pm"
  },

  offer: null,

  services: {
    eyebrow: "Why Steve's?",
    title: "Weight training that works.",
    sub: "The core philosophy at Steve's: weight training increases lean muscle tissue while dropping body fat. Whether you're a full-time local, a vacation home owner or just here for the weekend, we can meet your needs.",
    items: [
      { title: "Weight training", text: "Free weights and machines across two floors, set up for building lean muscle and dropping body fat.", meta: "Free weights & machines" },
      { title: "Power lifting", text: "Benches, bars and plenty of plates for lifters who want to get strong.", meta: "Bars & plates" },
      { title: "Cardio", text: "A full line of cardio equipment for conditioning and general overall fitness.", meta: "Full cardio line" },
      { title: "Bag work", text: "Heavy bags and a speed bag for boxing-style conditioning.", meta: "Heavy & speed bags" }
    ],
    gallery: [
      ["img/speedbag.jpg", "A speed bag by the door with a Winners sign"],
      ["img/bars.jpg", "The bar rack and walls of photos"],
      ["img/machines.jpg", "Strength machines on the gym floor"],
      ["img/cardio.jpg", "Cardio machines by the windows"],
      ["img/sign.jpg", "The Steve's Gym sign on Route 1A"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "About the owner",
    title: "Training Narragansett since 1980.",
    paragraphs: [
      "Steve Koussa grew up in Narragansett and earned a B.S. in Physical Education and Health at the University of Rhode Island. He became a personal trainer and opened Steve's Gym & Fitness Center in 1980, sharpening his craft on yearly trips to train at Gold's Gym in Venice, California.",
      "Over 30+ years his clients have ranged from high school to professional athletes, triathletes, runners, members of the military, and men and women of all ages. If he's not in the gym, you'll likely see him running Route 1A."
    ],
    chips: ["Owner-run since 1980", "Personal training", "All ages & levels"],
    image: "img/steve.jpg",
    alt: "Steve Koussa in the gym"
  },

  pricing: null,

  amenities: {
    eyebrow: "At the gym",
    title: "Everything you need, nothing you don't.",
    items: [
      "Two floors", "Free weights", "Strength machines", "Power lifting",
      "Full line of cardio", "Heavy bags", "Speed bag", "Personal training",
      "Owner-run since 1980", "Stop by for a tour", "Visitors welcome", "On Route 1A"
    ]
  },

  quotes: {
    eyebrow: "4.9 on Google · 10 reviews",
    title: "What lifters say.",
    items: [
      ["This place does not mess around, I've trained in 10+ gyms, this one takes the cake for atmosphere. Great place to train.", "Maxwell S."],
      ["Excellent gym. If you're interested in no nonsense training in a gym with a great mix of free weights, machines and cardio machines - this is the place for you. Steve, the owner, was welcoming and personally toured us through the facility.", "Keith L."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Stop by for a tour.",
    sub: "Local, summer resident or just here for the weekend? Tell us what you're after and Steve will get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Membership", "Visiting for a few days", "Personal training", "A tour of the gym"],
    submit: "Send"
  },

  contact: {
    address: "904 Boston Neck Rd, Narragansett, RI 02882",
    phone: "401-789-7256",
    email: "",
    hours: ["Mon–Sat 10am–7pm", "Sunday closed"]
  },

  chat: {
    tip: "Hi! Ask me anything about Steve's Gym: training, hours, visiting…",
    greeting: "Hi! I'm the Steve's Gym assistant. Ask me about memberships, personal training, the equipment, hours, or visiting while you're in town.",
    suggestions: ["How much is a membership?", "Can I work out while I'm on vacation?", "Do you do personal training?", "What are your hours?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Steve get back to you directly.",
    done: "Got it, {first}! I've passed this to Steve, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "member", "join", "how much", "price", "cost", "rates", "monthly", "sign up"],
        a: "Steve keeps it simple and gives current rates directly, so I'll have him get back to you with them. What's your name?",
        capture: true },
      { topic: "Visiting", weight: 3, keys: ["vacation", "visiting", "visitor", "in town", "summer", "drop in", "drop-in", "day pass", "rental", "staying"],
        a: "Absolutely. Whether you're a full-time local, a vacation home owner or just here for the weekend, Steve's can meet your needs. I'll have Steve get back to you about short-term options. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "coach", "one on one", "1 on 1", "session"],
        a: "The sign out front says it: No. 1 in Personal Training. Steve has trained everyone from high school and pro athletes to triathletes, runners, military members and people of all ages since opening the gym in 1980.\n\nI'll have Steve reach out to talk about your goals. What's your name?",
        capture: true },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym"],
        a: "Stop by for a tour the next time you're in the neighborhood. We're open Monday to Saturday, 10am–7pm. Want me to let Steve know you're coming? What's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "free weight", "dumbbell", "barbell", "machine", "bench", "squat", "power lift", "powerlift", "plates"],
        a: "We're a studio-style gym on two floors with free weights, machines, heavy bags, a speed bag and a full line of cardio equipment. We cover weight training, power lifting, cardio and general overall fitness." },
      { topic: "Boxing bags", weight: 3, keys: ["boxing", "heavy bag", "speed bag", "punching", "bag work"],
        a: "Yes, we have heavy bags and a speed bag, along with the free weights, machines and cardio." },
      { topic: "Cardio", weight: 2, keys: ["cardio", "treadmill", "elliptical", "stairmaster", "exercise bike"],
        a: "We have a full line of cardio equipment, alongside the free weights and machines." },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "sunday", "saturday", "weekend", "morning", "evening"],
        a: "We're open Monday through Saturday, 10am–7pm, and closed Sunday." },
      { topic: "About Steve", weight: 3, keys: ["steve", "owner", "koussa", "who runs", "history", "how long", "1980"],
        a: "Steve Koussa grew up in Narragansett, earned his degree in Physical Education and Health at URI, and opened the gym in 1980. Back in the '80s and early '90s he trained at Gold's Gym in Venice, CA a couple of times a year, and he still keeps an intense training routine himself." },
      { topic: "Weight loss", weight: 2, keys: ["lose weight", "weight loss", "body fat", "get in shape", "lean muscle", "toning"],
        a: "That's the core philosophy here: weight training increases lean muscle tissue while dropping body fat. No gimmicks, just results. Want Steve to reach out about a plan? What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "route 1a", "boston neck", "beach"],
        a: "We're at 904 Boston Neck Rd (Route 1A) in Narragansett, about 4 miles north of the Town Beach and the Pier. Questions? Call 401-789-7256." }
    ]
  },

  bts: {
    sampleTopic: "Visiting",
    recentLeads: [["Dan Mercer", "Website chat · Visiting for the week", "Came in"], ["Lauren Tate", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Steve's Gym & Fitness Center! {asked}\n\nWe're on Route 1A, about 4 miles north of the Town Beach, open Monday to Saturday 10am–7pm. Stop by for a tour any time.\n\nSee you soon,\nSteve\nSteve's Gym & Fitness Center\n401-789-7256"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Stop by for a tour, Mon–Sat 10am–7pm.”"],
      ["Day 3", "“Free weights, machines, bags and cardio on two floors. Come see it.”"],
      ["Day 7", "“Want Steve to set up a time to talk about your goals? Just reply.”"]
    ],
    report: [["28", "new enquiries"], ["13", "came in for a tour"], ["7", "new members"], ["3", "new personal training clients"]],
    cta: {
      title: "Want this running at Steve's?",
      text: "Right now, the website link on your Facebook page goes to stevesgym.com, a different Steve's Gym in India, and your own site has no hours or way to send a question (“Phone Only”). Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
