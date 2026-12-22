/* Manhattan Plaza Health Club (MPHC), 482 W 43rd St, New York NY 10036. One
   location. Facts from mphc.com (/, /pricelist, /pool, /pool-classes, /tennis,
   /sundeck, /spa, /weight-training, /cardio-mezzanine, /exercise-class-schedule,
   /small-group-training-programs, /personal-training, /rules, /contact),
   checked 2026-12-21. Photos and logo are the club's own. The December $0
   registration special is left out on purpose (ends 12/31/2026). Don't add
   claims that aren't in those sources. */
window.CLUB = {
  slug: "manhattan-plaza-health-club",
  name: "Manhattan Plaza Health Club",
  shortName: "MPHC",
  monogram: "MPHC",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the front desk",
  website: "mphc.com",

  colors: {
    ink: "#111111", "ink-2": "#3d3d3d", "ink-3": "#6e6e6e",
    paper: "#ffffff", soft: "#f2f2f0", line: "#d9d9d6",
    accent: "#fd7100", "accent-ink": "#111111"
  },
  fonts: {},

  nav: [["The club", "#services"], ["Hours", "#schedule"], ["Tennis & sundeck", "#about"], ["Membership", "#pricing"], ["Visit", "#book"]],

  hero: {
    eyebrow: "482 West 43rd Street, between 9th and 10th",
    title: "A 75-foot pool under a glass roof in Midtown.",
    sub: "The roof opens for fresh air and sun. Plus a training floor, a sunlit cardio mezzanine, group classes, steam, sauna and two whirlpools.",
    image: "img/hero.jpg",
    alt: "The lap pool at MPHC under its arched glass atrium roof",
    position: "50% 62%",
    cta: "Ask about joining",
    secondary: ["See membership", "#pricing"],
    meta: "Open weekdays 6am to 10pm · (646) 590-4411"
  },

  offer: {
    label: "Full membership",
    title: "$150 a month, full club access.",
    sub: "Pool, training floors, cardio mezzanine, group exercise classes, steam and sauna.",
    cta: "Ask about joining"
  },

  services: {
    eyebrow: "The club",
    title: "Swim, lift, take a class, sit in the steam.",
    sub: "",
    items: [
      { title: "Pool", text: "A 75-foot junior Olympic pool with a retractable glass atrium roof, lap lanes, open and family swim, an early morning swim team and water exercise classes." },
      { title: "Training floor", text: "Iron Grip dumbbells from 2.5 to 100 lb, Hammer Strength plate-loaded and selectorized machines, a squat rack, cables, kettlebells and a heavy bag." },
      { title: "Cardio mezzanine", text: "Technogym treadmills, bikes, ellipticals and steppers, Keiser spin bikes and Concept 2 rowers, on a mezzanine with daylight." },
      { title: "Group exercise", text: "Conditioning, strength and sculpt, Pilates, yoga and mind-body, dance and stretch." },
      { title: "Personal training", text: "Certified trainers for sport, power and strength, weight loss, flexibility and recovery. A complimentary fitness assessment can be requested." },
      { title: "Spa", text: "Steam room and sauna in each locker room, two whirlpools by the pool kept at different temperatures, and massage therapy." }
    ],
    gallery: [
      ["img/kettlebells.jpg", "Two athletes swinging kettlebells through falling water"],
      ["img/swim.jpg", "A swimmer lifting out of the pool"],
      ["img/spin.jpg", "A rider on an indoor bike in falling water"],
      ["img/tennis.jpg", "A tennis player mid forehand in a spray of water"],
      ["img/sundeck.jpg", "A stretch on a lounge chair in falling water"]
    ]
  },

  schedule: {
    eyebrow: "Hours",
    title: "Open seven days a week.",
    sub: "The pool and gym floors keep their own hours. Holiday hours differ.",
    dayNote: "These are opening hours. For class and swim times, the front desk is at (646) 590-4411.",
    days: [
      { day: "Monday to Friday", classes: [["6:00am to 10:00pm", "Club"], ["6:00am to 9:45pm", "Training floor"], ["6:00am to 9:45pm", "Cardio mezzanine"], ["7:00am to 9:30pm", "Pool"]] },
      { day: "Saturday", classes: [["7:00am to 9:00pm", "Club"], ["8:00am to 8:45pm", "Training floor"], ["8:00am to 8:45pm", "Cardio mezzanine"], ["8:00am to 8:30pm", "Pool"], ["11:00am to 1:00pm", "Open swim"]] },
      { day: "Sunday", classes: [["8:00am to 9:00pm", "Club"], ["8:00am to 8:45pm", "Training floor"], ["8:00am to 8:45pm", "Cardio mezzanine"], ["8:00am to 8:30pm", "Pool"]] }
    ]
  },

  about: {
    eyebrow: "Tennis and sundeck",
    title: "Courts on the roof next door. Lounge chairs by ours.",
    paragraphs: [
      "The sundeck is open from Memorial Day through Labor Day. Lie out, take a dip in the pool, or sit in the shade and order lunch from a neighborhood business.",
      "Next door, Manhattan Plaza Racquet Club has five indoor hard courts on a rooftop overlooking the Midtown skyline, with lessons for adults and juniors. Tennis takes a separate membership."
    ],
    chips: ["Sundeck: Memorial Day to Labor Day", "5 indoor tennis courts", "Separate tennis membership"],
    image: "img/boxing.jpg",
    alt: "A trainer holding the heavy bag for a member on the MPHC training floor"
  },

  pricing: {
    eyebrow: "Membership",
    title: "One membership, the whole club.",
    sub: "Month to month. Or come for a day first.",
    groups: [
      { name: "Full membership", note: "Month to month", rows: [["Monthly dues", "$150"], ["Processing fee", "$29"], ["Registration fee, normally", "$195"]] },
      { name: "Day pass", note: "For non-members", rows: [["Weekdays", "$50"], ["Weekends and holidays", "$60"], ["A member's adult guest", "$25 + tax"]] }
    ],
    fine: "Ask about current registration specials and the first-visit discounted pass (weekdays only). Towel plan sold separately. Some restrictions apply."
  },

  amenities: {
    eyebrow: "Small group training",
    title: "Smaller classes, coached closely.",
    sub: "Register at the front desk. Spots are limited.",
    items: ["SGT Boxing: Mondays 5:30pm. $20 members, $30 non-members, per class.", "SGT Glutes and Core: Fridays 5:15pm. $80 for members, 10 people at most."]
  },
  quotes: null,

  book: {
    eyebrow: "Visit",
    title: "Come see the pool.",
    sub: "Tell us what you're interested in and the front desk will get back to you.",
    formTitle: "Ask about joining",
    interests: ["Membership", "Day pass", "Pool and swimming", "Personal training", "Group classes", "Small group training", "Massage", "Corporate membership"],
    submit: "Send"
  },

  contact: {
    address: "482 W 43rd Street, New York, NY 10036",
    phone: "(646) 590-4411",
    email: "info@mphc.com",
    hours: ["Mon–Fri 6am–10pm", "Sat 7am–9pm", "Sun 8am–9pm"]
  },

  chat: {
    tip: "Questions about the pool or membership? Ask here.",
    greeting: "Hi, this is Manhattan Plaza Health Club. Ask me about the pool, membership, hours or classes.",
    suggestions: ["How much is membership?", "When is the pool open?", "Can I get a day pass?"],
    fallback: "I don't have that one. I'll pass it to the front desk.",
    done: "Thanks {first}, the front desk will be in touch by email.",
    faqs: [
      { topic: "Membership price", weight: 2, keys: ["membership", "price", "cost", "how much", "monthly", "dues", "join", "fee", "rates"],
        a: "Full membership is $150 a month, month to month, plus a $29 processing fee. The registration fee is normally $195, so ask about current specials. It covers the pool, training floors, cardio mezzanine, group exercise classes, steam and sauna." },
      { topic: "Day pass", weight: 3, keys: ["day pass", "guest pass", "guest", "drop in", "try the club", "one day", "visit"],
        a: "A day pass is normally $50 on weekdays and $60 on weekends and holidays. There is also a discounted pass for a first visit on a weekday. Members can bring adult guests for $25 plus tax." },
      { topic: "Pool", weight: 3, keys: ["pool", "swim", "lap"],
        a: "The pool is 75 feet, junior Olympic size, under a retractable glass roof.\n• Mon to Fri: 7:00am to 9:30pm\n• Sat and Sun: 8:00am to 8:30pm\n• Open swim: Sat 11:00am to 1:00pm" },
      { topic: "Swim team and lessons", weight: 4, keys: ["swim team", "swim lesson", "lesson", "swim club", "aquatic", "water aerobics", "water exercise"],
        a: "There is an early morning swim team for swimmers who can do four lengths, one on one technique sessions, and water exercise classes from moderate to deep water. Want the aquatics staff to follow up? What's your name?", capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing"],
        a: "Club hours:\n• Mon to Fri: 6:00am to 10:00pm\n• Saturday: 7:00am to 9:00pm\n• Sunday: 8:00am to 9:00pm\nHoliday hours differ." },
      { topic: "Classes", weight: 2, keys: ["class", "yoga", "pilates", "dance", "schedule"],
        a: "Group exercise covers conditioning, strength and sculpt, Pilates, yoga and mind-body, and dance and stretch, and is included with full membership. The current class calendar is at mphc.com." },
      { topic: "Small group training", weight: 4, keys: ["small group", "boxing", "glutes", "sgt"],
        a: "SGT Boxing is Mondays at 5:30pm ($20 members, $30 non-members per class). Glutes and Core is Fridays at 5:15pm ($80 for members, limit 10). Register at the front desk." },
      { topic: "Tennis", weight: 3, keys: ["tennis", "court", "racquet"],
        a: "Manhattan Plaza Racquet Club is next door with five indoor hard courts on a rooftop. It takes a separate membership." },
      { topic: "Steam, sauna and massage", weight: 3, keys: ["sauna", "steam", "whirlpool", "hot tub", "spa", "massage"],
        a: "Each locker room has a steam room and sauna, and there are two whirlpools by the pool. Massage is booked by phone at (646) 590-4411." },
      { topic: "Kids", weight: 3, keys: ["kids", "child", "children", "youth", "family"],
        a: "Members can bring up to three youth guests (ages 6 to 17) at $25 plus tax each, during set youth swim times. Under 6 enter free. The training floor, classes, steam and sauna are 18 and over." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "coach", "assessment"],
        a: "Certified trainers cover sport-specific work, strength, weight loss, flexibility and recovery, and you can request a complimentary fitness assessment. What's your name, so someone can set it up?", capture: true },
      { topic: "Towels", weight: 3, keys: ["towel"],
        a: "Towels are not included with membership. You add a towel plan." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "stop by", "come by", "see the club"],
        a: "Happy to set that up. What's your name?", capture: true }
    ]
  },

  bts: {
    sampleTopic: "Pool and swimming",
    recentLeads: [["Priya Raman", "Website chat · Membership", "Booked"], ["Owen Castellano", "Website form · Day pass", "Joined"]],
    reply: {
      subject: "Thanks for reaching out to MPHC, {first}",
      body: "Hi {first},\n\nThanks for your interest in Manhattan Plaza Health Club. {asked}\n\nWe're at 482 W 43rd Street, between 9th and 10th, open weekdays 6am to 10pm. Reply with a time that works and we'll show you around.\n\nSee you soon,\nManhattan Plaza Health Club\n(646) 590-4411"
    },
    followups: [
      ["Day 1", "“{first}, want to see the pool before you decide? Pick a time and we'll walk you through.”"],
      ["Day 3", "“A day pass is the easiest way to try the club. Want the details?”"],
      ["Day 7", "“Full membership is $150, month to month. Want help getting set up?”"]
    ],
    report: [["40", "new enquiries"], ["17", "came in for a visit"], ["7", "new members"], ["$1,050", "in new monthly dues (7 members at $150)"]],
    cta: {
      title: "Want this running at MPHC?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
