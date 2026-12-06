/* Steel Beach Gym (logo: "Steel Beach Fitness Center"), 900 Main Street,
   Oakville CT 06779 (Watertown area, Greater Waterbury). One location,
   established in Watertown in 1995. 860-945-9226. Membership questions go to
   jamie@steelbeachfitness.com. General Manager Jamie Kingsley (Our Team page).
   Owners are mentioned on the site but never named.
   Facts come from steelbeachfitness.com (Wix: home, memberships, team,
   athletic-membership, events "coming-soon-03", contact-us), the 2026 Group
   Fitness Schedule PDF and Group Personal Training PDF linked from /schedule
   (club hours appear ONLY in that PDF), and the "Join Now" portal
   steelbeach.clubautomation.com/.../locations/1/memberships ("Starting at"
   monthly prices, "tax and additional fees may apply"), checked 2026-12-06.
   Military/first responder/senior discounts exist but no amounts are published.
   Viana Brothers MMA is an in-house academy with its own phone; Battleground
   Nutrition (owned by Director of Training Brandon Lirio) has a store inside.
   Pitch angles: the home page paragraph still sells room "to distance while
   working out" (desktop and mobile); the Athletic Membership "Need more
   information?" form asks only for name and email and its button says
   "Subscribe". Photos are their own, from the site's home, memberships and
   contact pages. Don't add claims that aren't in those sources. */
