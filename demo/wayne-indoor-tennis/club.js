/* Wayne Indoor Tennis Club, 45 Nellis Drive, Wayne Township NJ 07470.
   Indoor (air-supported dome) tennis club, season late September to late April.
   Facts come from wayneindoortennisclub.com (Wix), checked 2026-12-16:
   /, /2024-2025-court-rates (the "2026-2027 Season Rates" flyer image),
   /bob-bynums-junior-tennis-programs and /bob-bynums-usta-team-tennis
   (Bynum Tennis flyer image, 973-477-3368, bynumtennis.com), /services-2
   (racquet stringing flyer), /pro-instructor-training, /gift-certificates,
   /self-rating. Club phone (973) 305-4782 during the season; Clifton business
   office (973) 916-1882. Most details live in flyer images, so this demo
   rebuilds them as text. Court availability is not published anywhere; the
   site says to call and ask for "COURT DAY/TIME AVAILABILITY". The shorter
   24-week season is mentioned but its rates are not published.
   Photos are panels cropped from the club's own 4-up court photo on the rates
   page, plus the stringing photo on /services-2. No logo file, so wordmark.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "wayne-indoor-tennis",
  name: "Wayne Indoor Tennis Club",
  shortName: "Wayne Indoor",
  monogram: "WITC",
  logo: null,
  contactPerson: "the club",
  website: "wayneindoortennisclub.com",

  colors: {
    ink: "#10244a",
    "ink-2": "#44516b",
    "ink-3": "#8590a5",
    paper: "#f6f8fc",
    soft: "#e9eef7",
    line: "#d8e0ee",
    accent: "#2c68c9",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["Court times", "#schedule"], ["Lessons & programs", "#services"], ["Rates", "#pricing"], ["Request a court", "#book"]],

  hero: {
    eyebrow: "Wayne, NJ · Indoor season, late September to late April",
    title: "Find your indoor court time.",
    sub: "Every time block, rate, lesson and program laid out in one place, with a quick way to ask what's open for the 2026-2027 season.",
    image: "img/hero.jpg",
    alt: "Players on the courts under the dome at Wayne Indoor Tennis Club",
    position: "50% 62%",
    cta: "Request court time",
    secondary: ["See court times", "#schedule"],
    meta: "45 Nellis Drive, Wayne Township · (973) 305-4782 in season"
  },

  offer: {
    label: "2026-2027 season",
    title: "Now taking reservations.",
    sub: "Reserve a court by the 28-week season, or ask about the shorter 24-week season. Open court time is by phone: ask about court day and time availability.",
    cta: "Ask about a time"
  },

  services: {
    eyebrow: "Lessons & programs",
    title: "Everything on court, at a glance.",
    sub: "Court rental, lessons, junior and adult programs, team tennis and more, each with the details the club publishes.",
    items: [
      { title: "Seasonal court time", text: "Reserve a court time by contract for the 28-week season, or the shorter 24-week season. Make-ups are scheduled during the season.", meta: "From $1,440 / 28 weeks" },
      { title: "Group & private lessons", text: "Tennis group and private lessons are offered in the fall, winter and spring.", meta: "Ask the club for details" },
      { title: "Junior programs", text: "Bob Bynum's programs: F.L.I.P. Tennis (ages 8-16), High School, Junior Academy, Junior Team Tennis and Seasonal Camps.", meta: "bynumtennis.com · 973-477-3368" },
      { title: "Adult programs", text: "Adult F.L.I.P. and Senior F.L.I.P. for new or beginner players, Adult Academy, Adult Drill Sessions, Men's Tennis and Adult Special Events.", meta: "bynumtennis.com · 973-477-3368" },
      { title: "USTA team tennis", text: "Bob Bynum's USTA Team Tennis, listed on the club's site.", meta: "973-477-3368" },
      { title: "Pro instructor training", text: "The Tennis Dynamics Instructors Academy: a 2-day course on Saturday and Sunday, 9am-12pm and 1pm-4:30pm, in its 33rd year.", meta: "$395 · students $295" },
      { title: "Racquet stringing", text: "Stringing from Anna & Luke, with over 10 years of experience and a guaranteed 3-day return. Rush orders possible.", meta: "$20 with your string" },
      { title: "Gift certificates", text: "Give the gift of court time. Certificates are available through the club.", meta: "Call (973) 305-4782" }
    ],
    gallery: [
      ["img/hero.jpg", "Players on the courts under the dome"],
      ["img/court-2.jpg", "A coach and players warming up with a ball cart"],
      ["img/court-3.jpg", "A coach on the court, with the blue dome walls behind"],
      ["img/court-4.jpg", "Players during a session on the indoor courts"],
      ["img/stringing.jpg", "Racquet and ball, from the club's stringing page"]
    ]
  },

  schedule: {
    eyebrow: "Court time blocks",
    title: "See every block and its rate.",
    sub: "The 2026-2027 member hourly rates for each time block. Which courts are open in a block depends on the season's bookings, so ask and the club will tell you.",
    dayNote: "These are member hourly rates. Non-member and Gold member rates are in the rates table. For open court days and times, call (973) 305-4782.",
    days: [
      { day: "Monday", classes: [["8:30am-5pm", "$56 / hr", "member"], ["5pm-10pm", "$64 / hr", "member"]] },
      { day: "Tuesday", classes: [["8:30am-5pm", "$56 / hr", "member"], ["5pm-10pm", "$64 / hr", "member"]] },
      { day: "Wednesday", classes: [["8:30am-5pm", "$56 / hr", "member"], ["5pm-10pm", "$64 / hr", "member"]] },
      { day: "Thursday", classes: [["8:30am-5pm", "$56 / hr", "member"], ["5pm-10pm", "$64 / hr", "member"]] },
      { day: "Friday", classes: [["8:30am-5pm", "$56 / hr", "member"], ["5pm-10pm", "$60 / hr", "member"]] },
      { day: "Saturday", classes: [["8am-9am", "$56 / hr", "member"], ["9am-1pm", "$64 / hr", "member"], ["1pm-5pm", "$60 / hr", "member"], ["5pm-closing", "$56 / hr", "member"]] },
      { day: "Sunday", classes: [["8am-9am", "$56 / hr", "member"], ["9am-1pm", "$64 / hr", "member"], ["1pm-5pm", "$60 / hr", "member"], ["5pm-closing", "$56 / hr", "member"]] }
    ]
  },

  about: {
    eyebrow: "The club",
    title: "Indoor tennis, late September to late April.",
    paragraphs: [
      "Wayne Indoor Tennis Club is at 45 Nellis Drive in Wayne Township, NJ. The indoor season runs from late September to late April, and the 2026-2027 28-week season begins Monday, September 28, 2026 and ends Thursday, April 22, 2027.",
      "Dec 24 through Jan 1 is not part of the 28-week season, but court rentals are available if you want to play over the holidays. Thanksgiving is not included either, and make-ups must be scheduled during the season."
    ],
    chips: ["28-week season", "24-week option", "Group & private lessons", "Gift certificates"],
    image: "img/court-3.jpg",
    alt: "A coach on the court at Wayne Indoor Tennis Club"
  },

  pricing: {
    eyebrow: "2026-2027 season rates",
    title: "Season prices and hourly rates.",
    sub: "Rebuilt from the club's rates flyer. Member, non-member and Gold member hourly rates are all here.",
    groups: [
      { name: "28-week season contract", note: "Monday, September 28, 2026 to Thursday, April 22, 2027", rows: [["Mon-Fri 8:30am-5pm", "$1,440"], ["Fri 5pm-10pm", "$1,630"], ["Mon-Thu 5pm-10pm", "$1,720"], ["Sat, Sun & holidays 8am-9am", "$1,440"], ["Sat, Sun & holidays 9am-1pm", "$1,720"], ["Sat, Sun & holidays 1pm-5pm", "$1,630"], ["Sat, Sun & holidays 5pm-closing", "$1,440"]] },
      { name: "Weekday hourly rates", note: "Member / non-member / Gold member", rows: [["Mon-Fri 8:30am-5pm", "$56 / $60 / $52"], ["Fri 5pm-10pm", "$60 / $67 / $57"], ["Mon-Thu 5pm-10pm", "$64 / $70 / $60"]] },
      { name: "Weekend & holiday hourly rates", note: "Member / non-member / Gold member", rows: [["8am-9am", "$56 / $60 / $52"], ["9am-1pm", "$64 / $70 / $60"], ["1pm-5pm", "$60 / $67 / $57"], ["5pm-closing", "$56 / $62 / $52"]] },
      { name: "Nite-Owls", note: "20 weeks", rows: [["Tue/Thu 9-11pm & Sun 6-8pm (11/05 to 4/1/27)", "$630 per person (group)"], ["Same times, single", "$670"], ["Wed 9-11pm & Sat 4-6pm (11/4 to 3/27/27)", "$520"]] },
      { name: "Court deposit", note: "Sent with your application", rows: [["Deposit per court hour", "$300"], ["Half the balance due", "June 30"], ["Remaining balance due", "First play date"]] },
      { name: "Extras", note: "Stringing and training", rows: [["Stringing, your string", "$20"], ["Stringing, Hyper G / Solinco special", "$35"], ["Stringing, other nylon and poly", "$40"], ["Pro instructor course", "$395 (students $295)"]] }
    ],
    fine: "Gut and premium hybrid strings cost extra. Court rentals are available over the Dec 24 to Jan 1 break, and make-ups lost to closures should be scheduled before the next playing season. In bad weather, call the club to check whether it's open."
  },

  amenities: {
    eyebrow: "At the club",
    title: "What's on offer.",
    items: [
      "Indoor courts", "28-week season", "24-week season", "Open court time by phone", "Group lessons", "Private lessons",
      "Junior programs", "Adult programs", "USTA team tennis", "Nite-Owls late slots", "Racquet stringing", "Gift certificates"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Request court time",
    title: "Tell us when you'd like to play.",
    sub: "Pick what you're interested in and the club will come back with what's available, so you aren't hunting through flyers.",
    formTitle: "Request court time",
    interests: ["Seasonal court time (28 weeks)", "Shorter 24-week season", "Open court time", "Nite-Owls", "Private lessons", "Group lessons", "Junior programs", "Adult programs", "USTA team tennis", "Gift certificate"],
    submit: "Send"
  },

  contact: {
    address: "45 Nellis Drive, Wayne Township, NJ 07470",
    phone: "(973) 305-4782 (club, during the season) · (973) 916-1882 (Clifton business office)",
    email: null,
    hours: ["Indoor season: late September to late April"]
  },

  chat: {
    tip: "Hi! Ask me about court times, rates, lessons or programs…",
    greeting: "Hi! I'm the Wayne Indoor Tennis Club assistant. Ask me about court times, rates, lessons, junior and adult programs, or how to reserve.",
    suggestions: ["How do I reserve a court?", "What are the rates?", "What lessons do you offer?", "What's Nite-Owls?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the club get back to you directly.",
    done: "Got it, {first}! I've passed this to the club, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Reserving court time", weight: 2, keys: ["reserve", "reservation", "book a court", "rent a court", "court rental", "reserve a court", "contract"],
        a: "You can reserve court time by contract for the 28-week season (Monday, Sept 28, 2026 to Thursday, April 22, 2027) or the shorter 24-week season. A $300 deposit per court hour comes with your application.\n\nYou can also reserve open court time by phone. Want me to have the club reach out? What's your name?",
        capture: true },
      { topic: "Court availability", weight: 3, keys: ["availability", "available", "what's open", "open court", "open time", "any courts", "what times", "which times", "open slots"],
        a: "The club doesn't publish live availability. For open court days and times, call (973) 305-4782 during the season or the Clifton office at (973) 916-1882.\n\nI can also pass your preferred day and time to the club. What's your name?",
        capture: true },
      { topic: "Rates", weight: 2, keys: ["rates", "price", "cost", "how much", "hourly", "per hour", "member rate", "non-member", "non member", "gold member", "gold"],
        a: "2026-2027 hourly rates are member / non-member / Gold:\n• Mon-Fri 8:30am-5pm: $56 / $60 / $52\n• Fri 5-10pm: $60 / $67 / $57\n• Mon-Thu 5-10pm: $64 / $70 / $60\n• Sat, Sun & holidays: 8-9am $56, 9am-1pm $64, 1-5pm $60, 5pm-closing $56 (member)\n\nSeason contract prices start at $1,440 for 28 weeks.",
        follow: "What's the deposit?" },
      { topic: "Season contract price", weight: 3, keys: ["season price", "28 week", "28-week", "contract price", "season cost", "1,440", "1440"],
        a: "28-week season contract prices:\n• Mon-Fri 8:30am-5pm: $1,440\n• Fri 5-10pm: $1,630\n• Mon-Thu 5-10pm: $1,720\n• Sat, Sun & holidays: 8-9am $1,440, 9am-1pm $1,720, 1-5pm $1,630, 5pm-closing $1,440" },
      { topic: "24-week season", weight: 3, keys: ["24 week", "24-week", "shorter season", "short season"],
        a: "The club offers a shorter 24-week season as an alternative to the 28-week contract. Its rates aren't published, so I'll have the club send them. What's your name?",
        capture: true },
      { topic: "Deposit and payment", weight: 3, keys: ["deposit", "payment", "balance", "due", "when do i pay", "june 30"],
        a: "A deposit of $300 per court hour must accompany your application. One half of the balance is due June 30, and the remaining balance is due on your first play date." },
      { topic: "Season dates & holidays", weight: 3, keys: ["season dates", "when does", "start", "end of season", "holiday", "thanksgiving", "christmas", "make-up", "make up", "makeup", "snow", "weather", "closed"],
        a: "The 28-week season runs Monday, September 28, 2026 to Thursday, April 22, 2027. Dec 24 to Jan 1 and Thanksgiving aren't part of it, though court rentals are available over the holiday break.\n\nMake-ups must be scheduled during the season, and make-ups after closures should be scheduled before the next playing season or they are lost. In bad weather, call the club to check whether it's open." },
      { topic: "Nite-Owls", weight: 3, keys: ["nite owl", "nite-owl", "night owl", "late night", "late slot", "9pm", "9-11"],
        a: "Nite-Owls is a 20-week option:\n• Tue/Thu 9-11pm & Sun 6-8pm (11/05 to 4/1/27): $630 per person in a group, $670 single\n• Wed 9-11pm & Sat 4-6pm (11/4 to 3/27/27): $520" },
      { topic: "Weekday times", weight: 2, keys: ["weekday", "weekdays", "weekend", "weekends", "morning", "evening", "daytime"],
        a: "Time blocks:\n• Mon-Fri 8:30am-5pm\n• Mon-Thu 5-10pm, and Fri 5-10pm\n• Sat, Sun & holidays: 8-9am, 9am-1pm, 1-5pm, and 5pm to closing\n\nCheck the Court time blocks section above for each block's rate." },
      { topic: "Lessons", weight: 3, keys: ["lesson", "lessons", "private lesson", "group lesson", "coach", "instruction", "learn", "teach"],
        a: "The club offers tennis group and private lessons in the fall, winter and spring. Bob Bynum's programs also include Private Lessons (individual or group). I'll have the club follow up with details. What's your name?",
        capture: true },
      { topic: "Junior programs", weight: 3, keys: ["junior", "kids", "child", "my son", "my daughter", "youth", "camp", "high school", "f.l.i.p", "flip", "ages 8"],
        a: "Bob Bynum's junior programs: F.L.I.P. Tennis (a recreational program for ages 8-16), High School, Junior Academy, Junior Team Tennis, and Seasonal Camps. Details are at bynumtennis.com or 973-477-3368.\n\nWant the club to reach out too? What's your name?",
        capture: true },
      { topic: "Adult programs", weight: 3, keys: ["adult", "beginner", "senior", "men's", "mens", "drill", "academy", "special event"],
        a: "Adult programs through Bob Bynum: Adult F.L.I.P. and Senior F.L.I.P. (for new or beginner players), Adult Academy, Adult Drill Sessions, Men's Tennis (for ranked or 3.5+ players, singles or doubles) and Adult Special Events. See bynumtennis.com or call 973-477-3368." },
      { topic: "USTA team tennis", weight: 3, keys: ["usta", "team tennis", "league", "ntrp", "self rating", "self-rating", "my level"],
        a: "The club's site lists Bob Bynum's USTA Team Tennis (973-477-3368). It also has a self-rating page with the NTRP player rating scale, from 1.0 (just starting) to 5.0, to help you find your level." },
      { topic: "Pro instructor training", weight: 3, keys: ["instructor", "teaching pro", "certification", "tennis dynamics", "become a pro"],
        a: "The Tennis Dynamics Instructors Academy is a 2-day course (Saturday and Sunday, 9am-12pm and 1pm-4:30pm). Tuition is $395, or $295 for students. Questions: call 973-916-1882." },
      { topic: "Stringing", weight: 3, keys: ["string", "stringing", "restring", "racquet", "racket"],
        a: "Stringing is $20 with your own string, $35 for the Hyper G and Solinco special, and $40 for other nylon and poly strings. Gut and premium hybrids cost extra. There's a guaranteed 3-day return, and rush orders are possible." },
      { topic: "Gift certificates", weight: 3, keys: ["gift", "certificate", "present", "holiday gift"],
        a: "Gift certificates are available. Call the club at (973) 305-4782 to arrange one." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "nellis", "wayne", "parking", "clifton", "phone", "call"],
        a: "We're at 45 Nellis Drive, Wayne Township, NJ 07470. The club phone is (973) 305-4782 during the season, and the Clifton business office is (973) 916-1882. The club's site has directions from Clifton, Kinnelon, Mountain Lakes, Rutherford, Tenafly and Wyckoff." }
    ]
  },

  bts: {
    sampleTopic: "Court availability",
    recentLeads: [["Karen Whitfield", "Website chat · Seasonal court time", "Booked"], ["Dan Ostrowski", "Website form · Junior programs", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Wayne Indoor Tennis Club! {asked}\n\nThe 2026-2027 indoor season is now taking reservations, with a 28-week and a shorter 24-week option. Reply with the days and times you'd like and we'll tell you what's available.\n\nSee you on court,\nWayne Indoor Tennis Club\n(973) 305-4782"
    },
    followups: [
      ["Day 1", "“Still looking for a time, {first}? Here are the time blocks and rates.”"],
      ["Day 3", "“Want help picking a lesson or program? Tell us your level and we'll point you to one.”"],
      ["Day 7", "“We'd love to get you on court this season. Want us to hold a time?”"]
    ],
    report: [["32", "new enquiries"], ["14", "asked for a specific day and time"], ["8", "reserved court time"], ["$11,520", "in new season contracts (8 × $1,440, Mon-Fri daytime)"]],
    cta: {
      title: "Want this running at Wayne Indoor?",
      text: "Right now the home page says to call and request information about “COURT DAY/TIME AVAILABILITY”, and mentions “tennis group and private tennis lessons and” followed by a blank before “in the Fall,Winter and Spring”. The rates, programs and stringing all sit in flyer images. Switchboard turns each of those questions into an answered, captured lead, day or night.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
