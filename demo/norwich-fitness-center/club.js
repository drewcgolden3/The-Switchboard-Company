/* Norwich Fitness Center (NFC), 2 Wisconsin Ave, Norwich CT 06360.
   Phone 860-887-3591, asknfcstaff@gmail.com (the site header also has a
   mailto for facchinifitnessllc@gmail.com). Front gym (two stories), CrossFit,
   pickleball courts, studio classes, personal training & nutrition, NFC
   Wellness & Recovery department, nonprofit NFC Wellness Inc.
   Facts come from norwichfitnesscenter.com (home, front-gym, crossfit,
   studio, pickleball-2 incl. its two pickleball flyers, personal-training-
   nutrition, nfcwellnessrecovery, contact-us) and the Zen Planner sign-up
   pages linked from "Sign Up" (norwichfitnesscenter.sites.zenplanner.com/
   sign-up-now.cfm and each membership's description), checked 2026-12-05.
   Membership prices are per 4 weeks; enrollment fees vary by plan (the Basic
   description says $59 but the checkout shows $65), so the demo doesn't quote
   them. Pickleball 30-punch pass is $300 on the flyer but $320 in Zen Planner,
   so the demo doesn't quote it. No published owner name; Zen Planner staff
   list includes several Facchini names, so lead names below avoid them.
   Pitch angles: home page "The Recovery Room" tile links to a 404 page; the
   Zen Planner sign-up page still sells the 55+ Strength & Mobility course
   ("Fridays, 10:30–11:30 AM | Oct. 2–Nov. 20", "Sign-up required by Sept.
   30"). The contact page DOES have a form (Zen Planner lead-capture iframe).
   Photos are their own, from the site (front-gym, crossfit, studio,
   personal-training pages and the home-page group photo). */
