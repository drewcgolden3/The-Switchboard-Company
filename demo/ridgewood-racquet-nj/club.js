/* Ridgewood Racquet Club, 249 Ackerman Ave, Ridgewood NJ 07450.
   Family-owned indoor tennis club (since 1986), five climate-controlled courts.
   Facts come from ridgewoodracquet.com (WordPress/Beaver Builder): /, /about,
   /staff, /programs, /junior-programs, /pricing, /rules, /contact, and the
   Fall 2026 junior flyer PDF linked from /junior-programs (read as an image;
   it is a scan). Phone (201) 652-1991, info@ridgewoodracquet.com
   (Cathy Infante, Club Manager), jd@ridgewoodracquet.com (JD Bradley,
   Director of Tennis). Checked 2026-12-16.
   Registration dates, session start dates and holiday closures are left out on
   purpose (they go stale); the site's own pages carry them as PDFs.
   Pitch: junior schedule/registration only as PDF downloads, plus a holiday
   notice that still reads November 26th on every page.
   Logo on the site is a pale wordmark that disappears on white, so the demo
   uses a monogram. Photos are the club's own (home page and gallery). */
window.CLUB = {
  slug: "ridgewood-racquet-nj",
  name: "Ridgewood Racquet Club",
  shortName: "RRC",
  monogram: "RRC",
  logo: null,
  contactPerson: "JD and Cathy",
  contactPlural: true,
  website: "ridgewoodracquet.com",

  colors: {
    ink: "#14212c",
    "ink-2": "#425260",
    "ink-3": "#84909a",
    paper: "#f6f8f9",
    soft: "#e9eef1",
    line: "#d8e0e5",
    accent: "#2c5f8d",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["Junior schedule", "#schedule"], ["Programs", "#services"], ["Rates", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Ridgewood, NJ · Indoor tennis since 1986",
    title: "Where North Jersey comes to play.",
    sub: "Five climate-controlled indoor courts, year-round junior and adult programs, and a family-owned club that has been teaching Ridgewood to play for decades.",
    image: "img/hero.jpg",
    alt: "Indoor courts at Ridgewood Racquet Club with players training",
    position: "50% 45%",
    cta: "Ask about a junior spot",
    secondary: ["See the junior schedule", "#schedule"],
    meta: "249 Ackerman Ave, Ridgewood · (201) 652-1991"
  },

  offer: null,

  services: {
    eyebrow: "Programs",
    title: "A path for every player.",
    sub: "Junior programs from Pee Wee to high school varsity, adult clinics and organized play, and a full pro shop, all on five indoor courts.",
    items: [
      { title: "Pee Wee, ages 4–6", text: "Red-dot balls and modified courts make a fun first step. Beginners learn motor skills, hand-eye coordination and basic racquet control.", meta: "$575 for 16 weeks" },
      { title: "Junior Academy", text: "Beginner through advanced, under JD Bradley and his staff. Proper technique and stroke development, then point construction and match play. Green-dot balls and court modifications for 10 and under.", meta: "From $645 for 16 weeks" },
      { title: "Top Shots, high school", text: "Shot selection, strategy and consistency, with intense drilling, high school development and match play with pro analysis. Players must be approved by JD Bradley.", meta: "$1,125 for 16 weeks" },
      { title: "Adult tennis", text: "Instructional clinics, plus organized play: Early Risers, Round Robins, Men's Singles League, Working People's League and Sunday Round Robin.", meta: "Seven days a week" },
      { title: "Summer junior program", text: "A popular seasonal program on climate-controlled indoor courts, mixing skill instruction, physical drills and match play.", meta: "Ask for current details" },
      { title: "Pro shop and stringing", text: "Racquets, demo testing, equipment maintenance and customization, with all stringing done on the premises.", meta: "On site" }
    ],
    gallery: [
      ["img/hero.jpg", "Players on the indoor courts at Ridgewood Racquet Club"],
      ["img/juniors.jpg", "Young players with their racquets on court"],
      ["img/kids-net.jpg", "Two juniors at the net"],
      ["img/rally.jpg", "A junior lesson at the net"],
      ["img/teen.jpg", "A high school player holding two balls"]
    ]
  },

  schedule: {
    eyebrow: "Junior Academy",
    title: "The junior schedule, right here.",
    sub: "The weekly schedule from the club's Fall 2026 junior flyer. Start dates and open spots change by session, so ask the club what is open now.",
    dayNote: "Players are placed by age and ability. 6-year-olds need JD Bradley's approval, and Top Shots is by approval.",
    days: [
      { day: "Monday", classes: [["3:30–4:30pm", "Ages 6–8", "6-year-olds need approval"], ["4:30–6:00pm", "Ages 10–13", ""]] },
      { day: "Tuesday", classes: [["3:30–4:30pm", "Pee Wee, ages 4–6", ""], ["3:30–5:00pm", "Ages 7–11", ""], ["4:30–5:30pm", "Pee Wee, ages 4–6", ""], ["5:00–7:00pm", "Ages 12–17", ""]] },
      { day: "Wednesday", classes: [["3:30–5:00pm", "JD approved", ""], ["5:00–7:00pm", "JD approved", ""]] },
      { day: "Thursday", classes: [["3:30–4:30pm", "Pee Wee, ages 4–6", ""], ["3:30–4:30pm", "Ages 6–8", "6-year-olds need approval"], ["3:30–5:00pm", "Ages 7–10", ""], ["4:30–5:30pm", "Ages 6–8", "6-year-olds need approval"], ["5:00–6:30pm", "JD approved", ""], ["5:30–6:30pm", "Ages 6–8", "6-year-olds need approval"]] },
      { day: "Friday", classes: [["4:00–6:00pm", "Ages 11–17", ""]] },
      { day: "Saturday", classes: [["Noon–1:00pm", "Pee Wee, ages 4–6", ""], ["Noon–2:00pm", "All ages", ""], ["1:00–2:00pm", "Pee Wee, ages 4–6", ""], ["2:00–4:00pm", "Top Shots", "High school"], ["4:00–6:00pm", "Top Shots", "High school"]] },
      { day: "Sunday", classes: [["5:00–7:00pm", "Top Shots", "High school"]] }
    ]
  },

  about: {
    eyebrow: "The club",
    title: "Family owned and operated since 1986.",
    paragraphs: [
      "Built in the 1970s and run by the same family since 1986, Ridgewood Racquet Club has five championship, climate-controlled indoor courts, so the weather never cancels a lesson.",
      "Junior programs are led by Director of Tennis JD Bradley, a USPTR-certified pro who has taught at the club since 2004, with a staff of certified teaching professionals. Club manager Cathy Infante and the front desk handle court time and questions. The lobby has a full view of every court, so parents can watch."
    ],
    chips: ["Five indoor courts", "Certified pros", "Pee Wee to varsity", "Open seven days"],
    image: "img/adults.jpg",
    alt: "Adult players with their racquets at the club"
  },

  pricing: {
    eyebrow: "Rates",
    title: "Published rates for juniors, lessons and courts.",
    sub: "From the club's own pricing page and junior flyer.",
    groups: [
      { name: "Junior programs", note: "16-week session · $200 deposit reserves a spot · deposits are nonrefundable", rows: [["Pee Wee", "$575"], ["1 hour class", "$645"], ["1½ hour class", "$925"], ["2 hour class", "$1,170"], ["Top Shots", "$1,125"]] },
      { name: "Private lessons", note: "Certified pros", rows: [["Private lesson", "$130/hr, $65/half hr"], ["Semi-private", "$73 per player"], ["Three players", "$56 per player"], ["Group of four", "$42 per player"]] },
      { name: "Court rental", note: "Members, per court hour · non-members add $5", rows: [["Weekdays 9am–6pm", "$60"], ["Weekdays 6–9pm", "$75"], ["Weekends 9am–noon", "$70"], ["Weekends noon–close", "$60"]] }
    ],
    fine: "Top Shots is $1,000 when a player is also enrolled in an additional 2-hour program at $1,170. Lessons and court times must be cancelled 24 hours ahead. Call (201) 652-1991 to reserve a court."
  },

  amenities: {
    eyebrow: "At the club",
    title: "Everything for the game.",
    items: [
      "Five indoor courts", "Climate controlled", "Full-view lobby", "Pro shop", "Racquet demos", "On-site stringing",
      "Junior programs", "Pee Wee, ages 4+", "Summer program", "Adult clinics", "Leagues and round robins", "Open seven days"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Junior inquiries",
    title: "Tell us about your player.",
    sub: "Share your child's age and level and we'll point you to the right class and let you know what is open.",
    formTitle: "Ask about a junior spot",
    interests: ["Pee Wee (ages 4–6)", "Junior Academy", "Top Shots (high school)", "Summer program", "Private lesson", "Adult clinic or league", "Court rental"],
    submit: "Send"
  },

  contact: {
    address: "249 Ackerman Ave., Ridgewood, NJ 07450",
    phone: "(201) 652-1991",
    email: "info@ridgewoodracquet.com",
    hours: ["Mon–Thu 6:00am–10:30pm", "Fri 6:00am–10:00pm", "Sat 7:00am–10:00pm", "Sun 8:00am–10:00pm"]
  },

  chat: {
    tip: "Hi! Ask me about junior classes, rates, hours…",
    greeting: "Hi! I'm the Ridgewood Racquet Club assistant. Ask me about junior classes, Pee Wee, rates, court rental or hours.",
    suggestions: ["When are junior classes?", "What does Pee Wee cost?", "How do I register my child?", "What are your hours?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have JD or Cathy get back to you directly.",
    done: "Got it, {first}! I've passed this to JD and Cathy, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Junior classes", weight: 3, keys: ["junior", "juniors", "kids", "my child", "my son", "my daughter", "academy", "junior classes", "after school"],
        a: "Junior Academy runs Monday through Sunday afternoons and evenings for players from beginner through advanced, taught by Director of Tennis JD Bradley and his staff. Players are placed by age and ability, and there are Pee Wee classes for ages 4 to 6 and Top Shots for high schoolers.\n\nTell me your child's age and level and I'll have JD follow up. What's your name?",
        capture: true },
      { topic: "Pee Wee", weight: 3, keys: ["pee wee", "peewee", "pee-wee", "4 year old", "5 year old", "4 years", "5 years", "preschool", "youngest"],
        a: "Pee Wee is for ages 4 to 6, with red-dot balls and modified courts. It runs Tuesday 3:30 and 4:30pm, Thursday 3:30pm, and Saturday at noon and 1:00pm, and it's $575 for 16 weeks. 6-year-olds need approval from JD Bradley for the Academy classes.",
        follow: "How do I register my child?" },
      { topic: "Top Shots", weight: 3, keys: ["top shots", "high school", "varsity", "tournament", "teen"],
        a: "Top Shots is the high school group: shot selection, strategy, consistency, intense drilling and match play with pro analysis. It meets Saturday 2:00 to 4:00pm and 4:00 to 6:00pm, and Sunday 5:00 to 7:00pm. It's $1,125 for 16 weeks ($1,000 if the player is also in an additional 2-hour program at $1,170), and players must be approved by JD Bradley." },
      { topic: "Junior pricing", weight: 3, keys: ["junior price", "junior cost", "how much is", "class cost", "tuition", "16 week", "16 weeks", "how much does"],
        a: "Junior programs are priced per 16-week session:\n• Pee Wee: $575\n• 1 hour class: $645\n• 1½ hour class: $925\n• 2 hour class: $1,170\n• Top Shots: $1,125\n\nA $200 deposit reserves a spot, and deposits are nonrefundable." },
      { topic: "Registration", weight: 5, keys: ["register", "registration", "sign up", "sign my", "enroll", "enrol", "spot", "open spots", "waitlist", "wait list", "deposit"],
        a: "Registration is by email or phone, with a $200 deposit to reserve a spot. I'll have JD or Cathy confirm which classes have room for your player. What's your name?",
        capture: true },
      { topic: "Make-ups", weight: 2, keys: ["make up", "makeup", "make-up", "missed class", "miss a class", "cancel", "refund"],
        a: "Make-ups aren't guaranteed and depend on player level and availability. To go on the make-up list, email JD@ridgewoodracquet.com or call the club at least 24 hours ahead. Deposits and fees are nonrefundable." },
      { topic: "Private lessons", weight: 3, keys: ["private lesson", "private", "semi-private", "semi private", "lesson", "lessons", "one on one"],
        a: "Lessons with the club's pros are:\n• Private: $130/hr or $65/half hour\n• Semi-private: $73 per player\n• Three players: $56 per player\n• Group of four: $42 per player\n\nLessons must be cancelled at least 24 hours ahead. Want me to have someone set one up? What's your name?",
        capture: true },
      { topic: "Adult programs", weight: 3, keys: ["adult", "league", "round robin", "clinic", "drills", "early risers", "singles", "working people", "women", "ladies"],
        a: "Adults can join instructional clinics or organized play: Early Risers, Round Robins, Men's Singles League, Working People's League and Sunday Round Robin. Programs run seven days a week. Tell me what you're looking for and I'll have the club follow up. What's your name?",
        capture: true },
      { topic: "Court rental", weight: 3, keys: ["court rental", "rent a court", "reserve a court", "book a court", "court time", "court hour", "rent"],
        a: "Court rental for members, per court hour:\n• Weekdays: 8–9am $55, 9am–6pm $60, 6–9pm $75, 9–10pm $65, 10–11pm (Mon–Thu) $55\n• Weekends: 7–9am $60, 9am–noon $70, noon–close $60\n\nNon-members add $5 per court hour. Call (201) 652-1991 to reserve." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "when are you open"],
        a: "We're open seven days a week:\n• Mon–Thu: 6:00am–10:30pm\n• Fri: 6:00am–10:00pm\n• Sat: 7:00am–10:00pm\n• Sun: 8:00am–10:00pm" },
      { topic: "Pro shop", weight: 3, keys: ["pro shop", "string", "stringing", "racquet", "racket", "demo"],
        a: "The pro shop carries racquets, athletic gear and accessories, with demo testing, equipment maintenance and customization, and all stringing done on site." },
      { topic: "Summer program", weight: 3, keys: ["summer", "camp"],
        a: "The summer junior program runs on our climate-controlled indoor courts, with skill instruction, physical drills and match play. I'll have the club send current dates and details. What's your name?",
        capture: true },
      { topic: "Facility", keys: ["courts", "indoor", "how many", "climate", "lobby", "watch", "parents"],
        a: "We have five championship, climate-controlled indoor courts, so play is never rained out. The lobby has a full view of the court area, and children under 12 must be supervised by a parent or guardian while at the club." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "ackerman", "ridgewood"],
        a: "We're at 249 Ackerman Ave. in Ridgewood, NJ 07450. Call (201) 652-1991 or email info@ridgewoodracquet.com." }
    ]
  },

  bts: {
    sampleTopic: "Junior spot",
    recentLeads: [["Dana Whitfield", "Website form · Pee Wee", "Booked"], ["Marcus Bell", "Website chat · Junior Academy", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Ridgewood Racquet Club! {asked}\n\nJunior classes run afternoons and evenings all week, and Pee Wee is for ages 4 to 6. Reply with your player's age and level and we'll point you to the right class and let you know what is open.\n\nSee you on the courts,\nRidgewood Racquet Club\n(201) 652-1991"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's junior schedule.”"],
      ["Day 3", "“Not sure which class fits? Tell us your player's age and level and we'll match them.”"],
      ["Day 7", "“We'd love to see your player on court. Want us to hold a spot?”"]
    ],
    report: [["38", "new junior and adult enquiries"], ["17", "tried a class or lesson"], ["10", "new enrollments"], ["$6,450", "in new junior tuition (e.g. 10 one-hour classes at $645)"]],
    cta: {
      title: "Want this running at RRC?",
      text: "Right now, the Junior Programs page shows the schedule and flyer as PDF downloads (“Download [637.58 KB]”), and every page still carries “Holiday Closure Notice: Holiday Hours: Facility closed on November 26th.” Switchboard puts the program info on the page, answers every family in seconds, captures each inquiry, and follows up until they enroll.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
