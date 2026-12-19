/* Toms River Fitness & Aquatic Center, 213 Rt. 37 East, Toms River NJ 08753.
   (The adjoining Toms River Fitness for Women shares the site and ownership.)
   Facts come from trfitness.net, checked 2026-12-19: home, /about-us, /personal-training,
   /spin, /swim-school, /aqua-swim-school, /nursery-3, /group-exercise-schedule (image),
   /eft-membership-signup. Adult membership rates are only posted as seasonal promos, so
   they are left out on purpose. Photos and logo are the club's own. */
window.CLUB = {
  slug: "toms-river-fitness-nj",
  name: "Toms River Fitness & Aquatic Center",
  shortName: "Toms River Fitness",
  monogram: "TRF",
  logo: "img/logo.png",
  contactPerson: "the Toms River Fitness team",
  website: "trfitness.net",

  colors: {
    ink: "#0c2a4d",
    "ink-2": "#46597a",
    "ink-3": "#8894ab",
    paper: "#f8f9fb",
    soft: "#ebeff6",
    line: "#d9e0ec",
    accent: "#c2500c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Nunito", body: "Open Sans", headingWeight: 800, headingTrack: "0", headingCase: "none" },

  nav: [],

  hero: {
    eyebrow: "Toms River, NJ · Fitness & Aquatic Center",
    title: "Two pools, spin, classes and training under one roof.",
    sub: "A full-service health club on Route 37 East, with swim school, group exercise, personal training and a nursery.",
    image: "img/hero.jpg",
    alt: "A spin class in the studio at Toms River Fitness",
    position: "50% 45%",
    cta: "Book a free tour",
    secondary: ["Ask a question", "#chat"],
    meta: "213 Rt. 37 East, Toms River · Mon–Fri 4:30am–9pm, Sat–Sun 6:30am–8pm · 732-914-9500"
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
    formTitle: "Book a free tour"
  },

  book: {
    eyebrow: "Book a free tour",
    title: "Come see the club.",
    sub: "Request a tour and tell us what you're curious about.",
    formTitle: "Book a free tour",
    interests: ["A free tour", "Membership", "Swim school / lessons", "Spin", "Personal training", "Student membership", "Just keeping in touch"],
    submit: "Request my free tour"
  },

  contact: {
    address: "213 Rt. 37 East, Toms River, NJ 08753",
    phone: "732-914-9500",
    email: "info@trfitness.net",
    hours: ["Mon–Fri 4:30am–9pm", "Sat–Sun 6:30am–8pm"]
  },

  chat: {
    tip: "Hi! Ask me about swim lessons, spin, classes, the nursery…",
    greeting: "Hi! I'm the Toms River Fitness assistant. Ask me about swim lessons, the pools, spin, classes, personal training or the nursery.",
    suggestions: ["Do you offer swim lessons?", "Is there child care?", "Can I just do spin?", "How much is personal training?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Toms River Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Toms River Fitness team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Free tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "see the gym", "see the club", "show me around", "can i visit", "first visit"],
        a: "We'd love to show you around. Tell us a bit about you and the team will set up a time. What's your name?",
        capture: true },
      { topic: "Swim school", weight: 3, keys: ["swim", "swimming", "lesson", "mommy", "learn to swim", "triathl"],
        a: "Yes. The swim school takes swimmers from 6 months old to advanced and triathletes, with private and group lessons, clinics and family swims. While your child is in a lesson you can watch poolside, work out or take a class.\n\nI'll have the team send you lesson times. What's your name?",
        capture: true },
      { topic: "Pools & aqua classes", weight: 2, keys: ["pool", "aqua", "water aerobics", "water class", "lap swim", "laps"],
        a: "The club has two swimming pools, a range of aqua classes each week, and family and kids' club swims. Students under 13 can only be in the pool when lifeguards are on duty, and 13 to 15 year olds need an adult with them unless lifeguards are on duty." },
      { topic: "Spin", weight: 3, keys: ["spin", "cycling", "cycle class", "indoor bike"],
        a: "Spin has its own studio, and spin-only riders are welcome. A drop-in class is $10. Sign up in advance to guarantee your spot; sign-ups open every Friday for the coming week." },
      { topic: "Group classes", weight: 2, keys: ["class", "classes", "yoga", "pilates", "zumba", "barre", "trx", "line dance", "group exercise", "step aerobics", "schedule"],
        a: "The schedule runs seven days a week, with classes including Zumba, yoga, Pilates, barre, TRX, step, weight training and chair yoga. You don't need to sign up for any class except spin." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "semi private", "semi-private", "coach"],
        a: "Private training is 55 minutes with a certified trainer: 3 sessions for $149 or 10 for $499. Semi-private (10 sessions) is $729 for 2 people, $959 for 3 and $1,159 for 4.\n\nWant the team to set you up? What's your name?",
        capture: true },
      { topic: "Weight Loss Challenge", weight: 3, keys: ["weight loss", "lose weight", "challenge", "lose some"],
        a: "The Weight Loss Challenge is a members' competition with flexible training times, led by certified personal trainers. I can have someone send you the next round's details. What's your name?",
        capture: true },
      { topic: "Child care", weight: 3, keys: ["nursery", "child care", "childcare", "babysit", "daycare", "day care", "my kids", "kids while"],
        a: "There's a nursery. Hours:\n• Mon & Wed: 8:30–11:45am and 5–7:30pm\n• Tue & Thu: 8:30–11:45am and 5–7pm\n• Fri & Sat: 8:30–11:45am" },
      { topic: "Student memberships", weight: 3, keys: ["student", "teen", "high school", "college"],
        a: "There are monthly student memberships, billed electronically, with pool rules by age. A parent or grandparent may need to be a member, so the team will confirm which option fits. What's your name?",
        capture: true },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "sign up", "rates", "fee"],
        a: "Adult rates and specials change, so I'll have the team send you today's pricing. You can choose an annual plan or one with a 6-month minimum, billed monthly. What's your name?",
        capture: true },
      { topic: "Cancelling", weight: 3, keys: ["cancel", "cancellation", "contract", "commitment"],
        a: "Annual memberships carry a 12-month commitment, and there's also a 6-month minimum option. To cancel, email your request to info@trfitness.net." },
      { topic: "Birthday parties", weight: 3, keys: ["birthday", "party", "parties"],
        a: "The club hosts birthday parties. I'll have the team send you the options. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "closing", "what time"],
        a: "The club is open Monday to Friday 4:30am–9pm, and Saturday and Sunday 6:30am–8pm." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "route 37", "parking"],
        a: "We're at 213 Rt. 37 East, Toms River, NJ 08753. Phone 732-914-9500." }
    ]
  },

  bts: {
    sampleTopic: "Swim school",
    recentLeads: [["Dana Whitfield", "Website form · Free tour", "Booked"], ["Marcus Lowell", "Website chat · Spin", "Joined"], ["Priya Raman", "Website chat · Swim school", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Toms River Fitness! {asked}\n\nWe're at 213 Rt. 37 East, open 4:30am–9pm weekdays and 6:30am–8pm weekends. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nToms River Fitness\n732-914-9500"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's a look at our pools, classes and spin studio.”"],
      ["Day 3", "“Want to see the club first, {first}? Pick a time for a tour.”"],
      ["Day 7", "“Still thinking it over, {first}? We can answer any questions about lessons or membership.”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured the club"], ["9", "new members"], ["9", "students into swim lessons"]],
    cta: {
      title: "Want this running at Toms River Fitness?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
