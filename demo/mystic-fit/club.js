/* Mystic Fitness (MysticFit24), 14 Clara Dr #4, Mystic CT 06355 (Google
   lists it as a gym in Stonington, the town Mystic sits in). 24-hour,
   self-service gym below McQuade's Market; members unlock the door with the
   Gymflow Members app. The gym is unstaffed and all sign-ups are online (the
   owner says so in a Google review reply). Owner not named on the site or
   their own pages, so alerts go to "the Mystic Fitness team".
   train@mysticfit24.com · (860) 415-6505 (Facebook/Google only; no phone on
   the website).
   Facts come from mysticfit24.com (WordPress/Elementor), its Gymflow
   membership embeds (app.gymflow.io/mysticfit/...), the Facebook page
   (facebook.com/mysticfit24), the Instagram bio and the Google Business
   Profile (4.8, 33 reviews, open 24 hours), checked 2026-12-05.
   Prices (Gymflow): Basic Access No Term $35/mo, Annual $300/12 mo, 1-Day
   $20, 2-Day $36, 7-Day $119; PT Starter $200/mo, Pro $400/mo, Premium
   $600/mo (min 3 months, excl. sales tax, includes gym access).
   Pitch angles: contact page offers only an email address ("our team will
   get back to your shortly!") plus a mailing-list signup, no form or phone;
   Facebook intro still says "starting at $25/month" while the site's
   cheapest membership is $35/mo; join page says visitor passes work 6AM-7PM
   but the visitors page FAQ says "24 hours a day".
   Not used: class schedule (spin/strength classes appear on older Facebook
   posts only). Photos are their own, from the Facebook page. */
