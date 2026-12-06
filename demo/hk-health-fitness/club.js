/* HK Health + Fitness, 66 Killingworth Road, Higganum CT 06441 (serves Haddam
   and Killingworth). Small-town gym: free weights, circuit weights, cardio,
   Strength / Indoor Cycle / Step and Tone classes, personal training with Jen
   Martin. Phone 860-554-3623, hkhealthandfitness1@gmail.com.
   Facts come from hkhealthandfitness.com (Wix): /, /about, /membership,
   /classes, /hours-1, /yoga (Personal Training page), checked 2026-12-06.
   Class bookings run through the site's own "Book Now" buttons. Photos are
   the club's own (spin room, gym floor, Jen Martin) and logo from the site.
   No owner is named on the site. Don't add claims beyond those pages. */
window.CLUB = {
  slug: "hk-health-fitness",
  name: "HK Health + Fitness",
  shortName: "HK",
  monogram: "HK",
  logo: "img/logo.png",
  contactPerson: "the HK team",
  website: "hkhealthandfitness.com",

  colors: {
    ink: "#101a22",
    "ink-2": "#44505a",
    "ink-3": "#87919a",
    paper: "#f6f8fa",
    soft: "#e9eef2",
    line: "#d9e0e6",
    accent: "#0093c8",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 800, headingTrack: "-0.01em", headingCase: "uppercase" },

  nav: [["Classes", "#schedule"], ["Memberships", "#pricing"], ["Training", "#about"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Higganum, CT · Serving Haddam and Killingworth",
    title: "More strength. More energy.",
    sub: "A clean, friendly small-town gym with free weights, circuit weights, cardio, and indoor cycle, strength and step classes.",
    image: "img/hero.jpg",
    alt: "The strength and cardio floor at HK Health + Fitness",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "66 Killingworth Road, Higganum · Members 4am to 11pm daily"
  },

  offer: {
    label: "Try a class",
    title: "Non-member drop-in is $10.",
    sub: "Strength on Monday, Wednesday and Friday mornings and Saturday indoor cycle are open to members and non-members.",
    cta: "Ask about a drop-in"
  },

  services: {
    eyebrow: "HK Health + Fitness",
    title: "Everything you need to get fit and stay fit.",
    sub: "Your local gym for Haddam and Killingworth, built so you feel encouraged, inspired and always welcome.",
    items: [
      { title: "Gym floor", text: "Free weights, circuit weights and cardio in a clean, friendly facility.", meta: "Members 4am to 11pm" },
      { title: "Group classes", text: "Strength, indoor cycle and step classes for members, with some open to non-members.", meta: "Drop-in $10" },
      { title: "Personal training", text: "One-on-one training, yoga and health coaching with Jen Martin.", meta: "Email to schedule" },
      { title: "Indoor cycle", text: "Low-impact, high-energy rides. All levels of riders are welcome.", meta: "Mon, Thu, Sat" }
    ],
    gallery: [
      ["img/hero.jpg", "The strength floor at HK Health + Fitness"],
      ["img/spin.jpg", "The indoor cycle studio"],
      ["img/jen.jpg", "Jen Martin, personal trainer and yoga instructor"]
    ]
  },

  schedule: {
    eyebrow: "Classes",
    title: "Strength and cycle, all week.",
    sub: "Classes marked open are available to members and non-members. Non-member drop-in is $10.",
    dayNote: "Strength and Saturday indoor cycle are open to non-members for a $10 drop-in. Step and Tone is currently unavailable.",
    days: [
      { day: "Monday", classes: [["9:00am", "Strength", "Open to all"], ["5:15pm", "Indoor Cycle", ""]] },
      { day: "Wednesday", classes: [["9:00am", "Strength", "Open to all"]] },
      { day: "Thursday", classes: [["5:15pm", "Indoor Cycle", ""]] },
      { day: "Friday", classes: [["9:00am", "Strength", "Open to all"]] },
      { day: "Saturday", classes: [["8:30am", "Indoor Cycle", "Open to all"]] }
    ]
  },

  about: {
    eyebrow: "Personal training",
    title: "Meet Jen Martin.",
    paragraphs: [
      "Jen is a yoga instructor, personal trainer and gut health coach with a passion for helping people transform their health and wellness through daily movement and lifestyle changes.",
      "She graduated from HK in 2014, studied marketing in Boston and played soccer, then became a group instructor, trainer and health coach. She moved back to Connecticut in 2020 and has been helping people transform their wellness since."
    ],
    chips: ["Personal training", "Yoga", "Health coaching"],
    image: "img/jen.jpg",
    alt: "Jen Martin, personal trainer and yoga instructor at HK"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Simple monthly pricing.",
    sub: "Memberships are offered as 6 and 12-month contracts.",
    groups: [
      { name: "Standard", note: "6 and 12-month contracts", rows: [["12-month membership", "$45 / month"], ["6-month membership", "$55 / month"]] },
      { name: "Student & senior", note: "Age-based rates", rows: [["Student (ages 15-22)", "$35 / month"], ["Senior (ages 65+)", "$30 / month"]] }
    ],
    fine: "Contact us for non-contract monthly rate, family rates, and spouse discounts. Non-member class drop-in is $10."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "What's inside.",
    items: ["Free weights", "Circuit weights", "Cardio", "Indoor cycle", "Strength classes", "Personal training", "Yoga", "Health coaching", "Student rates", "Senior rates"]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get back to you.",
    formTitle: "Plan your first visit",
    interests: ["Membership", "Class drop-in", "Personal training", "Family or spouse rate", "Non-contract rate"],
    submit: "Send"
  },

  contact: {
    address: "66 Killingworth Road, Higganum, CT 06441",
    phone: "860-554-3623",
    email: "hkhealthandfitness1@gmail.com",
    hours: ["Member access: every day, 4am to 11pm", "Staffed: Mon 10-12 and 4:30-6:30pm, Thu 10-12, Sat 12-2pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about HK: prices, classes, hours…",
    greeting: "Hi! I'm the HK Health + Fitness assistant. Ask me about memberships, classes, hours or personal training.",
    suggestions: ["How much is a membership?", "What are your hours?", "When is indoor cycle?", "Can I drop in to a class?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the HK team get back to you directly.",
    done: "Got it, {first}! I've passed this to the HK team, and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "contract"],
        a: "Memberships are 6 and 12-month contracts:\n• 12-month: $45 per month\n• 6-month: $55 per month\n• Student (ages 15-22): $35 per month\n• Senior (ages 65+): $30 per month",
        follow: "Is there a non-contract option?" },
      { topic: "Non-contract & family", weight: 3, keys: ["non-contract", "non contract", "no contract", "month to month", "month-to-month", "family", "spouse", "wife", "husband", "couple"],
        a: "Non-contract monthly, family and spouse rates aren't posted, so I'll have the HK team send you the details. What's your name?",
        capture: true },
      { topic: "Student & senior", weight: 3, keys: ["student", "senior", "college", "teen", "retired", "65"],
        a: "Student memberships (ages 15-22) are $35 per month and senior memberships (ages 65+) are $30 per month." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "late", "early morning", "4am", "11pm"],
        a: "Members have gym access every day from 4am to 11pm. The gym is staffed Monday 10-12 and 4:30-6:30pm, Thursday 10-12, and Saturday 12-2pm, or email to schedule an appointment." },
      { topic: "Strength classes", weight: 3, keys: ["strength", "30/30", "combo", "weights class", "full body", "full-body"],
        a: "Strength is Monday, Wednesday and Friday at 9am. It's a full-body strength workout, and the 30/30 Combo mixes weights and body weight movements with cardio intervals. Strength is open to non-members too." },
      { topic: "Indoor cycle", weight: 3, keys: ["cycle", "cycling", "spin", "spinning", "bike", "ride"],
        a: "Indoor cycle is Monday and Thursday at 5:15pm and Saturday at 8:30am. It's low-impact and high-energy, and all levels of riders are welcome. The Saturday class is open to non-members." },
      { topic: "Step and Tone", weight: 3, keys: ["step", "tone", "step and tone", "aerobics"],
        a: "Step and Tone is a 60-minute workout to boost strength, endurance and mood. It's currently unavailable, so stay tuned for more." },
      { topic: "Drop-in", weight: 3, keys: ["drop in", "drop-in", "dropin", "non-member", "non member", "nonmember", "try a class", "guest", "visit"],
        a: "Non-member drop-in is $10. Classes marked with an asterisk, like Strength and Saturday indoor cycle, are open to members and non-members." },
      { topic: "Class booking", weight: 3, keys: ["book", "reserve", "reservation", "sign up for class", "class schedule", "classes", "schedule"],
        a: "You can book classes with the Book Now buttons on the HK classes page. This week's classes: Strength Mon/Wed/Fri 9am, Indoor Cycle Mon and Thu 5:15pm and Sat 8:30am." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "yoga", "health coach", "gut health", "jen", "coaching"],
        a: "Personal training, yoga and health coaching are offered by Jen Martin, a yoga instructor, personal trainer and gut health coach. Pricing isn't posted, so I'll have the HK team reach out. What's your name?",
        capture: true },
      { topic: "Equipment", weight: 2, keys: ["equipment", "free weights", "machines", "cardio", "circuit", "treadmill"],
        a: "The gym has free weights, circuit weights and cardio equipment, plus indoor cycle, strength and step classes, in a clean and friendly facility." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "killingworth road", "higganum", "haddam", "phone", "call"],
        a: "We're at 66 Killingworth Road, Higganum, CT 06441, serving Haddam and Killingworth. Call 860-554-3623 or email hkhealthandfitness1@gmail.com." }
    ]
  },

  bts: {
    sampleTopic: "Class drop-in",
    recentLeads: [["Melissa Grant", "Website chat · 12-month membership", "Joined"], ["Jordan Pierce", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in HK Health + Fitness! {asked}\n\nMembers have access every day from 4am to 11pm, memberships start at $45 per month, and non-member class drop-in is $10 if you'd like to try us first. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nHK Health + Fitness\n860-554-3623"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Want to try a class first? Non-member drop-in is $10.”"],
      ["Day 7", "“Memberships start at $45 per month. Want us to get you set up?”"]
    ],
    report: [["40", "new enquiries"], ["16", "came in for a visit"], ["7", "new members"], ["$280", "in new dues each month (4 at $45, 2 students, 1 senior)"]],
    cta: {
      title: "Want this running at HK?",
      text: "Right now, the membership page says “Contact us for non-contract monthly rate, family rates, and spouse discounts.” and the classes page shows “Currently unavailable.” above a Book Now button for Step and Tone. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
