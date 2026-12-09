/* Pinewoods Health and Racquet Club, Torrington CT (est. 1976 per logo).
   Indoor tennis (6 courts), pickleball, fitness, junior program, tanning.
   Owner/GM Bob Cofer (home page "The Director"). Phone (860) 482-9424.
   Email: the page shows "bern@pinewoodsracquetclub.com" but the link target
   is mailto:Kathy@pinewoodsracquetclub.com (unresolved, see report).
   All facts from pinewoodsracquetclub.com home page, read 2026-12-08.
   Street address is not on the site, so none is shown. Photos and logo are
   the club's own uploads. Booking is by phone, no online portal seen. */
window.CLUB = {
  slug: "pinewoods-racquet-club",
  name: "Pinewoods Health and Racquet Club",
  shortName: "Pinewoods",
  monogram: "PW",
  logo: "img/logo.png",
  contactPerson: "Bob",
  website: "pinewoodsracquetclub.com",

  colors: {
    ink: "#16243a", "ink-2": "#46526a", "ink-3": "#8892a3",
    paper: "#f6f7f4", soft: "#e9eee9", line: "#d9dfd8",
    accent: "#1a5a4d", "accent-ink": "#ffffff"
  },
  fonts: { heading: "Playfair Display", body: "Inter", headingWeight: 700, headingTrack: "-0.01em" },

  nav: [["Tennis", "#services"], ["Clinics", "#schedule"], ["Pricing", "#pricing"], ["Director", "#about"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Torrington, CT · Indoor tennis since 1976",
    title: "Six brand new indoor courts.",
    sub: "Resurfaced and slowed down for longer rallies. Tennis, pickleball, lessons, junior programs and a full fitness center under one roof.",
    image: "img/hero.jpg", alt: "Indoor tennis courts at Pinewoods", position: "50% 55%",
    cta: "Reserve a court",
    secondary: ["See pricing", "#pricing"],
    meta: "Mon-Fri 9-8 · Sat 7:30-6 · Sun 7:30-4 · (860) 482-9424"
  },

  offer: {
    label: "New members",
    title: "Half price tennis for your first season.",
    sub: "Individual tennis membership $162 (reg. $324), couple $274.50 (reg. $549). One-time offer for people who have never been members.",
    cta: "Ask about it"
  },

  services: {
    eyebrow: "Pinewoods",
    title: "Everything racquet, and more.",
    sub: "Court time, coaching and community, run by an owner who has been in the indoor tennis business for over 30 years.",
    items: [
      { title: "Tennis courts", text: "Six indoor courts. Members reserve a week ahead, non-members 24 hours ahead. Season courts run 35 weeks.", meta: "Winter from $52/hr" },
      { title: "Lessons", text: "Private, semi-private and three or four person groups for adults and juniors. Prepay 4+ hours for 10% off.", meta: "Private from $78/hr" },
      { title: "Pickleball", text: "Winter court rates for pickleball, plus private and group pickleball lessons. Book by phone up to a week ahead.", meta: "$36-$42/hr" },
      { title: "Junior program", text: "QuickStart for ages 6-13, Challengers, High School 101 and Varsity Training, in four sessions a year.", meta: "First session 25% off" },
      { title: "Fitness center", text: "Full health club with a Women's Only room. Add it to a tennis membership or join on its own.", meta: "From $29/month" }
    ],
    gallery: [
      ["img/hero.jpg", "Indoor courts at Pinewoods"],
      ["img/court2.jpg", "A resurfaced court at Pinewoods"],
      ["img/coach.jpg", "Bob Cofer coaching a lesson"]
    ]
  },

  schedule: {
    eyebrow: "Adult clinics",
    title: "Co-ed clinics with Bob.",
    sub: "Call the club at (860) 482-9424 for more information.",
    days: [
      { day: "Monday", classes: [["6:00pm", "2.6-3.0 Co-Ed Clinic", "Bob"], ["7:00pm", "3.1-3.5 Co-Ed Clinic", "Bob"]] },
      { day: "Tuesday", classes: [["10:00am", "2.6-3.0 Co-Ed Clinic", "Bob"]] },
      { day: "Wednesday", classes: [["6:00pm", "2.6-3.0 Co-Ed Clinic", "Bob"], ["7:00pm", "3.1-3.5 Co-Ed Clinic", "Bob"]] },
      { day: "Friday", classes: [["10:30am", "2.6-3.0 Co-Ed Clinic", "Bob"]] }
    ]
  },

  about: {
    eyebrow: "The director",
    title: "Bob Cofer, owner and general manager.",
    paragraphs: [
      "Bob has been in the indoor tennis club business for over 30 years, as a staff pro, head pro, director of tennis and club owner. He bought Pinewoods in July 2009, after owning West River Tennis and Fitness Center in southern Vermont for 11 years.",
      "A USPTA member at the highest level for over 30 years, Bob has taught several junior players to top 50 rankings in New England, and was the #1 ranked player in New England in Men's 4.5 Singles in 2016."
    ],
    chips: ["USPTA member", "54 USTA tournaments a year", "Owned since 2009"],
    image: "img/coach.jpg",
    alt: "Bob Cofer coaching at Pinewoods"
  },

  pricing: {
    eyebrow: "Memberships & court rates",
    title: "Simple, published prices.",
    sub: "Tennis and fitness memberships, plus winter court rates shared by everyone on the court.",
    groups: [
      { name: "Tennis membership", note: "EFT is a 12-month commitment", rows: [["Individual", "$324 or $30/mo"], ["Couple", "$549 or $48/mo"], ["Junior", "$68"], ["Add fitness (individual)", "$250/yr or $24/mo"], ["Add fitness (couple)", "$400/yr or $36/mo"]] },
      { name: "Winter court rates", note: "Shared by the players on court", rows: [["Mon-Fri 7:30am-4pm", "$52/hr"], ["Mon-Thu 4pm-close", "$58/hr"], ["Friday 4pm-close", "$56/hr"], ["Saturday", "$70/hr"], ["Sunday", "$66/hr"]] },
      { name: "Fitness membership", note: "Couple/family: 12-month minimum", rows: [["Individual", "$29/mo"], ["Women's Only Room", "$22/mo"], ["Couple", "$48/mo"], ["1 month", "$42"], ["One day pass", "$10"]] },
      { name: "Private tennis lessons", note: "Mon-Fri, per hour", rows: [["Adult member", "$78"], ["Adult non-member", "$88"], ["Pickleball private", "$86"]] }
    ],
    fine: "Non-members are welcome: add a $15 per person guest fee to the court rate. Fitness rates are subject to Connecticut sales tax. Introductory fitness offers are for new members only."
  },

  amenities: {
    eyebrow: "At the club",
    title: "More than courts.",
    items: ["6 indoor tennis courts", "Pickleball", "Private lessons", "Adult clinics", "Junior program", "QuickStart tennis", "Fitness center", "Women's Only room", "Season courts", "Round robins", "Doubles league", "USTA league teams", "USTA tournaments", "Golden Glow tanning"]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come hit with us.",
    sub: "Tell us what you're interested in and we'll get back to you.",
    formTitle: "Plan your first visit",
    interests: ["Reserve a court", "Tennis membership", "Fitness membership", "Private lessons", "Adult clinic", "Junior program", "Pickleball"],
    submit: "Send"
  },

  contact: {
    address: "Torrington, Connecticut",
    phone: "(860) 482-9424",
    email: "Kathy@pinewoodsracquetclub.com",
    hours: ["Mon-Fri: 9:00 am - 8:00 pm", "Saturday: 7:30 am - 6:00 pm", "Sunday: 7:30 am - 4:00 pm"]
  },

  chat: {
    tip: "Hi! Ask me about courts, lessons, memberships…",
    greeting: "Hi! I'm the Pinewoods assistant. Ask me about court rates, booking a court, memberships, lessons, clinics or the junior program.",
    suggestions: ["How do I reserve a court?", "How much is a tennis membership?", "How much are private lessons?", "What are your hours?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Bob get back to you directly.",
    done: "Got it, {first}! I've passed this to Bob, and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Reserve a court", weight: 3, keys: ["reserve", "book a court", "book court", "reservation", "court time", "in advance", "how do i book"],
        a: "You can call the club at (860) 482-9424 to reserve a court. Members can reserve one week in advance, and non-members 24 hours in advance. Junior same-day courts must be reserved the same day." },
      { topic: "Court rates", weight: 3, keys: ["court rate", "court cost", "court price", "per hour", "hourly", "winter rate", "rent a court", "court fee"],
        a: "Winter tennis court rates (shared by everyone on court):\n• Mon-Fri 7:30am-4pm: $52/hr\n• Mon-Thu 4pm-close: $58/hr\n• Friday 4pm-close: $56/hr\n• Saturday: $70/hr\n• Sunday: $66/hr\n\nNon-members add a $15 per person guest fee." },
      { topic: "Tennis membership", weight: 2, keys: ["tennis membership", "membership", "join", "member", "how much", "price", "cost", "sign up", "dues"],
        a: "Tennis memberships: Individual $324 (or $30/month), Couple $549 (or $48/month), Junior $68. Monthly EFT is a 12-month commitment. You can add fitness for $250/year or $24/month (individual).",
        follow: "Any new member specials?" },
      { topic: "New member special", weight: 3, keys: ["special", "new member", "half price", "discount", "intro", "introductory", "deal", "first season"],
        a: "New members who've never belonged to Pinewoods can get a first-season tennis membership at half price: $162 individual or $274.50 couple. The introductory fitness offers (for example $79 for an individual 3-month membership) are for new members too." },
      { topic: "Private lessons", weight: 3, keys: ["lesson", "private", "semi-private", "semi private", "coach", "teaching pro", "instruction"],
        a: "Private tennis lessons Mon-Fri are $78/hour for members and $88/hour for non-members. Semi-private and three or four person groups are also offered, and prepaying 4 or more hours saves 10%. Pickleball privates are $86/hour.\n\nI can have Bob reach out to set one up. What's your name?",
        capture: true },
      { topic: "Adult clinics", weight: 3, keys: ["clinic", "adult clinic", "2.6", "3.1", "ntrp", "drill", "beginner adult"],
        a: "Co-ed adult clinics with Bob:\n• Mon 6-7pm (2.6-3.0, $27) and 7-8:30pm (3.1-3.5, $40.50)\n• Tue 10-11am (2.6-3.0, $27)\n• Wed 6-7pm (2.6-3.0, $27) and 7-8:30pm (3.1-3.5, $40.50)\n• Fri 10:30-11:30am (2.6-3.0, $27)\n\nCall (860) 482-9424 for more information." },
      { topic: "Junior program", weight: 3, keys: ["junior", "kid", "child", "children", "quickstart", "quick start", "teen", "high school", "varsity", "son", "daughter"],
        a: "The junior program has QuickStart for ages 6-13 (slower balls, smaller racquets), Challengers (11-18), High School 101 (13-18) and Varsity Training (14-18), in Fall, Winter and Spring sessions. First-time Pinewoods participants get 25% off their first session of junior group lessons. A junior tennis membership is $68." },
      { topic: "Pickleball", weight: 3, keys: ["pickleball", "pickle ball", "pickle"],
        a: "Pickleball winter court rates are $36/hour on weekdays and $42/hour on weekends. Call (860) 482-9424 to reserve, up to 1 week ahead. Private pickleball lessons are $86/hour, semi-private $49/hour per person, and 3 or 4 people $38/hour each." },
      { topic: "Fitness", weight: 3, keys: ["fitness", "gym", "workout", "health club", "women's only", "womens only", "day pass", "one day"],
        a: "Fitness memberships: Individual $29/month, Women's Only Room $22/month, Couple $48/month (12-month minimum). A 1-month membership is $42 and a one day pass is $10." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "sunday", "saturday"],
        a: "Club hours:\n• Monday-Friday: 9:00 am - 8:00 pm\n• Saturday: 7:30 am - 6:00 pm\n• Sunday: 7:30 am - 4:00 pm" },
      { topic: "Season courts & guests", weight: 3, keys: ["season court", "weekly court", "guest", "non-member", "non member", "nonmember", "substitute"],
        a: "Season courts (weekly daytime, nighttime or weekend) run for a 35-week season and need a membership. Non-members are always welcome: add a $15 per person guest fee to the court rate. Non-members can sub on a season court up to 10 times a season." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "stop by", "visit", "come by", "check it out"],
        a: "We'd love to have you stop by. Tell us when works and we'll set it up. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "torrington"],
        a: "We're in Torrington, Connecticut. Call the club at (860) 482-9424 for directions." }
    ]
  },

  bts: {
    sampleTopic: "Private lessons",
    recentLeads: [["Dana Whitfield", "Website chat · Tennis membership", "Joined"], ["Marcus Bell", "Website form · Junior program", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Pinewoods! {asked}\n\nTennis memberships start at $324 a year (or $30 a month), and we're open Mon-Fri 9-8, Sat 7:30-6 and Sun 7:30-4. Call (860) 482-9424 or reply here and we'll get you on a court.\n\nSee you soon,\nPinewoods Health and Racquet Club\n(860) 482-9424"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here are this week's adult clinics.”"],
      ["Day 3", "“Want to try a lesson first? Privates start at $78 an hour for members.”"],
      ["Day 7", "“We'd love to see you on court. Want us to help you reserve one?”"]
    ],
    report: [["40", "new enquiries"], ["16", "came in for a visit"], ["7", "new members"], ["$210", "in new monthly dues (7 individual tennis at $30/mo)"]],
    cta: {
      title: "Want this running at Pinewoods?",
      text: "Right now, the Contact Us email link reads “bern@pinewoodsracquet” but opens a message to Kathy@pinewoodsracquetclub.com, and both new-member offers say “This offer expires on 12/31/26”. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
