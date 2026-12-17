/* Brunswick Hills Tennis Center (BHTC), 1020 Route 18, East Brunswick NJ 08816.
   Facts come from bhtenniscenter.com (Wix, JS-rendered; read in a browser
   2026-12-16): /, /about-us, /programs, /junior-programs, /adult-programs,
   /tennis-academy, /pickleball, /private-lessons (rates are an image on that
   page), /open-court, /gym, /operations, /coaches, /bhtc-pro-shop, /partnerships.
   Phone (732) 238-1122, frontdesk@bhtenniscenter.com,
   greg.chilson@bhtenniscenter.com (both published in the site footer).
   Club Director / Tournament Director: Greg Chilson (/operations).
   Pitch angles (verbatim in a plain curl): Open Court page still reads
   "2024-25 Season"; home page says "6 pickle ball courts" while /pickleball
   says "We have put in 7 pickleball courts!". Photos are the club's own
   (home and gallery pages). Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "brunswick-hills-tennis-nj",
  name: "Brunswick Hills Tennis Center",
  shortName: "BHTC",
  monogram: "BHTC",
  logo: "img/logo.png",
  contactPerson: "Greg and the front desk",
  website: "bhtenniscenter.com",

  colors: {
    ink: "#14233f",
    "ink-2": "#3f4d68",
    "ink-3": "#8590a3",
    paper: "#f6f7f9",
    soft: "#e9edf3",
    line: "#d8dee8",
    accent: "#1c3c70",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["Why BHTC", "#services"], ["Programs", "#amenities"], ["Rates", "#pricing"], ["Team", "#about"], ["Book", "#book"]],

  hero: {
    eyebrow: "East Brunswick, NJ · 60,000 sq. ft. · Climate-controlled",
    title: "Seven indoor courts. Every level. Every day.",
    sub: "A fully renovated, climate-controlled tennis center in Central New Jersey, with programs placed by UTR and an evaluation from our Tennis Director, so you start at the right level.",
    image: "img/hero.jpg",
    alt: "Indoor tennis courts under bright lighting at Brunswick Hills Tennis Center",
    position: "50% 50%",
    cta: "Request an evaluation",
    secondary: ["Book a lesson or court", "#book"],
    meta: "1020 Route 18, East Brunswick · (732) 238-1122"
  },

  offer: {
    label: "New to BHTC?",
    title: "Start with an evaluation.",
    sub: "Every new player is evaluated by our Tennis Director, so you land in the right program, whether that's a junior clinic, adult play or a private lesson.",
    cta: "Request an evaluation"
  },

  services: {
    eyebrow: "What sets BHTC apart",
    title: "Built to train better, all year.",
    sub: "Here's what you get at Brunswick Hills, straight from the club.",
    items: [
      { title: "60,000 sq. ft., climate-controlled", text: "A fully renovated facility with 7 tennis courts under state-of-the-art LED lighting. Ball machine rentals are available.", meta: "Play in any weather" },
      { title: "Placed by UTR and evaluation", text: "Most programs are built on players' UTR, plus a tennis evaluation by our Tennis Director, so everyone trains in the right environment.", meta: "UTR 1 to 8+" },
      { title: "Technogym fitness center", text: "A 1,500 sq. ft. agility training center with Technogym equipment, Kinesis, SKILLMILL, turf space, and MYZONE tracking, coached by certified agility and fitness coaches.", meta: "On court and off" },
      { title: "Juniors from red ball to green", text: "A progressive ROGY pathway for ages 3-18: shorter courts and slower balls first, then full court. Junior clinics run 6:1, and the Tennis Academy offers full-time or part-time programs.", meta: "6:1 player-to-coach ratio" },
      { title: "Adult leagues and teams", text: "USTA Leagues, travel teams, ladies and men's leagues, plus adult programs from first-time beginners to competitive players.", meta: "Classes 7 days a week" },
      { title: "Everything on site", text: "Pro shop with a stringer on site 7 days a week, a healthy snack bar, a study hall, and men's and women's locker rooms.", meta: "Stringing: $25 labor, 24 hr turnaround" }
    ],
    gallery: [
      ["img/hero.jpg", "The indoor courts at Brunswick Hills Tennis Center"],
      ["img/juniors.jpg", "A junior clinic on court"],
      ["img/court.jpg", "A player hitting a backhand in front of the BHTC wall"],
      ["img/fitness.jpg", "Athletes training in the BHTC fitness center"],
      ["img/coaches.jpg", "BHTC coaches on court"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "The team",
    title: "Coaches and a director who know your game.",
    paragraphs: [
      "Greg Chilson is the Club Director and Tournament Director. Rene Ramos is Director of High Performance, and Youssef Sherif is Head Tennis Pro, leading a staff of tennis pros that includes Maryna Zhytska, Milo Arguelles, Julie Tringa, Igor Tarasov and Nate Skorjanc.",
      "BHTC hosts USTA Leagues and UTR events, partners with East Brunswick Racquet Club, home of Rutgers Tennis, and offers a full range of programs for local tennis enthusiasts, from juniors to professional players."
    ],
    chips: ["Tennis Director evaluations", "USTA & UTR events", "High Performance track"],
    image: "img/serve.jpg",
    alt: "A junior player serving on court at BHTC"
  },

  pricing: {
    eyebrow: "Rates",
    title: "Courts, lessons and stringing.",
    sub: "Published rates from the club. Ready to go? Request a time below and the front desk confirms it.",
    groups: [
      { name: "Open court", note: "Hourly, or sign up for a season contract", rows: [["Weekdays 6am-3pm", "$40 / hour"], ["Weekdays 3pm-close", "$60 / hour"], ["Weekends 6am-close", "$60 / hour"]] },
      { name: "Private lessons", note: "Rate depends on the pro; priced per hour or 30 minutes", rows: [["Igor, Guilherme, Dhruveer", "$120 / $65"], ["Maryna, Chuy, Todd, Greg C.", "$130 / $70"], ["Youssef and Greg B.", "$140 / $75"], ["Rene", "$150 / $80"]] },
      { name: "Good to know", note: "From the club's rate sheets", rows: [["Lesson package", "Buy 10, get 1 free"], ["Racquet stringing (labor)", "$25"], ["Cancellation (courts)", "24 hours"]] }
    ],
    fine: "Packages expire 1 year after purchase and can only be used for 1 on 1 sessions. Court cancellations need 24 hours' notice. Card transactions on junior clinics carry a 3.25% processing fee. Pickleball courts are rented only at this time; ask the front desk."
  },

  amenities: {
    eyebrow: "At the club",
    title: "Programs for every age and level.",
    items: [
      "7 indoor tennis courts", "Pickleball court rentals", "Junior clinics", "Junior camps", "Tennis Academy", "Homeschool program",
      "Adult programs", "USTA Leagues", "Private lessons", "Open court play", "Ball machine rentals", "Technogym fitness center",
      "Pro shop and stringing", "Snack bar", "Study hall", "Locker rooms"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Book your next step",
    title: "Tell us what you're after. We'll set it up.",
    sub: "Pick what you're interested in, and the front desk gets back to you to confirm times with your name and number.",
    formTitle: "Request a time",
    interests: ["Player evaluation", "Private lesson", "Open court booking", "Junior clinic", "Adult program or league", "Tennis Academy", "Junior camp", "Pickleball court rental"],
    submit: "Send request"
  },

  contact: {
    address: "1020 Route 18, East Brunswick, NJ 08816",
    phone: "(732) 238-1122",
    email: "frontdesk@bhtenniscenter.com",
    hours: ["Mon-Fri 9am-11pm", "Saturday 8am-8pm", "Sunday 7:30am-8pm"]
  },

  chat: {
    tip: "Hi! Ask me about courts, lessons, juniors, pickleball…",
    greeting: "Hi! I'm the Brunswick Hills Tennis Center assistant. Ask me about court rates, private lessons, junior clinics, adult programs or booking an evaluation.",
    suggestions: ["How much is a court per hour?", "How much are private lessons?", "Tell me about junior programs", "What are your hours?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Greg or the front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to Greg and the front desk, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Open court rates", weight: 3, keys: ["court rate", "rent a court", "court rental", "open court", "per hour", "hourly", "book a court", "court cost", "how much is a court", "season contract"],
        a: "Open court is booked by the hour, or on a season contract:\n• Weekdays 6am-3pm: $40/hour\n• Weekdays 3pm-close: $60/hour\n• Weekends 6am-close: $60/hour\n\nCourts have LED lighting, and ball machine rentals are available. There's a 24-hour cancellation policy.",
        follow: "Can I book a court?" },
      { topic: "Book a court", weight: 3, keys: ["book a court", "reserve a court", "reserve", "book court", "get a court"],
        a: "Happy to set that up. Tell us what day and time you want and the front desk will confirm. What's your name?",
        capture: true },
      { topic: "Private lessons", weight: 3, keys: ["private lesson", "private", "one on one", "1 on 1", "lessons", "how much are lessons", "coach rates"],
        a: "Private lessons are one-on-one with a flexible schedule and a personalized plan. Rates by pro (per hour / 30 minutes):\n• Igor, Guilherme, Dhruveer: $120 / $65\n• Maryna, Chuy, Todd, Greg C.: $130 / $70\n• Youssef and Greg B.: $140 / $75\n• Rene: $150 / $80\n\nBuy 10 hours, get 1 free. Want me to request a lesson?",
        follow: "Can I book a lesson?" },
      { topic: "Book a lesson", weight: 3, keys: ["book a lesson", "schedule a lesson", "sign up for a lesson", "book lesson"],
        a: "Great. Tell us which pro (or level) and when you'd like to start, and the front desk will confirm. What's your name?",
        capture: true },
      { topic: "Junior programs", weight: 3, keys: ["junior", "juniors", "kids", "child", "my son", "my daughter", "clinic", "red ball", "rogy", "ages"],
        a: "Junior programs are for ages 3-18, from the ROGY pathway (shorter courts, smaller racquets, slower balls) up to tournament play. Clinics are weekly group lessons split into four sessions per year, at a 6:1 player-to-coach ratio. Clinics must be paid in full to register." ,
        follow: "Can I get an evaluation?" },
      { topic: "Evaluation", weight: 3, keys: ["evaluation", "evaluate", "assess", "what level", "my level", "utr", "get started", "beginner", "new player"],
        a: "Most programs are based on players' UTR plus a tennis evaluation by our Tennis Director, so you start at the right level. Want me to request one? What's your name?",
        capture: true },
      { topic: "Adult programs", weight: 3, keys: ["adult", "league", "usta", "travel team", "ladies", "men's", "mens", "beginner adult"],
        a: "Adult programs cover everyone from beginners building a foundation to competitive players. BHTC hosts USTA Leagues, travel teams, ladies and men's leagues, and adult pickleball programs. Classes run 7 days a week.",
        follow: "Can I get an evaluation?" },
      { topic: "Pickleball", weight: 3, keys: ["pickleball", "pickle ball", "pickleball party", "paddle"],
        a: "BHTC has pickleball courts, and at this time they're available for rental only. Call the club at (732) 238-1122 about renting, or ask about a pickleball party.\n\nWant the front desk to reach out? What's your name?",
        capture: true },
      { topic: "Tennis Academy", weight: 3, keys: ["academy", "high performance", "full-time", "full time", "part-time", "part time", "student athlete", "homeschool"],
        a: "The Tennis Academy is for players who want to excel, with customized development, and full-time or part-time programs for student athletes. There's also a homeschool program. Want us to follow up? What's your name?",
        capture: true },
      { topic: "Camps", weight: 3, keys: ["camp", "summer camp", "holiday camp", "winter camp"],
        a: "BHTC runs junior camps built on tennis development, fitness, mental training, hard work and fun. Camp flyers are on the site; let me have the front desk send details. What's your name?",
        capture: true },
      { topic: "Fitness center", weight: 3, keys: ["gym", "fitness", "technogym", "workout", "agility", "myzone", "skillmill", "kinesis"],
        a: "The fitness center is 1,500 sq. ft. with Technogym equipment, Kinesis, SKILLMILL, treadmills, ellipticals, weights and turf space, coached by certified agility and fitness coaches with MYZONE tracking." },
      { topic: "Pro shop and stringing", weight: 3, keys: ["pro shop", "string", "stringing", "racquet", "racket"],
        a: "The pro shop has an on-site stringer 7 days a week. Racquet stringing is $25 labor only, with a guaranteed 24-hour turnaround." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "sunday", "saturday"],
        a: "Hours: Monday to Friday 9am-11pm, Saturday 8am-8pm, Sunday 7:30am-8pm." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "route 18", "east brunswick"],
        a: "We're at 1020 Route 18, East Brunswick, NJ 08816. Call (732) 238-1122 or email frontdesk@bhtenniscenter.com." }
    ]
  },

  bts: {
    sampleTopic: "Private lessons",
    recentLeads: [["Nina Alvarez", "Website form · Player evaluation", "Booked"], ["Tom Reilly", "Website chat · Private lesson", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Brunswick Hills Tennis Center! {asked}\n\nWe're open Monday to Friday 9am-11pm, Saturday 8am-8pm and Sunday 7:30am-8pm. Reply with a day and time that works and we'll confirm your evaluation, lesson or court.\n\nSee you on court,\nBrunswick Hills Tennis Center\n(732) 238-1122"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's how a player evaluation works.”"],
      ["Day 3", "“Want a court or a lesson this week? Reply with a time and we'll confirm.”"],
      ["Day 7", "“Juniors, adults, pickleball rentals: we'd love to see you at BHTC.”"]
    ],
    report: [["38", "new enquiries"], ["17", "evaluations or lessons booked"], ["9", "new clinic or program players"], ["$4,320", "a month in lessons (9 players × 4 hours × $120)"]],
    cta: {
      title: "Want this running at BHTC?",
      text: "Right now the Open Court page still reads “2024-25 Season,” and the home page says “6 pickle ball courts” while the Pickleball page says “We have put in 7 pickleball courts!” Switchboard answers every question in seconds, captures every lead from the site, and follows up until they book.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
