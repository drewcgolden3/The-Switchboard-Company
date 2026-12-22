/* MAC Fitness (Kingston Plaza), 338 Plaza Rd, Kingston NY 12401. One location.
   Owner/Operator per /team: Holly Snow-Schuler. Facts from macfitness.net
   (/, /about-us, /team, /meet-our-mac-trainers, /coporateprogram,
   /classes-at-the-mac, /pfc-shake-bar), the Group X / Spin schedule PDF linked
   from the home page (revised 06/11/26) and the club's ABC Fitness join page
   (onlinejoin.abcfitness.com club 03880), checked 2026-12-21. Photos and logo
   are the club's own. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "mac-fitness-kingston",
  name: "MAC Fitness",
  shortName: "MAC",
  monogram: "MAC",
  logo: "img/logo.png",
  logoWide: true,
  contactPerson: "Holly",
  website: "macfitness.net",

  colors: {
    ink: "#0b1a33",
    "ink-2": "#46536a",
    "ink-3": "#7b869a",
    paper: "#ffffff",
    soft: "#f2f4f7",
    line: "#dde2ea",
    accent: "#c0172f",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Barlow Condensed", body: "Barlow", headingWeight: 800, headingTrack: "0", headingCase: "uppercase" },

  nav: [["Training", "#services"], ["Classes", "#schedule"], ["Memberships", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Kingston Plaza · Kingston, NY",
    title: "Champion training for everyday people.",
    sub: "A full gym floor, Group X and spin studios, certified personal trainers and the PFC shake bar, at 338 Plaza Road.",
    image: "img/hero.jpg",
    alt: "Red and black turf lanes beside the weight machines at MAC Fitness",
    position: "35% 60%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "Weekdays 5am to 10pm · Weekends 7am to 5pm · (845) 853-7377"
  },

  offer: {
    label: "Corporate memberships",
    title: "A free trial membership for everyone in your company.",
    sub: "Plus complimentary fitness assessments, seminars and classes held at your company.",
    cta: "Ask about corporate"
  },

  services: {
    eyebrow: "Training",
    title: "The right program for you.",
    sub: "Whether you are a beginner or someone who has been in fitness your whole life, the staff will help you find your place.",
    items: [
      { title: "Personal training", text: "Certified trainers build a program around your schedule, your concerns and your goals. Strength, mobility, senior fitness, corrective exercise, boxing and more.", meta: "First session or assessment included with membership" },
      { title: "Group X", text: "Les Mills BodyPump and BodyCombat, BodySculpt, Core, Barre, Pilates and Zumba in the Group X studio.", meta: "Included with membership" },
      { title: "Spin studio", text: "45-minute indoor cycling classes, mornings and late afternoons, in a studio of their own.", meta: "Included with membership" },
      { title: "Silver Sneakers", text: "Circuit and yoga classes on Monday, Wednesday and Friday late mornings.", meta: "Mon · Wed · Fri at 11:20am" },
      { title: "PFC shake bar", text: "Refuel, meal replacement and lifestyle shakes, made with vine-ripened fruit and whey protein.", meta: "At the club" },
      { title: "Boxing", text: "Mike C, a former XFC flyweight champion, teaches boxing and does one-on-one training with all ages.", meta: "Ask for times" }
    ],
    gallery: [
      ["img/cardio.jpg", "A row of elliptical trainers on the MAC Fitness floor"],
      ["img/spin.jpg", "Spin bikes lined up in the spin studio"],
      ["img/barre.jpg", "At the barre in the Group X studio"]
    ]
  },

  schedule: {
    eyebrow: "Group X and spin",
    title: "Classes, seven days a week.",
    sub: "Group X and spin classes are included with every membership.",
    days: [
      { day: "Monday", classes: [["8:00am", "BodySculpt", "Tanya"], ["9:00am", "Spin", "Tanya"], ["10:15am", "Zumba", "Vivian"], ["11:20am", "Silver Sneakers Circuit", "Tanya"], ["4:30pm", "Barre", "Susan"], ["4:30pm", "Spin", "Michelle"], ["5:40pm", "BodyPump", "Candi / Tashira"]] },
      { day: "Tuesday", classes: [["8:00am", "Spin", "Kelli"], ["9:00am", "BodyPump", "Kathleen Z"], ["10:00am", "Core", "Kathleen"], ["4:30pm", "Pilates", "Susan"], ["5:40pm", "Barre", "Susan"], ["6:40pm", "Zumba", "Vivian"]] },
      { day: "Wednesday", classes: [["8:00am", "BodySculpt", "Jennifer"], ["8:00am", "Spin", "Kathleen Z"], ["9:00am", "Core", "Jennifer"], ["9:30am", "BodyCombat", "Jennifer"], ["10:15am", "Zumba", "Joan"], ["11:20am", "Silver Sneakers Yoga", "Kathy F"], ["4:30pm", "Spin", "Tanya"], ["5:30pm", "BodyPump", "Kristina"], ["6:40pm", "Zumba", "Lisa"]] },
      { day: "Thursday", classes: [["8:00am", "Spin", "Michelle"], ["9:00am", "BodyPump", "Kathleen"], ["10:15am", "Zumba", "Lisa"], ["4:30pm", "Barre", "Susan"], ["5:30pm", "BodyCombat", "Tashira"], ["5:40pm", "Spin", "Susan"]] },
      { day: "Friday", classes: [["8:00am", "Spin", "Kathleen Z"], ["9:00am", "Core", "Kathleen Z"], ["10:15am", "Zumba", "Joan"], ["11:20am", "Silver Sneakers Circuit", "Michelle"], ["5:40pm", "BodyPump", "Tashira"]] },
      { day: "Saturday", classes: [["8:00am", "BodyCombat", "Tashira / Nadia"], ["9:00am", "Spin", "Tiffany"]] },
      { day: "Sunday", classes: [["9:00am", "BodyPump", ""], ["10:15am", "Zumba", "Lisa"]] }
    ]
  },

  about: {
    eyebrow: "Our mission",
    title: "The best part of your day.",
    paragraphs: [
      "“Improving the lives of our members is our number one goal. At MAC we will accomplish this by providing a friendly and motivating atmosphere, helpful staff, and excellent facilities and equipment.” Holly Snow-Schuler, Owner",
      "The people who warmly greet you, expertly train you and enthusiastically teach you are the club's best assets. It's a relaxed, family friendly place with programs for all ages and levels, from kids to baby boomers."
    ],
    chips: ["Holly Snow-Schuler, Owner", "Rob Favreau, PT Director", "Tanya Garraghan, Spin & Group X"],
    image: "img/class.jpg",
    alt: "A seated-and-standing class in the MAC Fitness studio"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Three ways to join.",
    sub: "Every membership includes Group X, indoor cycling and one complimentary personal training session or assessment.",
    groups: [
      { name: "Gold", note: "12 month term, unlimited tanning", rows: [["Monthly", "$34.95"], ["Enrollment fee", "$40.00"], ["Annual fee", "$45.00"]] },
      { name: "Silver", note: "Month to month, no commitment", rows: [["Monthly", "$39.95"], ["Enrollment fee", "$50.00"], ["Annual fee", "$45.00"]] },
      { name: "Gold Plus", note: "Paid in full, unlimited tanning", rows: [["12 months", "$399.00"], ["Annual fee", "$0"]] }
    ],
    fine: "Annual fee is drafted 90 days after sign-up. Freeze options are available. Tanning is not included with Silver."
  },

  amenities: null,
  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see the club.",
    sub: "Tell us what you're interested in and we'll get back to you.",
    formTitle: "Plan your first visit",
    interests: ["Membership", "Personal training", "Group X classes", "Spin", "Silver Sneakers", "Corporate membership"],
    submit: "Send"
  },

  contact: {
    address: "338 Plaza Rd., Kingston, NY 12401",
    phone: "(845) 853-7377",
    email: "info@macfitness.net",
    hours: ["Mon–Fri 5am–10pm", "Sat–Sun 7am–5pm", "Holiday hours may differ"]
  },

  chat: {
    tip: "Questions about memberships or classes? Ask here.",
    greeting: "Hi! I'm the MAC Fitness assistant. Ask me about memberships, classes, personal training or hours.",
    suggestions: ["How much is a membership?", "What are your hours?", "Do you have Silver Sneakers?", "Is there a month to month option?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have someone at MAC get back to you.",
    done: "Got it, {first}! I've passed this to the MAC team and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "fees"],
        a: "There are three ways to join:\n• Gold (12 months): $34.95 a month, $40 enrollment\n• Silver (month to month): $39.95 a month, $50 enrollment\n• Gold Plus: $399 paid in full for 12 months\n\nGold and Silver have a $45 annual fee, drafted 90 days after sign-up. All include Group X and spin.",
        follow: "Is there a month to month option?" },
      { topic: "Month to month", weight: 3, keys: ["month to month", "month-to-month", "contract", "commitment", "cancel", "silver membership"],
        a: "Yes. Silver is month to month with no commitment: $39.95 a month, a $50 enrollment fee and a $45 annual fee drafted 90 days after sign-up. Tanning is not included with Silver." },
      { topic: "Freeze", weight: 3, keys: ["freeze", "pause", "hold my", "suspend"],
        a: "Freeze options of 2 to 6 months are listed on the Gold and Silver memberships, and 1 to 6 months on Gold Plus. On Gold, freezing during the term is $7 a month. The front desk can set it up." },
      { topic: "Tanning", weight: 3, keys: ["tanning", "tan bed"],
        a: "Unlimited level 2 and 3 tanning is included with Gold and Gold Plus. It isn't available with the Silver month-to-month membership." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "weekend", "holiday"],
        a: "We're open Monday to Friday 5am to 10pm, and Saturday and Sunday 7am to 5pm. Holiday hours may differ." },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "directions", "kingston plaza", "plaza road"],
        a: "We're in Kingston Plaza at 338 Plaza Rd., Kingston, NY 12401. Phone (845) 853-7377." },
      { topic: "Group classes", weight: 2, keys: ["class", "classes", "group x", "zumba", "bodypump", "body pump", "bodycombat", "barre", "pilates", "les mills", "schedule"],
        a: "Group X includes BodyPump, BodyCombat, BodySculpt, Core, Barre, Pilates and Zumba, and every membership includes it. Ask me about a day, like \"what's on Tuesday?\"" },
      { topic: "Spin", weight: 3, keys: ["spin", "cycling", "cycle", "bike class"],
        a: "Spin classes are 45 minutes:\n• Mon 9:00am and 4:30pm\n• Tue to Fri 8:00am\n• Wed 4:30pm, Thu 5:40pm\n• Sat 9:00am\nIndoor cycling is included with membership." },
      { topic: "Silver Sneakers", weight: 3, keys: ["silver sneakers", "silversneakers", "senior", "older adult"],
        a: "Yes. Silver Sneakers Circuit runs Monday and Friday at 11:20am, and Silver Sneakers Yoga runs Wednesday at 11:20am. Questions about your plan's eligibility are best checked with the front desk at (845) 853-7377." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach", "assessment", "nutrition"],
        a: "Every membership includes one complimentary personal training session or assessment. The certified trainers cover strength, mobility, weight loss, senior fitness, corrective exercise and nutrition coaching.\n\nWant someone to set up your session? What's your name?",
        capture: true },
      { topic: "Boxing", weight: 3, keys: ["boxing", "box", "mma", "fight"],
        a: "Mike C teaches boxing classes and does one-on-one training with all ages. I can have someone send you the current times. What's your name?",
        capture: true },
      { topic: "Shake bar", weight: 3, keys: ["shake", "smoothie", "juice bar", "protein", "pfc"],
        a: "Yes, the PFC shake bar is at the club, with refuel and recovery shakes, meal replacement shakes and lower-sugar lifestyle shakes." },
      { topic: "Corporate", weight: 3, keys: ["corporate", "company", "employer", "employees", "workplace"],
        a: "MAC offers corporate memberships, starting with a free trial membership for everyone in your company plus complimentary fitness assessments, seminars and classes at your workplace.\n\nWant someone to reach out? What's your name?",
        capture: true },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "see the gym", "visit", "free trial", "day pass", "guest"],
        a: "We'd be glad to show you around. Tell us when works and someone will confirm. What's your name?",
        capture: true }
    ]
  },

  bts: {
    sampleTopic: "Personal training",
    recentLeads: [["Nicole Harmon", "Website chat · Membership", "Booked"], ["Derek Sullivan", "Website form · Personal training", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in MAC Fitness! {asked}\n\nWe're open weekdays 5am to 10pm and weekends 7am to 5pm at 338 Plaza Rd. Reply with a time that works and we'll show you around.\n\nSee you soon,\nMAC Fitness\n(845) 853-7377"
    },
    followups: [
      ["Day 1", "“Still thinking it over, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Want a look around first? We'll set up a visit whenever works for you.”"],
      ["Day 7", "“Silver is $39.95 month to month with no commitment. Want us to get you set up?”"]
    ],
    report: [["40", "new enquiries"], ["17", "came in for a visit"], ["7", "new members"], ["$280", "in new monthly dues (7 members at $39.95)"]],
    cta: {
      title: "Want this running at MAC?",
      text: "Switchboard answers questions in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
