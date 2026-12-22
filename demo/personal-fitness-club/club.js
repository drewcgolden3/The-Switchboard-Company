/* Personal Fitness Club (by Ed Darcey), 721 Rt 25A, Rocky Point NY 11778. One location.
   Facts from personalfitnessclub.net (home, /membership, /hours, /location) and
   the club flyer posted there, checked 2026-12-22. Photos are the club's own.
   No class schedule or testimonials are published. The site lists the 8 week
   makeover at $515; one flyer image on it says $505, so confirm before reuse.
   Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "personal-fitness-club",
  name: "Personal Fitness Club",
  shortName: "Personal Fitness",
  monogram: "PF",
  contactPerson: "Ed",
  website: "personalfitnessclub.net",

  colors: {
    ink: "#111214",
    "ink-2": "#4a4d54",
    "ink-3": "#80848d",
    paper: "#ffffff",
    soft: "#f4f3f1",
    line: "#e3e1dd",
    accent: "#c4161c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Barlow Condensed", body: "Barlow", headingWeight: 800, headingTrack: "0", headingCase: "uppercase" },

  nav: [["Training", "#services"], ["About Ed", "#about"], ["Memberships", "#pricing"], ["The gym", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Long Island's longest running gym · Rocky Point",
    title: "Where every body is somebody.",
    sub: "Ed Darcey's family gym on Route 25A: free weights, cardio and personal training for every level, from youth athletes to pros.",
    image: "img/hero.jpg",
    alt: "A long rack of dumbbells by the front windows at Personal Fitness Club",
    position: "55% 55%",
    cta: "Ask about membership",
    secondary: ["See rates", "#pricing"],
    meta: "Weekdays 5am to 10pm · Sat 7am to 6pm · Sun 7am to 4pm · 631-821-0202"
  },

  offer: {
    label: "8 week fitness makeover · $515",
    title: "Eight weeks of unlimited personal training.",
    sub: "Build muscle, lose body fat, strengthen your heart and joints, and become part of the gym family.",
    cta: "Ask about the makeover"
  },

  services: {
    eyebrow: "Training",
    title: "Coaching for every level.",
    sub: "Advanced personal training in health and fitness, from youth to pro sports.",
    items: [
      { title: "Personal training", text: "Unlimited personal training by the month or over 8 weeks, or book a single day.", meta: "1 day $45 · 1 month $285" },
      { title: "8 week makeover", text: "Unlimited personal training for eight weeks to help you reach your goals.", meta: "$515" },
      { title: "Athlete training", text: "Speed and agility built on strength training, for young athletes who want to get better at their sport.", meta: "1 day $35 · 1 month $265" },
      { title: "Physical limitations", text: "The gym specializes in helping people with all types of physical limitations achieve what once seemed unachievable.", meta: "Talk to Ed" },
      { title: "Nutritional counseling", text: "Guidance on the food side of your goals, alongside your training.", meta: "Ask at the gym" },
      { title: "Gym membership", text: "Free weights, cardio and circuit training on your own schedule, with individual and group rates.", meta: "From $185 for 3 months" }
    ],
    gallery: [
      ["img/floor.jpg", "Members training on the weight floor"],
      ["img/storefront.jpg", "The Personal Fitness storefront on Route 25A"],
      ["img/legpress.jpg", "A member working on the leg press"],
      ["img/cardio.jpg", "Treadmills, exercise balls and benches in the training area"],
      ["img/training.jpg", "A member doing a squat on the gym floor"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "About the gym",
    title: "Over 35 years with Ed Darcey.",
    paragraphs: [
      "Personal Fitness Club is Long Island's longest running gym, with over 35 years of expertise to help you reach your goals.",
      "Ed has personally trained pro athletes, Olympic competitors, USA team members, hundreds of Division 1 athletes and state champions. He also works with people with all types of physical limitations.",
      "Parents of athletes are invited to bring their son or daughter in: strength training is at the center of getting faster."
    ],
    chips: ["Ed Darcey", "Family gym", "Youth to pro", "March 15 is Ed Darcey Day"],
    image: "img/ed.jpg",
    alt: "Ed Darcey at his desk at Personal Fitness Club"
  },

  pricing: {
    eyebrow: "Memberships and rates",
    title: "Straightforward rates.",
    sub: "Gym membership with no limits. Training packages are priced separately.",
    groups: [
      { name: "Individual", note: "Regular gym membership", rows: [["1 day guest pass", "$15"], ["1 month", "$65"], ["2 months", "$120"], ["3 months", "$185"], ["6 months", "$315"], ["1 year", "$505"]] },
      { name: "Group of 3 or more", note: "Price per person", rows: [["3 months", "$165"], ["6 months", "$285"], ["1 year", "$445"]] },
      { name: "Training packages", note: "Coaching with Ed's team", rows: [["1 day personal training", "$45"], ["1 day kid / athlete", "$35"], ["1 month kid / athlete", "$265"], ["1 month unlimited PT", "$285"], ["8 weeks unlimited PT", "$515"]] }
    ],
    fine: "Regular membership prices apply at all times, except when additional promotions are running. Ask Ed about the membership packages available."
  },

  amenities: {
    eyebrow: "The gym",
    title: "What's inside.",
    sub: "A full floor on Route 25A, open seven days a week.",
    items: ["Free weights and dumbbells", "Cardiovascular training", "Cybex circuit", "Personal training", "Athletic training", "Nutritional counseling", "Individual and group rates", "Day guest passes", "Gift cards", "Keys to the gym with special membership packages"]
  },

  quotes: null,

  book: {
    eyebrow: "Membership inquiry",
    title: "Come join the gym family.",
    sub: "Tell us what you're looking for and we'll get back to you.",
    formTitle: "Ask about membership",
    interests: ["Membership", "Group rate (3 or more)", "8 week fitness makeover", "Personal training", "Athlete training", "Guest pass"],
    submit: "Send my inquiry"
  },

  contact: {
    address: "721 Rt 25A, Rocky Point, NY 11778",
    phone: "631-821-0202",
    email: "darceyfitness@gmail.com",
    hours: ["Mon–Fri 5am–10pm", "Sat 7am–6pm", "Sun 7am–4pm"]
  },

  chat: {
    tip: "Questions about rates or training? Ask here.",
    greeting: "Hi! I'm the Personal Fitness Club assistant. Ask me about membership rates, personal training, athlete training or hours.",
    suggestions: ["How much is a membership?", "What are your hours?", "Do you train young athletes?", "What is the 8 week makeover?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have someone at the gym get back to you.",
    done: "Got it, {first}! I've passed this to the team and you'll hear back shortly. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "how much", "price", "cost", "rates", "sign up", "monthly", "per month", "year", "fees"],
        a: "Individual gym memberships are:\n• 3 months: $185\n• 6 months: $315\n• 1 year: $505\n\nThere's also 1 month for $65 and 2 months for $120. Groups of 3 or more get a lower rate.",
        follow: "What are the group rates?" },
      { topic: "Group rates", weight: 3, keys: ["group rate", "group rates", "friends", "family rate", "family discount", "discount", "3 or more", "three of us"],
        a: "With 3 or more people, each pays:\n• 3 months: $165\n• 6 months: $285\n• 1 year: $445" },
      { topic: "Guest pass", weight: 3, keys: ["guest", "day pass", "drop in", "drop-in", "one day", "try it"],
        a: "A 1 day guest pass is $15. A single day of personal training is $45." },
      { topic: "8 week makeover", weight: 3, keys: ["8 week", "eight week", "makeover"],
        a: "The 8 Week Fitness Makeover is $515 and includes unlimited personal training for the eight weeks.\n\nWant Ed's team to tell you more? What's your name?",
        capture: true },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach"],
        a: "Personal training is $45 for a day, $285 for 1 month unlimited, or $515 for 8 weeks unlimited.\n\nWant someone to set you up? What's your name?",
        capture: true },
      { topic: "Athlete training", weight: 4, keys: ["athlete", "kids", "my son", "my daughter", "youth", "teen", "speed", "agility", "sports"],
        a: "Yes. Ed trains athletes from youth to pro, combining speed and agility with strength training. Kid / athlete training is $35 for a day or $265 for 1 month.\n\nWant to talk about your athlete? What's your name?",
        capture: true },
      { topic: "Injuries and limitations", weight: 4, keys: ["injury", "injured", "limitation", "disability", "arthritis", "rehab", "blood pressure", "special needs"],
        a: "The gym specializes in helping people with all types of physical limitations. Ed's team can talk through your situation (check with your doctor about what's safe for you).\n\nWhat's your name?",
        capture: true },
      { topic: "Nutrition", weight: 3, keys: ["nutrition", "diet", "meal", "lose weight", "weight loss"],
        a: "Nutritional counseling is offered alongside training. Want someone to reach out? What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "weekend", "saturday", "sunday"],
        a: "Hours are:\n• Monday to Friday: 5am to 10pm\n• Saturday: 7am to 6pm\n• Sunday: 7am to 4pm" },
      { topic: "Keys to the gym", weight: 4, keys: ["keys", "24 hour", "24/7", "after hours", "key access"],
        a: "Keys to the gym are available with special membership packages. Ed can explain which ones. What's your name?",
        capture: true },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "directions", "rocky point", "25a", "phone"],
        a: "We're at 721 Rt 25A, Rocky Point, NY 11778. Phone 631-821-0202." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "free weights", "cardio", "dumbbell", "circuit", "cybex", "treadmill"],
        a: "The gym has free weights, cardiovascular equipment and a Cybex circuit." },
      { topic: "Gift cards", weight: 3, keys: ["gift card", "gift certificate"],
        a: "Yes, gift cards are available. I can have someone send you the details. What's your name?",
        capture: true }
    ]
  },

  bts: {
    sampleTopic: "Membership",
    recentLeads: [["Nicole Harmon", "Website chat · 8 week makeover", "Booked"], ["Derek Sullivan", "Website form · Membership", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Personal Fitness Club! {asked}\n\nWe're open weekdays 5am to 10pm, Saturday 7am to 6pm and Sunday 7am to 4pm at 721 Rt 25A. Reply with a time that works and we'll show you around.\n\nSee you soon,\nPersonal Fitness Club\n631-821-0202"
    },
    followups: [
      ["Day 1", "“Still thinking it over, {first}? Happy to answer any questions about rates or training.”"],
      ["Day 3", "“Want a look around first? Stop in whenever works for you.”"],
      ["Day 7", "“A 3 month membership is $185. Want us to get you set up?”"]
    ],
    report: [["40", "new enquiries"], ["17", "came in for a visit"], ["7", "new members"], ["$1,295", "in new memberships (7 at $185 for 3 months)"]],
    cta: {
      title: "Want this running at Personal Fitness?",
      text: "Switchboard answers questions in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
