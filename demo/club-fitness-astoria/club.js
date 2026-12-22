/* Club Fitness NY, 31-11 Broadway, Astoria NY 11106. One location.
   Facts from clubfitnessny.com (/, /about-us, /classes/class-schedule,
   /classes/spin, /our-trainers, /contact-us), checked 2026-12-21. The site
   publishes no prices, hours, day pass, child care or youth policy, so none
   are stated here. Photos and logo are the club's own. Don't add claims that
   aren't in those sources. */
window.CLUB = {
  slug: "club-fitness-astoria",
  name: "Club Fitness NY",
  shortName: "Club Fitness",
  monogram: "CF",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Club Fitness team",
  website: "clubfitnessny.com",

  colors: {
    ink: "#1a1a1a", "ink-2": "#46474c", "ink-3": "#76767c",
    paper: "#ffffff", soft: "#f5f4f2", line: "#e5e2de",
    accent: "#dc7936", "accent-ink": "#161616"
  },
  fonts: { heading: "Prompt", body: "Prompt", headingWeight: 700, headingTrack: "-0.005em", headingCase: "none" },

  nav: [["The club", "#club"], ["Training", "#services"], ["Classes", "#schedule"], ["Trainers", "#trainers"], ["Amenities", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Broadway, Astoria, Queens",
    title: "Over 40,000 square feet to train in.",
    sub: "Strength, cardio, Spin, group classes and personal training on four floors, with free parking for members.",
    image: "img/hero.jpg",
    alt: "The Club Fitness weight training floor, with rows of plate-loaded racks under white trusses",
    position: "50% 55%",
    cta: "Book a tour",
    secondary: ["Class schedule", "#schedule"],
    meta: "31-11 Broadway · (718) 545-0004 · Free members parking"
  },

  offer: null,

  services: {
    eyebrow: "Training",
    title: "Room for every kind of workout.",
    sub: "A 14,000 square foot weight training area, four separate cardio areas, the Cave for cross training and a Spin studio.",
    items: [
      { title: "Weight training", text: "A 14,000 square foot strength floor with racks, plate-loaded and selectorized machines and dumbbells.", meta: "14,000 sq ft" },
      { title: "Spin", text: "A licensed Mad Dogg SPIN facility with Star Trac NXT bikes and certified instructors.", meta: "Monday to Saturday" },
      { title: "Group classes", text: "Spin, Bootcamp, HIIT and Yoga on the weekly schedule.", meta: "Group fitness room" },
      { title: "Personal training", text: "One on one training with certified trainers, from strength and nutrition to coming back after time off.", meta: "One on one" }
    ],
    gallery: [
      ["img/cave.jpg", "The Cave cross training area with turf, plyo boxes and rigs"],
      ["img/spin.jpg", "The Spin studio lit in blue with planets painted on the wall"],
      ["img/cardio.jpg", "A row of treadmills facing a wall mural"]
    ]
  },

  schedule: {
    eyebrow: "Class schedule",
    title: "The week in classes.",
    sub: "Evening and weekend Spin classes need a sign-up at the front desk. Call an hour before class to reserve a spot.",
    days: [
      { day: "Monday", classes: [["7:00pm", "Spin with Kristyn"]] },
      { day: "Tuesday", classes: [["5:45pm", "Bootcamp with Freddy"], ["7:00pm", "Spin with Leo"], ["7:15pm", "Yoga with Michelle"]] },
      { day: "Wednesday", classes: [["5:45pm", "HIIT with Freddy"], ["7:00pm", "Spin with Leo"], ["7:15pm", "Yoga with Michelle"]] },
      { day: "Thursday", classes: [["7:00pm", "Spin with Leo"]] },
      { day: "Friday", classes: [["10:00am", "Yoga with Ginna"], ["6:00pm", "Spin with Leo"]] },
      { day: "Saturday", classes: [["10:00am", "Spin with Kristyn"], ["10:00am", "Yoga with Jasmine"]] }
    ]
  },

  about: {
    eyebrow: "About the club",
    title: "A resort-style club on Broadway.",
    paragraphs: [
      "Club Fitness NY is a wellness, health and fitness facility in Astoria, Queens, with state-of-the-art equipment and an organic cafe.",
      "The staff includes fitness trainers, aestheticians and massage therapists, all professionally certified. The club reports being voted Best Gym in Queens 13 times in a row."
    ],
    chips: ["Four floors", "40,000+ sq ft", "Organic cafe", "Free parking"],
    image: "img/lobby.jpg",
    alt: "The Club Fitness lobby with a polished stone floor and cafe tables"
  },

  pricing: null,

  amenities: {
    eyebrow: "Amenities",
    title: "Stay a while.",
    items: ["Organic cafe", "Free members parking", "Separate women's and men's locker rooms", "Lounge areas and showers", "Massage therapists and aestheticians on staff"]
  },

  quotes: null,

  book: {
    eyebrow: "Visit",
    title: "Come see the club.",
    sub: "Tell us what you are looking for, for yourself or your household, and the team will get back to you.",
    formTitle: "Book a tour",
    interests: ["A tour of the club", "Membership information", "Membership for my family or household", "Spin or group classes", "Personal training", "Other"],
    submit: "Request my visit"
  },

  contact: {
    address: "31-11 Broadway, Astoria, NY 11106",
    phone: "(718) 545-0004",
    email: "info@clubfitnessny.com"
  },

  chat: {
    tip: "Questions about classes, parking or memberships? Ask here.",
    greeting: "Hi! I'm the Club Fitness assistant. Ask me about classes, personal training, amenities, parking or memberships.",
    suggestions: ["How much is a membership?", "Is there parking?", "When is spin?", "Can my family join?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have someone at Club Fitness get back to you.",
    done: "Got it, {first}! I've passed this to the Club Fitness team and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "how much", "price", "cost", "monthly", "rates", "fees", "sign up", "contract", "cancel"],
        a: "Membership rates aren't listed online, so I don't want to guess. I can have someone send them to you. What's your name?", capture: true },
      { topic: "Family memberships", weight: 3, keys: ["family", "families", "kids", "child", "teen", "my son", "my daughter", "spouse", "partner", "household"],
        a: "I don't have family or age details to quote, so I'd rather someone at the club answer that properly. What's your name?", capture: true },
      { topic: "Tour", weight: 3, keys: ["tour", "visit", "see the club", "see the gym", "stop by", "look around"],
        a: "I can set that up. What's your name?", capture: true },
      { topic: "Day pass", weight: 3, keys: ["day pass", "guest", "drop in", "drop-in", "trial", "try it"],
        a: "I don't have day or guest pass details, so I'll have someone get back to you. What's your name?", capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "what time do you open", "what time do you close", "are you open", "holiday"],
        a: "I don't have the club's opening hours here. You can call (718) 545-0004, or I can have someone message you. What's your name?", capture: true },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "located", "directions", "broadway"],
        a: "We're at 31-11 Broadway, Astoria, NY 11106. Phone (718) 545-0004." },
      { topic: "Parking", weight: 3, keys: ["parking", "park my", "drive", "garage"],
        a: "Yes, free parking is available for all members." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach"],
        a: "Personal training is one on one with certified trainers. I can have someone set up a conversation. What's your name?", capture: true },
      { topic: "Spin", weight: 3, keys: ["spin", "cycling", "cycle", "bike class"],
        a: "Spin runs Monday to Thursday at 7pm, Friday at 6pm and Saturday at 10am. For evening and weekend classes, sign up at the front desk; call an hour ahead to reserve a spot." },
      { topic: "Yoga", weight: 3, keys: ["yoga"],
        a: "Yoga is Tuesday and Wednesday at 7:15pm, Friday at 10am and Saturday at 10am." },
      { topic: "Bootcamp and HIIT", weight: 3, keys: ["bootcamp", "boot camp", "hiit"],
        a: "Bootcamp is Tuesday at 5:45pm and HIIT is Wednesday at 5:45pm." },
      { topic: "Group classes", keys: ["class", "classes", "schedule"],
        a: "The weekly schedule has Spin, Bootcamp, HIIT and Yoga. Ask me about a day, like \"what's on Tuesday?\"" },
      { topic: "Locker rooms", weight: 2, keys: ["locker", "shower", "changing", "lounge"],
        a: "Women's and men's facilities are separate and include lounge areas, lockers and showers." },
      { topic: "Cafe", weight: 2, keys: ["cafe", "café", "smoothie", "food"],
        a: "Yes, there's an organic cafe in the club." },
      { topic: "Massage and spa staff", weight: 3, keys: ["massage", "facial", "aesthetician"],
        a: "The staff includes certified massage therapists and aestheticians. I can have someone send details on booking. What's your name?", capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "weights", "dumbbell", "barbell", "cardio", "treadmill", "machines", "how big"],
        a: "The club is over 40,000 square feet, with a 14,000 square foot weight training area, four separate cardio areas and the Cave for cross training." }
    ]
  },

  bts: {
    sampleTopic: "A tour of the club",
    recentLeads: [["Dana Feld", "Website form · Membership for my family or household", "Tour booked"], ["Marco Ruiz", "Website chat · Spin or group classes", "Joined"]],
    reply: {
      subject: "Your visit to Club Fitness, {first}",
      body: "Hi {first},\n\nThanks for getting in touch with Club Fitness NY. {asked}\n\nWe'd be glad to show you around at 31-11 Broadway. Reply with a day and time that suits you, and note that parking is free for members.\n\nClub Fitness NY\n(718) 545-0004"
    },
    followups: [
      ["Day 1", "“Hi {first}, here's this week's class schedule.”"],
      ["Day 3", "“Want to see the club? Tell us a time that works.”"],
      ["Day 7", "“Still thinking it over, {first}? We're happy to answer anything.”"]
    ],
    report: [["40", "new enquiries"], ["16", "came in for a tour"], ["7", "new members"], ["5", "personal training conversations started"]],
    cta: {
      title: "Want this running at Club Fitness?",
      text: "Switchboard answers, follows up and tracks every enquiry, on your site or a new one like this.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
