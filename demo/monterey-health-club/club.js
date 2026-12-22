/* The Monterey Health Club, 175 East 96th Street, New York, NY 10128. One location.
   Facts from themontereyhealthclub.com (home page and /policies/), checked 2026-12-21.
   Photos and logo are the club's own (its stock images are not used). The 2019 class
   PDF in the site's media library is no longer linked, so no class times are shown.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "monterey-health-club",
  name: "Monterey Health Club",
  shortName: "Monterey",
  monogram: "M",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "the General Manager",
  website: "themontereyhealthclub.com",

  colors: {
    ink: "#231f20",
    "ink-2": "#55504f",
    "ink-3": "#7d7979",
    paper: "#ffffff",
    soft: "#f3f3f2",
    line: "#dedcdb",
    accent: "#ab0033",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Figtree", headingWeight: 300, headingTrack: "-0.015em" },

  nav: [["Training & lessons", "#services"], ["Pool", "#pool"], ["Classes", "#classes"], ["Membership", "#pricing"], ["Visit", "#book"]],

  hero: {
    eyebrow: "175 East 96th Street, Upper East Side",
    title: "Swim, train and steam under one roof.",
    sub: "A heated indoor pool, a full-service gym, sauna and steam rooms, group classes and a children's play space.",
    image: "img/hero.jpg",
    alt: "Lap lanes of the indoor pool at Monterey Health Club under an arched skylight",
    position: "50% 60%",
    cta: "Plan a visit",
    secondary: ["Membership rates", "#pricing"],
    meta: "212.996.8200"
  },

  offer: null,

  services: {
    eyebrow: "By appointment",
    title: "More than a gym floor.",
    sub: "Lessons, one-on-one coaching and private rentals, arranged with the General Manager for an additional fee.",
    items: [
      { title: "Personal training", text: "One-on-one sessions at the club. Members may also bring their own trainer, with certifications and paperwork on file, for $15 a session.", meta: "Personal training" },
      { title: "Swim lessons", text: "Lessons in the club's heated indoor pool.", meta: "Swim lessons" },
      { title: "Pilates", text: "Pilates by appointment, in addition to the Pilates group class.", meta: "Pilates" },
      { title: "Private parties", text: "The pool, the group fitness studio and the BBQs can be rented for private parties.", meta: "Private party" }
    ]
  },

  schedule: null,

  about: {
    eyebrow: "The club",
    title: "On East 96th Street.",
    paragraphs: [
      "Monterey is a swim and health club on the Upper East Side: pool, gym, functional training studio, group fitness, sauna and steam in one place, with towel service.",
      "Residents of The Monterey have their own annual rate, and the club is open to the neighbourhood on a standard membership."
    ],
    image: "img/desk.jpg",
    alt: "The front desk and entry hall at Monterey Health Club"
  },

  pricing: {
    eyebrow: "Membership",
    title: "Membership rates.",
    sub: "Three terms to choose from.",
    groups: [
      { name: "Standard", rows: [["One year", "$995"], ["Six months", "$650"], ["Three months", "$339"]] },
      { name: "Monterey residents", rows: [["One year", "$895"], ["Six months", "$650"], ["Three months", "$339"]] }
    ],
    fine: "Guests are $15 per guest per day with a waiver, up to three per member per day, and come with a member. Personal training, Pilates and swim lessons are extra."
  },

  amenities: {
    eyebrow: "Amenities",
    title: "Also at the club.",
    items: ["Heated indoor swimming pool", "Sauna and steam rooms", "Full-service gym", "Functional training studio", "Group fitness classes", "Towel service", "Children's play space", "Handicap accessible"]
  },

  quotes: null,

  book: {
    eyebrow: "Visit",
    title: "Come see the pool.",
    sub: "Tell us what you're interested in and someone from the club will be in touch.",
    formTitle: "Plan a visit",
    interests: ["Membership", "Personal training", "Swim lessons", "Pilates", "Group fitness classes", "Private party"],
    submit: "Send"
  },

  contact: {
    address: "175 East 96th Street, New York, NY 10128",
    phone: "212.996.8200",
    hours: ["Monday to Thursday, 6am to 10pm", "Friday, 6am to 9pm", "Saturday and Sunday, 9am to 6pm"]
  },

  /* Sections drawn by site.js */
  extra: {
    hours: [
      { name: "Gym", rows: [["Mon to Thu", "6am to 10pm"], ["Friday", "6am to 9pm"], ["Sat and Sun", "9am to 6pm"]] },
      { name: "Pool", rows: [["Mon to Fri", "6am to 11am"], ["Mon to Thu", "4:30 to 10pm"], ["Friday", "4:30 to 9pm"], ["Sat and Sun", "9am to 6pm"]] },
      { name: "Play space", rows: [["Mon to Fri", "2 to 5pm"], ["Sat and Sun", "12 to 3pm"]] }
    ],
    pool: {
      title: "The pool.",
      text: "Heated, indoors and fully accessible, open mornings and evenings on weekdays and through the day at weekends. Reservations are required during certain hours, so check with the club.",
      rules: ["A lifeguard must be poolside for anyone to swim.", "Lap swimming is limited to 20 minutes while others are waiting.", "Shoulder-length or longer hair needs a bathing cap.", "A parent or guardian is in the water with each non-swimmer."]
    },
    gym: {
      title: "The gym floor.",
      text: "Cardio and weight equipment, plus a functional training studio.",
      image: "img/floor.jpg",
      alt: "A row of treadmills with screens on the Monterey gym floor",
      lists: [
        ["Cardio", ["Treadmills", "Ellipticals", "Upright and recumbent bikes", "Stair mill", "Spin bikes", "Rowing machine"]],
        ["Strength", ["Free weight dumbbells", "Cable and Smith machines", "Shoulder, chest and leg press", "Lat and low row machines", "Arm and leg curl and extension", "Lower back, ab and rotary torso"]]
      ]
    },
    classes: { title: "Group classes.", text: "Led by instructors, for all skill levels. Ask the club for the current timetable.", list: ["Cardio Sculpt", "Total Body", "Yoga", "Pilates", "Stretch and Alignment"] },
    family: {
      title: "Bring the kids.",
      text: "A child-friendly play space, available to members at no extra cost while they exercise. A parent stays in the club.",
      image: "img/play.jpg",
      alt: "Soft blocks, a tunnel and basketball hoops in the children's play space",
      note: "Under-16s are not permitted on the gym floor or equipment."
    }
  },

  chat: {
    tip: "Questions about the pool, lessons or membership? Ask here.",
    greeting: "Hi! I'm the Monterey Health Club assistant. Ask me about membership, the pool, swim lessons, training or hours.",
    suggestions: ["Do you offer swim lessons?", "How much is membership?", "When is the pool open?", "Can I bring a guest?"],
    fallback: "I don't want to guess on that one, so I'll have someone at the club get back to you.",
    done: "Got it, {first}. I've passed this to the General Manager and you'll hear back. Anything else I can help with?",
    faqs: [
      { topic: "Membership rates", keys: ["membership", "how much", "price", "cost", "rates", "join", "member", "annual", "sign up"],
        a: "Standard membership:\n• One year: $995\n• Six months: $650\n• Three months: $339\n\nMonterey residents pay $895 for a year; the six and three month rates are the same.",
        follow: "Can I bring a guest?" },
      { topic: "Monthly option", weight: 3, keys: ["monthly", "month to month", "per month", "one month", "day pass"],
        a: "The club publishes one year, six month and three month memberships ($995, $650 and $339 standard). For anything shorter, the General Manager can tell you. What's your name?", capture: true },
      { topic: "Pool hours", weight: 3, keys: ["pool", "swim hours", "lap swim", "laps"],
        a: "The heated indoor pool is open:\n• Mon to Fri 6am to 11am\n• Mon to Thu 4:30 to 10pm\n• Fri 4:30 to 9pm\n• Sat and Sun 9am to 6pm\nReservations are required during certain hours." },
      { topic: "Swim lessons", weight: 5, keys: ["swim lesson", "lessons", "learn to swim", "teach", "swimming class"],
        a: "Yes, swim lessons are offered for an additional fee and arranged through the General Manager. What's your name, so they can send you the details?", capture: true },
      { topic: "Personal training", weight: 4, keys: ["personal train", "trainer", "one on one", "coach"],
        a: "Personal training is offered for an additional fee, arranged through the General Manager. You may also bring your own trainer for $15 a session, with certifications on file. What's your name, so they can follow up?", capture: true },
      { topic: "Pilates", weight: 4, keys: ["pilates", "reformer"],
        a: "Pilates is one of the group classes, and it is also offered by appointment for an additional fee. To set up a session, what's your name?", capture: true },
      { topic: "Group classes", weight: 2, keys: ["class", "classes", "yoga", "cardio sculpt", "total body", "stretch", "schedule", "timetable", "spin"],
        a: "Group classes include Cardio Sculpt, Total Body, Yoga, Pilates, and Stretch and Alignment. Class times aren't posted online, so I can have someone send you the current timetable.", follow: "Send me the timetable" },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "weekend"],
        a: "Gym hours:\n• Mon to Thu 6am to 10pm\n• Fri 6am to 9pm\n• Sat and Sun 9am to 6pm\nThe pool and play space have their own hours." },
      { topic: "Play space", weight: 4, keys: ["play space", "playroom", "childcare", "child care", "babysit", "kids", "children", "playgroup"],
        a: "There's a children's play space, at no extra cost for members while they exercise. Posted hours are Mon to Fri 2 to 5pm and weekends 12 to 3pm; please confirm with the front desk at 212.996.8200. Under-16s aren't permitted on the gym floor." },
      { topic: "Guests", weight: 3, keys: ["guest", "bring a friend", "friend"],
        a: "Yes. Guests are $15 per guest per day, each signs a waiver, they come with a member, and the limit is three per member per day." },
      { topic: "Sauna and amenities", weight: 3, keys: ["sauna", "steam", "towel", "amenities", "accessible", "wheelchair"],
        a: "The club has sauna and steam rooms, towel service, a heated indoor pool, a functional training studio and a play space, and it is handicap accessible." },
      { topic: "Private party", weight: 4, keys: ["party", "parties", "rent", "rental", "birthday", "event"],
        a: "The pool, group fitness studio and BBQs are available for private party rentals. The General Manager has the rates. What's your name?", capture: true },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "directions", "96th"],
        a: "We're at 175 East 96th Street, New York, NY 10128. Phone 212.996.8200." },
      { topic: "Tour", weight: 4, keys: ["tour", "visit", "come by", "look around", "timetable"],
        a: "Happy to have someone follow up. What's your name?", capture: true }
    ]
  },

  bts: {
    sampleTopic: "Swim lessons",
    recentLeads: [["Priya Raman", "Website chat · Membership", "Booked"], ["Owen Castellano", "Website form · Personal training", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}",
      body: "Hi {first},\n\nThanks for your interest in Monterey Health Club. {asked}\n\nWe're at 175 East 96th Street. Reply with a time that works and we'll show you around the pool and gym.\n\nMonterey Health Club\n212.996.8200"
    },
    followups: [
      ["Day 1", "“Any questions about lessons, training or membership, {first}? Just reply here.”"],
      ["Day 3", "“Want to see the pool first? Tell us a time that suits you.”"],
      ["Day 7", "“A three month membership is $339 if you'd like to try the club. Shall we set it up?”"]
    ],
    report: [["32", "new enquiries"], ["12", "came in for a visit"], ["4", "new members"], ["$3,980", "in new annual memberships (4 at $995)"]],
    cta: {
      title: "Want this running at Monterey?",
      text: "Switchboard answers questions in seconds, captures every enquiry and follows up.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
