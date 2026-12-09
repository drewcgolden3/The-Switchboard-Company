/* 43 North Athletic Club (also "43° North"), 2 Pillsbury Street, Lower Level Unit,
   Concord NH 03301. Private gym and boutique studio. Phone (603) 491-5311,
   info@43northnh.com (mailto href matches visible text on /, /the-club, /contact-us).
   Facts come from 43northnh.com only: /, /the-club, /the-team, /training,
   /2-day-pass, /contact-us, /classes (Momence embed, not readable without JS),
   checked 2026-12-09. Membership, personal training and class prices are not
   published; the class schedule loads from Momence. The team page lists first
   and last names without titles, so no owner is named here.
   Photos are the club's own (cycle studio, cardio floor, building, instructor).
   Logo from the site footer. */
window.CLUB = {
  slug: "43-north-athletic-club",
  name: "43 North Athletic Club",
  shortName: "43° North",
  monogram: "43°N",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the 43° North team",
  website: "43northnh.com",

  colors: {
    ink: "#002d45", "ink-2": "#3f5766", "ink-3": "#84939c",
    paper: "#f6f8f9", soft: "#e9eef1", line: "#d6dee3",
    accent: "#1783b8", "accent-ink": "#ffffff"
  },
  fonts: { heading: "Open Sans", body: "Open Sans", headingWeight: 700, headingTrack: "-0.01em" },

  nav: [["The club", "#services"], ["Free trial", "#book"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Concord, NH · Private gym & boutique studio",
    title: "Find your new direction.",
    sub: "A supportive community that helps you reach your personal fitness goals, with world-class personal trainers, tailored group classes and outstanding facilities.",
    image: "img/hero.jpg", alt: "The cycle studio at 43° North Athletic Club", position: "50% 50%",
    cta: "Get a free 2-day trial",
    secondary: ["See the club", "#services"],
    meta: "2 Pillsbury Street, Concord · (603) 491-5311"
  },

  offer: {
    label: "Try us out",
    title: "A complimentary 2-day trial.",
    sub: "Try out all the club has to offer, risk-free. Local residents only.",
    cta: "Ask about the trial"
  },

  services: {
    eyebrow: "43° North Athletic Club",
    title: "Concord's private gym and boutique studio.",
    sub: "Our mission is to make good health simple: expert coaching, a connected community and an ultra-clean facility.",
    items: [
      { title: "The gym", text: "A private gym with ECO-POWER cardio equipment that turns your workout into clean, renewable energy.", meta: "24-hour access for members" },
      { title: "Group classes", text: "A variety of class formats led by motivating, knowledgeable instructors, with a dedicated studio and cycle space.", meta: "Schedule on the website" },
      { title: "Personal training", text: "Your journey starts with a one-on-one session to review your health history, set goals and build your \"fitness compass.\"", meta: "Contact us for information" },
      { title: "Day pass", text: "A single-day pass to the gym is available to book online.", meta: "Book online" }
    ],
    gallery: [
      ["img/hero.jpg", "The cycle studio at 43° North"],
      ["img/instructor.jpg", "An instructor leading a cycle class"],
      ["img/cardio.jpg", "Treadmills on the cardio floor"],
      ["img/building.jpg", "The building at 2 Pillsbury Street, Concord"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Who we are",
    title: "The beating heart of Concord.",
    paragraphs: [
      "43° North is the latitude that runs through the heart of Concord. This is our community, and we want to make a difference.",
      "We are committed to delivering health and fitness expertise, cultivating connections and providing an inspiring environment for everyBODY, in a safe and supportive atmosphere. Women owned and operated."
    ],
    chips: ["Women owned & operated", "ECO-POWER equipment", "Free parking", "Complimentary towels"],
    image: "img/instructor.jpg",
    alt: "An instructor leading a class at 43° North"
  },

  pricing: null,

  amenities: {
    eyebrow: "At the club",
    title: "Everything you need.",
    items: [
      "ECO-POWER cardio equipment", "Knowledgeable instructors & staff", "Variety of class formats", "Dedicated studio & cycle spaces",
      "Men's & women's locker rooms", "Complimentary towels", "Free parking", "Personal training",
      "24-hour access for members", "Women owned & operated"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Get your free 2-day trial",
    interests: ["2-day trial", "Day pass", "Membership", "Personal training", "Group classes"],
    submit: "Send"
  },

  contact: {
    address: "2 Pillsbury Street, Lower Level Unit, Concord, NH 03301",
    phone: "(603) 491-5311",
    email: "info@43northnh.com",
    hours: ["24-hour access for members", "By appointment: Mon-Fri 5:00am-9:00pm", "Sat & Sun 5:00am-5:00pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about 43° North: trial, training, hours…",
    greeting: "Hi! I'm the 43° North Athletic Club assistant. Ask me about the free 2-day trial, personal training, classes, hours or anything else.",
    suggestions: ["How do I try the club?", "Tell me about personal training", "What are your hours?", "Where are you located?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the 43° North team get back to you directly.",
    done: "Got it, {first}! I've passed this to the 43° North team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free trial", weight: 3, keys: ["trial", "2 day", "2-day", "two day", "free", "try", "try out", "try us", "risk-free", "complimentary"],
        a: "We offer a complimentary, risk-free 2-day trial so you can try out everything the club has to offer. It's for local residents only. Want me to have the team set it up? What's your name?",
        capture: true },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "single day", "drop in", "drop-in", "one day", "visiting", "guest"],
        a: "A single-day pass to the gym is available to book online. I don't have the price on hand, so I'll have the team follow up with the details. What's your name?",
        capture: true },
      { topic: "Membership pricing", weight: 2, keys: ["membership", "member", "join", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "fee", "pricing", "contract"],
        a: "Memberships are customized to fit your lifestyle, and pricing isn't listed online. I'll have the team send you the details. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "one-on-one", "fitness compass", "coach", "training"],
        a: "Your journey starts with a one-on-one session with your trainer, who reviews your health history, discusses your goals and sets short and long-term benchmarks. That sets your \"fitness compass\" for nutrition, strength and cardio goals. Want the team to reach out with details? What's your name?",
        capture: true },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "cycle", "cycling", "spin", "studio", "instructor", "group fitness", "schedule", "timetable"],
        a: "We offer a variety of class formats led by motivating, knowledgeable instructors, with a dedicated studio and cycle space. The current class schedule is on our website's Classes page." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "24-hour", "24 hour", "24/7", "late night", "early morning", "what time"],
        a: "Members have 24-hour access. Otherwise, by appointment: Monday to Friday 5:00am-9:00pm, and Saturday and Sunday 5:00am-5:00pm." },
      { topic: "Location & parking", weight: 2, keys: ["where", "address", "location", "direction", "parking", "park", "pillsbury", "concord", "find you"],
        a: "We're at 2 Pillsbury Street (Lower Level Unit) in Concord, NH 03301, and parking is free. Call us at (603) 491-5311." },
      { topic: "Locker rooms & towels", weight: 2, keys: ["locker", "shower", "towel", "changing"],
        a: "We have men's and women's locker rooms, and complimentary towels." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "eco-power", "eco power", "sportsart", "treadmill", "cardio", "machines", "green", "energy"],
        a: "Our cardio floor uses SportsArt ECO-POWER equipment, which converts up to 74% of the human energy you produce into clean, renewable electricity." },
      { topic: "Ownership", weight: 2, keys: ["women owned", "women-owned", "owner", "who runs", "who owns", "local"],
        a: "43° North is a women owned and operated, community-driven club. The name is the latitude that runs through the heart of Concord." },
      { topic: "Contact", weight: 2, keys: ["email", "phone", "call", "contact", "reach"],
        a: "You can reach us at (603) 491-5311 or info@43northnh.com." }
    ]
  },

  bts: {
    sampleTopic: "Free trial",
    recentLeads: [["Melissa Grant", "Website chat · 2-day trial", "Booked"], ["Jordan Pierce", "Website form · Personal training", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in 43° North Athletic Club! {asked}\n\nWe'd love to have you try the club with a complimentary 2-day trial. Just reply with a time that works and we'll get you set up.\n\nSee you soon,\n43° North Athletic Club\n(603) 491-5311"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Your complimentary 2-day trial is waiting.”"],
      ["Day 3", "“Want to meet a trainer first? We'll set up a one-on-one session.”"],
      ["Day 7", "“We'd love to see you at 43° North. Want us to save you a spot?”"]
    ],
    report: [["40", "new enquiries"], ["16", "came in for a trial"], ["7", "new members"], ["< 1 min", "to a first reply, day or night"]],
    cta: {
      title: "Want this running at 43° North?",
      text: "Switchboard works with the site you have, or comes with a new one like this. Every enquiry answered in seconds, followed up and tracked, without adding work for your team.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
