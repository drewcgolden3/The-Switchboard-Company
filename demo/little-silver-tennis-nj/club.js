/* Little Silver Tennis Club, 100 Birch Avenue, Little Silver NJ 07739.
   Facts come only from littlesilvertennisclub.com, checked 2026-12-19: home,
   /the-coaches, /programs (juniors), /programs-copy (adults), /adult-programs-copy
   (contracts), /summer-camp-copy (private lessons), the application PDFs linked
   from the program pages, and the brand guide PDF (colors #009877 / #62269E).
   Co-owners: Jeff Miller and David Braka (coaches page).
   Junior and Pee Wee prices are the 2026-27 first-session application prices.
   Summer 2027 details are not published, so the chat doesn't state them.
   Pitch angle: junior and Pee Wee signup is a PDF application, with checks
   payable to the club. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "little-silver-tennis-nj",
  name: "Little Silver Tennis Club",
  shortName: "Little Silver Tennis",
  monogram: "LS",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "Jeff and David",
  website: "littlesilvertennisclub.com",

  colors: {
    ink: "#1d1433",
    "ink-2": "#4d4660",
    "ink-3": "#8b859b",
    paper: "#f8f7fa",
    soft: "#eeebf3",
    line: "#dfdae8",
    accent: "#4a1d7a",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 800, headingTrack: "-0.01em" },

  nav: [],

  hero: {
    eyebrow: "Little Silver, NJ · Est. 1969",
    title: "A family club for all seasons.",
    sub: "Indoor and Har-Tru courts, junior and Pee Wee programs, adult clinics and leagues.",
    image: "img/hero.jpg",
    alt: "A coach on the indoor courts at Little Silver Tennis Club",
    position: "50% 45%",
    cta: "Ask about junior clinics",
    secondary: ["See memberships", "#pricing"],
    meta: "100 Birch Avenue, Little Silver, NJ · (732) 741-0200"
  },

  offer: null,
  services: null,
  schedule: null,
  about: null,
  pricing: null,
  amenities: null,
  quotes: null,

  lite: {
    title: "Answer every enquiry. Capture every lead. Follow up automatically.",
    sub: "Try the assistant, fill in the form, and watch step 3 fill in with your name.",
    formTitle: "Sign up for junior clinics"
  },

  book: {
    eyebrow: "Junior clinics",
    title: "Save your child a spot.",
    sub: "Tell us your child's age and the days that work, and the club will follow up.",
    formTitle: "Sign up for junior clinics",
    interests: ["Junior Development (ages 7-17)", "Pee Wee (ages 4-6)", "Summer junior or Pee Wee program", "Adult clinics or leagues", "Private lesson", "Indoor court contract"],
    submit: "Request a spot"
  },

  contact: {
    address: "100 Birch Avenue, Little Silver, NJ 07739",
    phone: "(732) 741-0200",
    email: "littlesilvertennisclub@gmail.com",
    hours: []
  },

  chat: {
    tip: "Hi! Ask me about junior clinics, Pee Wee, adult programs or court time…",
    greeting: "Hi! I'm the Little Silver Tennis Club assistant. Ask me about junior clinics, Pee Wee, adult programs, lessons or indoor court contracts.",
    suggestions: ["How do I sign up my child for junior clinics?", "Do you have a Pee Wee program?", "How much is an indoor court contract?", "Do you offer private lessons?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the club get back to you directly.",
    done: "Got it, {first}! I've passed this to the club, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Junior pricing", weight: 3, keys: ["junior cost", "junior price", "how much is junior", "how much are junior", "junior fee", "junior tuition", "junior deposit", "clinic cost", "clinic price", "how much is the junior", "how much are the junior", "how much are the clinics", "how much are clinics"],
        a: "For the 2026-27 first session (18 weeks):\n• 1-hour classes: $760 ($320 deposit)\n• 1½-hour classes: $1,120 ($400 deposit)\n• 2-hour classes: $1,480 ($500 deposit)\n\nBalances are due by week 3, and juniors get free walk-on court time." },
      { topic: "Junior clinic signup", weight: 3, keys: ["sign up", "signup", "register", "registration", "enroll", "application", "apply", "junior clinic", "clinic for my", "my child", "my kid", "my son", "my daughter", "spot"],
        a: "Happy to help. Junior Development is for ages 7-17 and Pee Wee is for ages 4-6, grouped by ability and age. Tell me who it's for and I'll have the club follow up about open days and times. What's your name?",
        capture: true },
      { topic: "Junior Development", weight: 2, keys: ["junior", "juniors", "development", "kids program", "youth", "after school", "teen"],
        a: "Our coed Junior Development Program is for ages 7-17, meeting after school or weekends, grouped by ability and age at 4 students per pro. It runs from beginner to tournament level, with over 350 youth in the program." },
      { topic: "Pee Wee", weight: 3, keys: ["pee wee", "peewee", "pee-wee", "little kids", "4 year old", "5 year old", "6 year old", "preschool"],
        a: "Pee Wee is for ages 4-6, using special foam balls that make it easier to start hitting. It meets after school or weekends. The 2026-27 first session was 12 weeks of 1-hour classes, $480 per child.\n\nWant the club to follow up about a spot? What's your name?",
        capture: true },
      { topic: "Summer programs", weight: 3, keys: ["summer", "camp"],
        a: "We run 10-week summer Junior Development and Pee Wee programs. I don't want to quote next summer's dates or prices before they're posted, so I'll have the club send them to you. What's your name?",
        capture: true },
      { topic: "Adult programs", weight: 2, keys: ["adult", "women", "ladies", "beginner clinic", "supervised play", "cardio"],
        a: "For adults we have one-hour weekly women's beginner clinics (two 16-week indoor sessions), and two-hour women's instructional leagues for intermediate and advanced players with drilling then supervised doubles. Spots are very limited, so call for placement. Cardio tennis with Coach Nicole Melch is new this season." },
      { topic: "Men's leagues", weight: 3, keys: ["men's", "mens", "singles league", "men's league"],
        a: "Men's singles leagues run Tuesday evenings (intermediate) and Wednesday evenings (advanced), an hour and a half each." },
      { topic: "Indoor contracts", weight: 3, keys: ["contract", "court time", "indoor season", "season court", "court rental", "rent a court", "book a court", "reserve a court"],
        a: "The 2026-27 indoor contract season runs 35 weeks, September 3 through May 20, at $2,200 per court hour, with a $500 non-refundable deposit per court. I can have the club check what's still open. What's your name?",
        capture: true },
      { topic: "Early Birds", weight: 3, keys: ["early bird", "outdoor", "har-tru", "hartru", "clay"],
        a: "Summer Early Birds play on our outdoor Har-Tru courts from 6:30-8:00am (until 9:00 if courts are free): $80 a month weekdays, or $125 a month Monday through Sunday. Guest fee is $25." },
      { topic: "Private lessons", weight: 3, keys: ["private", "semi-private", "semi private", "lesson", "one on one"],
        a: "Private and semi-private lessons are offered by any of our pros. The club quotes pricing and schedules them directly. What's your name?",
        capture: true },
      { topic: "Courts", weight: 2, keys: ["how many courts", "courts", "facility", "indoor"],
        a: "The club has nine indoor courts, a newly constructed building with three new courts, and two outdoor Har-Tru courts." },
      { topic: "Coaches", weight: 2, keys: ["coach", "coaches", "instructor", "who teaches", "owner"],
        a: "The club's co-owners are Jeff Miller, who has coached and owned clubs for over 30 years, and David Braka, who has coached for over 25. Todd Peyton is Director of Junior Development." },
      { topic: "Pro shop", weight: 2, keys: ["pro shop", "stringing", "restring", "racquet", "racket"],
        a: "The pro shop sells racquets and accessories and offers next-day stringing." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "phone", "contact"],
        a: "We're at 100 Birch Avenue, Little Silver, NJ 07739. Call (732) 741-0200 or email littlesilvertennisclub@gmail.com." }
    ]
  },

  bts: {
    sampleTopic: "Junior clinic signup",
    recentLeads: [["Dana Whitfield", "Website form · Junior Development", "Enrolled"], ["Marcus Lowell", "Website chat · Indoor court contract", "Replied"], ["Priya Raman", "Website chat · Pee Wee", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Little Silver Tennis Club! {asked}\n\nReply with your player's age and the days that work best, and we'll follow up about placement.\n\nSee you on court,\nLittle Silver Tennis Club\n(732) 741-0200"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. What age is your player, and which days work?”"],
      ["Day 3", "“Still looking for a class, {first}? We can help with placement.”"],
      ["Day 7", "“Want us to hold your details for the next session, {first}?”"]
    ],
    report: [["38", "new enquiries"], ["24", "answered after hours"], ["14", "clinic requests"], ["9", "new enrollments"]],
    cta: {
      title: "Want this running at Little Silver Tennis?",
      text: "Switchboard answers questions in seconds, captures every junior signup request, and follows up until they enroll.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
