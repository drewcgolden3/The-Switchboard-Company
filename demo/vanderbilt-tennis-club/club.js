/* Vanderbilt Tennis Club, 15 Vanderbilt Avenue, 4th floor (Grand Central Terminal), New York NY 10017.
   Facts from vanderbilttennisclub.com, checked 2026-12-21: home, /about, /faq, /courttime,
   /adultprograms, /juniorprograms, /practicecourt, /promos, /app-req (court and lesson rates),
   /online_reservations. The home page says both "Since 2011" and "Since 1993", so neither year is used.
   "Book online" goes to the club's existing reservations page. The site has no logo image, so the
   name is set as a wordmark. */
window.CLUB = {
  slug: "vanderbilt-tennis-club",
  name: "Vanderbilt Tennis Club",
  shortName: "Vanderbilt",
  monogram: "V",
  contactPerson: "the Vanderbilt team",
  website: "vanderbilttennisclub.com",

  colors: {
    ink: "#0e2b27",
    "ink-2": "#46605a",
    "ink-3": "#76857f",
    paper: "#f4efe3",
    soft: "#ebe4d3",
    line: "#d9cfb8",
    accent: "#0f5c50",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Playfair Display", body: "Jost", headingWeight: 500, headingTrack: "-0.01em", headingCase: "none" },

  nav: [["Play", "#services"], ["The story", "#about"], ["Rates", "#pricing"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Grand Central Terminal · Fourth floor",
    title: "Tennis, upstairs at Grand Central.",
    sub: "An indoor hard court behind the Terminal's great arched window, with practice courts, lessons and classes. Open to the public.",
    image: "img/hero.jpg",
    alt: "A player hitting a forehand on the indoor court beside Grand Central's arched window",
    position: "50% 55%",
    cta: "Book online",
    ctaUrl: "https://vanderbilttennisclub.com/online_reservations/",
    secondary: ["Ask about lessons", "#book"],
    meta: "Open 6am to 2am, all year · 212-599-6500"
  },

  offer: {
    label: "Seasonal court time",
    title: "Your own weekly hour on the full court.",
    sub: "A recurring time slot, with never a membership or guest fee.",
    cta: "Ask about a season"
  },

  services: {
    eyebrow: "On court",
    title: "Ways to play.",
    sub: "Anyone can play here, whether it's an hour with a friend or a program that runs all season.",
    items: [
      { title: "Full court", text: "Rent the regulation indoor hard court by the hour, for up to four players.", meta: "Book up to 7 days ahead" },
      { title: "Practice courts", text: "Automated ball machines and ball retrieval, with control over speed, spin, direction and feed rate.", meta: "Solo or with a pro" },
      { title: "Private lessons", text: "Private or semi-private, to work on stroke production or enjoy a hitting session. All ages and levels.", meta: "Full or practice court" },
      { title: "Adult classes", text: "Weekly set-time clinics and drop-in classes, with a maximum of six players.", meta: "All playing levels" },
      { title: "Juniors", text: "From the Three's Program through red, orange, green and yellow ball on the USTA pathway.", meta: "Ages 3 and up" },
      { title: "Private events", text: "Photoshoots, birthday parties and more. The club has hosted events for Nike and CNN.", meta: "Enquire by date" }
    ],
    gallery: [
      ["img/court.jpg", "Two players at the net in front of the arched window"],
      ["img/practice.jpg", "Two players hitting on a practice court"],
      ["img/shadow.jpg", "A player's shadow and the window's outline across the court"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "The story",
    title: "A long and peculiar history.",
    paragraphs: [
      "This room was first an art gallery, and then a CBS recording studio.",
      "In 1966 a Hungarian immigrant took it over and installed two tennis courts, along with a 65-foot ski slope made of astroturf.",
      "Today it is the Vanderbilt Tennis Club, the hidden gem inside the Terminal and one of New York's best kept secrets."
    ],
    chips: ["Art gallery", "CBS recording studio", "Courts since 1966"],
    image: "img/terminal.jpg",
    alt: "Grand Central Terminal and the street around it in an early photograph"
  },

  pricing: {
    eyebrow: "Full court rates",
    title: "By the hour.",
    sub: "Rates are per 60 minutes. Up to four players can share the court.",
    groups: [
      { name: "Court, weekdays", note: "Monday to Friday", rows: [["6am–9am", "$385"], ["9am–6pm", "$320"], ["6pm–10pm", "$447"], ["10pm–midnight", "$150"], ["Midnight–2am", "$110"]] },
      { name: "Court, weekends", note: "Saturday and Sunday", rows: [["7am–9am", "$205"], ["9am–8pm", "$340"], ["8pm–10pm", "$175"], ["10pm–2am", "$110"]] },
      { name: "Lessons, weekdays", note: "Private / semi-private", rows: [["6am–9am", "$385 / $465"], ["9am–6pm", "$315 / $425"], ["6pm–10pm", "$385 / $465"], ["10pm–midnight", "$315 / $425"], ["Midnight–2am", "$180 / $180"]] },
      { name: "Lessons, weekends", note: "Private / semi-private", rows: [["6am–9am", "$315 / $425"], ["9am–8pm", "$385 / $465"], ["8pm–10pm", "$315 / $425"], ["10pm–2am", "$180 / $180"]] }
    ],
    fine: "A $30 surcharge applies when requesting the Head Pro. Online booking uses prepaid credits."
  },

  amenities: {
    eyebrow: "Good to know",
    title: "Before you come up.",
    items: ["Men's and women's locker rooms with showers", "Bring your own towel and lock", "Non-marking, flat-soled shoes", "No dress policy otherwise", "Demo rackets $10", "Stringing and re-gripping", "Small on-site pro shop", "Entrance on Vanderbilt Avenue, under the red Campbell Bar awning"]
  },
  quotes: null,

  book: {
    eyebrow: "Visit",
    title: "Find your way up.",
    sub: "Enter on Vanderbilt Avenue between 42nd and 43rd, under the red awning of The Campbell Bar, and take any elevator to the 4th floor. Or leave a note and the team will get back to you.",
    formTitle: "Send an enquiry",
    interests: ["Full court time", "Seasonal court time", "Practice court", "Private lesson", "Adult classes", "Junior programs", "Private event"],
    submit: "Send my enquiry"
  },

  contact: {
    address: "15 Vanderbilt Avenue, 4th Floor, New York, NY 10017",
    phone: "212-599-6500",
    email: "info@vanderbilttennisclub.com",
    hours: ["6am–2am, all year"]
  },

  chat: {
    tip: "Hi! Ask me about court time, lessons, juniors or how to find us…",
    greeting: "Hi! I'm the Vanderbilt Tennis Club assistant. Ask me about court time, lessons, classes or finding us inside Grand Central.",
    suggestions: ["How do I find you?", "How much is court time?", "Can I get a weekly time slot?", "Do you have junior programs?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Vanderbilt team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Vanderbilt team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Location", weight: 3, keys: ["where", "address", "location", "directions", "find you", "get there", "entrance", "grand central", "elevator"],
        a: "We're inside Grand Central Terminal on the 4th floor. From the street, use the Vanderbilt Avenue entrance between 42nd and 43rd, under the red awning of The Campbell Bar, and take any lobby elevator up." },
      { topic: "Court rates", weight: 2, keys: ["court time", "how much", "rate", "price", "cost", "rent", "hourly"],
        a: "Full court hourly rates:\n• Weekdays: $385 (6–9am), $320 (9am–6pm), $447 (6–10pm), $150 (10pm–midnight), $110 (midnight–2am)\n• Weekends: $205 (7–9am), $340 (9am–8pm), $175 (8–10pm), $110 (10pm–2am)\n\nUp to 4 players can share the court." },
      { topic: "Seasonal court time", weight: 4, keys: ["weekly", "seasonal", "season", "recurring", "time slot", "regular slot", "standing"],
        a: "Yes, we offer a recurring weekly time slot on the full court, with no membership or guest fee. Availability is limited, so I can pass your preferred day and time to the team. What's your name?",
        capture: true },
      { topic: "Booking", weight: 2, keys: ["book", "reserve", "reservation", "availability", "opening"],
        a: "You can book online with the Book online button. Reservations open up to 7 days ahead and use prepaid credits. If you'd like help getting started, leave your details.",
        follow: "How much is court time?" },
      { topic: "Lessons", weight: 3, keys: ["lesson", "private lesson", "semi-private", "semi private", "head pro", "coach", "instructor"],
        a: "Private and semi-private lessons are offered for all ages and levels. A full court private lesson runs $180 to $385 an hour depending on the day and time. A Head Pro request adds $30. Want the team to match you with a pro? What's your name?",
        capture: true },
      { topic: "Junior programs", weight: 4, keys: ["junior", "kid", "child", "my son", "my daughter", "youth", "toddler", "red ball", "orange ball", "green ball", "yellow ball"],
        a: "Junior programs start at age 3: Three's, Red Ball (4–7), Orange (8–9), Green (10–11) and Yellow (12 and up). I can have the junior director send availability and pricing. What's your name?",
        capture: true },
      { topic: "Adult classes", weight: 3, keys: ["adult", "clinic", "class", "drop-in", "drop in", "beginner", "cardio", "live ball", "doubles"],
        a: "Adults can join weekly set-time clinics or drop-in classes, including Cardio Tennis, Live Ball and doubles drills, with a maximum of 6 players. Want the team to suggest one for your level? What's your name?",
        capture: true },
      { topic: "Practice courts", weight: 4, keys: ["practice court", "ball machine", "machine", "hit alone", "by myself"],
        a: "Our practice courts have automated ball machines with ball retrieval. You control speed, spin, direction and feed rate, and can hit around 300 strokes in half an hour. Book alone or with a pro." },
      { topic: "Membership", weight: 3, keys: ["member", "membership", "public", "guest fee", "join"],
        a: "You don't need a membership. Vanderbilt is open to the public, and there's never a membership or guest fee for seasonal court time." },
      { topic: "Hours", weight: 3, keys: ["hours", "are you open", "what time", "holiday", "late night", "closing"],
        a: "We're open 6am to 2am all year, and we strive to be open 365 days." },
      { topic: "Lockers and attire", weight: 3, keys: ["locker", "shower", "towel", "dress", "wear", "shoes"],
        a: "There are men's and women's locker rooms with showers. Bring your own towel and lock. There's no dress policy, but shoes must be non-marking and flat soled." },
      { topic: "Rackets and stringing", weight: 3, keys: ["racket", "racquet", "demo", "string", "grip", "pro shop"],
        a: "Demo rackets rent for $10, which can be applied to a racket or strings if you keep the receipt. Stringing and re-gripping are available, and there's a small pro shop on site." },
      { topic: "Private events", weight: 4, keys: ["event", "party", "birthday", "photoshoot", "photo shoot", "filming", "corporate"],
        a: "The club hosts private events, from photoshoots to birthday parties. Tell us the date and what you have in mind. What's your name?",
        capture: true }
    ]
  },

  bts: {
    sampleTopic: "Seasonal court time",
    recentLeads: [["Nadia Ferrell", "Website chat · Private lesson", "Booked"], ["Colin Ashby", "Website form · Private event", "New"], ["Tessa Marlow", "Website chat · Junior programs", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Vanderbilt Tennis Club! {asked}\n\nWe're on the 4th floor of Grand Central Terminal. Reply with the days and times that suit you and we'll take it from there.\n\nSee you on court,\nVanderbilt Tennis Club\n212-599-6500"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Which days and times suit you best?”"],
      ["Day 3", "“Still hoping to play, {first}? We can look at court time or match you with a pro.”"],
      ["Day 7", "“A weekly slot is the easy way to keep playing, {first}. Want us to check availability?”"]
    ],
    report: [["38", "new enquiries"], ["17", "booked court time or a lesson"], ["4", "seasonal court requests"], ["21", "follow-ups sent automatically"]],
    cta: {
      title: "Want this running at Vanderbilt?",
      text: "Every court, lesson and event enquiry gets an instant answer and a follow-up.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
