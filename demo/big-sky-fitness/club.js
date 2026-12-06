/* Big Sky Fitness, Newington CT (the flagship of five Big Sky clubs in
   Hartford County: Newington, Simsbury, New Britain, Vernon, Farmington).
   NOTE: listed under Rhode Island in Drew's sheet, but Big Sky is a
   Connecticut chain with no RI club. This demo is built for the flagship,
   Big Sky Newington, 58 Commerce Court, Newington CT 06111, 860.667.3200,
   bigskynewington@bigskyfitness.com (footer) / info@bigskyfitness.com.
   Facts come from bigskyfitness.com, checked 2026-12-05: /newington/ (hours,
   kids' club hours, facility copy), /membership-options-newington-2026/
   (Basic $14.95 + $49.95 start-up; Studio $24.95 + $9.95; Guests & Recovery
   $29.95 + $9.95; dues for 12+ months; $49.95 club improvements fee once a
   year), /group-fitness-classes-in-newington/ (schedule effective 10/30/26),
   /free-3-day/, /faq/ (guests, coaching $35-$45/session, min age 13, no
   sauna), /kids-club/ ($20/mo), /redlight-therapy/, /tanning/, /blendz/.
   Reviews are chain-wide ones from the home page, not Newington-specific.
   No owner is named anywhere on the site.
   Pitch angles: /student-memberships/ still promotes the Student Summer
   Special "Valid through Sept 7th"; the Newington class schedule says
   virtual classes come with "BLUE, PURPLE & YELLOW Memberships", but the
   Newington membership page lists Basic, Studio and Guests & Recovery.
   Photos are Big Sky Newington's own, from the /newington/ page and gallery. */
