/* KING Strength (KING Strength & Performance), 65 Pearl Street, Metuchen NJ 08840.
   Facts come from kingstrengthperformance.com, checked 2026-12-19: home, /onramp,
   /pricing, /semiprivatepersonaltraining, /trainingschedule, /coaches.
   Prices ($240 / $330 every two weeks) are stated in the /pricing page description;
   the page itself shows them through a Mindbody pricing widget.
   On-Ramp requests go through an embedded PushPress form; members book in Mindbody
   and log workouts in TrainHeroic. Exact session times are not stated in the site text.
   Photo and logo are the club's own. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "king-strength-metuchen-nj",
  name: "KING Strength",
  shortName: "KING Strength",
  monogram: "KS",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "Gerrick",
  website: "kingstrengthperformance.com",

  colors: {
    ink: "#101113",
    "ink-2": "#3d4a5c",
    "ink-3": "#8691a1",
    paper: "#f8f9fb",
    soft: "#eef3f8",
    line: "#d9e0e7",
    accent: "#142f4b",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Montserrat", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Semi-private personal training · Metuchen, NJ",
    title: "Your program. Your training times.",
    sub: "Get strong. Move better. Live fully.",
    image: "img/hero.jpg",
    alt: "A coach working with a member on a barbell lift at KING Strength",
    position: "50% 35%",
    cta: "Request a free On-Ramp",
    secondary: ["See memberships", "#pricing"],
    meta: "65 Pearl Street, Metuchen · Training by appointment · (908) 774-9910"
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
    formTitle: "Request a free On-Ramp"
  },

  book: {
    eyebrow: "Free On-Ramp",
    title: "Your first visit is a real workout.",
    sub: "Tell us how to reach you and a coach will get in touch to confirm a time.",
    formTitle: "Request a free On-Ramp",
    interests: ["A free On-Ramp workout", "Two sessions a week", "Three sessions a week", "Training times that fit my schedule", "Just keeping in touch"],
    submit: "Request my free On-Ramp"
  },

  contact: {
    address: "65 Pearl Street, Metuchen, NJ 08840",
    phone: "(908) 774-9910",
    email: "gerrick@kingstrengthperformance.com",
    hours: ["Coached sessions by appointment", "Early-morning, daytime, evening and Saturday options: openings vary"]
  },

  chat: {
    tip: "Hi! Ask me about the free On-Ramp, pricing or training times.",
    greeting: "Hi! I'm the KING Strength assistant. Ask me about the free On-Ramp, semi-private training, pricing, or training times.",
    suggestions: ["What happens at the On-Ramp?", "How much is it?", "I've never lifted before", "When can I train?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the KING Strength team get back to you directly.",
    done: "Got it, {first}! I've passed this to the KING Strength team, and a coach will be in touch. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free On-Ramp", weight: 3, keys: ["on-ramp", "on ramp", "onramp", "free session", "free workout", "free trial", "trial", "first visit", "first session", "try it", "come in", "visit"],
        a: "Your first visit is a free, coached workout with no obligation to join. You'll talk through your goals and training history, do a movement screen and a few key lifts, and get a starting point. I can pass your details to a coach to set a time. What's your name?",
        capture: true },
      { topic: "Beginners", weight: 3, keys: ["beginner", "never lifted", "never", "new to", "first time", "experience", "out of shape", "getting back", "intimidat", "nervous"],
        a: "You don't need lifting experience. Whether you've never lifted or you're getting back into it, coaches start where you are and build from there. The free On-Ramp is the place to begin." },
      { topic: "Semi-private training", weight: 2, keys: ["semi-private", "semi private", "semiprivate", "how does it work", "personal train", "one on one", "1 on 1", "small group", "group"],
        a: "You follow your own program while others train alongside you, with a coach there every session giving feedback and adjusting the plan as you get stronger. New memberships are semi-private only." },
      { topic: "A typical session", weight: 3, keys: ["how long", "typical session", "a session like", "what do you do", "60 minute", "warm up", "warm-up"],
        a: "A session is about 60 minutes: warm-up, a main lift, a second strength block, accessory and core work, a short finisher when it fits your plan, then a cool down and log." },
      { topic: "Pricing", weight: 2, keys: ["how much", "price", "pricing", "cost", "membership", "rates", "monthly", "fee", "join", "sign up"],
        a: "Two coached sessions a week is $240 every two weeks, and three a week is $330 every two weeks. Payments are automatic, with no long-term commitment. Your first On-Ramp workout is free.",
        follow: "What happens at the On-Ramp?" },
      { topic: "Cancelling and freezing", weight: 3, keys: ["cancel", "freeze", "pause", "contract", "commitment", "lock in", "locked in", "autopay"],
        a: "There's no long-term commitment. Memberships run on autopay every two weeks. For a cancellation or freeze, give at least two weeks' notice by emailing gerrick@kingstrengthperformance.com." },
      { topic: "Training times", weight: 3, keys: ["hours", "when can i", "what time", "schedule", "open", "morning", "evening", "saturday", "weekend", "daytime"],
        a: "Sessions are booked by appointment. Ask about early-morning, daytime, evening or Saturday options. Openings vary by day, so the team helps you pick two or three times that work. Want them to reach out? What's your name?",
        capture: true },
      { topic: "Coaches", weight: 2, keys: ["coach", "coaches", "trainer", "who runs", "owner", "gerrick", "founder"],
        a: "Gerrick King is the founder and owner. He has coached since 2013, opened KING Strength in 2018 and holds a master's degree in exercise science. He coaches alongside Steven Nguyen, James Darby and Eric Lung." },
      { topic: "Injuries", weight: 3, keys: ["injury", "injured", "injuries", "surgery", "back pain", "knee", "shoulder", "physical therapy"],
        a: "The On-Ramp includes an injury and training history review plus a movement screen, so your program starts in the right place. I'd rather have a coach talk yours through with you. What's your name?",
        capture: true },
      { topic: "What to bring", weight: 3, keys: ["bring", "wear", "what should i", "shoes", "sneakers", "clothes"],
        a: "Wear workout clothes and sneakers, bring a water bottle, and eat something beforehand." },
      { topic: "Member booking and apps", weight: 3, keys: ["mindbody", "trainheroic", "book a session", "reschedule", "log my", "my program"],
        a: "Members book and manage sessions in Mindbody, and see their program and log workouts in TrainHeroic (on the App Store and Google Play)." },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "located", "directions", "pearl", "metuchen"],
        a: "KING Strength is at 65 Pearl Street, Metuchen, NJ 08840. You can call (908) 774-9910." }
    ]
  },

  bts: {
    sampleTopic: "Free On-Ramp",
    recentLeads: [["Dana Whitfield", "Website form · Free On-Ramp", "Booked"], ["Marcus Lowell", "Website chat · Two sessions a week", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Your free On-Ramp at KING Strength, {first}",
      body: "Hi {first},\n\nThanks for reaching out to KING Strength! {asked}\n\nYour first visit is a free, coached workout at 65 Pearl Street in Metuchen. Reply with the days and times that work for you and we'll confirm.\n\nSee you soon,\nKING Strength\n(908) 774-9910"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's what happens at your free On-Ramp.”"],
      ["Day 3", "“Which days could you train, {first}? We'll find a time for your On-Ramp.”"],
      ["Day 7", "“No lifting experience needed, {first}. Want us to hold a time for you?”"]
    ],
    report: [["24", "new enquiries"], ["11", "On-Ramps booked"], ["6", "new members"], ["$1,440", "in new biweekly dues (6 × two sessions a week)"]],
    cta: {
      title: "Want this running at KING Strength?",
      text: "Switchboard answers questions right away, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
