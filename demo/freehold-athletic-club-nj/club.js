/* Freehold Athletic Club, 3710 US-9 Suite 1100, Freehold, NJ 07728 (former Sears,
   Freehold Raceway Mall). Facts come only from freeholdathleticclub.com, checked
   2026-12-19: home, /membership, /classes, /personal-training, /wellness.
   Staffed 8am-9pm weekdays, 7am-5pm weekends; members get 4am-midnight access via
   the Kisi app. Personal training and pickleball prices are not published, and the
   site is unclear on whether pickleball is an add-on, so the chat hands that off.
   Joining runs through ABC Fitness (onlinejoin.abcfitness.com, club 32098).
   Photo is from the club's /membership page. */
window.CLUB = {
  slug: "freehold-athletic-club-nj",
  name: "Freehold Athletic Club",
  shortName: "Freehold Athletic",
  monogram: "FAC",
  logo: "img/logo.png",
  contactPerson: "the Freehold Athletic Club team",
  website: "freeholdathleticclub.com",

  colors: {
    ink: "#161616",
    "ink-2": "#484848",
    "ink-3": "#8a8a8a",
    paper: "#faf9f8",
    soft: "#f0eeec",
    line: "#e0dcd9",
    accent: "#c5050c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Freehold Raceway Mall · 32,000 sq ft",
    title: "Train smarter. Recover better. Live stronger.",
    sub: "Gym, group classes, sauna and wellness services under one roof at Freehold Raceway Mall.",
    image: "img/hero.jpg",
    alt: "Strength machines on the gym floor at Freehold Athletic Club",
    position: "50% 55%",
    cta: "Book a tour",
    secondary: ["See memberships", "#pricing"],
    meta: "3710 US-9 Suite 1100, Freehold · 4am–midnight member access · 732-702-1301"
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
    formTitle: "Book a tour"
  },

  book: {
    eyebrow: "Book a tour",
    title: "Come see the club.",
    sub: "Tell us what you're interested in and the team will get back to you.",
    formTitle: "Book a tour",
    interests: ["A tour of the club", "Gym membership", "Group classes", "Personal training", "Pickleball", "Wellness services", "Just keeping in touch"],
    submit: "Request my tour"
  },

  contact: {
    address: "3710 US-9 Suite 1100, Freehold, NJ 07728",
    phone: "732-702-1301",
    email: "cs@freeholdathleticclub.com",
    hours: ["Staffed Mon–Fri 8am–9pm", "Staffed Sat–Sun 7am–5pm", "Member access 4am–midnight daily"]
  },

  chat: {
    tip: "Hi! Ask me anything about Freehold Athletic Club: memberships, classes, hours…",
    greeting: "Hi! I'm the Freehold Athletic Club assistant. Ask me about memberships, hours, classes, personal training, or booking a tour.",
    suggestions: ["How much is a membership?", "What are your hours?", "Do you have pickleball?", "Can I book a tour?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Freehold Athletic Club team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Freehold Athletic Club team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "come by", "stop by", "check it out", "see the gym", "show me around", "visit", "try it"],
        a: "We'd love to have you come check us out. Tell us a bit about you and the team will set up a time. What's your name?",
        capture: true },
      { topic: "Not ready to join", weight: 3, keys: ["not ready", "just looking", "thinking about it", "keep in touch", "stay in touch", "send me info", "send info", "more info", "maybe later", "not sure yet", "browsing"],
        a: "No pressure at all. I can have the team send you the details so you have them when you're ready. What's your name?",
        capture: true },
      { topic: "Hours & access", weight: 2, keys: ["hours", "open", "close", "closing", "what time", "staffed", "front desk", "after hours", "24 hour", "24/7", "late night", "early morning", "kisi", "weekend"],
        a: "Members have access from 4am to midnight, 7 days a week, using the Kisi app after hours. The club is staffed 8am–9pm Monday to Friday and 7am–5pm on weekends." },
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "signup", "rates", "plans", "enrollment", "fee"],
        a: "Gym membership options:\n• One year commitment: $59.99/month, $49.99 enrollment (annual fee applies)\n• Month to month: $69.99/month, $99.99 enrollment\n• One month: $75\n• Annual, paid in full: $599\n\nAll include the gym, group classes and sauna.",
        follow: "Can I book a tour?" },
      { topic: "Cancelling", weight: 3, keys: ["cancel", "cancellation", "not happy", "not satisfied", "quit"],
        a: "If you're not satisfied, you can cancel by emailing cs@freeholdathleticclub.com." },
      { topic: "Billing date", weight: 3, keys: ["when will i be charged", "charged", "billing", "billed", "payment date"],
        a: "Monthly members are charged each month on the day of the month they first joined." },
      { topic: "Classes", weight: 3, keys: ["class", "classes", "yoga", "barre", "pilates", "boxing", "hiit", "dance", "meditation", "group fitness"],
        a: "Group classes are included in membership. They include Yoga, Heated Yoga, Barre, Pilates, Boxing, Boxing Bootcamp, HIIT, Total Body, Dance Fit and Meditation. The current schedule is linked on our Classes page." },
      { topic: "Pickleball", weight: 3, keys: ["pickleball", "pickle ball", "court"],
        a: "Yes, we have pickleball courts. The team can confirm how court access and pricing work for your plan. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach", "strength training"],
        a: "We have certified personal trainers covering strength, conditioning, functional and sports-specific training, mobility and nutrition coaching. I'll have the team follow up about training and pricing. What's your name?",
        capture: true },
      { topic: "Wellness services", weight: 3, keys: ["wellness", "doctor", "chalfin", "weight loss", "glp", "testosterone", "hormone", "peptide", "trt"],
        a: "Dr. Matthew Chalfin, MD, has appointments at the club every Tuesday, covering weight loss, hormone therapy, peptide therapy and more. The team can set up an appointment. What's your name?",
        capture: true },
      { topic: "Amenities", weight: 3, keys: ["sauna", "amenities", "juice bar", "smoothie", "turf", "chiropractor", "equipment", "free weights", "nutrition"],
        a: "The club is 32,000 sq ft with free weights, strength and cardio machines, a turf room, yoga studio, sauna, juice bar, chiropractor, and wellness and nutrition coaching." },
      { topic: "Location", keys: ["where", "address", "location", "located", "direction", "mall", "sears", "parking"],
        a: "We're at 3710 US-9, Suite 1100, Freehold, NJ 07728, in the former Sears at Freehold Raceway Mall. Phone: 732-702-1301." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Dana Whitfield", "Website form · Tour", "Booked"], ["Marcus Lowell", "Website chat · Gym membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Freehold Athletic Club! {asked}\n\nWe're at 3710 US-9 in Freehold Raceway Mall, staffed 8am–9pm weekdays and 7am–5pm weekends. Reply with a day and time that works and we'll show you around.\n\nSee you soon,\nFreehold Athletic Club\n732-702-1301"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here's how our membership options work.”"],
      ["Day 3", "“Want to see the club first, {first}? Pick a time for a tour.”"],
      ["Day 7", "“Still thinking it over, {first}? Group classes and the sauna come with membership.”"]
    ],
    report: [["38", "new enquiries"], ["17", "toured the club"], ["9", "new members"], ["$540", "in new monthly dues (9 × 1-year plan)"]],
    cta: {
      title: "Want this running at Freehold Athletic?",
      text: "Switchboard answers questions in seconds, captures every lead and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
