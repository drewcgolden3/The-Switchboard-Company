/* Eastern Athletic Clubs, Long Island (one owner, two clubs):
   Blue Point, 9A Montauk Highway, Blue Point NY 11715
   Dix Hills, 854 East Jericho Turnpike, Dix Hills NY 11746
   Facts from the club's own sites, easternathleticclubs.com (pages and the
   flyer images on them) and easternathleticshealthclub.com, checked
   2026-12-22. Photos and logo are the club's own. Membership offers, holiday
   dates and personal training rates are left out: the offers are dated and
   the two sites print different training prices. */
window.CLUB = {
  slug: "eastern-athletic-clubs",
  name: "Eastern Athletic Clubs",
  shortName: "Eastern Athletic",
  monogram: "EA",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the front desk",
  website: "easternathleticclubs.com",

  colors: {
    ink: "#14161a",
    "ink-2": "#4a4e57",
    "ink-3": "#7d828c",
    paper: "#fbfaf8",
    soft: "#f2f0ec",
    line: "#e3e0da",
    accent: "#d9342c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Manrope", headingWeight: 800, headingTrack: "-0.025em" },

  nav: [["Training", "#services"], ["Tennis", "#schedule"], ["Rates", "#pricing"], ["Amenities", "#amenities"], ["Locations", "#book"]],

  hero: {
    eyebrow: "Blue Point · Dix Hills · Long Island",
    title: "Gym, tennis and courts under one roof.",
    sub: "Cardio, free weights and strength floors, indoor tennis, racquetball and pickleball, on Long Island for more than 50 years.",
    image: "img/hero.jpg",
    alt: "A member on a plate-loaded machine on the Eastern Athletic gym floor",
    position: "65% 35%",
    cta: "Get a guest pass",
    secondary: ["Find your club", "#book"],
    meta: "Blue Point (631) 363-2882 · Dix Hills (631) 271-6616"
  },

  offer: {
    label: "New members",
    title: "Your fitness assessment is on us.",
    sub: "New memberships include a complimentary Fitness or Pilates assessment with a trainer. Book it within 2 months of joining.",
    cta: "Ask about membership"
  },

  services: {
    eyebrow: "Train and play",
    title: "More than a gym floor.",
    sub: "Pick a workout, a court or both. Tennis and pickleball players do not need a membership to book.",
    items: [
      { title: "Cardio and strength", text: "Large cardio, free weight and strength training areas.", meta: "Blue Point · Dix Hills" },
      { title: "Personal training", text: "Three trainer levels, from building a fitness foundation to working around back, shoulder and other issues.", meta: "Members" },
      { title: "Indoor tennis", text: "Climate-controlled Decoturf courts, the same surface as at the U.S. Open. Lessons, leagues, season and open court time.", meta: "12 courts · Blue Point and Dix Hills" },
      { title: "Junior Tennis Academy", text: "Programs for beginner through advanced players, from Red Ball at age 5 to high school competition.", meta: "Blue Point · Dix Hills" },
      { title: "Pickleball", text: "Four regulation courts, climate-controlled, with viewing windows.", meta: "Dix Hills" },
      { title: "Racquetball", text: "A climate-controlled regulation court with viewing windows.", meta: "Dix Hills" }
    ],
    gallery: [
      ["img/floor.jpg", "The strength floor at Eastern Athletic"],
      ["img/squat.jpg", "A member squatting in front of the racks"],
      ["img/pullup.jpg", "A member doing assisted pull-ups"],
      ["img/curls.jpg", "A member curling in front of the dumbbell rack"],
      ["img/row.jpg", "A member between sets on the strength floor"]
    ]
  },

  schedule: {
    eyebrow: "Adult tennis",
    title: "A week on court.",
    sub: "Fall 2026 to spring 2027: Dix Hills Zone point play and Blue Point leagues. No membership needed.",
    days: [
      { day: "Monday", classes: [["9:30am", "Zone 3.5 to 4.0", "Dix Hills"], ["11am", "Zone 2.5", "Dix Hills"], ["6pm", "Women's doubles 3.0", "Blue Point"], ["7:30pm", "Men's doubles 4.5", "Blue Point"]] },
      { day: "Tuesday", classes: [["9:30am", "Zone 3.25", "Dix Hills"], ["9:30am", "Women's doubles 3.0", "Blue Point"], ["7:30pm", "Men's doubles 4.0", "Blue Point"], ["9pm", "Men's singles 3.5", "Blue Point"]] },
      { day: "Wednesday", classes: [["9:30am", "Zone 3.5 to 4.0", "Dix Hills"], ["10:30am", "Women's doubles 3.0", "Blue Point"], ["12:30pm", "Zone 2.75 to 3.0", "Dix Hills"], ["7:30pm", "Women's doubles 3.5", "Blue Point"], ["9pm", "Men's singles 4.0", "Blue Point"]] },
      { day: "Thursday", classes: [["9:30am", "Zone 3.0", "Dix Hills"], ["7:30pm", "Men's doubles 3.5", "Blue Point"], ["7:30pm", "Women's doubles 4.0", "Blue Point"]] }
    ]
  },

  about: {
    eyebrow: "Two clubs",
    title: "A Long Island club for more than 50 years.",
    paragraphs: [
      "Eastern Athletic Clubs are health clubs with a gym, tennis and racquetball courts inside. You'll find them in Blue Point, on Montauk Highway, and in Dix Hills, on East Jericho Turnpike.",
      "Trainers hold nationally recognized certifications or a fitness-related degree at every level, and are CPR/AED and First Aid certified."
    ],
    chips: ["Blue Point", "Dix Hills", "Tennis Junior Academy"],
    image: "img/floor.jpg",
    alt: "Members training on the Eastern Athletic strength floor"
  },

  pricing: {
    eyebrow: "Published rates",
    title: "Guest passes and court time.",
    sub: "Court fees do not include the fitness center. Membership pricing changes with promotions, so ask us for today's rate.",
    groups: [
      { name: "Guest fees", note: "Per visit, photo ID required, no cash", rows: [["Adult", "$15"], ["Junior (under 15)", "$8"]] },
      { name: "Tennis open time", note: "Per court hour, through June 2027", rows: [["Weekdays, open to 9am", "$40"], ["Weekdays, 9am to 1pm", "$50"], ["Weekdays, 1 to 4pm", "$40"], ["Weekdays, 4 to 9pm", "$90"], ["Weekdays, 9pm to close", "$40"], ["Weekends, open to 1pm", "$90"], ["Weekends, 1pm to close", "$50"]] },
      { name: "Racquetball", note: "Dix Hills, per court hour", rows: [["Weekdays to 5pm", "$10"], ["Weekdays after 5pm", "$20"], ["Weekends", "$20"]] }
    ],
    fine: "Courts can be booked up to 7 days ahead (racquetball non-members: 24 hours). Cancel at least 8 business hours ahead."
  },

  amenities: {
    eyebrow: "Inside the clubs",
    title: "Everything in one visit.",
    items: ["Cardio training area", "Free weight area", "Strength training area", "Indoor Decoturf tennis courts", "Racquetball (Dix Hills)", "Pickleball (Dix Hills)", "Personal and Pilates training", "Queenax Core and Boost classes", "Sauna and steam room", "Locker rooms and lounges", "Junior changing areas", "Junior Tennis Academy"]
  },

  quotes: null,

  book: {
    eyebrow: "Free guest pass",
    title: "Come try the club.",
    sub: "New members get a free guest pass. Tell us which club and what you want to try.",
    formTitle: "Request a guest pass",
    interests: ["Guest pass, Blue Point", "Guest pass, Dix Hills", "Membership", "Personal training", "Tennis", "Junior tennis", "Pickleball", "Racquetball"],
    submit: "Send"
  },

  contact: {
    address: "Blue Point: 9A Montauk Highway, Blue Point, NY 11715 · Dix Hills: 854 East Jericho Turnpike, Dix Hills, NY 11746",
    phone: "Blue Point (631) 363-2882 · Dix Hills (631) 271-6616",
    hours: ["Blue Point: Mon–Thu 5:30am–11pm, Fri 5:30am–8pm, Sat–Sun 6:45am–7pm", "Dix Hills: Mon–Thu 6am–11pm, Fri 6am–9pm, Sat–Sun 7am–6pm"]
  },

  chat: {
    tip: "Hours, courts or a guest pass? Ask here.",
    greeting: "Hi! I can answer questions about both Eastern Athletic clubs, Blue Point and Dix Hills. What would you like to know?",
    suggestions: ["What are your hours?", "Can I play tennis without joining?", "How do I get a guest pass?", "Where is pickleball?"],
    fallback: "I don't want to guess on that one. The front desk can answer it personally.",
    done: "Thanks, {first}! I've passed this to the front desk, and you'll have a note at {email}.",
    faqs: [
      { topic: "Membership", weight: 1, keys: ["member", "join", "price", "cost", "how much", "rate", "fee", "sign up"],
        a: "Membership pricing changes with the current promotion, so I'd rather get you today's rate than guess. New memberships include a complimentary fitness or Pilates assessment.\n\nWhat's your name?", capture: true },
      { topic: "Guest pass", weight: 3, keys: ["guest pass", "free pass", "trial", "tour", "visit"],
        a: "New members get a free guest pass, and I can set that up. What's your name?", capture: true },
      { topic: "Guest fees", weight: 3, keys: ["guest fee", "day pass", "drop in", "non member", "nonmember"],
        a: "The adult guest fee is $15 per visit and the junior fee (under 15) is $8. Bring photo ID. Cash isn't accepted, and groups are limited to 4." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "weekend"],
        a: "Blue Point: Mon–Thu 5:30am–11pm, Fri 5:30am–8pm, Sat–Sun 6:45am–7pm.\nDix Hills: Mon–Thu 6am–11pm, Fri 6am–9pm, Sat–Sun 7am–6pm.\nHoliday hours vary." },
      { topic: "Holidays", weight: 3, keys: ["holiday", "christmas", "new year", "thanksgiving", "labor day", "july 4"],
        a: "The clubs are closed July 4th, Labor Day and Christmas Day. Hours vary around other holidays, so call ahead: Blue Point (631) 363-2882, Dix Hills (631) 271-6616." },
      { topic: "Locations", weight: 2, keys: ["where", "address", "location", "directions", "blue point", "dix hills"],
        a: "Two Long Island clubs:\n• Blue Point: 9A Montauk Highway, (631) 363-2882\n• Dix Hills: 854 East Jericho Turnpike, (631) 271-6616" },
      { topic: "Tennis without joining", weight: 4, keys: ["without joining", "without a member", "need to be a member", "need a member", "membership required"],
        a: "Yes. No membership is needed for season court time, leagues or lessons. Using the fitness center takes a membership or the $15 guest fee." },
      { topic: "Tennis courts", weight: 2, keys: ["tennis", "court", "open time"],
        a: "There are 12 climate-controlled indoor Decoturf courts. Open time is $40 to $90 per court hour depending on the time, bookable up to 7 days ahead. Season court time is available too." },
      { topic: "Tennis lessons", weight: 4, keys: ["lesson", "private", "cardio tennis"],
        a: "Both clubs run adult tennis lessons, private and semi-private, and no membership is required. I can have the tennis desk send current rates for your club. What's your name?", capture: true },
      { topic: "Leagues", weight: 4, keys: ["league", "doubles", "singles", "ladder"],
        a: "Blue Point runs day and night leagues (women's and men's, 3.0 to 4.5). Dix Hills has a men's singles ladder, weeknights 9 to 11pm, levels 3.0 to 4.0. No membership needed." },
      { topic: "Junior tennis", weight: 4, keys: ["junior", "kids", "child", "my son", "my daughter", "academy"],
        a: "The Junior Tennis Academy runs at both clubs, from beginners (Red Ball starts at age 5) to tournament players. No membership is needed for programs. Want the schedule? What's your name?", capture: true },
      { topic: "Pickleball", weight: 4, keys: ["pickleball", "pickle ball"],
        a: "Pickleball is at Dix Hills: four regulation courts, climate-controlled, with viewing windows. Membership is not required to play." },
      { topic: "Racquetball", weight: 4, keys: ["racquetball", "racket ball", "raquetball"],
        a: "Dix Hills has a regulation racquetball court. It's $10 an hour on weekdays until 5pm, and $20 after 5pm and on weekends. Non-members also pay the $15 guest fee." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "pilates", "coach", "assessment"],
        a: "There are three trainer levels, and new memberships include a complimentary fitness or Pilates assessment. Training is for members.\n\nWant someone to set up a session? What's your name?", capture: true },
      { topic: "Amenities", weight: 3, keys: ["sauna", "steam", "locker", "amenit"],
        a: "The clubs have sauna and steam rooms, locker rooms and lounges, along with cardio, free weight and strength areas." }
    ]
  },

  bts: {
    sampleTopic: "Guest pass, Dix Hills",
    recentLeads: [["Nicole Harmon", "Website chat · Junior tennis", "Booked"], ["Derek Lindqvist", "Website form · Membership", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Eastern Athletic. {asked}\n\nReply with the club and a time that works and we'll have you in.\n\nBlue Point: (631) 363-2882\nDix Hills: (631) 271-6616\n\nSee you soon,\nEastern Athletic Clubs"
    },
    followups: [
      ["Day 1", "“Still thinking it over, {first}? Your guest pass is waiting.”"],
      ["Day 3", "“Blue Point or Dix Hills? Tell us a time and we'll show you around.”"],
      ["Day 7", "“Want to try a court too? We can set that up with your visit.”"]
    ],
    report: [["60", "new enquiries"], ["26", "came in for a visit"], ["11", "new members"], ["2", "clubs, one inbox"]],
    cta: {
      title: "Want this running at Eastern Athletic?",
      text: "Switchboard answers questions in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
