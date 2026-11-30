/* Lightning Fitness, 85 Nutmeg Rd S, South Windsor CT 06074 (Connecticut,
   not MA - Drew's outreach covers New England). Private 24/7 strength gym,
   27,000 sq ft, "New England's Strongest Gym": strongman, powerlifting,
   bodybuilding, Olympic lifting. CEO Matt Mills (named on the home page and
   in Google reviews). (860) 289-5446, LightningFitness@gmail.com.
   Facts come from lightning-fitness.com (Wix: home, /facility, /membership,
   /coaches, /rules-and-forms incl. the gym-rules images, /general-8 for
   Rebuild PT) and the Google Business Profile (5.0, 108 reviews, open 24
   hours; "From the business" says day passes are $20 by appointment and
   "please visit our website to apply to be a member"), checked 2026-11-30.
   Coaches are independent trainers with their own businesses; no PT prices
   are published. Thor is the gym dog (in reviews and photos).
   Pitch angles: the "Click Here" buttons on /membership and /rules-and-forms
   both open a Wodify waiver that says "Sorry, this waiver is not currently
   active", so the Google profile's "apply on our website" leads to a dead
   end (only a generic contact form is left); /events still lists an
   October 18th 2025 USPA meet as upcoming. Photos are their own pro shoot
   from the site. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "lightning-fitness",
  name: "Lightning Fitness",
  shortName: "Lightning",
  monogram: "LF",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "Matt",
  website: "lightning-fitness.com",
  chatSource: "Lightning Fitness's own website and Google profile",

  colors: {
    ink: "#111111",
    "ink-2": "#4a4644",
    "ink-3": "#8b8583",
    paper: "#f6f5f3",
    soft: "#ecebe8",
    line: "#dddad6",
    accent: "#e04e1f",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Barlow", headingWeight: 600, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Coaches", "#about"], ["Membership", "#pricing"], ["Reviews", "#reviews"]],

  hero: {
    eyebrow: "South Windsor, CT · 5.0 on Google (108 reviews)",
    title: "New England's strongest gym.",
    sub: "A private, 24/7, 27,000 sq ft facility built for strongman, powerlifting, bodybuilding and Olympic lifting. Tired of commercial gyms? This is the place.",
    image: "img/hero.jpg",
    alt: "Rows of orange squat racks and benches at Lightning Fitness",
    position: "50% 55%",
    cta: "Apply to join",
    secondary: ["See membership", "#pricing"],
    meta: "85 Nutmeg Rd S, South Windsor · Open 24/7 for members"
  },

  offer: {
    label: "Visiting or trying it out?",
    title: "Day passes are $20, by appointment.",
    sub: "Lightning is a private gym, so non-members book ahead. Tell us when you'd like to come in and we'll get you set up.",
    cta: "Book a day pass"
  },

  services: {
    eyebrow: "The gym",
    title: "Everything you need for your competition.",
    sub: "Our priority is giving you the absolute best equipment and environment to reach your goals, whatever you train for.",
    items: [
      { title: "Powerlifting", text: "12 Elitefts, Sorinex and Rogue squat racks, 7 combo racks, 4 monolifts and 10 bench presses, with calibrated plates in kilos and pounds.", meta: "Competition ready" },
      { title: "Strongman", text: "Logs from 8 to 13 inches, a 25 x 100 ft moving-events area for farmers, frames, yokes and stones, plus Hercules Hold, Fingal Fingers and Power Stairs.", meta: "Strongman's playground" },
      { title: "Bodybuilding", text: "Dumbbells from 5 to 250 lbs and machines from Elitefts, Atlantis, Arsenal, Prime, Watson, Hammer Strength, Cybex, Nautilus and more.", meta: "5–250 lb dumbbells" },
      { title: "Olympic lifting", text: "7 deadlift bars with dedicated platforms for Oly lifting, and specialty bars: SSB, Transformer, Swiss, Football, Fat Grip, Cambered and more.", meta: "Dedicated platforms" }
    ],
    gallery: [
      ["img/racks.jpg", "Orange power racks and benches on the main floor"],
      ["img/strongman.jpg", "Atlas stones, platforms and strongman equipment"],
      ["img/turf.jpg", "The turf lane beside the machines"],
      ["img/floor.jpg", "Kettlebells and racks along the turf area"],
      ["img/cardio.jpg", "Cardio and conditioning machines"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "Coaches",
    title: "Strength coaches who compete.",
    paragraphs: [
      "Lightning Fitness is led by CEO Matt Mills, MA, CSCS, an ASC Pro Strongman. The gym hosts its own powerlifting and Olympic weightlifting meets.",
      "Want one-on-one help? We'll set you up with a coach. Our coaches include national-level strongman and strongwoman competitors, powerlifting and bodybuilding coaches, and Coach Joe of NBS Training Systems for customized meal planning. Rebuild Physical Therapy with Mia Martinez, DPT, treats sport and training injuries."
    ],
    chips: ["Strongman", "Powerlifting", "Bodybuilding", "Nutrition", "Physical therapy"],
    image: "img/logpress.jpg",
    alt: "Two lifters pressing a log with Thor the gym dog in front"
  },

  pricing: {
    eyebrow: "Membership",
    title: "No contracts. Open 24/7.",
    sub: "A private facility with keyless 24/7 access for members.",
    groups: [
      { name: "Open gym membership", note: "No contract · 7 days' notice to cancel", rows: [["Monthly membership", "$80/mo"], ["Student, teacher, veteran & first responder", "$70/mo"]] },
      { name: "Day passes", note: "By appointment only", rows: [["Day pass", "$20"], ["Member's guest drop-in", "$20"]] },
      { name: "Coaching", note: "Independent coaches on site", rows: [["Personal training", "We'll match you with a coach"], ["Nutrition & meal planning", "Coach Joe, NBS Training"], ["Physical therapy", "Rebuild PT"]] }
    ],
    fine: "Memberships are billed monthly by automatic credit or debit card only; we don't take cash or checks for monthly memberships. Members must be 16 or older."
  },

  amenities: {
    eyebrow: "At the gym",
    title: "27,000 square feet of serious equipment.",
    items: [
      "Open 24/7 for members", "Keyless entry", "12 squat racks", "7 combo racks",
      "4 monolifts", "10 bench presses", "Dumbbells to 250 lbs", "Strongman logs & stones",
      "12 x 75 ft turf for sleds", "Specialty bars", "Cardio machines", "On-site physical therapy"
    ]
  },

  quotes: {
    eyebrow: "5.0 on Google · 108 reviews",
    title: "What lifters say.",
    items: [
      ["One of the best gyms in the area when you're sick of cookie cutter commercial gyms. One of the largest assortment of equipment I've ever seen in one gym.", "Joe R."],
      ["As someone who was new to the gym, the community and overall environment made it easy to stay motivated and consistent.", "Lucas A."],
      ["This facility has any piece of equipment you can imagine, it has 24 hour access and as a busy parent I can't express how much that has helped me.", "Justin D."]
    ]
  },

  book: {
    eyebrow: "Get started",
    title: "Apply to join Lightning.",
    sub: "Tell us how you train and we'll get back to you about membership, a day pass or a coach.",
    formTitle: "Apply to join",
    interests: ["Membership", "Discounted membership", "Day pass", "Personal training / coaching", "Nutrition coaching", "Physical therapy"],
    submit: "Send"
  },

  contact: {
    address: "85 Nutmeg Rd S, South Windsor, CT 06074",
    phone: "(860) 289-5446",
    email: "LightningFitness@gmail.com",
    hours: ["Open 24/7 for members", "Non-members by appointment"]
  },

  chat: {
    tip: "Hi! Ask me anything about Lightning: membership, day passes, equipment…",
    greeting: "Hi! I'm the Lightning Fitness assistant. Ask me about membership, day passes, equipment, coaching or anything else.",
    suggestions: ["How much is a membership?", "Can I get a day pass?", "Do you have strongman equipment?", "Do you have personal trainers?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Matt get back to you directly.",
    done: "Got it, {first}! I've passed this to Matt, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "member", "join", "how much", "price", "cost", "monthly", "per month", "contract", "sign up", "apply"],
        a: "Open gym membership is $80 a month with no contract, just 7 days' notice to cancel. Students, teachers, veterans and first responders pay $70 a month. Members get keyless 24/7 access.\n\nWant to try it first? Day passes are $20 by appointment.",
        follow: "Can I get a day pass?" },
      { topic: "Discounted membership", weight: 3, keys: ["student", "teacher", "veteran", "military", "police", "firefighter", "first responder", "discount"],
        a: "Yes! Students, teachers, veterans and first responders (police, firefighters and EMTs) pay $70 a month instead of $80, with no contract." },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "guest", "visiting", "one day", "passing through", "try it", "in town"],
        a: "Day passes are $20. We're a private gym, so non-members come in by appointment only. Tell me when you'd like to come in and I'll have Matt set it up. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "24/7", "24 7", "24 hour", "late", "early", "weekend", "holiday"],
        a: "Members have keyless 24/7 access, every day of the year. Non-members and day passes are by appointment." },
      { topic: "Strongman", weight: 2, keys: ["strongman", "strongwoman", "stone", "atlas", "yoke", "farmer", "log press", "frame", "sled"],
        a: "It's a strongman's playground: logs from 8 to 13 inches, a 25 x 100 ft moving-events area for farmers, frames, yokes and stones, a 12 x 75 ft turf for sleds, plus Hercules Hold, Fingal Fingers and Power Stairs. Bring your own tacky for stones." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "rack", "platform", "bench", "deadlift", "squat", "powerlifting", "machine", "dumbbell", "barbell", "monolift", "specialty bar", "cardio"],
        a: "12 Elitefts, Sorinex and Rogue squat racks, 7 combo racks, 4 monolifts, 10 bench presses, dumbbells from 5 to 250 lbs, calibrated plates in kilos and pounds, 7 deadlift bars with platforms, specialty bars (SSB, Swiss, Cambered and more) and cardio. 27,000 sq ft in all." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "coach", "one on one", "1 on 1", "program", "session"],
        a: "If you're looking for one-on-one sessions, we'll set you up with a coach. Our coaches cover strongman, powerlifting, bodybuilding, strength and conditioning and fat loss.\n\nI'll have Matt match you with the right one. What's your name?",
        capture: true },
      { topic: "Nutrition", weight: 2, keys: ["nutrition", "meal plan", "diet", "macros", "cutting", "bulking"],
        a: "For customized meal planning, Coach Joe of NBS Training Systems works with our members. I can pass your details along. What's your name?",
        capture: true },
      { topic: "Physical therapy", weight: 2, keys: ["physical therap", "injury", "injured", "rehab", "dry needling", "sore back"],
        a: "Rebuild Physical Therapy with Mia Martinez, DPT, is here at the gym. She specializes in sport and training injuries and offers functional dry needling." },
      { topic: "Age and kids", weight: 2, keys: ["kids", "child", "teen", "minimum age", "how old", "under 16", "16 year"],
        a: "You need to be 16 or older to train at Lightning, and we can't have children in the gym while you work out." },
      { topic: "Cancel", weight: 2, keys: ["cancel", "freeze", "pause", "refund", "quit"],
        a: "There's no contract. Just email LightningFitness@gmail.com at least 7 days before your next billing date to cancel or change anything." },
      { topic: "Events", weight: 2, keys: ["meets", "lifting meet", "competition", "compete", "event", "uspa"],
        a: "We host our own events, including USPA powerlifting meets and Olympic weightlifting meets. I'll have Matt let you know what's coming up next. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "south windsor", "nutmeg"],
        a: "We're at 85 Nutmeg Rd S in South Windsor, CT. Please park between the lines!" }
    ]
  },

  bts: {
    sampleTopic: "Day pass",
    recentLeads: [["Kevin Moreau", "Website chat · Day pass", "Booked"], ["Dana Pelletier", "Website form · Membership", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Lightning Fitness! {asked}\n\nMembership is $80 a month with no contract ($70 for students, teachers, veterans and first responders), with 24/7 access. Day passes are $20 by appointment if you want to try us out first.\n\nSee you on the floor,\nLightning Fitness\n(860) 289-5446"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Grab a $20 day pass and come see the place.”"],
      ["Day 3", "“12 squat racks, 4 monolifts, a full strongman area. Want to book a time to come in?”"],
      ["Day 7", "“$80 a month, no contract, open 24/7. Want us to get you set up?”"]
    ],
    report: [["38", "new enquiries"], ["16", "booked a day pass or visit"], ["9", "new members"], ["$720", "in new monthly dues"]],
    cta: {
      title: "Want this running at Lightning?",
      text: "Right now your Google profile asks people to apply to be a member on your website, but the “Click Here” buttons on the Membership and Rules pages open a waiver page that says it's “not currently active”, so the only way in is a general contact form. Switchboard answers every question in seconds, day or night, books day passes, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access.html",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
