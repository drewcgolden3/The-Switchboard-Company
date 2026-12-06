/* The Powerhouse Gym, 99 Webster Square Road, Berlin CT 06037. Single
   location. Independent: NOT part of the national Powerhouse Gym franchise
   (Facebook intro says "We are not part of the Franchise"; the home page
   says "one of the last non corporate gyms in Connecticut"; Berlin is not on
   powerhousegym.com/locations, which lists separate franchise clubs in
   Cromwell, Shelton, Bristol, Middlebury, Stratford and New Haven - don't mix
   them up). Owners sign as "Paul & Jack" (about-us); news posts are by Jack
   Banks. Phone 860.829.8888, berlinpowerhouse@yahoo.com.
   Facts come from powerhousect.com (home, about-us, services/*, classes/*,
   membership, contact-us, hours-directions), the ClubReady join page
   (clubready.com/getstarted/3257/221018: 12-month agreement, $39 annual fee,
   all classes + 1 PT session), the Facebook page (powerhousegymct) and the
   Google profile ("Powerhouse Super Gym", 4.7, 124 reviews, unclaimed),
   checked 2026-12-06. Weekly class pattern taken from the December 2026
   calendar at /classes/class-schedule/.
   Not published: guest pass price, PT prices, massage prices, spa details.
   Photos: hero is the thumbnail of the club's own YouTube video (channel
   BerlinpowerhouseCT, linked from the site); floor.jpg is a crop of another
   of their YouTube thumbnails; the rest are from the site's own photo
   gallery (uploaded 2010, small originals).
   Pitch angles: contact form promises "we will contact you as soon as
   possible"; the Google listing still shows "Claim this business".
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "powerhouse-gym-ct",
  name: "The Powerhouse Gym",
  shortName: "Powerhouse",
  monogram: "PH",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "Paul or Jack",
  website: "powerhousect.com",

  colors: {
    ink: "#161a24",
    "ink-2": "#474d5c",
    "ink-3": "#878d9a",
    paper: "#f6f7f9",
    soft: "#e8ecf3",
    line: "#d9dee8",
    accent: "#d8232f",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em", headingCase: "none" },

  nav: [["The gym", "#services"], ["Classes", "#schedule"], ["Membership", "#pricing"], ["Reviews", "#reviews"]],

  hero: {
    eyebrow: "Berlin, CT · Locally owned for over 30 years",
    title: "The fitness center for every body.",
    sub: "20,000 square feet of cardio, free weights and machines, group classes, personal training and a shake bar, right off Route 9 and the Berlin Turnpike. Memberships are $29.95 a month.",
    image: "img/hero.jpg",
    alt: "Out front of The Powerhouse Gym on Webster Square Road",
    position: "60% 40%",
    cta: "Plan your first visit",
    secondary: ["See membership", "#pricing"],
    meta: "99 Webster Square Road, Berlin · 860.829.8888"
  },

  offer: {
    label: "Try it first",
    title: "Try a guest pass before you join anywhere.",
    sub: "That's what Paul and Jack ask of everyone: come in, train, meet the staff, and compare The Powerhouse Gym to any club around.",
    cta: "Ask about a guest pass"
  },

  services: {
    eyebrow: "Inside The Powerhouse Gym",
    title: "Clean, open and well equipped.",
    sub: "High ceilings, superior air flow, a cleaning crew that never stops, and high-end equipment from Cybex, Life Fitness and Star Trac kept in perfect working order.",
    items: [
      { title: "Weights & machines", text: "An expansive toning and weight training floor for everyone from beginners to bodybuilders, power-lifters and fitness competitors.", meta: "Cybex · Life Fitness" },
      { title: "Cardio", text: "Huge cardiovascular areas equipped with Cardio Theater, alongside the weight floor.", meta: "Huge cardio areas" },
      { title: "Group fitness", text: "Spin, Total Body, FIT and Yoga in a private studio, with Total Body classes as early as 5:30am. Classes are included with membership.", meta: "Included" },
      { title: "Personal training", text: "Nationally certified trainers build personalized programs, teach proper technique and keep you motivated, whether you want to run a marathon or lose a few inches.", meta: "Free assessment" }
    ],
    gallery: [
      ["img/weights.jpg", "A member on the chest machine"],
      ["img/classes.jpg", "A group fitness class in the studio"],
      ["img/training.jpg", "A trainer working with a member"],
      ["img/floor.jpg", "The strength floor at The Powerhouse Gym"],
      ["img/cables.jpg", "A member on the cable machine"]
    ]
  },

  schedule: {
    eyebrow: "Class schedule",
    title: "Classes all week, from 5:30am.",
    sub: "Spin, Total Body, FIT and Yoga, included with membership. Bring a towel and water bottle. Classes can change around holidays, in summer and in severe winter weather, so check Facebook or call ahead.",
    dayNote: "Group classes are included with membership. Schedules can change around holidays, in summer and in severe winter weather.",
    days: [
      { day: "Monday", classes: [["8:30am", "FIT", "Pat"], ["5:30pm", "Spin", "Cathy"]] },
      { day: "Tuesday", classes: [["5:30am", "Total Body", "Michelle"], ["5:30pm", "Total Body", "Cathy"], ["7:00pm", "Yoga", "Betsy"]] },
      { day: "Wednesday", classes: [["8:30am", "FIT", "Pat"], ["5:30pm", "Spin", "Deb"]] },
      { day: "Thursday", classes: [["5:30am", "Total Body", "Michelle"], ["7:00pm", "Ashtanga Yoga", "Sean"]] },
      { day: "Friday", classes: [["8:30am", "FIT", "Emma"]] },
      { day: "Saturday", classes: [["8:00am", "Spin", "Michelle"], ["9:00am", "Total Body", "Cathy"]] },
      { day: "Sunday", classes: [["9:00am", "Spin", "Deb"], ["10:00am", "Yoga", "Betsy"]] }
    ]
  },

  about: {
    eyebrow: "Locally owned",
    title: "Talk directly to the owners.",
    paragraphs: [
      "The Powerhouse Gym is one of the last non-corporate gyms in Connecticut, locally owned and operated for over 30 years. About 3,000 members and guests know it as the cleanest gym around, and everyone from first-timers to bodybuilders, power-lifters and fitness competitors is welcome.",
      "No gimmicks to squeeze more money out of your wallet. If you have a question about your membership, you talk directly to Paul and Jack. They also host free picnics and events, where you don't need to be a member to be invited, plus the annual Powerhouse Thanksgiving 5K."
    ],
    chips: ["30+ years", "Non-corporate", "Owners on site"],
    image: "img/staff.jpg",
    alt: "Powerhouse Gym staff in club t-shirts"
  },

  pricing: {
    eyebrow: "Membership",
    title: "$29.95 a month. Classes included.",
    sub: "One simple membership, with group fitness classes and a free personal training session built in.",
    groups: [
      { name: "Membership", note: "12-month agreement", rows: [["Monthly dues", "$29.95/mo"], ["Annual fee", "$39"], ["Group fitness classes", "Included"], ["Personal training session", "1 free"]] },
      { name: "Tanning", note: "Appointments recommended", rows: [["Single session", "$10.00"], ["1 month unlimited", "$39.95"], ["Unlimited, 6-month minimum", "$29.95/mo"]] },
      { name: "Extras", note: "Ask at the front desk", rows: [["Guest pass", "Ask us"], ["Personal training", "Free assessment"], ["Massage", "By appointment"], ["Island Oasis protein shakes", "Shake bar"]] }
    ],
    fine: "Join online or at the front desk. Memberships can't be cancelled online: after the term, send a certified letter at least 30 days before your cancellation date."
  },

  amenities: {
    eyebrow: "At the club",
    title: "Everything under one roof.",
    items: [
      "20,000 sq ft", "Huge cardio areas", "Cardio Theater", "Free weights & machines",
      "Cybex, Life Fitness, Star Trac", "Private group fitness studio", "Certified personal trainers", "Massage by appointment",
      "Shake bar", "Tanning", "SilverSneakers & Renew Active", "Open from 4am weekdays"
    ]
  },

  quotes: {
    eyebrow: "Member testimonials",
    title: "What members say.",
    items: [
      ["I had a goal of losing 25 lbs. I have and am seeing awesome muscle tone that I never imagined I would ever have.", "Boot camp member"],
      ["Down over 20 lbs in the first 2 months and I can say this training really works!", "Boot camp member"],
      ["I have been training at Powerhouse 3 times a week for over 11 years. I'm in my 70's now and can still bend down and tie my shoes!", "Member"]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see the Powerhouse difference.",
    sub: "Tell us what you're interested in and we'll set up a tour or a guest pass.",
    formTitle: "Plan your first visit",
    interests: ["Guest pass", "Membership", "Free personal training assessment", "Group classes", "Tanning", "A tour of the gym"],
    submit: "Send"
  },

  contact: {
    address: "99 Webster Square Road, Berlin, CT 06037",
    phone: "860.829.8888",
    email: "berlinpowerhouse@yahoo.com",
    hours: ["Mon–Thu 4:00am–10:00pm", "Fri 4:00am–9:00pm", "Sat 6:30am–5:00pm · Sun 6:30am–2:00pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Powerhouse: membership, classes, hours…",
    greeting: "Hi! I'm The Powerhouse Gym assistant. Ask me about membership, classes, personal training, hours, or trying us out with a guest pass.",
    suggestions: ["How much is a membership?", "Can I try it before I join?", "What classes do you have?", "Do you have personal trainers?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Paul or Jack get back to you directly.",
    done: "Got it, {first}! I've passed this to Paul and Jack, and you'll have an email from us in a minute. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "dues"],
        a: "Membership is $29.95 a month on a 12-month agreement, with a $39 annual fee. Group fitness classes are included, and you get a free personal training session to get started.\n\nYou can join online or at the front desk. Want to try a guest pass first?",
        follow: "Can I try it before I join?" },
      { topic: "Guest pass", weight: 3, keys: ["guest pass", "guest", "day pass", "try it", "try before", "trial", "drop in", "drop-in", "visit", "one day"],
        a: "Absolutely. Paul and Jack ask everyone to try a guest pass before joining any other club. Tell me your name and I'll have them set one up for you.",
        capture: true },
      { topic: "Tour", weight: 2, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym"],
        a: "We'd love to show you around and introduce you to the owners. What's your name? I'll have Paul or Jack set up a time.",
        capture: true },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "training", "coach", "one on one", "1 on 1", "assessment", "session"],
        a: "Our nationally certified trainers build personalized workouts, teach proper technique and keep you motivated, whether you're training for a marathon or losing a few inches. Your first personal training assessment is free, and new members get a free session too.\n\nI'll have the team set up your free assessment. What's your name?",
        capture: true },
      { topic: "Classes", weight: 2, keys: ["class", "spin", "spinning", "yoga", "total body", "group fitness", "fit class", "studio"],
        a: "We run Spin, Total Body, FIT and Yoga all week, from 5:30am Total Body to 7pm Yoga, and they're included with membership. Ask me about any day, like \"what's on Saturday?\" Bring a towel, a water bottle and your own yoga mat." },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "what time", "early", "late", "weekend"],
        a: "We're open Monday–Thursday 4:00am–10:00pm, Friday 4:00am–9:00pm, Saturday 6:30am–5:00pm and Sunday 6:30am–2:00pm. Hours can change in the warmer months." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "weights", "free weight", "machine", "dumbbell", "barbell", "cardio", "treadmill", "bodybuild", "powerlift", "cybex", "squat", "rack", "bench"],
        a: "20,000 square feet: huge cardio areas with Cardio Theater, plus an expansive weight training floor with Cybex, Life Fitness and Star Trac equipment. Bodybuilders, power-lifters and fitness competitors train here alongside first-timers." },
      { topic: "Tanning", weight: 3, keys: ["tanning", "tan ", "tanning bed"],
        a: "Tanning is $10 a session, $39.95 for a month unlimited, or $29.95 a month unlimited with a 6-month minimum. Appointments are recommended." },
      { topic: "Massage & shakes", weight: 3, keys: ["massage", "shake", "smoothie", "protein shake"],
        a: "Massage appointments are available on request at the front desk or by phone. Our shake bar serves Island Oasis protein shakes with 23 grams of protein or more, made with 100% pure fruit." },
      { topic: "SilverSneakers", weight: 3, keys: ["silver sneakers", "silversneakers", "renew active", "insurance", "senior"],
        a: "SilverSneakers is offered here, and Renew Active by UnitedHealthcare is listed on our site too. I'll have Paul or Jack confirm your eligibility. What's your name?",
        capture: true },
      { topic: "Cancel", weight: 2, keys: ["cancel", "cancellation", "quit", "end my membership"],
        a: "Memberships can't be cancelled online. After your term, send a certified letter to the club at least 30 days before your cancellation date. Questions? Call Paul or Jack at 860.829.8888." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "berlin", "route 9", "turnpike"],
        a: "We're at 99 Webster Square Road in Berlin, right off Route 9 and the Berlin Turnpike. Call us at 860.829.8888." }
    ]
  },

  bts: {
    sampleTopic: "Guest pass",
    recentLeads: [["Nicole Ferraro", "Website chat · Guest pass", "Booked"], ["Brian Kowalski", "Website form · Personal training", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in The Powerhouse Gym! {asked}\n\nThe best way to see us is a guest pass: come in, train, and meet the staff. Membership is $29.95 a month with classes included. We're open from 4am on weekdays.\n\nSee you soon,\nPaul & Jack\nThe Powerhouse Gym\n860.829.8888"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Your guest pass is waiting.”"],
      ["Day 3", "“Here's this week's class schedule: Spin, Total Body, FIT and Yoga, all included.”"],
      ["Day 7", "“$29.95 a month, classes included, and a free training session. Want us to get you set up?”"]
    ],
    report: [["46", "new enquiries"], ["21", "came in on a guest pass"], ["11", "new members"], ["$329", "in new monthly dues"]],
    cta: {
      title: "Want this running at Powerhouse?",
      text: "Right now, the contact form on powerhousect.com tells people you'll contact them “as soon as possible,” and the personal training page says “Receive 1 Free Personal Training Assessment. Call For Details.” Switchboard answers every question in seconds, day or night, books the guest pass, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