window.CLUB = {
  slug: "steel-beach-fitness",
  name: "Steel Beach Gym",
  shortName: "Steel Beach",
  monogram: "SB",
  logo: "img/logo.jpg",
  logoWide: true,
  contactPerson: "Jamie",
  website: "steelbeachfitness.com",

  colors: {
    ink: "#111111",
    "ink-2": "#474747",
    "ink-3": "#8a8a8a",
    paper: "#f7f6f4",
    soft: "#eeecea",
    line: "#dedbd7",
    accent: "#d0141c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Oswald", body: "Inter", headingWeight: 700, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [["The gym", "#services"], ["Classes", "#schedule"], ["Memberships", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Oakville · Watertown, CT · Since 1995",
    title: "The biggest gym in the Watertown area.",
    sub: "35,000 square feet over three floors: a main weight room, a full cardio floor, 5,000 square feet of turf and platforms, private yoga and spin studios, and coaches for every goal.",
    image: "img/hero.jpg",
    alt: "The main weight room at Steel Beach Gym",
    position: "50% 55%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "900 Main Street, Oakville · 860-945-9226"
  },

  offer: {
    label: "Members",
    title: "Try group personal training free for 2 weeks.",
    sub: "Every Steel Beach member gets a two-week free trial of our strength-based small group program, with InBody testing and an app to track your progress.",
    cta: "Ask about the free trial"
  },

  services: {
    eyebrow: "Established in Watertown in 1995",
    title: "Large. Comfortable. Friendly. Clean.",
    sub: "Quiet corners or busy main rooms, you choose. From yoga to powerlifting, Strongman and martial arts, you just gotta stop by and see it.",
    items: [
      { title: "Functional movement", text: "Our entire 5,000 sq ft first floor: turf with sleds and tires, battle ropes, rings, a climbing rope, an Olympic platform, rigs and a boxing area.", meta: "Included with membership" },
      { title: "Group exercise", text: "Spinning, yoga, Zumba, Pilates, HIIT, hip hop, boot camp and more, in private yoga and spinning studios plus a group exercise room.", meta: "Classes 7 days a week" },
      { title: "Personal training", text: "One-on-one coaching, program writing and buddy training, all starting with a free consultation, measured results and nutritional counseling.", meta: "Free consultation" },
      { title: "Athletic development", text: "Speed, strength and conditioning for athletes of every sport, with seasonal programs, private sessions and a year-round Athletic Membership.", meta: "From $149.99/mo" }
    ],
    gallery: [
      ["img/turf.jpg", "The turf and functional movement floor"],
      ["img/cardio.jpg", "The cardio floor"],
      ["img/powerlifting.jpg", "A lifter squatting in the rack"],
      ["img/yoga.jpg", "The private yoga studio"],
      ["img/building.jpg", "The Steel Beach Gym building on Main Street"]
    ]
  },

  schedule: {
    eyebrow: "Group fitness",
    title: "Classes every day of the week.",
    sub: "Spinning, yoga, Zumba, HIIT, Pilates, hip hop and more, all included with membership.",
    dayNote: "Group exercise classes are included with membership. The VIP Plan starts at $39/month.",
    days: [
      { day: "Monday", classes: [["5:00am", "Total Body Strength", "Shana"], ["9:30am", "Yoga", "Dinah"], ["5:45pm", "Yoga", "Lisa"], ["7:00pm", "Zumba", "Sarah"]] },
      { day: "Tuesday", classes: [["5:00am", "Spinning", "Lisa"], ["8:00am", "Total Body Circuits", "Justin"], ["5:30pm", "Body Sculpt", "Angela"], ["7:00pm", "Hip Hop", "Sarah"]] },
      { day: "Wednesday", classes: [["5:00am", "HIIT", "Justin"], ["9:30am", "Yoga", "Kathy"], ["10:45am", "Active Aging: Senior Fitness", "Justin"], ["5:30pm", "Spinning", "Joe"], ["6:30pm", "Yoga", "Teddi"], ["7:45pm", "Hip Hop", "Jenna"]] },
      { day: "Thursday", classes: [["5:30am", "Spinning", "Lisa"], ["8:00am", "Spinning", "Dee Dee"], ["9:30am", "Pilates", "Becky"], ["5:30pm", "WERQ", "Jess"], ["6:45pm", "Yoga", "Teddi"]] },
      { day: "Friday", classes: [["5:30am", "Total Body Toning", "Shana"], ["6:30am", "Spinning", "Rotating"], ["9:30am", "Yoga", "Teddi/Dinah"]] },
      { day: "Saturday", classes: [["7:00am", "Boot Camp", "Jimmy"], ["8:00am", "Zumba", "Sarah"], ["9:30am", "Yoga", "Kathy"]] },
      { day: "Sunday", classes: [["7:00am", "Spinning", "Joe"], ["8:00am", "Vinyasa Flow Yoga", "Kathy"], ["9:15am", "Zumba", "Jenna"]] }
    ]
  },

  about: {
    eyebrow: "Why “Steel Beach”",
    title: "Named for the deck where the crew unwinds.",
    paragraphs: [
      "Steel Beach is a nickname for the deck of an aircraft carrier, where servicemen and women meet to relax, socialize, work out and feel good. We took the name in 1995 to honor the military, and that's the feeling we want you to have here.",
      "Active military and veterans, ask us about your discount. We also offer discounts for first responders, law enforcement and senior citizens, plus family add-on memberships."
    ],
    chips: ["Est. 1995", "Military & veteran discount", "Family add-ons"],
    image: "img/meet.jpg",
    alt: "A powerlifting meet at Steel Beach Gym"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Find your plan.",
    sub: "Join online in minutes. Prices are monthly “starting at” rates from our membership portal.",
    groups: [
      { name: "Gym memberships", note: "Group exercise classes included", rows: [["VIP Plan", "$39/mo"], ["VIP All Access Plan (adds group personal training)", "$124.99/mo"]] },
      { name: "Training memberships", note: "Custom programs with a coach", rows: [["Program Writing", "$200/mo"], ["Gold (4 PT sessions + unlimited group PT)", "$299.99/mo"], ["Platinum (8 PT sessions + nutrition coaching)", "$599.99/mo"], ["Diamond (12 PT sessions + nutrition coaching)", "$799/mo"]] },
      { name: "Sport memberships", note: "Athletes and competitors", rows: [["Strongman", "$99/mo"], ["Athletic Membership", "$149.99/mo"], ["Powerlifting", "$250/mo"], ["Bodybuilding (contest prep)", "$325/mo"]] }
    ],
    fine: "Tax and additional fees may apply. The VIP Plan includes a free fitness assessment, unlimited classes and tanning, and guest privileges (bring a buddy free on Fridays). Ask about military, first responder, senior and family discounts."
  },

  amenities: {
    eyebrow: "Three floors",
    title: "11 different workout areas.",
    items: [
      "Main weight room", "Cardio floor, 70+ machines", "5,000 sq ft turf floor", "Olympic platform & rigs",
      "Boxing area", "Private yoga & Pilates studio", "Private spinning studio", "Women's only center",
      "Recovery center: sauna & compression", "Viana Brothers BJJ & MMA", "Tanning & spray tanning", "Massage therapy",
      "Battleground Nutrition store", "Barbell club", "Kids programs", "Sanctioned powerlifting, Strongman & bodybuilding events"
    ]
  },

  quotes: {
    eyebrow: "Success stories",
    title: "What members say.",
    items: [
      ["In just 6 months of training with Michael I lost 38 pounds.", "Jack, Watertown"],
      ["Working out and stretching my back after surgery lowered my dependence on meds!", "Carrie, Oakville"],
      ["Until I stopped by - I thought it was a pumping iron gym full of body builders.... I was so surprised it's this great.", "Iris, Waterbury"]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "You just gotta stop by and see it.",
    sub: "Tell us what you're interested in and we'll get right back to you, or set up a tour.",
    formTitle: "Plan your first visit",
    interests: ["VIP membership", "Group personal training trial", "Personal training", "Athletic development", "Powerlifting or Strongman", "A tour of the gym"],
    submit: "Send"
  },

  contact: {
    address: "900 Main Street, Oakville, CT 06779",
    phone: "860-945-9226",
    email: "jamie@steelbeachfitness.com",
    hours: ["Mon–Fri 4:30am–10pm", "Sat 7am–7pm", "Sun 7am–5pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Steel Beach: memberships, classes, hours…",
    greeting: "Hi! I'm the Steel Beach Gym assistant. Ask me about memberships, classes, personal training, athletic development, or the gym itself.",
    suggestions: ["How much is a membership?", "What are your hours?", "Do you have a free trial?", "Is there a military discount?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Jamie get back to you directly.",
    done: "Got it, {first}! I've passed this to Jamie, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "member", "join", "how much", "price", "cost", "monthly", "sign up", "rates"],
        a: "Memberships start at $39 a month for the VIP Plan: unlimited group exercise classes, unlimited tanning, a free fitness assessment and guest privileges (bring a buddy free on Fridays).\n\nThe VIP All Access Plan is $124.99 a month and adds group personal training, with three one-on-one sessions in your first month to get you started. Tax and additional fees may apply, and you can join online.",
        follow: "Do you have a free trial?" },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "early", "late", "what time"],
        a: "We're open Monday–Friday 4:30am–10pm, Saturday 7am–7pm and Sunday 7am–5pm." },
      { topic: "Free trial", weight: 3, keys: ["trial", "free", "try it", "try out", "first week"],
        a: "Every Steel Beach member gets a 2-week free trial of our Group Personal Training program: a strength-based small group with InBody testing and progress tracking. Personal training also starts with a free consultation.\n\nI'll have Jamie set yours up. What's your name?",
        capture: true },
      { topic: "Group personal training", weight: 3, keys: ["group personal", "group pt", "small group", "inbody", "vip all access", "all access"],
        a: "Group Personal Training runs over 20 sessions a week: weekdays at 6am, 9:15am and 4:30pm, Monday–Thursday at 6pm, and Saturday at 8am. It's included with the VIP All Access Plan ($124.99/month), and every member can try it free for 2 weeks." },
      { topic: "Personal training", weight: 2, keys: ["personal train", "trainer", "one on one", "1 on 1", "coach", "program writing", "nutrition", "buddy"],
        a: "We offer one-on-one personal training, monthly program writing and buddy training, all with a free initial consultation, measured results and nutritional counseling. Program Writing starts at $200/month, and Gold, Platinum and Diamond plans bundle 4, 8 or 12 one-on-one sessions a month.\n\nI'll have Jamie set up your free consultation. What's your name?",
        capture: true },
      { topic: "Classes", weight: 2, keys: ["class", "schedule", "spin", "yoga", "zumba", "pilates", "hiit", "hip hop", "boot camp", "werq"],
        a: "We run group exercise classes every day: spinning, yoga, Zumba, Pilates, HIIT, hip hop, boot camp, Body Sculpt, WERQ and Active Aging senior fitness. They're included with membership. Ask me about any day, like \"what's on Saturday?\"" },
      { topic: "Military & discounts", weight: 3, keys: ["military", "veteran", "discount", "first responder", "police", "firefighter", "senior", "family", "spouse"],
        a: "We honor the military: active military and veterans get a discount. We also offer discounts to first responders, law enforcement and senior citizens, plus family add-on memberships. I'll have Jamie confirm the details for you. What's your name?",
        capture: true },
      { topic: "Athletic development", weight: 3, keys: ["athlete", "athletic", "sport", "high school", "college", "speed", "agility", "team", "young"],
        a: "Our Athletic Membership ($149.99/month) gives athletes a 4-week custom program, access to a strength coach 3 hours a week, and a gym membership. We also run seasonal Athletic Development programs and private sessions for any sport.\n\nI'll have a coach reach out. What's your name?",
        capture: true },
      { topic: "Powerlifting & Strongman", weight: 3, keys: ["powerlift", "strongman", "bodybuild", "meet", "competition", "compete", "olympic lift", "weightlifting", "barbell club", "apa", "inba"],
        a: "We host sanctioned APA powerlifting meets quarterly, INBA natural bodybuilding in June and September, and Strongman in February and October. Memberships: Strongman $99/month, Powerlifting $250/month and Bodybuilding contest prep $325/month, each with coaching built in." },
      { topic: "Martial arts", weight: 3, keys: ["martial", "jiu", "bjj", "mma", "kickbox", "boxing", "self defense", "viana"],
        a: "Viana Brothers Mixed Martial Arts trains right here: Brazilian Jiu-Jitsu (gi and no-gi), MMA and cardio kickboxing, plus BJJ and MMA for kids 4 and up. Your first week is free. You'll also find heavy bags and speed bags in our boxing area." },
      { topic: "Facility", weight: 2, keys: ["equipment", "facility", "big", "size", "square", "floor", "weights", "cardio", "turf", "sauna", "recovery", "tanning", "women"],
        a: "We're 35,000 square feet over 3 floors: a main weight room, a cardio floor with over 70 machines, a 5,000 sq ft functional floor with turf, an Olympic platform and a boxing area, a women's only center, private yoga and spinning studios, and a recovery center with a sauna and compression therapy. Tanning and massage therapy too." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "oakville", "watertown", "main street"],
        a: "We're at 900 Main Street in Oakville, serving Watertown and Greater Waterbury. Call us at 860-945-9226." }
    ]
  },

  bts: {
    sampleTopic: "Free trial",
    recentLeads: [["Kevin Russo", "Website chat · VIP membership", "Joined"], ["Allison Burke", "Website form · Athletic development", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Steel Beach Gym! {asked}\n\nMemberships start at $39 a month with unlimited classes, and every member can try our Group Personal Training program free for 2 weeks. The best way to see the place is to stop by: we're open weekdays 4:30am–10pm, Saturday 7–7 and Sunday 7–5.\n\nSee you soon,\nJamie\nSteel Beach Gym\n860-945-9226"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Come take a look: three floors, 35,000 square feet.”"],
      ["Day 3", "“Try a class on us this week: spinning, yoga, Zumba and more, every day.”"],
      ["Day 7", "“Want us to set up a tour or your free group training trial?”"]
    ],
    report: [["52", "new enquiries"], ["21", "came in for a tour"], ["11", "new members"], ["$429+", "in new monthly dues (11 × $39)"]],
    cta: {
      title: "Want this running at Steel Beach?",
      text: "Right now, your home page still says the layout lets members “distance while working out,” and the Athletic Membership form for talking to a coach asks only for a name and email, with a button that says “Subscribe.” Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
