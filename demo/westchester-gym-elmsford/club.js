/* The Westchester Gym, 150 Clearbrook Road, Elmsford NY 10523. One location.
   Facts from thewestchestergym.com (/, /about-us, /classes, /contact-us), the
   class schedule image on /classes (Rev. 5.6.25) and the club's Club Automation
   join page (westchester.clubautomation.com), checked 2026-12-21. Opening hours
   are not published, so none are shown. Photos and logo are the club's own.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "westchester-gym-elmsford",
  name: "The Westchester Gym",
  shortName: "Westchester Gym",
  monogram: "TWG",
  logo: "img/logo.png",
  contactPerson: "Alyson",
  website: "thewestchestergym.com",

  colors: {
    ink: "#10120e", "ink-2": "#474c41", "ink-3": "#6f7568",
    paper: "#ffffff", soft: "#f3f4ef", line: "#dcdfd4",
    accent: "#69b41f", "accent-ink": "#0c1006"
  },
  fonts: { heading: "Oswald", body: "Source Sans 3", headingWeight: 600, headingTrack: "0", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Classes", "#schedule"], ["Memberships", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "150 Clearbrook Road, Elmsford",
    title: "Weights, classes and racquetball.",
    sub: "A full gym with group classes, personal training, a basketball court and simple memberships from $14 a week.",
    image: "img/hero.jpg",
    alt: "The front desk at The Westchester Gym, with the cardio room to the left and glass racquetball courts to the right",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See the class schedule", "#schedule"],
    meta: "(914) 909-9444"
  },

  offer: {
    label: "Ask at the desk",
    title: "Ask how to work out for free.",
    sub: "Using your insurance, or by working out with our personal trainer.",
    cta: "Ask us how"
  },

  services: {
    eyebrow: "Not just a gym, a club",
    title: "What's under one roof.",
    sub: "Friendly staff and members who make the place feel like a club.",
    items: [
      { title: "Weight room and turf room", text: "Free weights and weight machines, dumbbells, squat racks, TRX and more." },
      { title: "Cardio room", text: "Treadmills, bikes, stair masters and rowing machines, with TVs." },
      { title: "Three racquetball courts", text: "With racquetball memberships, and court reservations for members who have them." },
      { title: "Basketball court", text: "The main court is also used for volleyball, badminton and pickleball." },
      { title: "Group classes", text: "Spin, Pilates, Zumba, yoga, body sculpt, boot camp, kickboxing and Tabata, led by instructors." },
      { title: "Personal training", text: "Every membership comes with a free fitness orientation by a certified trainer. Training packages are available." }
    ],
    gallery: [
      ["img/weights.jpg", "A long rack of dumbbells in the weight room"],
      ["img/cardio.jpg", "Treadmills and bikes in the cardio room"],
      ["img/courts.jpg", "Glass doors to the racquetball courts"]
    ]
  },

  schedule: {
    eyebrow: "Group classes",
    title: "The week in classes.",
    sub: "Group fitness classes are part of membership. The front desk has the latest changes.",
    days: [
      { day: "Monday", classes: [["8:15am", "Cycle Spin", "Sue"], ["9:15am", "Body Sculpt", "Carl"], ["4:30pm", "Pilates", "Iz"], ["5:30pm", "Zumba", "Annia"]] },
      { day: "Tuesday", classes: [["5:45am", "Cycle Spin", "Marla"], ["8:30am", "Cycle Spin", "Laurie"], ["9:30am", "Body Sculpt", "Laurie"], ["4:30pm", "Boot Camp", "Marie"]] },
      { day: "Wednesday", classes: [["9:00am", "Cycle Burn", "Sue"], ["9:30am", "Cardio Circuit", "Marie"], ["10:30am", "Pilates", "Marie"], ["5:30pm", "Zumba", "Annia"]] },
      { day: "Thursday", classes: [["5:45am", "Cycle Spin", "Marla"], ["8:30am", "Cycle Spin", "Sue"], ["9:30am", "Body Sculpt", "Laurie"], ["4:30pm", "Cardio Sculpt", "Marie"], ["5:30pm", "Body Sculpt", "Iz"]] },
      { day: "Friday", classes: [["8:15am", "Pilates", "Iz"], ["9:00am", "Cycle Spin", "Laurie"], ["9:30am", "Kickboxing", "Carl"]] },
      { day: "Saturday", classes: [["8:15am", "Yoga", "Marla"], ["9:30am", "Zumba", "Annia"], ["9:30am", "Cycle Burn", "Sue"], ["10:30am", "Tabata", "Delimar"]] },
      { day: "Sunday", classes: [["8:30am", "Yoga", "Marla"], ["9:15am", "Cycle Spin", "Sue"]] }
    ]
  },

  about: {
    eyebrow: "About the gym",
    title: "A gym for everyone.",
    paragraphs: [
      "The Westchester Gym is your home for fitness, health, sports and weight loss support in a friendly, comfortable and motivating place.",
      "Members come from Elmsford, Hawthorne, Valhalla, Sleepy Hollow, Tarrytown, White Plains and the rest of the county. You won't see a “type” here: everyone is at a different point and gets there their own way."
    ],
    image: "img/logo-white.png",
    alt: "The Westchester Gym logo"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Weekly or monthly. No cancellation fee.",
    sub: "Everyone pays the same price.",
    groups: [
      { name: "Weekly", note: "Classes, locker rooms, a free fitness assessment and court reservations", rows: [["Regular", "$14.00"], ["Racquetball", "$24.75"]] },
      { name: "Monthly", note: "Billed by the month", rows: [["Regular", "$56.99"], ["Racquetball", "$106.99"]] },
      { name: "12 months", note: "Gym, classes, locker rooms, racquetball and basketball reservations", rows: [["Every 12 months", "$570.00"]] }
    ],
    fine: "Starting prices from the club's online join page. Tax and additional fees may apply. Month-to-month Regular includes classes, a free fitness assessment and the basketball court."
  },

  amenities: null,

  quotes: {
    eyebrow: "Members",
    title: "In their words.",
    items: [
      ["Love the weight room. Front desk very friendly. Facility is very clean. Worth the travel.", "Manny LaMaquina, member"],
      ["It's very clean and rarely crowded because of the hours.", "Freddie Leatham, member"],
      ["Absolutely great gym, especially for us racquetballers! Glad we found it & joined.", "Lawrence Brown, racquetball member"]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see the gym.",
    sub: "Tell us what you're interested in and we'll get back to you.",
    formTitle: "Plan your first visit",
    interests: ["Weekly membership", "Monthly membership", "Racquetball", "Group classes", "Personal training", "Using my insurance"],
    submit: "Send"
  },

  contact: {
    address: "150 Clearbrook Road, Elmsford, NY 10523",
    phone: "(914) 909-9444",
    email: "thewestchestergym@gmail.com"
  },

  chat: {
    tip: "Questions about prices, classes or racquetball? Ask here.",
    greeting: "Hi! I'm the Westchester Gym assistant. Ask me about memberships, classes, racquetball or personal training.",
    suggestions: ["How much is a membership?", "Do you have racquetball courts?", "What classes are on Saturday?", "Can I use my insurance?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have someone at the gym get back to you.",
    done: "Got it, {first}! I've passed this to the gym and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "sign up", "rates", "fees"],
        a: "Everyone pays the same price:\n• Weekly: $14.00 a week\n• Month to month: $56.99 a month\n• 12 months: $570.00\n\nRacquetball memberships are $24.75 a week or $106.99 a month. Tax and fees may apply.", follow: "Is there a cancellation fee?" },
      { topic: "Weekly membership", weight: 3, keys: ["weekly", "per week", "a week", "one week"],
        a: "The weekly membership starts at $14.00 and includes the gym, group fitness classes, a free fitness assessment, locker rooms, and racquetball and basketball reservations." },
      { topic: "Cancelling", weight: 3, keys: ["cancel", "cancellation", "contract", "commitment", "month to month"],
        a: "There's no cancellation fee. You can go weekly at $14.00 or month to month at $56.99." },
      { topic: "Racquetball", weight: 3, keys: ["racquetball", "racketball", "court"],
        a: "Yes, there are 3 racquetball courts. Racquetball memberships start at $24.75 a week or $106.99 a month, and include the gym and classes.", follow: "Do you have a basketball court?" },
      { topic: "Basketball and pickleball", weight: 4, keys: ["basketball", "pickleball", "volleyball", "badminton"],
        a: "There's a basketball court, and the main court is also used for volleyball, badminton and pickleball. For open times, ask the front desk at (914) 909-9444." },
      { topic: "Insurance", weight: 3, keys: ["insurance", "for free", "silver sneakers", "silversneakers", "reimburse"],
        a: "The gym asks members to check with them about working out for free using insurance, or by working out with the personal trainer. It depends on your plan, so someone should confirm it with you. What's your name?", capture: true },
      { topic: "Group classes", weight: 1, keys: ["class", "schedule", "zumba", "pilates", "yoga", "boot camp", "bootcamp", "kickboxing", "tabata", "sculpt"],
        a: "Classes include spin, Pilates, Zumba, yoga, body sculpt, boot camp, kickboxing and Tabata. Ask me about a day, like \"what's on Tuesday?\"" },
      { topic: "Spin", weight: 3, keys: ["spin", "cycling", "cycle"],
        a: "Spin and cycle classes:\n• Mon 8:15am\n• Tue 5:45am and 8:30am\n• Wed 9:00am\n• Thu 5:45am and 8:30am\n• Fri 9:00am\n• Sat 9:30am\n• Sun 9:15am" },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "coach", "assessment", "orientation"],
        a: "All memberships come with a free fitness orientation by a certified trainer, and personal training packages are available. Want someone to set you up? What's your name?", capture: true },
      { topic: "Equipment", weight: 2, keys: ["weights", "equipment", "treadmill", "squat", "dumbbell", "cardio", "rowing", "stair"],
        a: "There's a weight room and turf room with free weights, machines, squat racks and TRX, plus a cardio room with treadmills, bikes, stair masters and rowing machines." },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "directions", "located"],
        a: "150 Clearbrook Road, Elmsford, NY 10523. Phone (914) 909-9444." },
      { topic: "Hours", weight: 3, keys: ["hours", "open", "close", "what time", "holiday"],
        a: "I don't want to give you the wrong hours. I can have the gym send them to you. What's your name?", capture: true },
      { topic: "Visit or day pass", weight: 3, keys: ["tour", "look around", "come by", "stop by", "visit", "trial", "day pass", "guest"],
        a: "Someone can set that up with you. What's your name?", capture: true }
    ]
  },

  bts: {
    sampleTopic: "Weekly membership",
    recentLeads: [["Dana Whitcomb", "Website chat · Racquetball", "Booked"], ["Marcus Ellery", "Website form · Membership", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in The Westchester Gym! {asked}\n\nWe're at 150 Clearbrook Road in Elmsford. Reply with a day that works and we'll show you around.\n\nSee you soon,\nThe Westchester Gym\n(914) 909-9444"
    },
    followups: [
      ["Day 1", "“Still thinking it over, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Want a look around first? Tell us which day works.”"],
      ["Day 7", "“A week is $14 and there's no cancellation fee. Want us to get you set up?”"]
    ],
    report: [["40", "new enquiries"], ["17", "came in for a visit"], ["7", "new members"], ["$399", "in new monthly dues (7 members at $56.99)"]],
    cta: {
      title: "Want this running at Westchester Gym?",
      text: "Switchboard answers questions in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
