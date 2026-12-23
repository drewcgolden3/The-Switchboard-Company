/* Jim's Gym, 754 Baldwin St., Elmira, NY 14901.
   Facts come from jimsgyms.com, checked 2026-12-22: home, /membership-options,
   /personal-training (+ semi-private), /boxing, /youth-boxing, /all-access-pass/teen-boxing,
   /ignition-functional-fitness, /hyrox-training, /barbell-betties-women-only-strength-program,
   /staff, /contact-us, /careers. Phone 607-735-9789, hello@jimsgymelmira.com.
   Photo and logo are from the club's own site (logo recoloured dark from the white version).
   Don't add claims beyond those sources. */
window.CLUB = {
  slug: "jims-gym-elmira",
  name: "Jim's Gym",
  shortName: "Jim's Gym",
  monogram: "JG",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the Jim's Gym team",
  website: "jimsgyms.com",

  colors: {
    ink: "#141716",
    "ink-2": "#454d4b",
    "ink-3": "#87908e",
    paper: "#f8f9f9",
    soft: "#ebefee",
    line: "#dae1df",
    accent: "#466b66",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Open Sans", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Elmira, NY · 754 Baldwin St.",
    title: "The best hour of your day.",
    sub: "Open gym, specialty classes, boxing and personal training. Try it free for a week.",
    image: "img/hero.jpg",
    alt: "A member lifting a barbell on the platform at Jim's Gym",
    position: "50% 30%",
    cta: "Get a free week",
    secondary: ["See memberships", "#pricing"],
    meta: "754 Baldwin St., Elmira · Mon–Thu 5am–9pm, Fri 5am–8pm, weekends 7am–3pm · 607-735-9789"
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
    formTitle: "Get a free week"
  },

  book: {
    eyebrow: "Free one-week trial",
    title: "Try Jim's Gym free for a week.",
    sub: "Tell us what you're interested in and the team will be in touch.",
    formTitle: "Get a free week",
    interests: ["A free one-week trial", "Gym membership", "Personal training", "Boxing", "Ignition or HYROX", "Youth or teen boxing", "Barbell Betties", "Just keeping in touch"],
    submit: "Get my free week"
  },

  contact: {
    address: "754 Baldwin St., Elmira, NY 14901",
    phone: "607-735-9789",
    email: "hello@jimsgymelmira.com",
    hours: ["Mon–Thu 5am–9pm", "Fri 5am–8pm", "Sat–Sun 7am–3pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Jim's Gym: free week, memberships, classes…",
    greeting: "Hi! I'm the Jim's Gym assistant. Ask me about the free one-week trial, memberships, boxing, classes or personal training.",
    suggestions: ["Can I try it free?", "How much is a membership?", "Do you have youth boxing?", "What are your hours?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Jim's Gym team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Jim's Gym team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free week", weight: 3, keys: ["free week", "trial", "try it", "try the gym", "try out", "free pass", "tour", "visit", "come by", "stop by", "see the gym"],
        a: "Yes, we offer a free one-week trial. Come in, meet the staff and see if Jim's Gym is right for you, with no obligation and no hard sell. What's your name?",
        capture: true },
      { topic: "Youth & teen boxing", weight: 3, keys: ["youth", "teen", "kids", "kid", "child", "children", "my son", "my daughter", "how old", "ages"],
        a: "Youth boxing is for ages 6–12 (Mondays and Wednesdays, 4:30pm). Teen boxing meets Tuesdays and Thursdays at 4:30pm and Saturdays at 10:15am. I can have a boxing instructor contact you. What's your name?",
        capture: true },
      { topic: "Boxing", weight: 2, keys: ["boxing", "box", "kickboxing"],
        a: "Boxing classes are 60 minutes, designed by 3x World Champion and Hall of Fame boxer Bonnie Mann, and scaled to your level. Unlimited boxing is $129 a month, including the gym. Your first intro class is free. Want me to set it up? What's your name?",
        capture: true },
      { topic: "HYROX", weight: 3, keys: ["hyrox"],
        a: "We coach HYROX training, all levels welcome, and there's a free trial class on Sunday. Memberships start as low as $107 a month. What's your name, so we can reserve your spot?",
        capture: true },
      { topic: "Ignition classes", weight: 3, keys: ["ignition", "crossfit", "functional", "hiit"],
        a: "Ignition is our 60-minute, full-body functional fitness class for all levels: strength, mobility and confidence. Memberships start as low as $107 a month, and you can try a class free. What's your name?",
        capture: true },
      { topic: "Barbell Betties", weight: 3, keys: ["betties", "women only", "women-only", "ladies", "for women"],
        a: "Barbell Betties is a 6-week, women-only strength program: two classes a week (Tuesdays 6:30pm and Saturdays 7:45am) plus an at-home workout. It's $199 a session. Want to reserve a spot? What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "semi private", "semi-private", "small group", "coaching"],
        a: "Your first 30-minute session is free. One-on-one training starts as low as $49 a session, and semi-private training as low as $33. What's your name, so a trainer can reach out?",
        capture: true },
      { topic: "All-Access Pass", weight: 3, keys: ["all access", "all-access", "yoga", "classes", "class", "cardio"],
        a: "The All-Access Pass is $129 a month: over 40 specialty classes a week, including Yoga, Boxing, Cardio Connect, Cardio Kickboxing and Ignition, plus full gym access." },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "rates", "contract", "sign up", "signup"],
        a: "Gym memberships:\n• $33 a month, paid in full for 12 months\n• $39 a month, no contract, month to month\n\nAnd you can try a week free first.",
        follow: "Can I try it free?" },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "weekend"],
        a: "Monday to Thursday 5am–9pm, Friday 5am–8pm, Saturday and Sunday 7am–3pm." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "baldwin", "phone", "call"],
        a: "We're at 754 Baldwin St., Elmira, NY 14901. Call 607-735-9789." }
    ]
  },

  bts: {
    sampleTopic: "Free week",
    recentLeads: [["Dana Whitfield", "Website form · Free week", "Booked"], ["Marcus Lowell", "Website chat · Gym membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Your free week at Jim's Gym, {first}",
      body: "Hi {first},\n\nThanks for reaching out to Jim's Gym! {asked}\n\nWe're at 754 Baldwin St., open Mon–Thu 5am–9pm, Fri 5am–8pm and weekends 7am–3pm. Reply with a day that works and we'll get you started.\n\nSee you soon,\nJim's Gym\n607-735-9789"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how the free week works.”"],
      ["Day 3", "“What day works to start your free week, {first}?”"],
      ["Day 7", "“Your first personal training session is free too. Want us to set it up?”"]
    ],
    report: [["38", "new enquiries"], ["17", "started a free week"], ["9", "new members"], ["$351", "in new monthly dues (9 × no-contract)"]],
    cta: {
      title: "Want this running at Jim's Gym?",
      text: "Switchboard answers every question in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