window.CLUB = {
  slug: "norwich-fitness-center",
  name: "Norwich Fitness Center",
  shortName: "NFC",
  monogram: "NFC",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the NFC front desk",
  website: "norwichfitnesscenter.com",

  colors: {
    ink: "#101b3d",
    "ink-2": "#4a536b",
    "ink-3": "#8c93a6",
    paper: "#f7f7f9",
    soft: "#eceef4",
    line: "#dde0e8",
    accent: "#c52323",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Raleway", body: "Poppins", headingWeight: 800, headingTrack: "-0.01em", headingCase: "none" },

  nav: [["The gym", "#services"], ["CrossFit", "#schedule"], ["Memberships", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Norwich, CT · Gym, CrossFit, pickleball & more",
    title: "More than a gym. A community.",
    sub: "A two-story front gym, CrossFit, pickleball courts, studio classes, personal training and recovery, all under one roof on Wisconsin Avenue.",
    image: "img/hero.jpg",
    alt: "A member lifting at Norwich Fitness Center",
    position: "50% 45%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "Mon–Fri 5am–9pm · Sat–Sun 7am–7pm · 2 Wisconsin Ave"
  },

  offer: {
    label: "Try us first",
    title: "Drop in to the front gym for a week.",
    sub: "A 1-week Basic drop-in is $54.99, so you can see the place before you commit.",
    cta: "Plan my week"
  },

  services: {
    eyebrow: "Our services",
    title: "Everything you need to reach your goals.",
    sub: "Whether you're a seasoned athlete or just starting your fitness journey, NFC is a place where hard work, respect and camaraderie thrive.",
    items: [
      { title: "Front gym", text: "Two stories of cable machines, plate-loaded machines, Hammer Strength rigs, treadmills, ellipticals and bikes, plus a TRX room and boxing room.", meta: "From $44.99 / 4 weeks" },
      { title: "CrossFit", text: "Coached classes for every type of athlete, from beginners to elite. Every workout can be scaled so you get the most out of it.", meta: "5 classes a weekday" },
      { title: "Pickleball", text: "Indoor courts for all skill levels, with open play, weekly programming, coaching and lessons.", meta: "Drop-ins welcome" },
      { title: "Studio classes", text: "Yoga, Zumba, circuit training and more in our studio. Silver Sneakers and Renew Active include studio classes.", meta: "Group X" },
      { title: "Personal training", text: "A program built for your goals. Your first session includes an assessment.", meta: "$50 per session" },
      { title: "Nutrition coaching", text: "Macros broken down to fit your lifestyle, InBody scans and weekly check-ins by email, text or in person.", meta: "From $99.99" }
    ],
    gallery: [
      ["img/frontgym.jpg", "The front gym's strength machines"],
      ["img/crossfit.jpg", "Rogue boxes and rigs in the CrossFit gym"],
      ["img/studio.jpg", "The studio"],
      ["img/cardio.jpg", "Treadmills in the front gym"],
      ["img/dumbbells.jpg", "The dumbbell rack"]
    ]
  },

  schedule: {
    eyebrow: "CrossFit",
    title: "Five classes every weekday.",
    sub: "All workouts can be scaled to your level. Open gym runs Monday–Friday 10am–2pm, and Boot Camp runs Monday, Wednesday and Friday.",
    dayNote: "New CrossFit members start with Elite Flex, our on-ramp, which includes an assessment and unlimited classes.",
    days: [
      { day: "Monday", classes: [["5:15am", "CrossFit", ""], ["9:00am", "CrossFit", ""], ["10am–2pm", "Open gym", ""], ["3:15pm", "CrossFit", ""], ["4:30pm", "CrossFit", ""], ["6:00pm", "CrossFit", ""]] },
      { day: "Tuesday", classes: [["5:15am", "CrossFit", ""], ["9:00am", "CrossFit", ""], ["10am–2pm", "Open gym", ""], ["3:15pm", "CrossFit", ""], ["4:30pm", "CrossFit", ""], ["6:00pm", "CrossFit", ""]] },
      { day: "Wednesday", classes: [["5:15am", "CrossFit", ""], ["9:00am", "CrossFit", ""], ["10am–2pm", "Open gym", ""], ["3:15pm", "CrossFit", ""], ["4:30pm", "CrossFit", ""], ["6:00pm", "CrossFit", ""]] },
      { day: "Thursday", classes: [["5:15am", "CrossFit", ""], ["9:00am", "CrossFit", ""], ["10am–2pm", "Open gym", ""], ["3:15pm", "CrossFit", ""], ["4:30pm", "CrossFit", ""], ["6:00pm", "CrossFit", ""]] },
      { day: "Friday", classes: [["5:15am", "CrossFit", ""], ["9:00am", "CrossFit", ""], ["10am–2pm", "Open gym", ""], ["3:15pm", "CrossFit", ""], ["4:30pm", "CrossFit", ""], ["6:00pm", "CrossFit", ""]] },
      { day: "Saturday", classes: [["9:00am", "CrossFit", ""], ["10:30am", "Barbell", ""]] }
    ]
  },

  about: {
    eyebrow: "What we stand for",
    title: "We don't just build strength. We build a family.",
    paragraphs: [
      "Norwich Fitness Center is a community built on equality, character, humility and passion. We're dedicated to an inclusive environment where every member feels supported, empowered and valued.",
      "Our mission is to give you all the tools you need to reach your fitness goals in a clean, vibrant, engaging gym you'll be proud to call yours. We won't hold you hostage like other fitness clubs. You'll want to stay because we care."
    ],
    chips: ["Silver Sneakers", "Renew Active", "Active & Fit"],
    image: "img/community.jpg",
    alt: "Norwich Fitness Center members after a group workout"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Find the membership that fits.",
    sub: "Prices are billed every 4 weeks. 52-week memberships have the lowest rates; Flex plans are month to month with 30 days' notice to cancel.",
    groups: [
      { name: "Front gym", note: "Machines, cardio, TRX & boxing rooms", rows: [["NFC Basic · 52 weeks", "$44.99"], ["NFC Basic Flex · month to month", "$54.99"], ["1-week drop-in", "$54.99"]] },
      { name: "Gym + studio", note: "More perks as you go up", rows: [["Foundational · bring a friend, tanning", "$64.99"], ["Wellness · all studio classes, sauna", "$74.99"], ["Wellness Flex", "$94.99"]] },
      { name: "CrossFit (Elite)", note: "Unlimited classes, sauna, InBody", rows: [["Elite Flex · on-ramp", "$200"], ["Elite · 26 weeks", "$174.99"], ["Elite · 52 weeks", "$164.99"]] },
      { name: "Pickleball", note: "All skill levels", rows: [["Core · off-peak M–F 5am–5pm", "$44.99"], ["Core + 3 evenings a week", "$74.99"], ["Drop-in (card / cash)", "$20 / $15"]] }
    ],
    fine: "Enrollment fees vary by plan. Pickleball drop-ins are $10 cash for NFC members. Personal training is $50 per session; nutrition coaching packages are $99.99 one-time, $149.99/mo or $199.99/mo."
  },

  amenities: {
    eyebrow: "Under one roof",
    title: "An all-encompassing athletic facility.",
    items: [
      "Two-story front gym", "Hammer Strength rigs", "Treadmills, ellipticals & bikes", "TRX room",
      "Boxing room", "CrossFit gym", "Indoor pickleball courts", "Studio classes",
      "Sauna", "InBody scans", "Tanning", "Youth activities"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Front gym membership", "CrossFit", "Pickleball", "Studio classes", "Personal training", "Nutrition coaching", "Not sure yet"],
    submit: "Send"
  },

  contact: {
    address: "2 Wisconsin Ave, Norwich, CT 06360",
    phone: "860-887-3591",
    email: "asknfcstaff@gmail.com",
    hours: ["Main gym: Mon–Fri 5am–9pm", "Sat–Sun 7am–7pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about NFC: memberships, CrossFit, pickleball…",
    greeting: "Hi! I'm the Norwich Fitness Center assistant. Ask me about memberships, CrossFit, pickleball, studio classes, personal training or our hours.",
    suggestions: ["How much is a membership?", "When are CrossFit classes?", "Can I drop in for pickleball?", "Do you take Silver Sneakers?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to the NFC front desk, and you'll have an email from us in a minute. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["how much", "price", "cost", "membership", "join", "sign up", "rate", "$"],
        a: "Memberships are billed every 4 weeks:\n• NFC Basic (front gym, 52 weeks): $44.99\n• Basic Flex (month to month): $54.99\n• Foundational (adds bring-a-friend, tanning, InBody): $64.99\n• Wellness (adds all studio classes and a weekly sauna): $74.99\n• CrossFit Elite: from $164.99\n\nEnrollment fees vary by plan. Want to try the front gym for a week first?",
        follow: "Can I try it for a week?" },
      { topic: "Drop-in week", weight: 2, keys: ["drop in", "day pass", "guest pass", "try it", "trial", "one week", "for a week"],
        a: "You can drop in to the front gym for a full week for $54.99. It's the easiest way to see NFC before you pick a membership. Want me to have the front desk set it up? What's your name?",
        capture: true },
      { topic: "CrossFit", weight: 2, keys: ["crossfit", "cross fit", "wod", "barbell", "on ramp", "elite", "open gym"],
        a: "CrossFit classes run Monday–Friday at 5:15am, 9am, 3:15pm, 4:30pm and 6pm, with open gym 10am–2pm, plus Saturday 9am and a 10:30am Barbell class. Every workout scales to your level.\n\nNew members start with Elite Flex ($200 per 4 weeks), our on-ramp, which includes an assessment, unlimited classes, an InBody scan and nutrition guidance. After that, Elite memberships start at $164.99." },
      { topic: "Pickleball", weight: 2, keys: ["pickleball", "pickle", "court", "paddle", "open play"],
        a: "All skill levels are welcome on our pickleball courts, and coaching and lessons are available.\n• Drop-ins and weekend events: $20 by card, $15 cash for non-members, $10 cash for NFC members\n• Core membership: $44.99 every 4 weeks for off-peak access (Mon–Fri 5am–5pm)\n• Core + 3 evening visits a week (Mon–Fri 5–9pm): $74.99\n\nIf you reserve a spot for an event and can't make it, there's a $20 no-show fee.",
        follow: "Can I book a pickleball lesson?" },
      { topic: "Pickleball lessons", weight: 3, keys: ["lesson", "coaching", "reserve a court", "court reservation", "book a court"],
        a: "Pickleball coaching and lessons are available, and the front desk handles court reservations. I'll have them reach out with times and pricing. What's your name?",
        capture: true },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "1 on 1", "one on one", "pt session"],
        a: "Personal training is $50 per session, and your first session includes an assessment. We build a program specific to your goals. Want us to set up your first session? What's your name?",
        capture: true },
      { topic: "Nutrition", weight: 2, keys: ["nutrition", "macro", "diet", "meal plan", "lose weight", "weight loss", "inbody"],
        a: "We create a nutrition program for you, with macros that fit your lifestyle and weekly check-ins by email, text or in person:\n• Package A: 2 InBody scans and macros, $99.99 one time\n• Package B: InBody scans, macros and weekly check-ins, $149.99/month\n• Package C: adds a suggested meal plan and workout plan, $199.99/month" },
      { topic: "Studio classes", weight: 2, keys: ["studio", "yoga", "zumba", "circuit", "group class", "group x"],
        a: "The Studio has yoga, Zumba, circuit training and more. All studio classes are included with the Wellness membership ($74.99 every 4 weeks), and Silver Sneakers and Renew Active include them too. The current class schedule is on our Zen Planner calendar." },
      { topic: "Insurance plans", weight: 3, keys: ["silver sneakers", "silversneakers", "renew active", "active and fit", "insurance", "senior"],
        a: "Yes! We accept Silver Sneakers, Renew Active and Active & Fit. Silver Sneakers and Renew Active include the Front Gym and our studio classes." },
      { topic: "Front gym", weight: 2, keys: ["equipment", "machine", "treadmill", "elliptical", "hammer strength", "weights", "trx", "boxing"],
        a: "The Front Gym is two stories, with cable machines, treadmills, ellipticals, bikes, plate-loaded machines, Hammer Strength rigs and more, plus a TRX room and a boxing room. Boot Camp runs Monday, Wednesday and Friday." },
      { topic: "Hours", keys: ["hour", "open", "close", "early", "late", "weekend", "sunday"],
        a: "The main gym is open Monday–Friday 5am–9pm and Saturday–Sunday 7am–7pm. CrossFit open gym runs weekdays 10am–2pm." },
      { topic: "Cancel", weight: 2, keys: ["cancel", "contract", "commitment", "month to month", "freeze"],
        a: "Our Flex memberships are month to month with 30 days' notice to cancel, and 52-week memberships get the lowest rates. You can manage your membership in the Zen Planner app, and the front desk is happy to help: 860-887-3591." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "wisconsin"],
        a: "We're at 2 Wisconsin Ave in Norwich, CT 06360. Call us at 860-887-3591 or email asknfcstaff@gmail.com." }
    ]
  },

  bts: {
    sampleTopic: "Drop-in week",
    recentLeads: [["Rachel Moreau", "Website chat · Pickleball lessons", "Booked"], ["Kevin Doyle", "Website form · CrossFit", "On-ramp set"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Norwich Fitness Center! {asked}\n\nThe easiest way to start is to come see us: the main gym is open Monday–Friday 5am–9pm and weekends 7am–7pm, and a 1-week drop-in to the front gym is $54.99.\n\nSee you soon,\nNorwich Fitness Center\n860-887-3591"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's everything under one roof at NFC: gym, CrossFit, pickleball and studio classes.”"],
      ["Day 3", "“Try the front gym for a full week for $54.99. Want us to set it up?”"],
      ["Day 7", "“We'd love to see you, {first}. Stop by 2 Wisconsin Ave any day, or reply and we'll save you a time.”"]
    ],
    report: [["46", "new enquiries"], ["21", "came in for a visit"], ["9", "new members"], ["71%", "of enquiries answered after hours"]],
    cta: {
      title: "Want this running at NFC?",
      text: "Right now, the Recovery Room tile on your home page opens a “page could not be found” screen, and the Zen Planner sign-up page still lists the 55+ Strength & Mobility course with a Sept. 30 sign-up deadline. Switchboard answers every question in seconds, day or night, books the visit, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
