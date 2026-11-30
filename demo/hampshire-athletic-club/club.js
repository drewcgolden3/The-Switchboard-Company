/* Hampshire Athletic Club (HAC), 90 Gatehouse Road, Amherst MA 01002.
   413 256-6446, info@hampshireac.com. Owners Perry & Judy Messer, General
   Manager Chris Sulda (hampshireac.com/hac-staff/). The Messers also own the
   Northampton Athletic Club (nohoac.com), which the rates page calls HAC's
   "sister facility"; the Gold membership covers both clubs.
   Facts come from hampshireac.com (home, rates, the-club, services, contact,
   hac-staff, personal-trainers, instructors), checked 2026-11-30. The site
   sits behind a Cloudflare check (520 to curl): read it in the browser pane
   and fetch pages in-page. The weekly schedule comes from the site's events
   calendar (wp-json/tribe/events/v1/events) for the week of Nov 30, 2026,
   minus pool lane closings; the third column is the room, not the coach.
   The logo PNG says "Since 2007". Photos are their own, from the home and
   The Club pages (the Messers' NAC site uses a different photo set).
   Not published: personal training prices, court-reservation pricing,
   swim lesson prices (Water Wonders Swim School runs those, 413 367-7946).
   Pitch angles: the home page says "student rates starting at $45", but the
   rates page only lists a 10% discount for students, seniors and military;
   the rates page says "Stop by the club for a tour!" with no way to book one,
   and the contact page is a general message form. No Google reviews used.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "hampshire-athletic-club",
  name: "Hampshire Athletic Club",
  shortName: "HAC",
  monogram: "HAC",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "Chris",
  website: "hampshireac.com",

  colors: {
    ink: "#1d1414",
    "ink-2": "#544545",
    "ink-3": "#8f8282",
    paper: "#faf8f4",
    soft: "#f3ecdc",
    line: "#e5ddcd",
    accent: "#821415",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em", headingCase: "none" },

  nav: [["The club", "#services"], ["Classes", "#schedule"], ["Rates", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Amherst, MA · Since 2007",
    title: "Pool, courts and classes, all in one membership.",
    sub: "A 25-yard pool kept at 81–82°, two indoor tennis courts with no hourly court fees, a full-size basketball court and 20+ group fitness classes a week. Memberships start at $57 a month.",
    image: "img/hero.jpg",
    alt: "The 25-yard pool at Hampshire Athletic Club, with HAC on the pool floor",
    position: "50% 60%",
    cta: "Book a tour",
    secondary: ["See rates", "#pricing"],
    meta: "90 Gatehouse Road, Amherst · 413 256-6446"
  },

  offer: {
    label: "Not a member yet?",
    title: "Try it for a day for $15.",
    sub: "A single day pass is $15, or $6 for kids 12 and under. Or come in for a tour and we'll show you around.",
    cta: "Plan my visit"
  },

  services: {
    eyebrow: "The club",
    title: "More than a gym.",
    sub: "Members enjoy things that cost extra at other health clubs: group fitness classes, the pool, sauna and hot tub, daily small towels and lockers, and two free orientation sessions with a staff trainer.",
    items: [
      { title: "Swimming pool", text: "Our 25-yard pool is kept at 81–82° year-round, with lap swimming, aqua aerobics, swim lessons and family swim. The hot tub stays at a toasty 103–104°.", meta: "Lap swim & aqua classes" },
      { title: "Indoor tennis", text: "Two indoor hard courts for year-round tennis, with no hourly court fees for members. Private and group lessons for all ages with our pro, Matt Leitl.", meta: "Ball machine available" },
      { title: "Weight training & cardio", text: "Two circuits of Nautilus 2ST and Cybex machines, free weights from Life Fitness, Hammer Strength, Cybex and Intek, plus dozens of cardio machines.", meta: "New Star Trac treadmills" },
      { title: "Group fitness", text: "Yoga, Pilates, cycle, TRX, step, Zumba, HIIT, boot camp and aqua aerobics across our aerobics studio, downstairs studio, court and pool.", meta: "All included with membership" }
    ],
    gallery: [
      ["img/weights.jpg", "A member bench pressing with a spotter in the weight room"],
      ["img/cardio.jpg", "Members running on the treadmills by the windows"],
      ["img/court.jpg", "The full-size basketball court, with the cardio deck above"],
      ["img/tennis.jpg", "A doubles match on one of the two indoor tennis courts"],
      ["img/class.jpg", "A group fitness class in the aerobics studio"]
    ]
  },

  schedule: {
    eyebrow: "Group fitness",
    title: "20+ classes a week.",
    sub: "Classes run in the aerobics studio, the downstairs studio, the basketball court and the pool. All group fitness classes are included with your membership.",
    dayNote: "All group fitness classes are included with your membership.",
    days: [
      { day: "Monday", classes: [["8:30am", "Aqua Aerobics", "Pool"], ["9:30am", "HIIT & Strength", "Court"], ["9:45am", "Chair Pilates", "Aerobics Studio"], ["5:30pm", "TRX", "Downstairs Studio"], ["6:30pm", "Full Court Basketball", "Court"], ["7:00pm", "Kripalu Yoga", "Aerobics Studio"]] },
      { day: "Tuesday", classes: [["8:00am", "Gentle Yoga", "Aerobics Studio"], ["8:30am", "Aqua Turbo", "Pool"], ["9:30am", "Functional Core", "Court"], ["10:45am", "Deep Core / Pelvic Floor", "Aerobics Studio"], ["12:00pm", "Chair Pilates", "Aerobics Studio"], ["5:30pm", "Full Body Blast", "Aerobics Studio"]] },
      { day: "Wednesday", classes: [["8:30am", "Aqua Aerobics", "Pool"], ["9:30am", "Full Body Fitness", "Court"], ["12:00pm", "Pilates Fusion", "Aerobics Studio"], ["5:15pm", "Rhythm Ride 45 Cycle", "Downstairs Studio"], ["6:00pm", "Zumba", "Aerobics Studio"], ["7:00pm", "Yin Yoga", "Aerobics Studio"]] },
      { day: "Thursday", classes: [["8:30am", "Pilates Fusion", "Aerobics Studio"], ["8:30am", "Aqua Turbo", "Pool"], ["9:30am", "Step", "Aerobics Studio"], ["5:30pm", "HIIT Circuit", "Aerobics Studio"]] },
      { day: "Friday", classes: [["8:00am", "Mobility & Strength Foundation", "Aerobics Studio"], ["8:30am", "Aqua Aerobics", "Pool"], ["9:30am", "Functional Fitness", "Court"]] },
      { day: "Saturday", classes: [["9:00am", "Boot Camp", "Aerobics Studio"], ["10:45am", "Cardio Dance", "Aerobics Studio"], ["12:00pm", "Vinyasa Yoga", "Aerobics Studio"]] },
      { day: "Sunday", classes: [["11:00am", "Jivamukti Yoga", "Aerobics Studio"]] }
    ]
  },

  about: {
    eyebrow: "Getting started",
    title: "Two free sessions with a trainer.",
    paragraphs: [
      "Our goal is safe, personalized health and wellness guidance, so every new member gets two free orientation sessions with a staff trainer: the resistance machines, the cardio equipment, free weights and basic program design.",
      "Looking for a refresher, something new, or have your goals changed? Our staff trainers are here to help."
    ],
    chips: ["2 free orientations", "Staff trainers", "Program design"],
    image: "img/trx.jpg",
    alt: "A trainer coaching a member through a TRX exercise"
  },

  pricing: {
    eyebrow: "Rates",
    title: "Memberships & passes.",
    sub: "Classes, the pool, sauna and hot tub, small towels and daily lockers are included. Pay monthly by EFT (credit card or bank draft) or up front.",
    groups: [
      { name: "Individual", note: "EFT or paid up front", rows: [["Monthly by EFT*", "$57/mo"], ["1 month", "$77"], ["3 months", "$187"], ["6 months", "$357"], ["12 months", "$527"]] },
      { name: "Family", note: "EFT* or 12 months", rows: [["First member", "$57/mo"], ["Each additional member", "$37/mo"], ["Youth add-on (12 & under)", "$19/mo"], ["12 months, first member", "$527"], ["12 months, each additional", "$337"], ["12 months, youth add-on", "$157"]] },
      { name: "Gold: HAC + Northampton AC", note: "Adds our sister club", rows: [["First member", "$67/mo"], ["Each additional member", "$47/mo"], ["Youth add-on", "$29/mo"], ["12 months, first member", "$627"], ["12 months, each additional", "$437"], ["12 months, youth add-on", "$257"]] },
      { name: "Passes & youth", note: "No membership needed", rows: [["Single day pass", "$15"], ["5-visit pass", "$60"], ["Single day youth pass (12 & under)", "$6"], ["Youth membership by EFT*", "$19/mo"], ["Youth, 12 months", "$157"]] }
    ],
    fine: "*One-time $25 processing fee to set up EFT memberships. 10% discounts for students, seniors and military. Youth memberships (12 and under) cover the pool during Family Swim and the basketball and tennis courts, with a parent or guardian. Many health insurers reimburse club memberships, and we'll provide the paperwork."
  },

  amenities: {
    eyebrow: "Facilities",
    title: "Everything under one roof.",
    items: [
      "25-yard pool, 81–82°", "Hot tub & dry sauna", "Two indoor tennis courts", "Full-size basketball court",
      "Nautilus 2ST & Cybex circuits", "Free weights & racks", "Star Trac & Life Fitness cardio", "Aerobics studio",
      "Downstairs cycle & TRX studio", "Renovated locker rooms", "Free small towels & day lockers", "Family Swim"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see the club.",
    sub: "Tell us what you're interested in and we'll set up a tour or answer your questions.",
    formTitle: "Book a tour",
    interests: ["A tour of the club", "Day pass", "Individual membership", "Family membership", "Gold (HAC + Northampton AC)", "Tennis", "Personal training"],
    submit: "Send"
  },

  contact: {
    address: "90 Gatehouse Road, Amherst, MA 01002",
    phone: "413 256-6446",
    email: "info@hampshireac.com",
    hours: ["Mon–Thu 5am–9pm", "Fri 5am–8pm", "Sat & Sun 7am–5pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about HAC: rates, the pool, tennis, classes…",
    greeting: "Hi! I'm the Hampshire Athletic Club assistant. Ask me about memberships, the pool, tennis, classes, hours, or booking a tour.",
    suggestions: ["How much is a membership?", "When is family swim?", "Do I pay to play tennis?", "Can I try it for a day?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Chris get back to you directly.",
    done: "Got it, {first}! I've passed this to Chris, and you'll have an email from us in a minute. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "member", "join", "how much", "price", "cost", "rates", "monthly", "per month", "eft"],
        a: "An individual membership is $57 a month by EFT (credit card or bank draft), plus a one-time $25 setup fee. You can also pay up front: $77 for 1 month, $187 for 3, $357 for 6 or $527 for 12.\n\nClasses, the pool, sauna and hot tub, small towels and daily lockers are all included, and new members get two free orientation sessions with a staff trainer.",
        follow: "Can I try it for a day?" },
      { topic: "Day pass", weight: 3, keys: ["day pass", "guest", "try it", "try out", "drop in", "visit pass", "punch", "one day", "single day"],
        a: "Yes! A single day pass is $15, a 5-visit pass is $60, and a youth day pass (12 and under) is $6. Want us to set up a tour while you're here?",
        follow: "Can I book a tour?" },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "see the club", "show me", "visit the club", "come by", "stop by"],
        a: "We'd love to show you around. I'll have Chris set up a time that works for you. What's your name?",
        capture: true },
      { topic: "Family membership", weight: 4, keys: ["family", "spouse", "partner", "wife", "husband", "couple", "household", "add on", "add my", "youth add"],
        a: "Family memberships are $57 a month for the first member, $37 for each additional member, and $19 for each youth add-on (12 and under). Paid yearly, that's $527, $337 and $157.\n\nKids 12 and under can use the pool during Family Swim and the basketball and tennis courts, with a parent or guardian." },
      { topic: "Gold membership", weight: 3, keys: ["northampton", " nac ", " gold ", "both clubs", "sister", "climbing", "steam room", "pickleball"],
        a: "Gold adds our sister club, the Northampton Athletic Club, with its rock climbing wall, sauna and steam rooms, a multiuse court for basketball and pickleball, and two floors of free weights and machines.\n\nIt's $67 a month for the first member, $47 for each additional and $29 per youth add-on, or $627 / $437 / $257 a year." },
      { topic: "Discounts", weight: 3, keys: ["student", "umass", "college", "senior", "military", "veteran", "discount", "insurance", "reimburse"],
        a: "Students, seniors and military get a 10% discount, and many health insurers reimburse club memberships. If yours does, we'll give you the paperwork.\n\nI'll have Chris confirm your exact rate. What's your name?",
        capture: true },
      { topic: "Pool", weight: 2, keys: ["pool", "swim", "lap", "aqua", "hot tub", "jacuzzi", "sauna", "water"],
        a: "Our 25-yard pool is kept at 81–82° year-round, with lap swimming, aqua aerobics and family swim. The hot tub is kept at 103–104°, and there's a dry sauna too. All included with membership." },
      { topic: "Family swim & lessons", weight: 5, keys: ["family swim", "kids", "child", "children", "youth", "swim lesson", "swimming lesson", "learn to swim", "lifeguard"],
        a: "Family Swim is Tuesday and Thursday 4:30–6pm and Saturday 1–2:30pm, with a lifeguard on duty. It's for children under 16 with a parent or guardian, and the hot tub is closed during Family Swim.\n\nSwim lessons are run by Water Wonders Swim School: call them directly at 413 367-7946." },
      { topic: "Tennis", weight: 3, keys: ["tennis", "court time", "court fee", "ball machine", "racquet", "leitl", "junior clinic"],
        a: "We have two indoor hard courts for year-round tennis, and members pay no hourly court fees. A modest increase in your monthly rate lets you reserve court time, which helps in the colder months. A ball machine is available, and our pro, Matt Leitl, teaches private and group lessons for all ages.\n\nWant me to have someone send you lesson or court-reservation details? What's your name?",
        capture: true },
      { topic: "Classes", weight: 1, keys: ["class", "schedule", "yoga", "pilates", "zumba", "spin", "cycle", "trx", "step", "boot camp", "hiit", "basketball", "pickup"],
        a: "We run 20+ group fitness classes a week, all included with membership: yoga, Pilates, cycle, TRX, step, Zumba, HIIT, boot camp and aqua aerobics. There's Full Court Basketball Monday at 6:30pm and pickup games most evenings.\n\nAsk me about any day, like \"what's on Wednesday?\"" },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "orientation", "one on one", "program", "coach", "get started"],
        a: "Every new member gets two free orientation sessions with a staff trainer, covering the resistance machines, cardio equipment, free weights and basic program design. For ongoing personal training, I'll have Chris connect you with one of our trainers. What's your name?",
        capture: true },
      { topic: "Hours & location", weight: 2, keys: ["hour", "open", "open on", "are you open", "close", "early", "weekend", "where", "address", "location", "direction", "gatehouse", "parking"],
        a: "We're open Monday–Thursday 5am–9pm, Friday 5am–8pm, and Saturday and Sunday 7am–5pm. You'll find us at 90 Gatehouse Road in Amherst. Questions? Call 413 256-6446." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Rachel Bennett", "Website chat · Family membership", "Toured"], ["Tom Kowalski", "Website form · Tennis", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Hampshire Athletic Club! {asked}\n\nThe best next step is a quick tour: see the pool, the tennis courts and the weight rooms, and we'll answer any questions. Memberships start at $57 a month, with classes, the pool and two free trainer orientations included.\n\nWe're open Mon–Thu 5am–9pm, Fri 5am–8pm, and weekends 7am–5pm.\n\nSee you soon,\nChris\nHampshire Athletic Club\n413 256-6446"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? A $15 day pass is the easiest way to try the club.”"],
      ["Day 3", "“The pool's kept at 81–82° all year. Here's this week's class schedule.”"],
      ["Day 7", "“Want us to save you a time for a tour this week? Just reply.”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured or used a day pass"], ["8", "new members"], ["$456+", "in new membership revenue (8 × $57)"]],
    cta: {
      title: "Want this running at HAC?",
      text: "Right now your home page says student rates start at $45, while your rates page lists a 10% student discount, and the rates page invites people to stop by for a tour with no way to book one online. Switchboard answers questions like that in seconds, day or night, books the tour, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
