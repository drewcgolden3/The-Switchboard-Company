/* Physique Plus Fitness Center, 1303 Highland Ave, Cheshire CT 06410.
   Facts come from physiqueplus.com only: / (plans, programs, shakes),
   /classes.html, /training.html, /gallery.html, /contact.html, and its
   member portal physiqueplus.thememberspot.com/SignUp (Purchase Plan links).
   Phone (203) 272-0014, info@physiqueplus.com. No owner names, class times
   or day pass price are published. Photos are from the club's own gallery;
   logo from the site header. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "physique-plus",
  name: "Physique Plus",
  shortName: "Physique Plus",
  monogram: "PP",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the Physique Plus team",
  website: "physiqueplus.com",

  colors: {
    ink: "#1d2420", "ink-2": "#4a524d", "ink-3": "#8a918d",
    paper: "#faf8f5", soft: "#f0ece6", line: "#e2ddd4",
    accent: "#dc5a22", "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["The club", "#services"], ["Memberships", "#pricing"], ["Amenities", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Cheshire, CT · Family. Friendly. Fitness.",
    title: "Your family's gym, right on Highland Ave.",
    sub: "A fully remodeled fitness club with group classes, Spinning and personal coaching. Memberships include unlimited classes and free tanning.",
    image: "img/hero.jpg", alt: "The strength floor at Physique Plus Fitness Center", position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "1303 Highland Ave, Cheshire · (203) 272-0014"
  },

  offer: {
    label: "Family plan",
    title: "Up to 5 family members for $49.99 a month.",
    sub: "Unlimited club access, unlimited group classes and free tanning for the whole family.",
    cta: "Ask about the family plan"
  },

  services: {
    eyebrow: "Physique Plus Fitness Center",
    title: "More than a gym. A full service fitness club.",
    sub: "State of the art machines, Les Mills, Zumba and Spinning classes, and an informed staff who are always there to help.",
    items: [
      { title: "Group classes", text: "Les Mills programs, Zumba and the area's finest Spinning classes, unlimited with every membership.", meta: "Included" },
      { title: "State of the art machines", text: "Top quality training equipment for members who take their fitness seriously, upgraded in the 2021 remodel.", meta: "Unlimited club access" },
      { title: "R3 Fitness coaching", text: "From the out of shape to the weekend warrior, coaching that gets better results in less time without beating up your body.", meta: "Ask for details" },
      { title: "Shakes & smoothies", text: "Pre-workout energy, a meal replacement on the go or a recovery shake. Contact the club and have yours ready when you arrive.", meta: "At the club" }
    ],
    gallery: [
      ["img/hero.jpg", "The strength floor at Physique Plus"],
      ["img/cardio.jpg", "Cardio machines at Physique Plus"],
      ["img/weights.jpg", "Free weight racks"],
      ["img/class.jpg", "A group step class in session"],
      ["img/sauna.jpg", "The sauna"]
    ]
  },

  schedule: null,

  about: null,

  pricing: {
    eyebrow: "Memberships",
    title: "Three plans. Everything included.",
    sub: "Every plan comes with unlimited club access, unlimited group classes and free tanning.",
    groups: [
      { name: "Student", note: "Student discount", rows: [["Per month", "$33.99"], ["Unlimited club access", "Included"], ["Unlimited group classes", "Included"], ["Free tanning", "Included"]] },
      { name: "Single", note: "Single member", rows: [["Per month", "$39.99"], ["Unlimited club access", "Included"], ["Unlimited group classes", "Included"], ["Free tanning", "Included"]] },
      { name: "Family", note: "Up to 5 family members", rows: [["Per month", "$49.99"], ["Unlimited club access", "Included"], ["Unlimited group classes", "Included"], ["Free tanning", "Included"]] }
    ],
    fine: null
  },

  amenities: {
    eyebrow: "At the club",
    title: "Everything under one roof.",
    items: [
      "State of the art machines", "Group classes", "Spinning", "Zumba", "Les Mills programs",
      "Free tanning", "Shakes & smoothies", "R3 Fitness coaching", "14 Day Metabolic Reboot", "Newly remodeled in 2021"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Membership", "Family plan", "Student plan", "Group classes", "Spinning", "R3 Fitness coaching", "Shakes & smoothies"],
    submit: "Send"
  },

  contact: {
    address: "1303 Highland Ave, Cheshire, CT 06410",
    phone: "(203) 272-0014",
    email: "info@physiqueplus.com",
    hours: ["Mon–Thu: 5:00am–10:00pm", "Fri: 5:00am–9:00pm", "Sat & Sun: 7:30am–4:00pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Physique Plus: plans, classes, hours…",
    greeting: "Hi! I'm the Physique Plus assistant. Ask me about memberships, group classes, hours, or anything else.",
    suggestions: ["How much is a membership?", "What classes do you have?", "What are your hours?", "Is tanning included?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Physique Plus team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Physique Plus team, and you'll have an email from us in a minute. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["price", "cost", "how much", "membership", "join", "monthly", "per month", "sign up", "rates"],
        a: "There are three plans, billed monthly. Each includes unlimited club access, unlimited group classes and free tanning:\n• Student: $33.99\n• Single: $39.99\n• Family (up to 5 members): $49.99\n\nYou can sign up online through our member portal.",
        follow: "Is tanning included?" },
      { topic: "Family plan", weight: 3, keys: ["family", "kids", "spouse", "wife", "husband", "five", "5 members"],
        a: "The Family plan is $49.99 a month for up to 5 family members, with unlimited club access, unlimited group classes and free tanning." },
      { topic: "Student plan", weight: 3, keys: ["student", "college", "school"],
        a: "The Student plan is $33.99 a month, with unlimited club access, unlimited group classes and free tanning." },
      { topic: "Tanning", weight: 3, keys: ["tanning", "tan ", "tan?"],
        a: "Yes, free tanning is included with every membership: Student, Single and Family." },
      { topic: "Group classes", weight: 3, keys: ["class", "classes", "group", "les mills", "program", "bodypump", "body pump", "bodycombat", "bodyattack", "bodystep", "bodyflow", "cxworx", "yoga", "pilates", "tai chi"],
        a: "Group classes are unlimited with every membership. We offer Les Mills programs (BODYPUMP, BODYFLOW, BODYCOMBAT, BODYATTACK, BODYSTEP and CXWORX), Zumba, Spinning and a bodyweight cardio and strength class. Want the current class times? I'll have the team send them over. What's your name?",
        capture: true },
      { topic: "Spinning", weight: 3, keys: ["spin", "spinning", "cycling", "bike"],
        a: "Spinning classes are included with your membership. We call them the area's finest. Each class is a unique ride, on bikes that fit all shapes, sizes and abilities." },
      { topic: "Zumba", weight: 3, keys: ["zumba", "dance", "latin"],
        a: "Zumba fuses Latin rhythms and easy-to-follow moves into one hour of calorie-burning fun, and it's included with every membership." },
      { topic: "Personal coaching", weight: 3, keys: ["personal train", "trainer", "coaching", "r3", "metabolic", "reboot", "fat loss", "lose weight", "weight loss"],
        a: "We offer R3 Fitness coaching, for everyone from the out of shape to the weekend warrior, and a 14 Day Metabolic Reboot, a simple day-by-day plan to jumpstart fat loss. Pricing isn't posted, so I'll have the team reach out. What's your name?",
        capture: true },
      { topic: "Shakes", weight: 3, keys: ["shake", "smoothie", "protein", "pre-workout", "pre workout"],
        a: "We make healthy shakes and smoothies: pre-workout, meal replacement or recovery. Contact the club and we'll have yours ready when you arrive." },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "when", "weekend", "sunday", "saturday", "what time"],
        a: "Club hours:\n• Monday to Thursday: 5:00am to 10:00pm\n• Friday: 5:00am to 9:00pm\n• Saturday and Sunday: 7:30am to 4:00pm" },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit", "try it", "day pass", "guest"],
        a: "We'd love to have you stop by. Day pass pricing isn't posted, so I'll have the team set up your visit. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "parking", "highland", "cheshire", "direction"],
        a: "We're at 1303 Highland Ave, Cheshire, CT 06410. Call us at (203) 272-0014." }
    ]
  },

  bts: {
    sampleTopic: "Family plan",
    recentLeads: [["Dana Whitfield", "Website chat · Family plan", "Joined"], ["Marcus Bell", "Website form · R3 Fitness coaching", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Physique Plus! {asked}\n\nPlans start at $33.99 a month with unlimited club access, unlimited group classes and free tanning. We're open Mon–Thu 5am–10pm, Fri 5am–9pm and weekends 7:30am–4pm. Just reply with a day that works and we'll get your visit set up.\n\nSee you soon,\nPhysique Plus\n(203) 272-0014"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's what's included with every membership.”"],
      ["Day 3", "“Want to look around first? We'll set up a visit whenever works for you.”"],
      ["Day 7", "“Plans start at $33.99 a month. Want us to get you set up?”"]
    ],
    report: [["36", "new enquiries"], ["14", "came in for a visit"], ["8", "new members"], ["$328", "in new monthly dues (4 Single, 2 Student, 2 Family)"]],
    cta: {
      title: "Want this running at Physique Plus?",
      text: "Right now, the home page says “Contact us and have your shake or smoothie ready when you arrive”, and the contact page lists a phone number and an email but no form. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
