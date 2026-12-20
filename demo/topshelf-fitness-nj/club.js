/* Topshelf Fitness Center, three NJ gyms (Rockaway, Stanhope, Lake Hopatcong).
   One demo for all three; the chat answers per-location questions.
   Facts come only from topshelffitnesscenter.com (Wix), checked 2026-12-19:
   home page (features, about), its location pop-up (addresses, landmarks, one
   phone per gym), /locations (opening dates), /contact, /testimonials.
   No prices, staffed hours, day passes or class schedule are published.
   The site's feature list is brand-wide and does not say which gym has what,
   so no amenity is assigned to a single location here.
   Photo and logo are the club's own. */
window.CLUB = {
  slug: "topshelf-fitness-nj",
  name: "Topshelf Fitness Center",
  shortName: "Topshelf Fitness",
  monogram: "TS",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Topshelf team",
  website: "topshelffitnesscenter.com",

  colors: {
    ink: "#12110f",
    "ink-2": "#4a4740",
    "ink-3": "#8c877c",
    paper: "#fbfaf6",
    soft: "#f2efe4",
    line: "#e3decd",
    accent: "#8f6a00",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Raleway", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Rockaway · Stanhope · Lake Hopatcong",
    title: "The real 24 hour gym.",
    sub: "24-hour member access to all three locations for one price.",
    image: "img/hero.jpg",
    alt: "Racks, benches and plate-loaded machines on the floor at Topshelf Fitness Center",
    position: "50% 50%",
    cta: "Book a visit",
    meta: "Rockaway (973) 957-0877 · Stanhope (973) 426-1000 · Lake Hopatcong (973) 601-7006"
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
    formTitle: "Book a visit"
  },

  book: {
    eyebrow: "Book a visit",
    title: "Come see the gym.",
    sub: "Tell us which location works for you and what you're curious about.",
    formTitle: "Book a visit",
    interests: ["Visit Rockaway", "Visit Stanhope", "Visit Lake Hopatcong", "Membership & pricing", "Personal training", "Just keeping in touch"],
    submit: "Request my visit"
  },

  contact: {
    address: "41 Pine St #5, Rockaway, NJ 07866",
    phone: "(973) 957-0877",
    email: "topshelffitnesscenter@gmail.com",
    hours: ["24-hour member access"]
  },

  chat: {
    tip: "Hi! Ask me about our three gyms, 24-hour access, training gear…",
    greeting: "Hi! I'm the Topshelf Fitness assistant. Ask me about Rockaway, Stanhope or Lake Hopatcong, 24-hour access, equipment, or booking a visit.",
    suggestions: ["Which location is closest to me?", "Can I use all three gyms?", "Do you have powerlifting gear?", "How much is a membership?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Topshelf team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Topshelf team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "All three locations", weight: 2, keys: ["location", "all three", "all 3", "three gyms", "closest", "nearest", "near me", "where are", "where is", "address", "which gym", "compare", "difference"],
        a: "There are three Topshelf gyms, and members get 24-hour access to all of them for one price:\n• Rockaway: 41 Pine St #5 (just off Rt 80, exit 37), (973) 957-0877\n• Stanhope: 90 US-206 (ShopRite plaza), (973) 426-1000\n• Lake Hopatcong: 154 Edison Rd (just off Rt 15), (973) 601-7006" },
      { topic: "Rockaway", weight: 3, keys: ["rockaway", "pine st", "pine street", "route 80", "rt 80", "exit 37"],
        a: "Rockaway is at 41 Pine St #5, Rockaway, NJ 07866, just off Rt 80 exit 37. Phone: (973) 957-0877. It opened in September 2018, and there's a virtual tour of its expanded layout on the Locations page." },
      { topic: "Stanhope", weight: 3, keys: ["stanhope", "shoprite", "route 206", "rt 206", "us 206"],
        a: "Stanhope is at 90 US-206 #230, Stanhope, NJ 07874, in the ShopRite plaza. Phone: (973) 426-1000. It opened in July 2022." },
      { topic: "Lake Hopatcong", weight: 3, keys: ["hopatcong", "edison", "route 15", "rt 15"],
        a: "Lake Hopatcong is at 154 Edison Rd, Lake Hopatcong, NJ 07849, just off Rt 15. Phone: (973) 601-7006. It was the first Topshelf, opened in October 2017." },
      { topic: "One membership, every gym", weight: 4, keys: ["all three gyms", "all 3 gyms", "use all", "all locations", "other location", "both location", "any location", "more than one", "one membership"],
        a: "Yes. One price gets you 24-hour access to all three: Rockaway, Stanhope and Lake Hopatcong." },
      { topic: "24-hour access", weight: 3, keys: ["24 hour", "24/7", "24 7", "open 24", "hours", "open", "close", "overnight", "late night", "early morning", "sunday", "holiday", "what time"],
        a: "Topshelf is a 24-hour gym: members have round-the-clock access to all three locations, so you can train on your own schedule, late nights and early mornings included. If you need to know when someone's at the desk, I can have the team confirm." },
      { topic: "Membership pricing", weight: 2, keys: ["membership", "join", "sign up", "signup", "how much", "price", "cost", "monthly", "per month", "rates", "fee", "contract", "cancel"],
        a: "One price covers 24-hour access to all three gyms. The current rate and terms are something the team will give you directly. What's your name, so they can send them over?",
        capture: true },
      { topic: "Visit", weight: 4, keys: ["tour", "can i tour", "a tour", "visit", "come by", "stop by", "look around", "see the gym", "check it out", "try it"],
        a: "You can take a virtual tour of each gym on the Locations page, or we can set up an in-person visit. What's your name?",
        capture: true },
      { topic: "Day passes", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "guest", "one day", "week pass"],
        a: "I don't have day or guest pass details, so I'll have the team confirm for you. What's your name?",
        capture: true },
      { topic: "Powerlifting & strength", weight: 3, keys: ["powerlift", "power lift", "deadlift", "squat", "bench", "hammer strength", "plate loaded", "free weight", "dumbbell", "barbell", "equipment", "strength"],
        a: "Topshelf is built around old school weight training: official powerlifting equipment, plate loaded Hammer Strength, strength training and a large free weight area. If you want a specific piece at a specific gym, I can have the team check." },
      { topic: "Glutes, turf & cardio", weight: 3, keys: ["glute", "turf", "cardio", "circuit", "treadmill", "stair", "elliptical"],
        a: "Topshelf offers a glute room, a turf area, circuit training and cardio machines. If you want to know what's at a particular location, I can have the team confirm." },
      { topic: "Infrared sauna", weight: 3, keys: ["sauna", "infrared", "recovery"],
        a: "Yes, Topshelf lists infrared saunas. If you want to check a particular location, I can have the team confirm." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "coach", "one on one", "1 on 1"],
        a: "Personal training is available. The team will go over options and pricing with you. What's your name?",
        capture: true },
      { topic: "Supplements & food", weight: 3, keys: ["supplement", "protein", "shake", "meals", "food", "snack"],
        a: "There's a full supplement store on site, plus a shake bar and fresh meals daily." },
      { topic: "Beginners", weight: 3, keys: ["beginner", "new to", "never lifted", "first time", "intimidat"],
        a: "You're welcome here. Topshelf says its environment is for everyone, whether you're a beginner, intermediate or expert." }
    ]
  },

  bts: {
    sampleTopic: "Visit",
    recentLeads: [["Dana Whitfield", "Website form · Visit Rockaway", "Booked"], ["Marcus Lowell", "Website chat · Membership & pricing", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Topshelf Fitness Center!\n\nOne price gets you 24-hour access to Rockaway, Stanhope and Lake Hopatcong. Reply with the location and a day and time that work and we'll show you around.\n\nSee you soon,\nTopshelf Fitness Center\n(973) 957-0877"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. One price covers all three gyms, 24 hours a day.”"],
      ["Day 3", "“Want to see the gym first, {first}? Pick a location and a time.”"],
      ["Day 7", "“Still thinking it over, {first}? We're happy to answer anything before you join.”"]
    ],
    report: [["38", "new enquiries"], ["17", "visited a gym"], ["9", "new members"], ["3", "locations, one lead list"]],
    cta: {
      title: "Want this running at Topshelf?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