window.CLUB = {
  slug: "big-sky-fitness",
  name: "Big Sky Fitness",
  shortName: "Big Sky",
  monogram: "BS",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the Newington front desk",
  website: "bigskyfitness.com",

  colors: {
    ink: "#161a1d",
    "ink-2": "#454c52",
    "ink-3": "#868d93",
    paper: "#f8f9fa",
    soft: "#ecf1f3",
    line: "#dde3e6",
    accent: "#17808b",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Bodoni Moda", body: "Open Sans", headingWeight: 600, headingTrack: "-0.01em" },

  nav: [["The club", "#services"], ["Classes", "#schedule"], ["Memberships", "#pricing"], ["Reviews", "#quotes"]],

  hero: {
    eyebrow: "Newington, CT · the flagship Big Sky",
    title: "The gym you've been looking for is here.",
    sub: "Big, bright and spotless: three levels, three turf and rubber functional training areas, a performance lifting section and two of the largest Group-X studios in CT. Voted #1 in Hartford County 20+ years in a row.",
    image: "img/hero.jpg",
    alt: "The strength floor at Big Sky Newington with its tall windows",
    position: "50% 55%",
    cta: "Claim your free 3-day pass",
    secondary: ["See memberships", "#pricing"],
    meta: "58 Commerce Court, Newington · 860.667.3200"
  },

  offer: {
    label: "New here?",
    title: "Try Big Sky free for 3 days.",
    sub: "Take a class, lift, ride, and see why members call it the cleanest gym they've joined. Ready to join? Your first month is free with a 12+ month membership.",
    cta: "Claim my 3-day pass"
  },

  services: {
    eyebrow: "Big Sky Newington",
    title: "Clean spaces, real coaches, endless variety.",
    sub: "The first Big Sky opened here in Newington in 2001, and it's still the flagship: comfortable and high-energy at the same time.",
    items: [
      { title: "Strength & cardio", text: "Multiple cardio zones, hundreds of machines, tons of dumbbells, bumper plates and squat racks, plus a section for CrossFit-style, power and Olympic lifting.", meta: "Three levels" },
      { title: "Group-X classes", text: "Spin, BodyPump, BodyCombat, Zumba, yoga, Pilates and more, in two of the largest Group-X studios in CT. No need to sign up ahead, just show up.", meta: "Included from $24.95/mo" },
      { title: "Coaching", text: "Two free 45-minute coaching sessions come with a 12+ month membership. Your coach writes a plan around your goals and your schedule.", meta: "About $35–$45 a session" },
      { title: "Recovery & extras", text: "Red-light therapy, unlimited tanning, a Kids' Club on site, and Big Sky Blendz: over 90 protein shakes made with real fruit.", meta: "Kids' Club from $20/mo" }
    ],
    gallery: [
      ["img/turf-class.jpg", "A class on the blue turf at Big Sky Newington, seen from the upper level"],
      ["img/turf.jpg", "The blue and black turf functional training area"],
      ["img/racks.jpg", "The line of squat racks"],
      ["img/dumbbells.jpg", "Dumbbell racks and benches on the strength floor"],
      ["img/lifting.jpg", "A member bench pressing at Big Sky Newington"]
    ]
  },

  schedule: {
    eyebrow: "Group-X",
    title: "There's a class for everyone, every day.",
    sub: "The Newington Group-X schedule. No need to sign up ahead of time, just show up. Bring your own mat for mind-body classes.",
    dayNote: "No sign-up needed, just show up. Classes are included with the Studio ($24.95/mo) and Guests & Recovery ($29.95/mo) memberships.",
    days: [
      { day: "Monday", classes: [["9:00am", "BodyPump", "Rick"], ["10:15am", "Pilates Strength & Stability", "Sydney"], ["5:00pm", "Abs Express", "Cindy"], ["5:30pm", "BodyPump", "Cindy"], ["5:30pm", "Spin", "Kelly M."], ["7:00pm", "Zumba", "Orlando"]] },
      { day: "Tuesday", classes: [["9:00am", "Spin", "Rick"], ["9:30am", "CX Works Core", "Beth F."], ["10:00am", "BodyCombat", "Jessica"], ["4:30pm", "Pilates Sculpt", "Sydney"], ["5:30pm", "BodyCombat", "Jill K."], ["6:30pm", "BodyPump", "Jill K."]] },
      { day: "Wednesday", classes: [["9:00am", "BodyPump", "Jessica"], ["10:15am", "Yoga", "Chris"], ["5:00pm", "Abs Express", "Jessica"], ["5:30pm", "BodyPump", "Jessica"], ["5:30pm", "Spin", "Marc"], ["7:00pm", "Zumba", "Orlando"]] },
      { day: "Thursday", classes: [["9:00am", "Spin", "Kelly M."], ["10:00am", "BodyCombat", "Jessica"], ["4:30pm", "Pilates Strength & Stability", "Beth P."], ["5:30pm", "BodyPump", "Lisa"], ["6:30pm", "Yoga", "Jean"]] },
      { day: "Friday", classes: [["9:00am", "CX Works Core", "Beth F."], ["9:45am", "BodyPump", "Rick"]] },
      { day: "Saturday", classes: [["8:00am", "Spin", "Rick"], ["8:30am", "BodyCombat", "Jill K."], ["9:00am", "Spin", "Denise"], ["9:30am", "BodyPump", "Jill K."], ["10:45am", "Zumba", "Gianna"]] },
      { day: "Sunday", classes: [["8:30am", "Spin", "Lauren"], ["9:00am", "Zumba", "Yari"], ["10:00am", "BodyPump", ""], ["11:15am", "Yoga Sculpt", "Chris"]] }
    ]
  },

  about: {
    eyebrow: "How it all started",
    title: "A gym where you can just be yourself.",
    paragraphs: [
      "The first Big Sky opened in Newington in 2001, started by a small team with a vision to use fitness to change people's lives. They set out to build a gym where no judgments would ever be made on how anyone looked.",
      "The name came from that first club's hundreds of large windows: you can see the sky from anywhere in the gym, except the locker rooms. The blue box in the logo stands for those windows."
    ],
    chips: ["Since 2001", "Voted #1 in Hartford County 20+ years", "3,000+ five-star Google reviews"],
    image: "img/levels.jpg",
    alt: "The mirrored stairway between levels at Big Sky Newington"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Simple memberships. Your first month is free.",
    sub: "Newington rates, straight from the membership page. Every membership comes with a 7-day “no questions asked” guarantee.",
    groups: [
      { name: "Memberships", note: "Monthly dues, 12+ month membership", rows: [["Basic: Newington only", "$14.95/mo"], ["Studio: all 5 clubs + all classes", "$24.95/mo"], ["Guests & Recovery: Studio + unlimited guests, red-light & tanning", "$29.95/mo"]] },
      { name: "Start-up", note: "One time", rows: [["Basic", "$49.95"], ["Studio", "$9.95"], ["Guests & Recovery", "$9.95"]] },
      { name: "Extras", note: "Members and non-members", rows: [["Kids' Club", "from $20/mo"], ["Red-light therapy, single session", "$12"], ["Red-light 30-day pass", "$39"], ["Red-light + tanning 30-day pass", "$59"], ["Unlimited tanning", "$10–$29/mo"]] }
    ],
    fine: "Dues are for 12+ months. Club improvements fee $49.95, once a year. Minors 13–17 need a parent or guardian signature. Coaching packages are about $35–$45 per session."
  },

  amenities: {
    eyebrow: "The club",
    title: "You'll find it all at Big Sky Newington.",
    items: [
      "Three levels", "Three turf & rubber training areas", "Olympic & power lifting section", "Multiple cardio zones",
      "Two large Group-X studios", "Spin studio", "2 free coaching sessions", "Monthly InBody scan",
      "Red-light therapy", "Unlimited tanning", "On-site Kids' Club", "Big Sky Blendz shake bar"
    ]
  },

  quotes: {
    eyebrow: "3,000+ five-star Google reviews across Big Sky",
    title: "What members say.",
    items: [
      ["Love the atmosphere! Been going here for about a year and love the updates to machines and maintenance of the building is great!", "Monique E."],
      ["The facilities are great, the staff is super helpful, and the other members are so welcoming. They have all types of equipment you might need, great turf spaces, group classes, and personal training.", "Devon R."],
      ["They have such a wide range of equipment and classes, and I never have difficulty doing what I want. I would highly recommend this gym. And the shakes are an amazing guilt-free treat at the end.", "Danielle M."]
    ]
  },

  book: {
    eyebrow: "Get started",
    title: "Come see what makes Big Sky different.",
    sub: "Tell us what you're interested in and the Newington team will get you set up.",
    formTitle: "Claim your free 3-day pass",
    interests: ["Free 3-day pass", "Membership", "Group-X classes", "Coaching / personal training", "Kids' Club", "Red-light & tanning"],
    submit: "Send"
  },

  contact: {
    address: "58 Commerce Court, Newington, CT 06111",
    phone: "860.667.3200",
    email: "bigskynewington@bigskyfitness.com",
    hours: ["Mon–Thu 5:30am–10pm", "Fri 5:30am–9pm", "Sat 7am–5pm", "Sun 7am–2pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Big Sky Newington: prices, classes, hours…",
    greeting: "Hi! I'm the Big Sky Newington assistant. Ask me about memberships, Group-X classes, coaching, the Kids' Club, or the free 3-day pass.",
    suggestions: ["How much is a membership?", "Can I try it first?", "What's on Saturday?", "Do you have childcare?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Newington front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to the Newington front desk, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "member", "join", "how much", "price", "cost", "rates", "monthly", "dues", "$"],
        a: "Newington has three memberships (monthly dues, 12+ month membership):\n• Basic, Newington only: $14.95/mo ($49.95 start-up)\n• Studio, all 5 Big Sky clubs + all classes: $24.95/mo ($9.95 start-up)\n• Guests & Recovery, Studio + unlimited guests, red-light therapy & tanning: $29.95/mo ($9.95 start-up)\n\nYour first month is free, and there's a 7-day “no questions asked” guarantee. There's also a $49.95 club improvements fee once a year.",
        follow: "Can I try it first?" },
      { topic: "Free 3-day pass", weight: 3, keys: ["trial", "free pass", "3 day", "three day", "try it", "try out", "first visit", "day pass", "guest pass", "visit first", "try first"],
        a: "Yes! You can try Big Sky free for 3 days: classes, equipment, all of it. I'll have the Newington front desk set up your pass. What's your name?",
        capture: true },
      { topic: "Group-X classes", weight: 2, keys: ["class", "schedule", "spin", "bodypump", "body pump", "bodycombat", "zumba", "yoga", "pilates", "group x", "groupx"],
        a: "Newington runs Spin, BodyPump, BodyCombat, Zumba, Yoga, Yoga Sculpt, Pilates, Abs Express and CX Works Core, in two of the largest Group-X studios in CT. Classes run every day: mornings and evenings Monday to Thursday, mornings Friday through Sunday.\n\nNo sign-up needed, just show up. Classes are included with the Studio ($24.95/mo) and Guests & Recovery ($29.95/mo) memberships. Ask me about any day!" },
      { topic: "Coaching", weight: 2, keys: ["personal train", "trainer", "coach", "one on one", "1 on 1", "team training", "lose weight", "weight loss"],
        a: "Every 12+ month membership comes with two free 45-minute coaching sessions to see where you're at and build a plan. After that, most coaching packages run about $35 to $45 per session; team training groups are usually 3 to 6 people, which keeps the cost down.\n\nI'll have the Newington team reach out to book your free sessions. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hour", "open", "close", "early", "weekend", "morning", "night"],
        a: "Big Sky Newington is open:\n• Mon–Thu 5:30am–10pm\n• Friday 5:30am–9pm\n• Saturday 7am–5pm\n• Sunday 7am–2pm\n\nSundays close early so the cleaning crew can do a deeper clean." },
      { topic: "Kids' Club", weight: 3, keys: ["kids", "child", "babysit", "daycare", "baby", "toddler", "nursery"],
        a: "Yes! Newington has an on-site Kids' Club for ages 10 weeks to 12 years, from just $20 a month. Hours are Mon–Thu 8:30am–12pm and 4:45–8pm, and Fri–Sun 8:30am–12pm." },
      { topic: "Guests", weight: 3, keys: ["guest", "friend", "bring someone", "spouse", "partner", "referral", "refer"],
        a: "Your membership includes free guests: bring one guest any time you come in, and each guest gets one free visit per calendar month. Want to bring the same person more often? The Guests & Recovery membership ($29.95/mo) includes unlimited guests.\n\nAnd when a guest joins with a 12+ month membership, you both get a free month." },
      { topic: "Red-light & tanning", weight: 3, keys: ["red light", "redlight", "tanning", "tan bed", "recovery", "infrared"],
        a: "Newington has both. Red-light therapy is $12 a session, $39 for a 30-day pass, or $59 for 30 days of red-light plus tanning. Unlimited tanning runs $10 to $29 a month, members and non-members welcome.\n\nUnlimited red-light and tanning are included in the Guests & Recovery membership ($29.95/mo)." },
      { topic: "Big Sky Blendz", weight: 3, keys: ["shake", "smoothie", "blendz", "protein", "snack"],
        a: "Big Sky Blendz has over 90 protein shakes made with real fruit, juice and skim or almond milk. Try the Berry Slim at 275 calories or the Peanut Butter Dream at 305. And if you don't love your shake, they'll make you another one of your choice for free." },
      { topic: "Facility", weight: 2, keys: ["equipment", "facility", "turf", "weights", "rack", "dumbbell", "olympic", "lifting", "cardio", "sauna", "steam", "locker"],
        a: "Big Sky Newington is a 3-level gym with cardio throughout, all the strength equipment you need, three turf and rubber functional training areas, and a section for CrossFit-style, power and Olympic lifting. Brands include Hammer Strength, Life Fitness, Rogue, Concept2 and more.\n\nThere's no sauna or steam room: Big Sky uses that space for more fitness area and keeps everything spotless." },
      { topic: "Teens & students", weight: 3, keys: ["teen", "minimum age", "how old", "student", "high school", "college", "my son", "my daughter"],
        a: "Anyone 13 and up can join. Members under 18 need a parent or guardian's signature. There are also short-term student options for ages 13 to 22; stop by the Newington front desk and they'll walk you through them." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "commerce", "west hartford", "new britain", "ccsu", "other club", "all 5", "farmington", "vernon", "simsbury"],
        a: "Big Sky Newington is at 58 Commerce Court, near CCSU, about a mile from West Hartford's South Main Street and half a mile from the New Britain line. The Studio membership and up also gets you into all 5 Big Sky clubs: Newington, Simsbury, New Britain, Vernon and Farmington. Call 860.667.3200 with any questions." }
    ]
  },

  bts: {
    sampleTopic: "Free 3-day pass",
    recentLeads: [["Colleen Marsh", "Website chat · Free 3-day pass", "Pass started"], ["Dan Kowalski", "Website form · Coaching", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Big Sky Newington! {asked}\n\nThe easiest way to start is a free 3-day pass: take a class, lift, and see the club. Studio memberships are $24.95/mo with all classes and all 5 clubs, and your first month is free.\n\nSee you soon,\nBig Sky Newington\n58 Commerce Court · 860.667.3200"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Your free 3-day pass is ready when you are.”"],
      ["Day 3", "“Try a class: no sign-up needed, just show up. Here's this week's Group-X schedule.”"],
      ["Day 7", "“Your first month is free when you join. Want us to get you set up?”"]
    ],
    report: [["48", "new enquiries"], ["21", "started a 3-day pass"], ["9", "new members"], ["$224+", "in new monthly dues (9 × $24.95)"]],
    cta: {
      title: "Want this running at Big Sky?",
      text: "A couple of things we noticed: your student memberships page still promotes the Student Summer Special “Valid through Sept 7th”, and the Newington class schedule says virtual classes come with “BLUE, PURPLE & YELLOW Memberships”, while the Newington membership page lists Basic, Studio and Guests & Recovery. Switchboard answers every question in seconds with your current offers, day or night, captures every lead and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
