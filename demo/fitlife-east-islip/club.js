/* FitLife East Islip, East Islip NY (fitlifeeastislip.com). Family gym, NO CONTRACT.
   Facts from the club's own site, checked 2026-12-11: /, /membership, /classes,
   /training, /about, /contact, /fitness-assessment, /active-recovery-stretching,
   /shakesandsmoothiebar, Kids Club hours image. No street address published.
   East Islip phone (631) 650-6560, text (631) 364-0292, membership@fitlifeeastislip.com.
   Membership prices are not published ("EMAIL FOR PRICING"). Class grid is the
   site's "This month's calendar" (Friday and Sunday empty there).
   Not the Connecticut demo (fitlife-24-7). Photos are the club's own. */
window.CLUB = {
  slug: "fitlife-east-islip",
  name: "FitLife East Islip",
  shortName: "FitLife",
  monogram: "FL",
  logo: "img/logo.png",
  contactPerson: "the FitLife team",
  website: "fitlifeeastislip.com",

  colors: {
    ink: "#1d1d1f", "ink-2": "#4a4a50", "ink-3": "#8a8a92",
    paper: "#faf8f5", soft: "#f0ece6", line: "#e2ddd5",
    accent: "#e8742a", "accent-ink": "#ffffff"
  },
  fonts: { heading: "Ubuntu", body: "Inter", headingWeight: 700, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["Classes", "#schedule"], ["Memberships", "#pricing"], ["Amenities", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "East Islip, NY · No contract, ever",
    title: "Customer centric. Fitness focused.",
    sub: "A 21,000 sq. ft. family fitness club with 270+ pieces of equipment, unlimited group classes, a Kids Club and the area's only outdoor turfed training space.",
    image: "img/hero.jpg", alt: "The main floor at FitLife East Islip", position: "50% 50%",
    cta: "Start my free 7-day trial",
    secondary: ["See memberships", "#pricing"],
    meta: "Mon–Fri 4:30am–10pm · Sat–Sun 7am–7pm · (631) 650-6560"
  },

  offer: {
    label: "Try the club",
    title: "Your first 7 days are free.",
    sub: "A free full week to try the gym and every class. No pressure, no obligation, no contract.",
    cta: "Claim my free week"
  },

  services: {
    eyebrow: "FitLife East Islip",
    title: "More than a gym.",
    sub: "Member satisfaction is the main priority, with equipment that is maintained and never broken.",
    items: [
      { title: "Group classes", text: "Spin, yoga and FitHit classes in a fully equipped group fitness room, included with every membership.", meta: "Unlimited" },
      { title: "Personal training", text: "Certified trainers tailor each workout to your goals and body mechanics. Start with a free private assessment.", meta: "As low as $39 / session" },
      { title: "Stretch & Recovery", text: "Assisted stretching, Theragun massage and body sander sessions with a trained professional.", meta: "30 or 60 minutes" },
      { title: "Kids Club", text: "Childcare while you train, included with your membership.", meta: "Included" }
    ],
    gallery: [
      ["img/hero.jpg", "The upper level looking over the gym floor"],
      ["img/cycling.jpg", "The cycling studio"],
      ["img/recovery.jpg", "The Stretch & Recovery room"],
      ["img/shakebar.jpg", "The front desk and Shake & Smoothie Bar"],
      ["img/training.jpg", "Personal training"]
    ]
  },

  schedule: {
    eyebrow: "Group classes",
    title: "Unlimited classes, included.",
    sub: "Group classes come with every no-contract membership. A sample of the weekly calendar, so check with the club for changes.",
    days: [
      { day: "Monday", classes: [["9:30am", "FitHit Strength", "Jackie"]] },
      { day: "Tuesday", classes: [["9:00am", "Spin", "Christie"], ["9:30am", "FitHit", "Christie"], ["10:00am", "Yoga", "Derina"], ["5:45pm", "Spin", "Terry"]] },
      { day: "Wednesday", classes: [["9:30am", "FitHit Sculpt", "Jackie"], ["5:30pm", "Strength and Sculpt", "Derina"]] },
      { day: "Thursday", classes: [["5:45pm", "Spin", "Terry"]] },
      { day: "Saturday", classes: [["8:30am", "Spin", "Christie/Jackie"], ["9:00am", "FitHit", "Christie/Jackie"], ["9:30am", "Strength & Stretch", "Brianna"]] }
    ]
  },

  about: null,

  pricing: {
    eyebrow: "Memberships",
    title: "Four plans. No contract.",
    sub: "Every plan includes unlimited group classes, sauna and tanning access, free Kids Club and free Wi-Fi. Pricing comes from the club.",
    groups: [
      { name: "Basic", note: "Email the club for pricing", rows: [["Fitness assessment and body analysis", "Included"], ["Unlimited group classes", "Included"], ["Sauna and tanning", "Included"], ["Kids Club", "Free"]] },
      { name: "Plus", note: "Email the club for pricing", rows: [["3 personal training sessions", "Included"], ["Unlimited group classes", "Included"], ["Sauna and tanning", "Included"], ["Kids Club", "Free"]] },
      { name: "High School & College", note: "Email the club for pricing", rows: [["Unlimited group classes", "Included"], ["Sauna and tanning", "Included"], ["Kids Club", "Free"]] },
      { name: "Seniors 65+", note: "Email the club for pricing", rows: [["Unlimited group classes", "Included"], ["Sauna and tanning", "Included"], ["Kids Club", "Free"]] }
    ],
    fine: "Special rates for Military & 1st Responders. Open 365 days a year. Membership rates are quoted by the club."
  },

  amenities: {
    eyebrow: "Amenities",
    title: "Everything under one roof.",
    items: ["Shake & Smoothie Bar", "Men's and women's locker rooms", "Sauna", "Tanning", "Kids Club", "Free Wi-Fi", "Group fitness room", "Cycling studio", "Boxing area", "Outdoor turfed training", "Stretch & Recovery", "270+ pieces of equipment"]
  },

  quotes: {
    eyebrow: "Member reviews",
    title: "What members say.",
    items: [
      ["The staff are great and very helpful, gym equipment is modern and well taken care of with enough material that you won't even have to wait.", "Jesus O."],
      ["Every piece of equipment is always working and clean! Training staff is super knowledgeable and easy to work with!", "Robert S."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Start your free week.",
    sub: "Tell us what you're interested in and the team will get right back to you.",
    formTitle: "Free trial or class pass",
    interests: ["Free 7-day trial", "Free class pass", "Free fitness assessment", "Membership pricing", "Personal training", "Kids Club", "Stretch & Recovery"],
    submit: "Send"
  },

  contact: {
    address: "East Islip, NY",
    phone: "(631) 650-6560",
    email: "membership@fitlifeeastislip.com",
    hours: ["Mon–Fri 4:30am–10:00pm", "Sat–Sun 7:00am–7:00pm", "Text (631) 364-0292"]
  },

  chat: {
    tip: "Hi! Ask me about the free trial, classes, pricing…",
    greeting: "Hi! I'm the FitLife East Islip assistant. Ask me about the free 7-day trial, free class pass, memberships, classes or hours.",
    suggestions: ["How do I get the free trial?", "Can I try a free class?", "How much is a membership?", "What are your hours?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the FitLife team get back to you directly.",
    done: "Got it, {first}! I've passed this to the FitLife team, and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Free 7-day trial", weight: 3, keys: ["free trial", "7 day", "7-day", "seven day", "free week", "trial", "try the gym", "try the club", "try it out", "try out"],
        a: "FitLife offers a free full week to try the gym and all the classes, with no contract. I can get you signed up for it right now. What's your name?",
        capture: true },
      { topic: "Free class pass", weight: 3, keys: ["free class", "class pass", "try a class", "trial class", "free spin", "free yoga"],
        a: "You can try a class free with the FitLife class pass, and the free week also covers every group class. I'll get you set up. What's your name?",
        capture: true },
      { topic: "Membership pricing", weight: 2, keys: ["price", "cost", "how much", "membership", "monthly", "per month", "rates", "join", "sign up", "contract"],
        a: "There are four plans: Basic, Plus (adds 3 personal training sessions), High School & College, and Seniors 65+. All include unlimited group classes, sauna and tanning, free Kids Club and Wi-Fi, and there's never a contract. Rates are quoted by the club, so I'll have the team send yours. What's your name?",
        capture: true },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "spin", "yoga", "fithit", "fit hit", "schedule", "group fitness", "sculpt"],
        a: "Unlimited group classes are included with every membership: spin, yoga and FitHit strength and sculpt classes, with times through the week and Saturday morning. Check the schedule on this page, or ask for a free class pass.",
        follow: "Can I try a free class?" },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "assessment", "evaluation", "pt"],
        a: "Personal training starts as low as $39 per session, and your first private assessment is free with no pressure or obligation. A trainer will contact you to schedule it. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "weekend", "sunday", "holiday"],
        a: "FitLife East Islip is open Monday to Friday 4:30am to 10:00pm and Saturday and Sunday 7:00am to 7:00pm, 365 days a year." },
      { topic: "Kids Club", weight: 3, keys: ["kids", "child care", "childcare", "babysit", "children", "daycare"],
        a: "Kids Club childcare is free with your membership. Hours: Mon–Thu 8:30am–11:30am and 4:00pm–7:30pm, Fri 8:30am–11:30am, Sat 8:00am–12:00pm." },
      { topic: "Stretch & Recovery", weight: 3, keys: ["stretch", "recovery", "theragun", "massage", "body sander", "sauna", "tanning"],
        a: "Stretch & Recovery offers assisted stretching, Theragun massage and body sander sessions, in 30 or 60 minutes. Sauna and tanning access come with your membership." },
      { topic: "Shake bar", weight: 3, keys: ["shake", "smoothie", "protein", "snack"],
        a: "The Shake & Smoothie Bar makes protein-packed shakes and smoothies built around specific calorie and protein targets, for before or after your workout." },
      { topic: "Discounts", weight: 3, keys: ["military", "first responder", "senior", "student", "college", "high school", "discount", "veteran"],
        a: "There are special rates for Military & 1st Responders, plus dedicated High School & College and Seniors 65+ plans. I'll have the team send exact rates. What's your name?",
        capture: true },
      { topic: "Locations & contact", weight: 2, keys: ["where", "location", "address", "phone", "call", "text", "email", "west islip"],
        a: "You're looking at FitLife East Islip, (631) 650-6560, or text (631) 364-0292. The West Islip location is (631) 422-1100. Email membership@fitlifeeastislip.com." }
    ]
  },

  bts: {
    sampleTopic: "Free 7-day trial",
    recentLeads: [["Dana Whitfield", "Website chat · Free 7-day trial", "Joined"], ["Marcus Bell", "Website chat · Free class pass", "Booked"]],
    reply: {
      subject: "Your free week at FitLife, {first}",
      body: "Hi {first},\n\nThanks for reaching out to FitLife East Islip! {asked}\n\nYour first 7 days are free, including every group class, and there's never a contract. Reply with a day that works and we'll have you set up.\n\nSee you soon,\nFitLife East Islip\n(631) 650-6560"
    },
    followups: [
      ["Day 1", "“Ready for your free week, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Want a free private fitness assessment with a trainer? Just reply.”"],
      ["Day 7", "“How was your week? No contract, and we can get you started today.”"]
    ],
    report: [["38", "new enquiries"], ["22", "started a free week"], ["11", "new members"], ["0", "enquiries lost to a broken form"]],
    cta: {
      title: "Want this running at FitLife?",
      text: "Every membership plan on the membership page says “EMAIL FOR PRICING”, and that button, “START NOW” and “FREE CLASS PASS” all open the Contact page, where the free-trial sign-up form reads “An Error Was Encountered … This form is not available.” Switchboard captures every trial and class-pass request in the chat instead, answers in seconds, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
