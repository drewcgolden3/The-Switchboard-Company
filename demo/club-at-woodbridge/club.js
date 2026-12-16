/* The Club at Woodbridge, 585 Main Street, Woodbridge NJ 07095.
   Sports & fitness center, 40+ years. 732-634-5000, info@theclub.org.
   Facts come only from theclub.org (checked 2026-12-16): /, /membership,
   /fitness, /fitness/personal-training, /group-exercise-classes,
   /amenities/free-guest-pass, /about-us, /business-hours, /aquatics.
   Prices for adult/young adult/junior/60+ memberships are NOT published
   (membership page lists tiers by age and ends at a CONTACT US button), so
   none are shown. Group class and guest pass facts are published.
   Demo angle (Drew's observation): the real home page gives preschool,
   Kidsports, camps, golf, ice rink and rentals the same weight as the gym, so
   this demo is fitness-membership first; sister brands get one brief mention.
   Photos are from the club's own site (group exercise, free weights,
   machines, personal training, member group photo). Don't add claims that
   aren't in those sources. */
window.CLUB = {
  slug: "club-at-woodbridge",
  name: "The Club at Woodbridge",
  shortName: "the Club",
  monogram: "CW",
  logo: "img/logo.png",
  logoName: false,
  contactPerson: "the membership team",
  website: "theclub.org",

  colors: {
    ink: "#12262a", "ink-2": "#44575b", "ink-3": "#85959a",
    paper: "#f6f8f7", soft: "#e8eeed", line: "#d6dfdd",
    accent: "#0a7f8a", "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.025em" },

  nav: [["Memberships", "#pricing"], ["Fitness", "#services"], ["Amenities", "#amenities"], ["Visit", "#book"]],

  hero: {
    eyebrow: "Woodbridge, NJ · Sports & fitness center for 40+ years",
    title: "Your fitness membership, start to finish.",
    sub: "A 21,000-square-foot fitness center, group classes, a 30-bike spin studio and a heated indoor pool, all included with membership. Pick your membership, see what you get, and book a tour.",
    image: "img/hero.jpg",
    alt: "Members in a group fitness class",
    position: "50% 40%",
    cta: "Schedule a tour",
    secondary: ["See memberships", "#pricing"],
    meta: "585 Main Street, Woodbridge · 732-634-5000"
  },

  offer: {
    label: "Bring a friend",
    title: "Free guest passes every month.",
    sub: "Members can bring one guest, free, on the first Thursday (a female guest) and third Thursday (a male guest) of every month.",
    cta: "Ask about a tour"
  },

  services: {
    eyebrow: "The fitness center",
    title: "Everything for your workout, in one place.",
    sub: "Start with Members 4 Ever: in your first 4-6 weeks you meet a fitness coach three times to build a plan around you.",
    items: [
      { title: "Fitness center", text: "21,000 square feet of cardio equipment, strength machines, free weights and functional training areas, with equipment from TechnoGym, Hammer Strength, FreeMotion, StairMaster and Star Trac.", meta: "Open Mon-Fri 5am, Sat-Sun 6:30am" },
      { title: "Group exercise", text: "Classes for every age and level, including Les Mills Sprint, BodyPump, BodyCombat, BodyStep, BodyBalance, RPM, Zumba, Aqua Tone and senior classes.", meta: "Free for members" },
      { title: "Personal training", text: "One-on-one, partner or group training with certified trainers (ACE, ACSM, NSCA, NASM). Choose 50-minute or 25-minute sessions.", meta: "Free fitness evaluation for members" },
      { title: "Track and courts", text: "A new indoor track and basketball courts, plus volleyball, pickleball, racquetball and badminton.", meta: "Newly open" }
    ],
    gallery: [
      ["img/freeweights.jpg", "A rack of dumbbells in the free weight area"],
      ["img/bodypump.jpg", "A member in a group strength class"],
      ["img/machines.jpg", "Selectorized strength machines"],
      ["img/bench.jpg", "Barbell and bench in the strength area"],
      ["img/members.jpg", "Members gathered after a class"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Why members join",
    title: "More than a gym.",
    paragraphs: [
      "For more than 40 years, The Club at Woodbridge has given individuals and families the facilities, programs and personal connections to live healthier, more active lives.",
      "After your workout, relax in the locker rooms with whirlpools, steam rooms and saunas. Your family can stay active too: Kidsports, childcare, camps, swim lessons and a state-certified preschool run at the same address."
    ],
    chips: ["Members 4 Ever coaching", "Heated indoor pool", "Spin studio", "Whirlpool, steam and sauna"],
    image: "img/training.jpg",
    alt: "A personal trainer working with a member"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Find your membership.",
    sub: "Membership options for every age. Tell us who it's for and we'll send the details for that membership.",
    groups: [
      { name: "Adult", note: "Full access to fitness, aquatics and recreation", rows: [["Adult membership", "Ages 29-59"], ["Young Adult membership", "Ages 18-28"], ["Couples", "Adult membership covers individuals and couples"]] },
      { name: "Junior & 60+", note: "Options for teens and seniors", rows: [["Junior membership", "Ages 13-17"], ["60+ membership", "Daytime-only or full-use"], ["Junior guests", "Adult members only may bring guests"]] },
      { name: "Not a member yet", note: "Non-members can join in on classes", rows: [["Group fitness class (drop-in)", "$15"], ["Any 10 classes", "$130"], ["Members", "$0"]] }
    ],
    fine: "Membership rates are shared by the membership team. Ballroom Dance is excluded from the 10-class pack. Personal training packages are non-refundable and expire 12 months after purchase. Kidsports memberships (under 13) are separate."
  },

  amenities: {
    eyebrow: "Included with membership",
    title: "What you get.",
    items: [
      "21,000 sq ft fitness center", "Cardio deck", "Free weights", "Strength machines", "Functional training areas", "Indoor track",
      "Basketball and volleyball", "Pickleball", "Racquetball and badminton", "30-bike spin studio", "Group exercise classes", "Heated indoor pool",
      "Whirlpools", "Steam rooms", "Saunas", "Personal training", "Free monthly guest passes", "Barbells Bar & Restaurant", "The Golf Den (TrackMan)", "ClassPass partner"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Next step",
    title: "Schedule a tour.",
    sub: "Tell us what you're looking for and the membership team will set up a tour and send membership details.",
    formTitle: "Schedule a tour",
    interests: ["A tour", "Adult membership", "Young Adult membership", "Junior membership", "60+ membership", "Personal training", "Group classes", "Swimming"],
    submit: "Send"
  },

  contact: {
    address: "585 Main Street, Woodbridge, NJ 07095",
    phone: "732-634-5000",
    email: "info@theclub.org",
    hours: ["Club: Mon-Thu 5am-11pm, Fri 5am-10pm, Sat-Sun 6:30am-7pm", "Fitness center & pool: Mon-Fri 5am-9pm, Sat-Sun 6:30am-7pm"]
  },

  chat: {
    tip: "Hi! Ask me about memberships, classes, the fitness center…",
    greeting: "Hi! I'm The Club at Woodbridge assistant. Ask me about memberships, the fitness center, classes, personal training or hours, and I can set up a tour.",
    suggestions: ["What memberships do you offer?", "What's in the fitness center?", "Can I bring a friend?", "Can I take a class without joining?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the membership team get back to you directly.",
    done: "Got it, {first}! I've passed this to the membership team, and you'll have an email from us in a minute. Anything else I can help with?",
    faqs: [
      { topic: "Membership options", weight: 2, keys: ["membership", "memberships", "join", "member", "sign up", "what do you offer", "options", "plans"],
        a: "We have memberships for every age:\n• Adult (ages 29-59, individuals and couples)\n• Young Adult (ages 18-28)\n• Junior (ages 13-17)\n• 60+ (daytime-only or full-use)\n• Kidsports (under 13)\n\nRates are shared by the membership team. Want me to have them send details and set up a tour? What's your name?",
        capture: true },
      { topic: "Pricing", weight: 2, keys: ["price", "cost", "how much", "rates", "monthly", "per month", "fee", "dues"],
        a: "Membership rates aren't posted online, so I'll have the membership team send you the exact rate for your age group. What's your name?",
        capture: true },
      { topic: "Fitness center", weight: 3, keys: ["fitness center", "equipment", "weights", "free weights", "cardio", "machines", "treadmill", "strength", "technogym", "square feet", "gym floor"],
        a: "Our fitness center is 21,000 square feet: a cardio deck, strength machines, free weights and functional training areas, with equipment from TechnoGym, Hammer Strength, FreeMotion, StairMaster and Star Trac. There's also an indoor track and basketball courts." },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "group exercise", "group fitness", "les mills", "zumba", "bodypump", "spin", "cycling", "yoga", "senior class"],
        a: "Group classes are free for members: Les Mills (Sprint, BodyPump, BodyCombat, BodyStep, BodyBalance, RPM), Zumba, Aqua Tone, plus senior classes like Gentle Chair Yoga and Zumba Gold. Our spin studio has 30 bikes. The monthly schedule is posted on our site." },
      { topic: "Classes without joining", weight: 5, keys: ["non-member", "nonmember", "without joining", "drop in", "drop-in", "try a class", "single class", "10 classes", "class pack"],
        a: "Non-members can drop in to a group fitness class for $15, or buy any 10 classes for $130 (Ballroom Dance excluded). Members take classes at no charge." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "partner training", "small group", "evaluation", "fit appointment"],
        a: "Our certified trainers offer one-on-one, partner and group training, in 50-minute or 25-minute sessions. All members get a free comprehensive fitness evaluation with three fit appointments. Training is arranged through our Fitness & Personal Training Director.\n\nWant me to have someone reach out? What's your name?",
        capture: true },
      { topic: "Guest passes", weight: 3, keys: ["guest", "bring a friend", "bring a guest", "friend", "guest pass", "visitor"],
        a: "Members can bring one free guest on the first Thursday of the month (a female guest) and the third Thursday (a male guest). Both must be 18 or older, and the guest stays with you. Junior members can't bring guests." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "when are you", "early", "weekend"],
        a: "Fitness center and pool: Monday to Friday 5am-9pm, Saturday and Sunday 6:30am-7pm. The club itself is open Monday to Thursday 5am-11pm, Friday 5am-10pm, and Saturday and Sunday 6:30am-7pm." },
      { topic: "Pool and recovery", weight: 3, keys: ["pool", "swim", "swimming", "lap", "sauna", "steam", "whirlpool", "locker"],
        a: "Members get year-round swimming in our heated indoor saltwater pool (about 80 degrees), with lap swimming and water exercise classes. Locker rooms have whirlpools, steam rooms and saunas." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the club", "show me around", "visit"],
        a: "We'd love to show you around! Tell us when works and the membership team will set up a tour. What's your name?",
        capture: true },
      { topic: "Family and kids", weight: 3, keys: ["kids", "child", "children", "family", "preschool", "kidsports", "camp", "daycare", "childcare"],
        a: "Yes. Kidsports (programs, childcare, camps) and a state-certified preschool run at the club, and there's a Kidsports membership for children under 13. I can have the team send details. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "directions", "parking", "woodbridge"],
        a: "We're at 585 Main Street, Woodbridge, NJ 07095. Call 732-634-5000 or email info@theclub.org." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Dana Whitfield", "Website chat · Adult membership", "Booked"], ["Marcus Ellery", "Website form · Personal training", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in The Club at Woodbridge! {asked}\n\nThe best next step is a tour: reply with a day and time that works and we'll show you the fitness center, classes and pool, and go over membership options. The fitness center and pool are open Monday to Friday 5am-9pm and weekends 6:30am-7pm.\n\nSee you soon,\nThe Club at Woodbridge\n732-634-5000"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this month's group exercise schedule.”"],
      ["Day 3", "“Want a look around first? We'll set up a tour whenever works for you.”"],
      ["Day 7", "“Members bring a free guest on the first and third Thursday of the month. Want to come by?”"]
    ],
    report: [["40", "new enquiries"], ["16", "toured the club"], ["8", "new members"], ["100%", "answered within a minute, day or night"]],
    cta: {
      title: "Want this running at the Club?",
      text: "Right now the Membership page ends with “Stay Active Your Way: Flexible 7-Day & 30-Day Memberships!” and nothing under it, no rates are listed, and the only next step is a “CONTACT US” form. Switchboard answers every membership question in seconds, captures every lead, and follows up until they tour.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
