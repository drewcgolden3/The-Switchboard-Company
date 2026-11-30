/* Lenox Fit (Lenox Fit, Inc.), 90 Pittsfield Road, Lenox MA 01240.
   413-637-9893. Owner/Master Trainer Sue (Suzanne) Merritt, who bought the
   former Lenox Fitness Center and Spa on Dec 31, 2014 and rebranded it.
   Email suzanneem@roadrunner.com is only in the home page's structured data
   (not shown on the site), so the demo doesn't display an email.
   Facts come from lenoxfit.com (Duda site): /, /about, /membership-rates,
   /amenities, /faqs, /contact, /reviews, /team, /services/*, /new-page
   (the Gallery), checked 2026-11-30. Classes book in Mindbody (schedule
   widget on /schedule); the demo doesn't copy a dated class list.
   Award years conflict on the site: the home page badge says Best of the
   Berkshires 2020-2025, /about and /faqs say 2020-2023 ("four years
   running"), and the raw home-page HTML says "6 years in a row". The demo
   just says "voted Best Gym in the Berkshires". The home page also says
   "try a day on us" while the rates page lists a $16.50 day visit; the demo
   uses the $16.50 price and never promises a free day.
   The building also houses Berkshire Physical Therapy & Wellness and
   Chrissy Wellington Garner Pilates (per the sign). NOT related to Berkshire
   Fitness & Wellness (bfwstudio.com, Pittsfield, owner Aimee Marshall).
   Pitch angles: the FAQ page answers general fitness questions but not
   prices, day visits or hours, and contradicts the home-page award badge;
   no email on the site, so after hours it's the contact form ("We will get
   back to you as soon as possible"). Photos are their own, from the site
   and its Gallery. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "lenox-fit",
  name: "Lenox Fit",
  shortName: "Lenox Fit",
  monogram: "LF",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "Sue",
  website: "lenoxfit.com",

  colors: {
    ink: "#141c33",
    "ink-2": "#4a5168",
    "ink-3": "#8a90a3",
    paper: "#f7f8fb",
    soft: "#e9edf7",
    line: "#dce1ec",
    accent: "#2547a0",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "League Spartan", body: "Mulish", headingWeight: 700, headingTrack: "-0.015em", headingCase: "none" },

  nav: [["The gym", "#services"], ["About", "#about"], ["Rates", "#pricing"], ["Reviews", "#quotes"]],

  hero: {
    eyebrow: "Lenox, MA · Voted Best Gym in the Berkshires",
    title: "Fit for life, in the heart of the Berkshires.",
    sub: "A locally owned gym for every age and ability: Life Fitness cardio and strength, Hammer Strength and Rogue free weights, classes seven days a week, saunas, and a team of master trainers.",
    image: "img/hero.jpg",
    alt: "The cardio and strength floor at Lenox Fit",
    position: "50% 60%",
    cta: "Plan your first visit",
    secondary: ["See rates", "#pricing"],
    meta: "90 Pittsfield Road, Lenox · Open 7 days · 413-637-9893"
  },

  offer: {
    label: "Visiting the Berkshires?",
    title: "Day visits are $16.50, classes included.",
    sub: "A day visit includes the gym and our group classes. Seniors, students and anyone visiting with a member get 10% off. In town longer? Two weeks is $80.",
    cta: "Plan a day visit"
  },

  services: {
    eyebrow: "Lenox Fit",
    title: "Everything you need, under one roof.",
    sub: "Owned and run by longtime Lenox resident and master trainer Sue Merritt, Lenox Fit is comfortable and accessible for people of all ages and abilities.",
    items: [
      { title: "Cardio & strength", text: "Life Fitness treadmills, ellipticals and bikes, StairMasters, Concept 2 rowers and SkiErg, an Assault Bike, a Technogym Skillmill, and a full Life Fitness and Cybex strength circuit.", meta: "Life Fitness · Cybex" },
      { title: "Free weights", text: "Hammer Strength, Life Fitness and Rogue: a squat rack, Smith machine, fixed barbells, urethane dumbbells, plus TRX, kettlebells, battle ropes and more.", meta: "Hammer Strength · Rogue" },
      { title: "Group classes", text: "Spinning, Yoga, Boot Camp, Body Pump, Barre, Mat Pilates, Zumba, Boxing and more, seven days a week. Included with membership and day visits.", meta: "Book in Mindbody" },
      { title: "Personal training", text: "One-on-one sessions with licensed master trainers and trainers, by appointment, in 30, 55 or 90-minute sessions.", meta: "From $50/session" }
    ],
    gallery: [
      ["img/spin.jpg", "The Spinning studio at Lenox Fit"],
      ["img/weights.jpg", "Hammer Strength dumbbells and benches"],
      ["img/class.jpg", "A Spinning class in the studio"],
      ["img/sauna.jpg", "One of the locker-room saunas"],
      ["img/normatec.jpg", "NormaTec recovery at Lenox Fit"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "About Lenox Fit",
    title: "Locally owned, and it shows.",
    paragraphs: [
      "Sue Merritt started her fitness career here in 2007 as an instructor and trainer, and bought the business on the last day of 2014, rebranding it as Lenox Fit. She still teaches classes and trains clients alongside her team.",
      "Lenox Fit was named the SBA's Massachusetts Woman Owned Business of the Year in 2019 and has been voted Best Gym in the Berkshires. Sue was voted Best Personal Trainer in the Berkshires in 2017. The building is also home to a private Pilates studio and a physical therapy office."
    ],
    chips: ["SBA Woman Owned Business of the Year", "Best of the Berkshires", "Open 7 days"],
    image: "img/exterior.jpg",
    alt: "Lenox Fit on Pittsfield Road at sunset"
  },

  pricing: {
    eyebrow: "2026 rates",
    title: "Memberships for every stay.",
    sub: "Members get full use of the facility, including fitness classes, locker rooms, saunas and showers.",
    groups: [
      { name: "Memberships", note: "Classes, locker rooms & saunas included", rows: [["One year / renewal", "$575"], ["Six months", "$400"], ["Three months", "$300"], ["One month", "$125"], ["Two weeks", "$80"], ["Monthly payment plan (EFT)", "$50/mo"]] },
      { name: "Visits & passes", note: "Classes included", rows: [["Day visit", "$16.50"], ["10-visit pass", "$120"], ["30-visit pass", "$300"], ["Student, 3 months (through grade 12)", "$99"], ["College, 3 months (through age 23)", "$125"]] },
      { name: "Personal training", note: "Master trainer / trainer", rows: [["30 minutes", "$55 / $50"], ["55 minutes", "$80 / $70"], ["90 minutes", "$105 / $95"], ["10 × 55 minutes", "$700 / $600"]] }
    ],
    fine: "Four- and five-month memberships ($350 and $375) are also available. The EFT plan has no enrollment fee and needs a one-year commitment. Visit passes expire a year after purchase and can be shared with family and friends. 10% senior discount on memberships up to six months; 10% off day visits for seniors, students and visits with a member."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "More than a workout.",
    items: [
      "Saunas in both locker rooms", "Showers & locker rooms", "Classes 7 days a week", "Private Pilates studio",
      "Physical therapy office", "NormaTec recovery", "InBody scans", "lululemon retailer",
      "Hammer Strength & Rogue", "Life Fitness cardio", "Concept 2 rowers & SkiErg", "Personal training"
    ]
  },

  quotes: {
    eyebrow: "From our reviews",
    title: "What members say.",
    items: [
      ["Beautiful, professional facility with a wonderful staff! Suzanne, the owner, is informative & generous.", "Gillian G."],
      ["We spend the summers up in Lenox and this is our gym home away from home. The staff is wonderful, great trainers.", "Larry P."],
      ["The staff here is super friendly and just the best! Facility is clean and lots of classes offered.", "David M."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come work out with us.",
    sub: "Tell us what you're interested in and we'll get right back to you with everything you need for your first visit.",
    formTitle: "Plan your first visit",
    interests: ["Day visit", "Membership", "Personal training", "Group classes", "NormaTec or InBody", "Student membership"],
    submit: "Send"
  },

  contact: {
    address: "90 Pittsfield Road, Lenox, MA 01240",
    phone: "413-637-9893",
    email: "",
    hours: ["Mon–Fri 6:00am–7:30pm", "Saturday 7:00am–3:00pm", "Sunday 7:00am–1:00pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Lenox Fit: rates, day visits, classes…",
    greeting: "Hi! I'm the Lenox Fit assistant. Ask me about memberships, day visits, classes, personal training, hours, or recovery like NormaTec.",
    suggestions: ["How much is a membership?", "Can I come in for a day?", "How much is personal training?", "What classes do you have?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Sue get back to you directly.",
    done: "Got it, {first}! I've passed this to Sue, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "rates", "sign up", "annual", "one year"],
        a: "A one-year membership is $575, or you can pay $50 a month on our payment plan (no enrollment fee, one-year commitment). Shorter memberships run from two weeks ($80) and one month ($125) up to six months ($400).\n\nEvery membership includes classes, locker rooms, saunas and showers.",
        follow: "Can I come in for a day?" },
      { topic: "Monthly payment plan", weight: 3, keys: ["monthly", "per month", "a month", "eft", "payment plan", "auto pay", "autopay"],
        a: "Our EFT payment plan is $50 a month, automatically deducted from your checking account or credit card. There's no enrollment fee, it needs a one-year commitment, and discounts don't apply to it." },
      { topic: "Day visit", weight: 3, keys: ["day visit", "day pass", "drop in", "drop-in", "visiting", "one day", "guest", "vacation", "in town", "try it", "try a day", "for a day", "come in for"],
        a: "A day visit is $16.50 and includes the gym and our group classes. Seniors, students and anyone visiting with a member get 10% off.\n\nComing back often? A 10-visit pass is $120 and a 30-visit pass is $300. They're good for a year and you can share them with family and friends." },
      { topic: "Short-term membership", weight: 2, keys: ["two weeks", "2 weeks", "summer", "one month", "1 month", "short term", "few weeks", "season"],
        a: "Plenty of our members are here for the season. Two weeks is $80, one month is $125, two months $225 and three months $300, all with classes, locker rooms and saunas included." },
      { topic: "Student & senior rates", weight: 3, keys: ["student", "college", "high school", "senior", "discount", "teenager"],
        a: "Students through grade 12 get three months for $99, and college students through age 23 (with proof) get three months for $125. Seniors get 10% off memberships up to six months, and seniors and students get 10% off day visits." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "pt session", "coach"],
        a: "Personal training is by appointment with a licensed trainer. With a master trainer (5+ years' experience) it's $55 for 30 minutes, $80 for 55 minutes or $105 for 90 minutes; with a trainer it's $50, $70 or $95. Packages of 10 save more, e.g. 10 × 55 minutes is $700 or $600.\n\nWant me to have Sue match you with a trainer? What's your name?",
        capture: true },
      { topic: "Group classes", weight: 2, keys: ["class", "spinning", "yoga", "zumba", "barre", "pilates", "boot camp", "bootcamp", "body pump", "boxing", "drumming", "rebounding", "schedule"],
        a: "We run classes seven days a week: Spinning, Yoga, Boot Camp, Body Pump, Strength & Balance, Mat Pilates, Barre, Body Shred, Cardio Drumming, Strength and Stretch, Zumba, Rebounding, Boxing and more.\n\nThey're included with membership and day visits, and you book them in the Mindbody app. Please bring clean gym shoes for the studio." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "weekend", "sunday", "saturday", "early", "late"],
        a: "We're open seven days: Monday to Friday 6:00am–7:30pm, Saturday 7:00am–3:00pm and Sunday 7:00am–1:00pm." },
      { topic: "Recovery: NormaTec & InBody", weight: 3, keys: ["normatec", "recovery", "compression", "inbody", "body scan", "body composition", "body fat"],
        a: "NormaTec compression recovery is $55 a session, $160 for four or $350 for ten, with a one-time intro session for $35. InBody body-composition scans are $35 each or $300 for ten.\n\nWant me to book you in? What's your name?",
        capture: true },
      { topic: "Sauna", weight: 3, keys: ["sauna", "steam", "locker", "shower"],
        a: "There are saunas in both the men's and women's locker rooms, for use any time, along with showers and lockers. Every membership includes them." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "weights", "dumbbell", "squat rack", "rogue", "hammer strength", "treadmill", "rower", "stairmaster", "machines"],
        a: "Cardio is Life Fitness (treadmills, ellipticals, bikes, StairMasters) plus Concept 2 rowers and SkiErg, an Assault Bike and a Technogym Skillmill. Strength includes Life Fitness and Cybex machines, Hammer Strength, Life Fitness and Rogue free weights, a squat rack, Smith machine, and TRX, kettlebells, battle ropes and more." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "pittsfield road"],
        a: "We're at 90 Pittsfield Road in Lenox, MA. Call us any time at 413-637-9893." }
    ]
  },

  bts: {
    sampleTopic: "Day visit",
    recentLeads: [["Rachel Kaplan", "Website chat · Day visit", "Visited"], ["Tom Brennan", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Lenox Fit! {asked}\n\nA day visit is $16.50 and includes our group classes. We're open Mon–Fri 6:00am–7:30pm, Sat 7am–3pm and Sun 7am–1pm. Just reply with a day that works and we'll have everything ready.\n\nSee you soon,\nLenox Fit\n413-637-9893"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“A day visit is $16.50, classes included. When can we expect you?”"],
      ["Day 7", "“$50 a month on our payment plan, no enrollment fee. Want us to get you set up?”"]
    ],
    report: [["44", "new enquiries"], ["21", "came in for a day visit"], ["9", "new members"], ["$450", "in new monthly dues"]],
    cta: {
      title: "Want this running at Lenox Fit?",
      text: "Right now your FAQ page answers general fitness questions but not the ones visitors ask most (rates, day visits, hours), and after 7:30pm the only way to reach you is a contact form that says you'll get back to them “as soon as possible.” Switchboard gives every visitor the right answer in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
