/* Stadium Tennis Center at Mill Pond Park, 725 Gateway Center Blvd, Bronx NY 10451.
   One location. Facts from stadiumtennisnyc.com (home, /court-rentals,
   /pickeball, /private-lessons, /adult-tennis-programs, /adult-program-schedule,
   /junior-tennis-programs, /summer-tennis-camps, /coaches, /contact),
   checked 2026-12-22. Photos and logo are the club's own. Cardio, clinic and
   junior program prices are not published; don't add them. */
window.CLUB = {
  slug: "stadium-tennis-center",
  name: "Stadium Tennis Center",
  shortName: "Stadium Tennis",
  monogram: "STC",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "Andy",
  website: "stadiumtennisnyc.com",

  colors: {
    ink: "#07203f",
    "ink-2": "#48586e",
    "ink-3": "#7a8799",
    paper: "#ffffff",
    soft: "#f3f5f1",
    line: "#e1e6e0",
    accent: "#0a4d93",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Manrope", headingWeight: 700, headingTrack: "-0.025em" },

  nav: [["Programs", "#services"], ["Adult schedule", "#schedule"], ["Courts & rates", "#pricing"], ["The center", "#about"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Mill Pond Park · Bronx, NY",
    title: "Sixteen courts on the Harlem River.",
    sub: "Indoor and outdoor tennis minutes from Manhattan, just south of Yankee Stadium. Twelve courts go under the dome from October through April.",
    image: "img/hero.jpg",
    alt: "Rows of blue tennis courts beside the Harlem River at Stadium Tennis Center",
    position: "40% 70%",
    cta: "Ask about a program",
    secondary: ["Court rates", "#pricing"],
    meta: "Indoor 8am to 10pm · Outdoor 8am to 8pm · (718) 665-4684"
  },

  offer: null,

  services: {
    eyebrow: "Programs",
    title: "For every age and level.",
    sub: "Junior and adult programs, private lessons, camps, court time and pickleball.",
    items: [
      { title: "Junior programs", text: "Quickstart for ages 3 to 7, Junior Development for ages 6 to 12, and Elite High Performance for advanced players. All classes need advance registration.", meta: "Ages 3 and up" },
      { title: "Adult clinics", text: "Drill-based instruction and doubles match play, plus Cardio Tennis, live ball and a Friday doubles mixer.", meta: "Beginner to advanced" },
      { title: "Private lessons", text: "Private and semi-private lessons. Lesson packages reserve your preferred day and time at a savings over one-off lessons.", meta: "From $200 an hour" },
      { title: "Summer camps", text: "Tiny Tots, Junior Development and High Performance camps. 2027 camp runs June 7 to August 27, full and half day.", meta: "Ages 3 to 17" },
      { title: "Court rentals", text: "Hourly courts and seasonal courts with a set day and time, plus Off Peak Play memberships.", meta: "Indoor season Oct to Apr" },
      { title: "Pickleball", text: "Four pickleball courts, by reservation only, with a two hour minimum.", meta: "From $50 an hour" }
    ],
    gallery: [
      ["img/dome.jpg", "The white tennis dome on the Harlem River"],
      ["img/reflection.jpg", "The dome reflected in the water next to the brick clubhouse"],
      ["img/building.jpg", "The arched brick clubhouse at Stadium Tennis Center"]
    ]
  },

  schedule: {
    eyebrow: "2026–27 indoor season",
    title: "Adult program schedule.",
    sub: "October through April. Indoor sessions meet at the same time each week, so you can lock in your tennis in advance.",
    days: [
      { day: "Monday", classes: [["7:30–9pm", "Evening Clinic, Intermediate", ""], ["7:30pm", "Evening Clinic, Advanced", ""]] },
      { day: "Tuesday", classes: [["9–11am", "Morning Clinic, Intermediate", ""], ["11am–12pm", "Beginner Clinic", ""], ["7:30–9pm", "Live Ball, Int./Advanced", ""]] },
      { day: "Wednesday", classes: [["8:30–10:30am", "Morning Clinic, Advanced", ""], ["7–8pm", "Beginner Clinic", ""]] },
      { day: "Thursday", classes: [["7:30–9pm", "Clinic, Adv. Beginner/Low Int.", ""]] },
      { day: "Friday", classes: [["8–10am", "Morning Clinic, Advanced", ""], ["7–9pm", "Doubles Mixer, Int./Advanced", ""]] },
      { day: "Saturday", classes: [["8am–12pm, hourly", "Cardio Tennis, Low Int. to Adv.", ""], ["12–1pm", "Beginner Clinic", ""], ["1–2:30pm", "Clinic, Adv. Beginner/Low Int.", ""], ["3–4:30pm", "Live Ball, Int./Advanced", ""]] }
    ]
  },

  about: {
    eyebrow: "The center",
    title: "A full tennis club, minutes from Manhattan.",
    paragraphs: [
      "Sixteen tennis courts, twelve of them indoors from October through April under a dome with high ceilings and spacious backcourts, plus four pickleball courts.",
      "The coaching team includes former college and professional-circuit players. Coaches and administrators are Safe Play Certified through the USTA program created with the U.S. Center for SafeSport."
    ],
    chips: ["Andy Stuber, Adult Tennis Director", "Chris DeStefano, Junior Co-Director", "Balazs “Baloo” Turcsik, Junior Co-Director"],
    image: "img/coaches.jpg",
    alt: "Junior Program Co-Directors Chris DeStefano and Balazs Turcsik"
  },

  pricing: {
    eyebrow: "Courts and rates",
    title: "Published rates.",
    sub: "Court rates are for the 2026–27 indoor season, October through April.",
    groups: [
      { name: "Hourly courts", note: "Weekdays", rows: [["8am–3pm, reserved", "$75/hr"], ["12–3pm, unreserved", "$55/hr"], ["12–3pm, seniors, unreserved", "$45/hr"], ["3–9pm", "$125/hr"], ["9–10pm", "$95/hr"]] },
      { name: "Weekends", note: "And holidays", rows: [["8am–6pm", "$125/hr"], ["6–10pm", "$75/hr"]] },
      { name: "Off Peak Play", note: "Limited, unreserved off-peak hours", rows: [["Single month", "$300"], ["Three months", "$850"], ["Full indoor season", "$1,750"], ["South Bronx resident, monthly", "$165"], ["Guest fee", "$35/hr"]] },
      { name: "Private lessons", note: "One hour", rows: [["Staff Pro", "$200–225"], ["Senior / Head Pro", "$230–245"], ["Master Pro", "$250–275"]] },
      { name: "Semi-private", note: "Per person", rows: [["Staff Pro", "$125–135"], ["Senior / Head Pro", "$135–150"], ["Master Pro", "$150–165"]] },
      { name: "Pickleball", note: "Indoor, 2 hour minimum", rows: [["Weekdays 8am–12pm", "$55/hr"], ["Weekdays 12–2pm", "$50/hr"], ["Weekdays 2–4pm", "$55/hr"], ["Sat and Sun 8–10pm", "$50/hr"]] }
    ],
    fine: "Off Peak Play is paid in full before the month begins and is for individual players. South Bronx resident rate requires proof of residence."
  },

  amenities: {
    eyebrow: "At the center",
    title: "Everything on site.",
    items: ["12 indoor courts under the dome, October to April", "16 tennis courts in all", "4 pickleball courts", "Clubhouse with pro shop", "Light snacks and beverages", "Tournaments and adult leagues", "Game arranging", "Birthday parties and private events", "Near Metro-North Yankees–E153rd St and the B, D, 4, 5 and 2 trains"]
  },

  quotes: null,

  book: {
    eyebrow: "Get on court",
    title: "Come see the center.",
    sub: "Tell us what you're interested in and the team will get back to you.",
    formTitle: "Request placement or a tour",
    interests: ["Adult clinics", "Junior programs", "Private lessons", "Seasonal court", "Off Peak Play", "Summer camp", "Pickleball", "A tour"],
    submit: "Send request"
  },

  contact: {
    address: "725 Gateway Center Blvd (formerly Exterior St), Bronx, NY 10451",
    phone: "(718) 665-4684",
    email: "info@stadiumtennisnyc.com",
    hours: ["Indoor, Oct–Apr: 8am–10pm", "Outdoor, May–Sept: 8am–8pm"]
  },

  chat: {
    tip: "Questions about courts, clinics or juniors? Ask here.",
    greeting: "Hi! I'm the Stadium Tennis Center assistant. Ask me about court rates, adult clinics, junior programs, lessons or pickleball.",
    suggestions: ["How much is a court?", "Do you have beginner clinics?", "What junior programs are there?", "How do I get there?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have someone at Stadium Tennis get back to you.",
    done: "Got it, {first}! I've passed this to the team and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Court rates", keys: ["court", "rent", "rates", "how much", "price", "cost", "hourly", "book a"],
        a: "2026–27 indoor season hourly rates:\n• Weekdays 8am–3pm: $75 reserved\n• Weekdays 12–3pm: $55 unreserved ($45 seniors)\n• Weekdays 3–9pm: $125, 9–10pm: $95\n• Weekends and holidays 8am–6pm: $125, 6–10pm: $75\n\nYou can rent online on the center's site or call (718) 665-4684.",
        follow: "Is there an off peak membership?" },
      { topic: "Seasonal court", weight: 3, keys: ["seasonal", "season court", "same time every week", "contract time"],
        a: "A seasonal indoor court guarantees a set day and time, October through April. A few full and partial seasons are still listed for 2026–27, with very limited availability.\n\nWant someone to check your preferred days and times? What's your name?", capture: true },
      { topic: "Off Peak Play", weight: 3, keys: ["off peak", "off-peak", "membership", "member", "opp", "join"],
        a: "Off Peak Play is a limited monthly membership for unreserved off-peak hours:\n• Single month: $300\n• Three months: $850\n• Full indoor season: $1,750\n• South Bronx residents: $165 a month\n\nWeekdays 7–9am and 12–3pm; weekends and holidays 7–9am and 6–10pm." },
      { topic: "Adult clinics", weight: 2, keys: ["adult", "clinic", "beginner", "intermediate", "advanced", "live ball", "doubles", "mixer"],
        a: "Adult indoor sessions include clinics for beginner through advanced, live ball, Saturday Cardio Tennis and a Friday doubles mixer. Beginner clinics are Tuesday 11am, Wednesday 7pm and Saturday 12pm.\n\nWant Andy, the Adult Tennis Director, to help place you? What's your name?", capture: true },
      { topic: "Cardio Tennis", weight: 3, keys: ["cardio", "workout", "fitness"],
        a: "Cardio Tennis runs Saturday mornings in hourly sessions from 8am to 12pm, low intermediate to advanced. It's drills and games with constant footwork. To reserve, call (718) 665-4684." },
      { topic: "Junior programs", weight: 3, keys: ["junior", "kid", "child", "son", "daughter", "quickstart", "youth", "high performance"],
        a: "• Quickstart, ages 3–7\n• Junior Development, ages 6–12\n• Elite High Performance, for the most advanced players\n\nAll classes need advance registration and most times fill before the season. Want a Junior Program Director to help with placement? What's your name?", capture: true },
      { topic: "Summer camp", weight: 3, keys: ["camp", "summer"],
        a: "2027 summer camp runs June 7 to August 27, weekdays 9am to 4pm, with full and half day options: Tiny Tots (3–4), Junior Development (5–10) and High Performance (7–17).\n\nWant camp details sent to you? What's your name?", capture: true },
      { topic: "School vacation camp", weight: 3, keys: ["vacation", "holiday camp", "school break", "spring break", "winter break", "mini camp"],
        a: "School vacation mini-camps are $200 for a full day (10am to 3pm) or $125 for a half day. Space is first-come, first-served.\n\nWant someone to confirm dates for you? What's your name?", capture: true },
      { topic: "Private lessons", weight: 3, keys: ["private", "lesson", "semi", "coach", "one on one"],
        a: "One-hour private lessons run $200–225 with a Staff Pro, $230–245 with a Senior or Head Pro and $250–275 with a Master Pro. Semi-private is $125–165 per person. Packages save compared with one-off lessons.\n\nWant someone to set one up? What's your name?", capture: true },
      { topic: "Pickleball", weight: 3, keys: ["pickle"],
        a: "There are four pickleball courts, by reservation only with a two hour minimum:\n• Weekdays 8am–12pm and 2–4pm: $55 an hour\n• Weekdays 12–2pm: $50 an hour\n• Saturday and Sunday 8–10pm: $50 an hour" },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time"],
        a: "Indoor hours are 8am to 10pm (October to April). Outdoor hours are 8am to 8pm (May to September)." },
      { topic: "Location", weight: 3, keys: ["where", "address", "location", "directions", "get there", "subway", "train", "metro", "yankee"],
        a: "725 Gateway Center Blvd (formerly Exterior Street), Bronx, NY 10451, on the Harlem River just south of Yankee Stadium. Metro-North Yankees–E153rd is 13 minutes from Grand Central, and the B, D, 4, 5 and 2 trains are within a 10 minute walk." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "visit", "stop by", "come by", "party", "birthday", "event"],
        a: "We'd be glad to show you around or talk through a party or private event. What's your name?", capture: true }
    ]
  },

  bts: {
    sampleTopic: "Junior programs",
    recentLeads: [["Nicole Harmon", "Website chat · Adult clinics", "Booked"], ["Derek Sullivan", "Website form · Seasonal court", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Stadium Tennis Center! {asked}\n\nWe're at 725 Gateway Center Blvd in the Bronx, open 8am to 10pm through the indoor season. Reply with a time that works and we'll show you around.\n\nSee you on court,\nStadium Tennis Center\n(718) 665-4684"
    },
    followups: [
      ["Day 1", "“Still thinking it over, {first}? Here's the current program schedule.”"],
      ["Day 3", "“Want to see the courts first? Tell us a time and we'll set up a visit.”"],
      ["Day 7", "“Classes fill up, {first}. Want us to help place you at the right level?”"]
    ],
    report: [["40", "new enquiries"], ["17", "placement requests"], ["7", "new players enrolled"], ["5", "court or lesson bookings"]],
    cta: {
      title: "Want this running at Stadium Tennis?",
      text: "Switchboard answers questions in seconds, captures every lead, and follows up.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
