/* Berkshire Fitness and Wellness Center, 137 North Street, Pittsfield MA
   01201. Downtown fitness studio with group classes, an official Spinning
   studio, the Aimee Marshall Pilates Studio (reformer, chair, barrel) and
   personal training. Owner Aimee Marshall (MS, BS, NASM), 413-885-1633,
   alktigger@gmail.com (site + Facebook About). Facebook:
   facebook.com/berkshirefitnessandwellnesscenter (100% recommend, 14 reviews).
   Facts come from bfwstudio.com (one-page site: news, membership, classes,
   personal training) and the Facebook page, checked 2026-11-30.
   "Best of the Berkshires Personal Trainer, 5 years in a row" is Aimee's own
   Facebook post (fbid 1416089877189161). The site says "44 classes offered
   weekly" but a Facebook post says "54 classes a week", so the demo gives no
   number. Student membership price has no billing period on the site, so the
   demo doesn't add one. "Family and Couples Memberships (10% of each
   membership)" is ambiguous, so the demo says "ask us". Schedule is the
   site's class table (nv markers dropped; Wednesday 5pm Surge Hybrid runs on
   select dates only) plus the reformer classes from the news box.
   Pitch angles: no form or booking anywhere on the site (new members are told
   to call or email Aimee; phone and email aren't tap-to-call/mailto links);
   stale notices ("Candlelight Yoga starts January 26", "Starts 2/28"),
   Instagram and Pinterest icons link to "#", footer still says (c) 2018, and
   https://bfwstudio.com fails with a certificate error.
   Photos: hero is the Facebook cover (the studio); reformers, barrel, chair
   and studio sign are Facebook photos; spinning and reformer-room are from
   the site's slider.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "berkshire-fitness-and-wellness",
  name: "Berkshire Fitness and Wellness",
  shortName: "BFW",
  monogram: "BFW",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "Aimee",
  website: "bfwstudio.com",

  colors: {
    ink: "#13241c",
    "ink-2": "#46564e",
    "ink-3": "#86938c",
    paper: "#f7f7f3",
    soft: "#e9efe9",
    line: "#d9e1da",
    accent: "#2f7a57",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Playfair Display", body: "Jost", headingWeight: 600, headingTrack: "-0.01em" },

  nav: [["The studio", "#services"], ["Classes", "#schedule"], ["Memberships", "#pricing"], ["Training", "#about"]],

  hero: {
    eyebrow: "Downtown Pittsfield, MA · All levels, all ages",
    title: "We work hard, but have fun at the same time.",
    sub: "A full fitness studio that's warm and welcoming for every level and age: group classes every day, an official Spinning studio, a Pilates reformer studio and personal training.",
    image: "img/hero.jpg",
    alt: "The group fitness studio at Berkshire Fitness and Wellness",
    position: "50% 60%",
    cta: "Try a free class",
    secondary: ["See memberships", "#pricing"],
    meta: "137 North Street, Pittsfield · 413-885-1633"
  },

  offer: {
    label: "New here?",
    title: "Your first class is free.",
    sub: "Come try a class on us. No enrollment or enhancement fees when you join, and free water, coffee, towels and fruit every visit.",
    cta: "Book my free class"
  },

  services: {
    eyebrow: "Berkshire Fitness and Wellness",
    title: "Fitness is for every body.",
    sub: "Classes for all levels of fitness, state-of-the-art equipment and coaching from certified trainers, in a clean, fun studio on North Street.",
    items: [
      { title: "Group classes", text: "Spinning, Zumba, Surge Fit, barre, kickboxing, step, TRX, yoga, Tai Chi and more, morning, noon and evening, seven days a week.", meta: "Included with membership" },
      { title: "Pilates studio", text: "The Aimee Marshall Pilates Studio, with reformers, chair and barrel. Small-group reformer classes and private Pilates sessions.", meta: "Reformer class $20" },
      { title: "Personal training", text: "One-on-one or small-group sessions with certified trainers, plus fitness assessments.", meta: "From $25" },
      { title: "Spinning studio", text: "An official Spinning studio. Enjoy the ride to music and burn calories, always at your own pace.", meta: "Classes most mornings" }
    ],
    gallery: [
      ["img/reformers.jpg", "Pilates reformers at Berkshire Fitness and Wellness"],
      ["img/reformer-room.jpg", "The Pilates reformer room"],
      ["img/spinning.jpg", "Spinning bikes in the studio"],
      ["img/chair.jpg", "Pilates chair and stability balls"],
      ["img/barrel.jpg", "Pilates ladder barrel"]
    ]
  },

  schedule: {
    eyebrow: "Class schedule",
    title: "Classes every day of the week.",
    sub: "All classes are for all levels of fitness. Classes and times are subject to change. Reformer classes are $20 and need a reservation.",
    days: [
      { day: "Monday", classes: [["6:00am", "Spinning", ""], ["6:00am", "Surge Hybrid", ""], ["7:00am", "Pilates Reformer · reserve", ""], ["8:45am", "Barroga", ""], ["9:30am", "Zumba + Lift", ""], ["12:00pm", "Surge Fit", ""], ["4:30pm", "Cardio Drumming", ""], ["5:00pm", "Surge Hybrid", ""], ["5:45pm", "Surge Fit", ""]] },
      { day: "Tuesday", classes: [["5:30am", "Boot Camp", "Tim"], ["6:00am", "RUMBLE", ""], ["8:30am", "Sculpt", ""], ["9:30am", "Cardio Drumming", ""], ["10:00am", "SPIKED!", ""], ["10:30am", "Yoga Stretch", ""], ["11:00am", "Tai Chi", ""], ["11:30am", "Yogalates", ""], ["4:30pm", "Zumba + Lift", ""], ["5:00pm", "Kickboxing", ""], ["5:30pm", "Body Sculpting", ""], ["6:00pm", "Pilates", ""]] },
      { day: "Wednesday", classes: [["5:30am", "Zumba + Lift", ""], ["6:00am", "Spinning", ""], ["6:00am", "Strong Nation", ""], ["8:30am", "Yoga", "Sheila/Lisa"], ["9:30am", "Zumba Toning/Zumba", ""], ["12:00pm", "SPIKED! & Barre", ""], ["4:15pm", "Step and Weights", ""], ["5:00pm", "Pilates Reformer · every other week, reserve", ""], ["5:00pm", "Surge Hybrid · select weeks", ""], ["6:00pm", "TRX", ""]] },
      { day: "Thursday", classes: [["6:00am", "Surge Fit", ""], ["8:30am", "Barre", ""], ["9:00am", "Surge Strength", ""], ["9:30am", "Surge Fit", ""], ["10:00am", "Stretch and Mobility", ""], ["11:15am", "Tai Chi/Qigong", ""], ["12:00pm", "Surge Strength", ""], ["4:15pm", "Pilates Reformer · reserve", ""], ["5:15pm", "SPIKED! and Burn it up!", ""]] },
      { day: "Friday", classes: [["5:30am", "Stations", ""], ["6:00am", "Spinning", ""], ["6:00am", "Fusion", ""], ["8:00am", "S.E.A.T.", ""], ["8:30am", "Zumba", ""], ["12:00pm", "Cardio Circuit", ""], ["5:00pm", "Surge Strength", ""]] },
      { day: "Saturday", classes: [["6:45am", "Yoga", ""], ["7:30am", "Sound Bath", ""], ["8:00am", "Cardio Drumming", ""], ["8:30am", "Surge Fit", ""], ["9:00am", "Step", ""], ["9:00am", "TRX", ""], ["9:30am", "Spinning", ""], ["9:30am", "Weights", ""], ["10:00am", "Zumba + Lift", ""], ["10:30am", "Zumba", ""]] },
      { day: "Sunday", classes: [["8:00am", "Barre Brawl", ""], ["8:30am", "Surge Hybrid", ""], ["9:15am", "Abs", ""], ["9:30am", "Zumba Toning/Zumba", ""], ["9:30am", "Spinning", "Tim"]] }
    ]
  },

  about: {
    eyebrow: "Owner & personal trainer",
    title: "Coached by Aimee Marshall.",
    paragraphs: [
      "Owner Aimee Marshall (MS, BS, NASM) is a Senior Master Trainer and Cancer Exercise Specialist who specializes in PTSD, anxiety, depression, orthopedic and cancer exercise, and nutrition. She was voted Best of the Berkshires Personal Trainer five years in a row.",
      "She's certified through NASM as a personal trainer, performance enhancement, nutrition and corrective exercise specialist, holds Pilates apparatus (reformer, Cadillac and tower), barre, Tai Chi and Spinning certifications, and is a 500-hour E-RYT yoga teacher. Personal trainers Dalton Nichols and Morgan Hannaleck round out the training team."
    ],
    chips: ["MS Health & Sport Sciences", "NASM certified", "500-hour E-RYT", "Pilates apparatus"],
    image: "img/pilates-studio.jpg",
    alt: "The Aimee Marshall Pilates Studio at Berkshire Fitness and Wellness"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Simple rates. No enrollment fees.",
    sub: "Group classes are included with membership. Pilates reformer classes and personal training are additional.",
    groups: [
      { name: "Memberships", note: "No enrollment or enhancement fees", rows: [["1 year", "$400"], ["6 months", "$240"], ["4 months", "$170"], ["3 months", "$135"], ["1 month", "$50"], ["Student (with ID)", "$25"], ["10-visit punch card", "$80"], ["Walk-in", "$12"]] },
      { name: "Personal training", note: "24-hour cancellation policy", rows: [["Fitness assessment", "$30"], ["½ hour", "$25"], ["1 hour", "$50"], ["Group PT (2–4), ½ hour", "$12.50/person"], ["Group PT (2–4), 1 hour", "$25/person"]] },
      { name: "Pilates & yoga", note: "Reformer classes need a reservation", rows: [["Group reformer class (1 hour)", "$20"], ["Pilates or yoga PT, ½ hour", "$35"], ["Pilates or yoga PT, 1 hour", "$70"], ["Group Pilates (3+), 1 hour", "$25/person"]] }
    ],
    fine: "Corporate membership: 6 or more people who join for a year, paid in full, pay $30/month ($360/year). Family and couples memberships are available, just ask."
  },

  amenities: {
    eyebrow: "At the studio",
    title: "The little things, included.",
    items: [
      "Free trial class", "No enrollment fees", "Official Spinning studio", "Pilates reformer studio",
      "State-of-the-art equipment", "Personal training", "Free water & coffee", "Free towels",
      "Free fruit", "Excellent air conditioning", "Easy parking", "All levels & ages"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come take a class on us.",
    sub: "Tell us what you're interested in and Aimee will get right back to you with a time that works.",
    formTitle: "Book your free trial class",
    interests: ["Free trial class", "Membership", "Pilates reformer class", "Personal training", "Pilates or yoga private session", "Corporate membership"],
    submit: "Send"
  },

  contact: {
    address: "137 North Street, Pittsfield, MA 01201",
    phone: "413-885-1633",
    email: "alktigger@gmail.com",
    hours: ["Mon–Fri 4:30am–9pm", "Sat–Sun 6am–7pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about BFW: prices, classes, Pilates, hours…",
    greeting: "Hi! I'm the Berkshire Fitness and Wellness assistant. Ask me about memberships, classes, Pilates reformer, personal training or hours.",
    suggestions: ["How much is a membership?", "Can I try a class for free?", "Do you have Pilates reformer classes?", "What are your hours?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Aimee get back to you directly.",
    done: "Got it, {first}! I've passed this to Aimee, and you'll have an email from us in a minute. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "member", "how much", "price", "cost", "rates", "join", "sign up", "monthly", "per month", "year"],
        a: "Memberships are $400 for a year, $240 for 6 months, $170 for 4 months, $135 for 3 months or $50 for a month, with no enrollment or enhancement fees. Students (with ID) are $25, a 10-visit punch card is $80, and a walk-in is $12.\n\nWant to try a class first? Your first one is free.",
        follow: "Can I try a class for free?" },
      { topic: "Free trial class", weight: 3, keys: ["free class", "free trial", "trial", "try a class", "try it", "first class", "first visit"],
        a: "Yes! Your first class is free. Pick any class on the schedule and come try it. Classes are for all levels of fitness.\n\nWant me to have Aimee save you a spot? What's your name?",
        capture: true },
      { topic: "Walk-in", weight: 3, keys: ["walk-in", "walk in", "drop in", "drop-in", "day pass", "punch card", "punch", "visiting", "one time"],
        a: "A walk-in visit is $12, or grab a 10-visit punch card for $80." },
      { topic: "Student membership", weight: 3, keys: ["student", "college", "school id", "student id"],
        a: "Student memberships are $25 with a student ID." },
      { topic: "Pilates reformer", weight: 3, keys: ["pilates", "reformer", "cadillac", "barrel", "pilates chair"],
        a: "Group Pilates reformer classes are $20 for an hour and need a reservation: Mondays 7–8am, every other Wednesday 5–6pm, and Thursdays 4:15–5:15pm. Private Pilates sessions are $35 for ½ hour or $70 for an hour, and group Pilates (3 or more) is $25 a person.\n\nWant me to have Aimee reserve you a reformer? What's your name?",
        capture: true },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "assessment", "session"],
        a: "Personal training is $25 for ½ hour or $50 for an hour. Train with a friend: group PT for 2–4 people is $12.50 a person for ½ hour or $25 for an hour. Fitness assessments are $30, and there's a 24-hour cancellation policy.\n\nI'll have Aimee reach out to set up your first session. What's your name?",
        capture: true },
      { topic: "Corporate membership", weight: 3, keys: ["corporate", "company", "employer", "coworker", "co-worker", "business"],
        a: "When 6 or more people from a company join for a year, paid in full, it's $30 a month each ($360 a year).\n\nI'll have Aimee get in touch to set it up. What's your name?",
        capture: true },
      { topic: "Family membership", weight: 3, keys: ["family", "couple", "spouse", "husband", "wife", "partner"],
        a: "We offer family and couples memberships. I'll have Aimee send you the details. What's your name?",
        capture: true },
      { topic: "Classes", keys: ["class", "zumba", "spinning", "yoga", "barre", "kickbox", "tai chi", "surge", "trx", "schedule"],
        a: "We run classes seven days a week, for all levels: Spinning, Zumba, Surge Fit, Surge Strength and Surge Hybrid, barre, kickboxing, RUMBLE, step, TRX, yoga, Tai Chi, S.E.A.T. chair-based fitness and more. Classes are included with membership.\n\nAsk me about any day, like \"what's on Saturday?\"" },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "early", "late", "weekend"],
        a: "We're open Monday to Friday 4:30am–9pm, and Saturday and Sunday 6am–7pm." },
      { topic: "Amenities", weight: 2, keys: ["towel", "water", "coffee", "fruit", "air condition", "parking"],
        a: "Free water, coffee, towels and fruit are always available, the studio has excellent air conditioning, and parking is easy." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "north street", "pittsfield", "downtown"],
        a: "We're at 137 North Street in downtown Pittsfield, with easy parking." }
    ]
  },

  bts: {
    sampleTopic: "Free trial class",
    recentLeads: [["Karen Doyle", "Website chat · Pilates reformer", "Booked"], ["Mark Ruggiero", "Website form · Personal training", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Berkshire Fitness and Wellness! {asked}\n\nYour first class is free, so pick any class on the schedule and come try it. We're open Monday to Friday 4:30am–9pm and weekends 6am–7pm.\n\nSee you soon,\nAimee\nBerkshire Fitness and Wellness\n413-885-1633"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule. Your first class is on us.”"],
      ["Day 3", "“Not sure which class to try? Tell us what you enjoy and we'll point you to the right one.”"],
      ["Day 7", "“Memberships start at $50 a month with no enrollment fees. Want us to save you a spot?”"]
    ],
    report: [["32", "new enquiries"], ["15", "came in for a free class"], ["7", "new members"], ["$350", "in new monthly memberships (7 × $50)"]],
    cta: {
      title: "Want this running at BFW?",
      text: "Right now, there's no way to send a question or book a class on bfwstudio.com: new members are asked to call or email Aimee, and the number and email aren't tappable on a phone. The Instagram and Pinterest icons on the site also don't go anywhere. Switchboard answers every question in seconds, day or night, books the free class, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
