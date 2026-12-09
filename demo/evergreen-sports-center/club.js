/* Evergreen Sports Center, 2572 US-302, Lisbon, NH 03585 (between Lisbon and
   Littleton). Phone 603-838-6511. Facts come from evergreensportscenter.com:
   /, /about, /contact, /locations/lisbon, /programs/{gym,crossfit,pool,tennis,
   pickleball,tanning,golf-simulator,hyrox,massage,physical-aquatic-therapy,
   drop-in}, checked 2026-12-09. Memberships are sold through PushPress
   (evergreensportscenter.pushpress.com); membership prices are not published
   on the program pages. No general club email is published; mariah@ and matt@
   appear only as program contacts (pickleball, golf). No owner named.
   Photos and logo are from the club's own site. Don't add claims that aren't
   in those sources. */
window.CLUB = {
  slug: "evergreen-sports-center",
  name: "Evergreen Sports Center",
  shortName: "Evergreen",
  monogram: "ESC",
  logo: "img/logo.png",
  contactPerson: "the front desk",
  website: "evergreensportscenter.com",

  colors: {
    ink: "#262826",
    "ink-2": "#4b4f4b",
    "ink-3": "#8a8e8a",
    paper: "#f8f8f5",
    soft: "#eef0ea",
    line: "#dfe2d9",
    accent: "#5f8f3c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 800, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["Programs", "#services"], ["Pricing", "#pricing"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Lisbon, NH · Pool · Courts · Gym",
    title: "Become a better you.",
    sub: "A 25-meter lap pool, pickleball and tennis, a 24-hour gym, CrossFit, Hyrox and a golf simulator, all in one place between Lisbon and Littleton.",
    image: "img/hero.jpg",
    alt: "The 25-meter lap pool at Evergreen Sports Center",
    position: "50% 55%",
    cta: "Start your free trial",
    secondary: ["See programs", "#services"],
    meta: "2572 US-302, Lisbon · 603-838-6511"
  },

  offer: {
    label: "Try it first",
    title: "Start with a free trial.",
    sub: "Tell us your goals and our team will be in touch. Visiting the area? Drop-ins are welcome across all programs and classes.",
    cta: "Start your free trial"
  },

  services: {
    eyebrow: "Evergreen Sports Center",
    title: "Everything you need. All in one place.",
    sub: "Everyone is welcome, every program is built to work hard and have fun, and there's a community that shows up for each other.",
    items: [
      { title: "24-hour gym", text: "Full access to strength training and cardio equipment, on your schedule.", meta: "24-hour access" },
      { title: "Pool", text: "A 25-meter lap pool and a therapy pool for lap swimming, water workouts and low-impact conditioning.", meta: "Day passes $10 / $18" },
      { title: "Pickleball & tennis", text: "Pickleball for every level, with drop-in groups by skill, plus tennis with court rentals and punch cards.", meta: "Call the front desk" },
      { title: "Mt. Washington CrossFit", text: "Coach-led, scalable CrossFit classes as a PRVN affiliate: warm up, strength or skill, workout of the day, cool down.", meta: "All levels" },
      { title: "Hyrox training", text: "Running intervals, functional strength and conditioning stations to prepare for HYROX-style events.", meta: "Coached" },
      { title: "Golf simulator", text: "Year-round indoor golf. Bring your clubs; balls and tees are provided.", meta: "From $40/hr" },
      { title: "Tanning & massage", text: "Tanning sessions during staffed hours, and bodywork by Alec, a massage therapist with 15+ years of experience.", meta: "Book online" },
      { title: "Physical & aquatic therapy", text: "Offered with the staff of Cottage Hospital: one-on-one physical therapy in the fitness center and aquatic therapy in the small pool.", meta: "With Cottage Hospital" }
    ],
    gallery: [
      ["img/gym.jpg", "Power racks and weight plates in the gym"],
      ["img/pickleball.jpg", "Pickleball in the indoor court"],
      ["img/crossfit.jpg", "A rowing workout in the CrossFit space"],
      ["img/golf.jpg", "The golf simulator room"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "About Evergreen",
    title: "Our mission is to help you succeed.",
    paragraphs: [
      "You walk in, put in some effort, and walk out feeling better than when you came in. Stronger, clearer, more confident. It isn't about perfect workouts. It's about showing up and being around people doing the same.",
      "Evergreen is more than a fitness center. It's a place where people of all ages and abilities train, play, recharge and connect, conveniently located between Lisbon and Littleton right off Route 302."
    ],
    chips: ["All ages and abilities", "Pool, courts and gym", "Coached programs"],
    image: "img/pickleball.jpg",
    alt: "Members playing pickleball at Evergreen"
  },

  pricing: {
    eyebrow: "Prices we can share",
    title: "Day passes, golf and tanning.",
    sub: "Membership options are set up through the club's online sign-up. Ask us and we'll point you to the right one.",
    groups: [
      { name: "Pool day pass", note: "Check the small pool schedule before you visit", rows: [["Ages 12 & under", "$10"], ["Ages 13 & older", "$18"]] },
      { name: "Golf simulator", note: "Gym, pool or pickleball members 10% off · Elite members 25% off", rows: [["Weekdays", "$40/hr"], ["Weekends", "$50/hr"], ["Birdie, 5 hours", "$180 wkdy / $225 wknd"], ["Eagle, 10 hours", "$320 wkdy / $400 wknd"], ["Albatross, 20 hours", "$560 wkdy / $700 wknd"]] },
      { name: "Tanning", note: "Gym/club members 25% off · Pickleball/Elite members 50% off", rows: [["Autopay", "$79/mo"], ["Single month", "$89"], ["10x punch card", "$120"], ["Single visit", "$15"]] }
    ],
    fine: "The pool is a membership tier stacked on top of a gym membership. Day passes, week passes and punch cards can also be bought at the front desk."
  },

  amenities: {
    eyebrow: "At Evergreen",
    title: "Under one roof.",
    items: [
      "24-hour gym", "25-meter lap pool", "Therapy pool", "Pickleball", "Tennis", "CrossFit",
      "Hyrox", "Golf simulator", "Tanning", "Massage", "Physical & aquatic therapy", "Drop-ins welcome"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get back to you.",
    formTitle: "Start your free trial",
    interests: ["Free trial", "24-hour gym", "Pool", "Pickleball", "Tennis", "CrossFit", "Hyrox", "Golf simulator", "Massage", "Drop-in"],
    submit: "Send"
  },

  contact: {
    address: "2572 US-302, Lisbon, NH 03585",
    phone: "603-838-6511",
    hours: ["Desk: Mon–Fri 8:30am–7pm, Sat & Sun 8:30am–12pm", "Pool: Mon–Fri 5:30am–6:30pm, Sat 7–11:30am, Sun 8:30–11:30am"]
  },

  chat: {
    tip: "Hi! Ask me anything about Evergreen: pool, pickleball, golf, hours…",
    greeting: "Hi! I'm the Evergreen Sports Center assistant. Ask me about the pool, pickleball, tennis, golf simulator, hours or trying us out.",
    suggestions: ["What are your pool hours?", "How much is a pool day pass?", "How much is the golf simulator?", "How do I try pickleball?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to the front desk, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Pool hours", weight: 3, keys: ["pool hours", "pool open", "swim hours", "when is the pool", "lap swim", "swim time", "pool time"],
        a: "Pool hours:\n• Mon–Fri: 5:30am–6:30pm\n• Saturday: 7:00am–11:30am\n• Sunday: 8:30am–11:30am\n\nThe pool is sometimes reserved for physical therapy, swim lessons or school groups, so check the small pool schedule before you visit." },
      { topic: "Pool day pass", weight: 3, keys: ["day pass", "daypass", "drop in swim", "drop-in swim", "pool pass", "swim pass", "pool cost", "pool price", "swim cost"],
        a: "Pool day passes are $10 for ages 12 and under and $18 for ages 13 and older. Day passes, week passes and punch cards can also be bought at the front desk." },
      { topic: "Lap lanes", weight: 3, keys: ["lap lane", "lap pool", "reserve lane", "lane", "lap swimming", "25 meter", "25-meter"],
        a: "The lap pool needs a lane reserved ahead of time. Members with an online account can book through the \"Reserve Lap Lane\" button. Non-members can contact us and our staff will reserve one if there's availability.\n\nWant us to reach out about a lane? What's your name?",
        capture: true },
      { topic: "Pool membership", weight: 3, keys: ["pool membership", "pool member", "swim membership", "join the pool"],
        a: "The pool is a membership tier stacked on top of a gym membership. It adds access to the 25-meter lap pool and the therapy pool. Sign up online or at the front desk, or call 603-838-6511." },
      { topic: "Pickleball", weight: 3, keys: ["pickleball", "pickle ball", "paddle", "play pickleball", "skill level", "3.0", "beginner", "dupr"],
        a: "Pickleball is open to all levels. To drop in, check your USA Pickleball level (Beginner: up to 3.0, Intermediate: 3.0 to 3.75, Advanced: 3.75 and up), then call the front desk and they'll help find a group to play with.\n\nWant us to reach out? What's your name?",
        capture: true },
      { topic: "Tennis", weight: 3, keys: ["tennis", "court rental", "rent a court", "punch card", "reserve a court", "book a court"],
        a: "Members and non-members both reserve tennis courts through the front desk (603-838-6511). Non-members can buy a punch card or pay a drop-in fee on the first visit, and there's a court rental rate if not everyone in your group is a member." },
      { topic: "Golf simulator pricing", weight: 3, keys: ["golf", "simulator", "sim", "birdie", "eagle", "albatross", "tee time"],
        a: "The golf simulator is $40/hr on weekdays and $50/hr on weekends. Packages: Birdie (5 hrs) $180 weekdays / $225 weekends, Eagle (10 hrs) $320 / $400, Albatross (20 hrs) $560 / $700. Gym, pool or pickleball members get 10% off, Elite members 25%. Bring your own clubs; balls and tees are provided. For a full 18, book about 1 hour per person." },
      { topic: "Tanning", weight: 3, keys: ["tanning", "tan", "tanning bed"],
        a: "Tanning is $79/mo on autopay, $89 for a single month, $120 for a 10x punch card or $15 for a single visit. Gym/club members get 25% off and Pickleball/Elite members 50% off. Sessions are scheduled during staffed hours." },
      { topic: "CrossFit", weight: 3, keys: ["crossfit", "cross fit", "wod", "mt washington", "mt. washington", "prvn"],
        a: "Mt. Washington CrossFit is a PRVN affiliate for all fitness levels. Each class has a coach-led warm up, a strength or skill portion, the workout of the day (scalable to you) and a cool down. New here? Fill out the Start Your Free Trial form and the team will be in touch." },
      { topic: "Hyrox", weight: 3, keys: ["hyrox"],
        a: "Evergreen's HYROX program is coached training that combines running intervals, functional strength and conditioning stations to prepare you for HYROX-style events. Fill out the Start Your Free Trial form and the team will be in touch." },
      { topic: "Massage", weight: 3, keys: ["massage", "bodywork", "alec", "massage therapist"],
        a: "Bodywork by Alec is available onsite. He's a massage therapist with over 15 years in the field and a degree in Manual Osteopathy (DOMP), and you can book an appointment online." },
      { topic: "Physical therapy", weight: 3, keys: ["physical therapy", "aquatic therapy", "therapy pool", "rehab", "cottage hospital", "pt "],
        a: "Evergreen partners with Cottage Hospital to offer one-on-one physical therapy in the fitness center and aquatic therapy in the small pool. The Cottage Hospital PT department's number is (603) 747-9311." },
      { topic: "Free trial / drop-in", weight: 3, keys: ["free trial", "trial", "try it", "try out", "visiting", "drop in", "drop-in", "dropin", "guest"],
        a: "Drop-ins are welcome across all programs and classes. Fill out the contact form and we'll follow up, or stop by during staffed desk hours or call 603-838-6511 for a faster response.\n\nWant us to reach out? What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "desk hours", "what time", "front desk"],
        a: "Desk hours are Mon–Fri 8:30am–7pm and Sat & Sun 8:30am–12pm. The gym is a 24-hour gym for members, and pool hours are Mon–Fri 5:30am–6:30pm, Sat 7–11:30am, Sun 8:30–11:30am." },
      { topic: "Membership", keys: ["membership", "join", "member", "how much", "price", "cost", "sign up", "rates", "monthly"],
        a: "The 24-hour gym is the base membership, and the pool is a tier on top of it. I don't have membership prices to quote, so I'll have the front desk send them over. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "littleton", "route 302", "us-302"],
        a: "We're at 2572 US-302 in Lisbon, NH 03585, between Lisbon and Littleton right off Route 302. Call 603-838-6511." }
    ]
  },

  bts: {
    sampleTopic: "Pool day pass",
    recentLeads: [["Dana Whitfield", "Website chat · Pool day pass", "Visited"], ["Marcus Bell", "Website form · Pickleball", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Evergreen Sports Center! {asked}\n\nDrop-ins are welcome across all of our programs, and pool day passes are $10 (ages 12 and under) or $18 (ages 13 and older). Stop by during desk hours or just reply and we'll help you get started.\n\nSee you soon,\nEvergreen Sports Center\n603-838-6511"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's how to try the pool, courts or gym.”"],
      ["Day 3", "“Want to look around first? Stop by during desk hours and we'll show you around.”"],
      ["Day 7", "“Ready to join? We'll help you pick the membership that fits.”"]
    ],
    report: [["28", "new enquiries"], ["12", "visited or bought a day pass"], ["7", "new members"], ["5", "pool and court sign-ups"]],
    cta: {
      title: "Want this running at Evergreen?",
      text: "Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