window.CLUB = {
  slug: "mystic-fit",
  name: "Mystic Fitness",
  shortName: "Mystic Fitness",
  monogram: "MF24",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the Mystic Fitness team",
  website: "mysticfit24.com",

  colors: {
    ink: "#111414",
    "ink-2": "#4a5050",
    "ink-3": "#8a9191",
    paper: "#f6f7f6",
    soft: "#e7f2f1",
    line: "#dce3e2",
    accent: "#00a79d",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Bebas Neue", body: "Lato", headingWeight: 400, headingTrack: "0.02em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Memberships", "#pricing"], ["Reviews", "#reviews"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Mystic, CT · 24-hour gym",
    title: "Your gym, open 24/7 in Mystic.",
    sub: "Simple, low-cost memberships with no contracts and no sign-up fees. Unlock the door from your phone and train whenever it fits your schedule, at lunch or past midnight.",
    image: "img/hero.jpg",
    alt: "The Mystic Fitness gym floor with the MF24 logo on the wall",
    position: "50% 45%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "Open 24/7 · 14 Clara Dr #4, Mystic"
  },

  offer: {
    label: "Just visiting?",
    title: "Try us for a day for $20.",
    sub: "Visitor passes for 1, 2 or 7 days let you test out the gym or keep your routine going away from home.",
    cta: "Get a visitor pass"
  },

  services: {
    eyebrow: "Options designed to fit anyone",
    title: "Everything you need, whenever you need it.",
    sub: "From treadmills, bikes and rowers to a full rig, dumbbells up to 100 lbs, cable machines and a 9-piece circuit, plus more.",
    items: [
      { title: "Basic gym access", text: "24/7 access to the gym and all equipment. Stop in at lunch or burn the midnight oil with us. Time is no restriction.", meta: "From $35/mo" },
      { title: "Personal training", text: "Lose weight, gain muscle, prep for an event or just learn from the best. Our trainers build a program around your goals.", meta: "1x, 2x or 3x a week" },
      { title: "Visitor passes", text: "In town for a day, two or a week? Visitor passes give you quick access to work out away from home.", meta: "From $20" },
      { title: "Keyless entry", text: "Download the Gymflow Members app, tap “Access” and the door unlocks. Lockers at the entrance have built-in keypad locks.", meta: "App access" }
    ],
    gallery: [
      ["img/rack.jpg", "Squat racks and benches on the gym floor"],
      ["img/rig.jpg", "The full rig and climbing wall"],
      ["img/floor.jpg", "The Mystic Fitness strength floor"],
      ["img/dumbbells.jpg", "Dumbbells up to 100 lbs"],
      ["img/barbell.jpg", "A loaded barbell in front of the Mystic Fitness wall"]
    ]
  },

  schedule: null,

  about: null,

  pricing: {
    eyebrow: "Memberships",
    title: "Simple, low-cost plans.",
    sub: "No contracts, no sign-up fees. Every membership includes 24-hour access to the gym.",
    groups: [
      { name: "Basic access", note: "24/7 gym access", rows: [["No term (month to month)", "$35/mo"], ["Annual", "$300/yr"], ["Sign-up fee", "None"]] },
      { name: "Visitor passes", note: "6am–7pm access", rows: [["1-day pass", "$20"], ["2-day pass", "$36"], ["7-day pass", "$119"]] },
      { name: "Personal training", note: "Gym access included", rows: [["Starter · 1x/week", "$200/mo"], ["Pro · 2x/week", "$400/mo"], ["Premium · 3x/week", "$600/mo"]] }
    ],
    fine: "No-term memberships cancel with 30 days' notice. Visitor passes are non-refundable and multi-day passes run on consecutive days. Personal training plans recur for a minimum of 3 months and exclude sales tax. Members 14–17 can join the no-term plan with parental permission and a signed waiver."
  },

  amenities: {
    eyebrow: "The gym",
    title: "Built for training on your schedule.",
    items: [
      "Open 24/7", "Keyless app entry", "Treadmills, bikes & rowers", "Full rig",
      "Dumbbells to 100 lbs", "Cable machines", "9-piece circuit", "Climbing wall",
      "Keypad lockers", "Water filling station", "Security cameras", "Below McQuade's Market"
    ]
  },

  quotes: {
    eyebrow: "4.8 on Google",
    title: "What members say.",
    items: [
      ["Best gym in the area! … The owners are local and kind, anytime equipment breaks, they're quick to fix it. Plus the gym is right below a grocery store! Can't beat that!", "Odin"],
      ["The 24 hour access allows even the busiest of people to find a time to train during the day. Additionally, the staff is outstanding and is always friendly and easy to contact on a moments notice.", "Danny C."],
      ["A perfect solution for my short stay in Mystic … the super clean gym is never packed. … I appreciated the secure entrance and cameras during times I was alone in the gym.", "Meg M."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you, whether it's a tour, a visitor pass or a training consult.",
    formTitle: "Plan your first visit",
    interests: ["Membership", "Visitor pass", "Personal training", "A tour of the gym", "Not sure yet"],
    submit: "Send"
  },

  contact: {
    address: "14 Clara Dr #4, Mystic, CT 06355",
    phone: "(860) 415-6505",
    email: "train@mysticfit24.com",
    hours: ["Members: open 24/7", "Visitor passes: 6am–7pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Mystic Fitness: prices, hours, passes…",
    greeting: "Hi! I'm the Mystic Fitness assistant. Ask me about memberships, visitor passes, personal training, getting in after hours, or anything else.",
    suggestions: ["How much is a membership?", "Can I get a day pass?", "How do I get in at night?", "How much is personal training?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Mystic Fitness team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Mystic Fitness team, and you'll have an email from us in a minute. Anything else I can help with?",
    faqs: [
      { topic: "Membership pricing", keys: ["how much", "price", "cost", "membership", "join", "monthly", "per month", "$", "sign up fee", "contract"],
        a: "Basic Access is $35/month with no term, or $300 for a full year. There are no contracts and no sign-up fees, and every membership includes 24-hour access to the gym and all the equipment.\n\nNo-term memberships cancel with 30 days' notice.",
        follow: "Can I get a day pass?" },
      { topic: "Visitor passes", weight: 3, keys: ["day pass", "visitor", "guest", "drop in", "drop-in", "try it", "try a day", "one day", "week pass", "visiting", "in town", "vacation"],
        a: "Visitor passes are $20 for 1 day, $36 for 2 days or $119 for 7 days (multi-day passes run on consecutive days). Passes give access from 6am to 7pm and are non-refundable, but you can contact us to move yours to another date.\n\nAfter checkout you'll get an invitation to our keyless entry app, usually within 15 minutes to an hour, on your selected start date." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "coach", "1 on 1", "one on one", "lose weight", "build muscle"],
        a: "We have three personal training plans, all including 24-hour gym access:\n\n• Starter, 1x a week (4 × 60-min sessions a month): $200/mo\n• Pro, 2x a week (8 sessions): $400/mo, our most popular\n• Premium, 3x a week (12 sessions): $600/mo\n\nPlans run a minimum of 3 months and exclude sales tax. The best start is a consultation with a trainer to talk through your goals. Want me to set one up? What's your name?",
        capture: true },
      { topic: "Getting in 24/7", weight: 3, keys: ["get in", "access", "unlock", "unlock the door", "gymflow", "night", "midnight", "after hours", "24/7", "24 hour"],
        a: "Members get in 24/7 with the Gymflow Members app (App Store or Google Play). Once your membership is active, open “Access” in the app and tap the button to unlock the door. The gym has a secure entrance and security cameras for late-night sessions." },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "when", "staffed", "weekend", "holiday"],
        a: "Members can train 24 hours a day, 7 days a week. Visitor passes work from 6am to 7pm. We're a self-service gym, so the best way to reach the team is train@mysticfit24.com." },
      { topic: "Showers & lockers", weight: 3, keys: ["shower", "locker", "changing", "locker room", "bathroom", "water"],
        a: "Lockers are at the entrance with built-in keypad locks, so you don't need your own lock. We don't have showers or changing rooms, so come dressed ready to work out. There's a water filling station if you bring a bottle." },
      { topic: "Equipment", weight: 2, keys: ["equipment", "machine", "treadmill", "rower", "dumbbell", "squat rack", "cable", "climbing", "squat", "kettlebell", "free weight"],
        a: "We have everything from treadmills, bikes and rowers to a full rig, dumbbells up to 100 lbs, cable machines and a 9-piece circuit, plus more, including squat racks and a climbing wall." },
      { topic: "Teens", weight: 3, keys: ["under 18", "teen", "my son", "my daughter", "minor", "high school", "my kid", "years old"],
        a: "Members 14 to 17 can join our no-term membership with parental permission. Use code MINOR10%OFF at checkout for a discount on the monthly rate, and a parent or guardian needs to sign the MF24 Minor Waiver and email it to train@mysticfit24.com." },
      { topic: "Cancelling", weight: 2, keys: ["cancel", "freeze", "refund", "change my membership", "notice"],
        a: "We ask for 30 days' notice to cancel. Just email train@mysticfit24.com to request a change to your membership. Visitor passes are non-refundable, but we can move one to another date." },
      { topic: "Tour", weight: 3, keys: ["tour", "look around", "see the gym", "visit first", "show me around", "check it out"],
        a: "We'd love to show you around. The gym is self-service, so let's set a time when someone from the team can meet you there. What's your name?",
        capture: true },
      { topic: "Location", weight: 2, keys: ["where", "address", "location", "direction", "parking", "clara", "mcquade", "stonington", "groton"],
        a: "We're at 14 Clara Dr #4 in Mystic, right below McQuade's Market, so you can grab groceries on the way out." }
    ]
  },

  bts: {
    sampleTopic: "Tour",
    recentLeads: [["Rachel Dunne", "Website chat · Visitor pass", "Pass bought"], ["Kevin Marsh", "Website form · Personal training", "Consult set"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Mystic Fitness! {asked}\n\nMemberships start at $35/month with no contract and no sign-up fee, and you'll have 24/7 access from your phone. If you'd like to see the gym first, just reply with a time that works and we'll meet you there.\n\nSee you soon,\nThe Mystic Fitness team\n(860) 415-6505"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Try a day for $20 and see the gym for yourself.”"],
      ["Day 3", "“No contracts, no sign-up fees, open 24/7. Here's how the app gets you in the door.”"],
      ["Day 7", "“We'd love to see you. Want us to meet you there for a quick tour?”"]
    ],
    report: [["31", "new enquiries"], ["14", "bought a pass or came in"], ["8", "new members"], ["$280", "in new monthly membership revenue (8 × $35)"]],
    cta: {
      title: "Want this running at Mystic Fitness?",
      text: "Right now, the contact page on mysticfit24.com offers only an email address, with no form or phone number, and your Facebook intro still says memberships start at $25/month while the site lists $35. For an unstaffed gym, Switchboard is the front desk: it answers every question in seconds, day or night, sets up tours and training consults, and follows up until they join.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
