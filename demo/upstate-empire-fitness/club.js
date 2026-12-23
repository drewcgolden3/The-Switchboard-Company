/* Upstate Empire Fitness, 1307 Champlin Avenue, Utica NY. Facts from upstateempirefit.com
   (Wix; the child care, group exercise and personal training details are published as images),
   checked 2026-12-22: home, /child-care, /les-mills, /personal-training, /memberships.
   Owners per the site's "Our History" graphic: Brian & Alyssa Devins. No prices or staffed
   hours are published. Join: mymemberaccount.com/member-enrollment/11241.
   Don't add claims beyond those sources. */
window.CLUB = {
  slug: "upstate-empire-fitness",
  name: "Upstate Empire Fitness",
  shortName: "Upstate Empire",
  monogram: "UEF",
  logo: "img/logo.png",
  contactPerson: "the Upstate Empire team",
  website: "upstateempirefit.com",

  colors: {
    ink: "#141414",
    "ink-2": "#4a4747",
    "ink-3": "#8d8888",
    paper: "#faf8f8",
    soft: "#f0ecec",
    line: "#e2dcdc",
    accent: "#c4141c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Poppins", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Utica, NY · 24-hour access · Child care",
    title: "We have it all. And daycare.",
    sub: "A 15,000 square foot gym with 24-hour access, child care, group training, personal training and nutrition programming.",
    image: "img/hero.jpg",
    alt: "Members training on the main floor at Upstate Empire Fitness",
    position: "50% 55%",
    cta: "Book a free tour",
    secondary: ["See memberships", "#pricing"],
    meta: "1307 Champlin Avenue, Utica · 315-797-6937"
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
    formTitle: "Book a free tour"
  },

  book: {
    eyebrow: "Book a free tour",
    title: "Come see it for yourself.",
    sub: "Request a tour and tell us what you're curious about.",
    formTitle: "Book a free tour",
    interests: ["A free tour", "Membership", "Child care", "Group training", "Personal training & nutrition", "Online coaching", "Just keeping in touch"],
    submit: "Request my tour"
  },

  contact: {
    address: "1307 Champlin Avenue, Utica, NY",
    phone: "315-797-6937",
    email: "Team@UpstateEmpireFit.com",
    hours: ["24-hour access", "Child care has set hours"]
  },

  chat: {
    tip: "Hi! Ask me about child care, 24-hour access, classes or coaching…",
    greeting: "Hi! I'm the Upstate Empire Fitness assistant. Ask me about child care, 24-hour access, group classes, personal training, or booking a tour.",
    suggestions: ["Do you have child care?", "Is it open 24 hours?", "What classes do you run?", "How does personal training work?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Upstate Empire team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Upstate Empire team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Child care", weight: 3, keys: ["child care", "childcare", "daycare", "day care", "babysit", "kids", "child", "children", "my son", "my daughter", "toddler", "baby"],
        a: "Yes, we have daycare:\n• Mon–Thu: 9am–12pm and 4pm–7pm\n• Friday: 9am–12pm\n• Saturday: 8am–12pm\n\nChildren need to be able to sit up and crawl on their own, up to age 12." },
      { topic: "24-hour access", weight: 3, keys: ["24 hour", "24-hour", "24/7", "24 7", "open 24", "all night", "overnight", "late night", "early morning", "after hours", "hours", "what time"],
        a: "Yes, we offer 24-hour access. Daycare and group classes run at set times. The team can explain how 24-hour access is set up for new members." },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "group training", "group fitness", "group exercise", "les mills", "lesmills", "bodypump", "bodystep", "dance", "heat"],
        a: "Group training includes Les Mills BODYPUMP, BODYSTEP and RPM, HEAT, Dance Fitness and Spin & Strength. All classes are accessible for all fitness levels. Days and times are on the Group Exercise page of our site." },
      { topic: "Indoor cycling", weight: 3, keys: ["cycling", "spin", "rpm", "bike"],
        a: "We run Les Mills RPM, a low-impact group cycling class where you control the intensity, and Spin & Strength, a one hour class split into 30 minutes of spin and 30 minutes of resistance training." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "1-on-1", "coach", "pt session"],
        a: "We offer personal training in person or online, with coaches who can film and review your exercise technique. I can have the team follow up about getting started. What's your name?",
        capture: true },
      { topic: "Nutrition coaching", weight: 4, keys: ["nutrition", "diet", "meal", "macros", "lose weight", "weight loss", "fat loss"],
        a: "Yes, we offer nutrition programming alongside personal training, plus online coaching. We also carry Clean Eatz pre-made meals, protein shakes and snacks. Want the team to follow up? What's your name?",
        capture: true },
      { topic: "Free tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "see the gym", "show me around", "visit", "try it"],
        a: "We'd love to show you around. Tell us your name and we'll set up a tour.",
        capture: true },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "sign up", "signup", "rates", "fee"],
        a: "You can sign up online from the Memberships page. For current rates, I can have the team send them to you. What's your name?",
        capture: true },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "guest", "visitor", "week pass"],
        a: "I don't want to guess on passes, so I'll have the team get back to you with the options. What's your name?",
        capture: true },
      { topic: "Facility & amenities", weight: 2, keys: ["equipment", "facility", "how big", "tanning", "inbody", "body composition", "amenities", "stretch", "smoothie"],
        a: "It's a 15,000 square foot facility with an open floor, strength and cardio equipment, a large studio and a stretching/mobility area. We also offer tanning, InBody body composition analysis, protein shakes and smoothies, and apparel." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "champlin", "utica", "phone", "email"],
        a: "We're at 1307 Champlin Avenue, Utica, NY. Call 315-797-6937 or email Team@UpstateEmpireFit.com." }
    ]
  },

  bts: {
    sampleTopic: "Child care",
    recentLeads: [["Dana Whitfield", "Website form · Free tour", "Booked"], ["Marcus Lowell", "Website chat · Child care", "Joined"], ["Priya Raman", "Website chat · Nutrition coaching", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Upstate Empire Fitness! {asked}\n\nWe're at 1307 Champlin Avenue in Utica. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nUpstate Empire Fitness\n315-797-6937"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's what's included: 24-hour access, daycare and group training.”"],
      ["Day 3", "“Want to see the gym first, {first}? Pick a time for a tour.”"],
      ["Day 7", "“Still thinking it over, {first}? We can talk through personal training and nutrition whenever you're ready.”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured"], ["9", "new members"], ["24", "follow-ups sent"]],
    cta: {
      title: "Want this running at Upstate Empire?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
