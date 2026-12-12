/* Vermont Sport & Fitness, 40 Curtis Ave, Rutland VT 05701. One location.
   Family owned by Dan and Leslie Doenges (about page). Phone (802) 775-9916,
   vtsportandfitness@gmail.com. Hours Mon-Fri 5am-9pm, Sat-Sun 7:30am-6pm.
   Facts come from vermontsportandfitness.com: /, /about, /gym-membership,
   /tennis-membership, /extras, /personal-training, /tennis, /our-classes,
   /contact, /become-a-member, and the class schedule PDF (classschedule.pdf,
   9/14/26 edition), checked 2026-12-11. Joining runs through
   join.jonasfitness.com. Photos and logo are the club's own.
   Pitch angles: the tennis page still says "Register online now" for the
   June 15th - July 30th, 2026 Five Star camp; classes live in a PDF. */
window.CLUB = {
  slug: "vermont-sport-and-fitness",
  name: "Vermont Sport & Fitness",
  shortName: "VS&F",
  monogram: "VSF",
  logo: "img/logo.png",
  contactPerson: "Dan and Leslie",
  contactPlural: true,
  website: "vermontsportandfitness.com",

  colors: {
    ink: "#1b2a21",
    "ink-2": "#48554d",
    "ink-3": "#88928c",
    paper: "#f8f6f1",
    soft: "#ecebe3",
    line: "#dedbd0",
    accent: "#03562c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Montserrat", body: "Inter", headingWeight: 700, headingTrack: "-0.01em", headingCase: "none" },

  nav: [["The club", "#services"], ["Classes", "#schedule"], ["Memberships", "#pricing"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Rutland, VT · Fitness & tennis under one roof",
    title: "Your home for fitness and tennis.",
    sub: "A family-owned, 39,000 square foot club with weight rooms, 20+ classes a week, three indoor and four outdoor tennis courts, a pool and a steam room.",
    image: "img/hero.jpg",
    alt: "The indoor tennis courts at Vermont Sport & Fitness",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "40 Curtis Ave, Rutland · Mon-Fri 5am-9pm · Sat-Sun 7:30am-6pm"
  },

  offer: {
    label: "Try it first",
    title: "Day passes are $15.",
    sub: "Includes the gym, classes, basketball, the pool and the steam room. Buy at the front desk or in advance online.",
    cta: "Ask about a day pass"
  },

  services: {
    eyebrow: "Vermont Sport & Fitness",
    title: "Everything in one place.",
    sub: "Cardio, weights, classes, tennis, basketball, pickleball and an outdoor pool, with staff on hand during every open hour.",
    items: [
      { title: "Gym", text: "A separate cardio room overlooking the indoor courts, two fully equipped weight rooms and a walk-around indoor track.", meta: "From $54 / month" },
      { title: "Classes", text: "Yoga, spinning, barre, Zumba, rebounding, Pilates and strength training. All classes are included with membership.", meta: "20+ per week" },
      { title: "Tennis", text: "Three indoor and four outdoor Har-Tru courts, 20+ leagues each week, clinics, lessons and a junior academy.", meta: "From $107 / month" },
      { title: "Personal training", text: "Certified trainers match you to the best fit and build workouts around your goals.", meta: "$67 per hour" }
    ],
    gallery: [
      ["img/hero.jpg", "The indoor tennis courts"],
      ["img/class.jpg", "A group class at the club"],
      ["img/floor.jpg", "The weight room floor"],
      ["img/outdoor.jpg", "Outdoor clay tennis courts"],
      ["img/basketball.jpg", "The indoor basketball court"]
    ]
  },

  schedule: {
    eyebrow: "Group classes",
    title: "Classes all week.",
    sub: "All classes are included with membership. Beginners always welcome, and online signup is available to reserve your spot.",
    dayNote: "All classes are included with membership.",
    days: [
      { day: "Monday", classes: [["10:15am", "Barre", "Mya"], ["11:10am", "Core Strength", "Cara"], ["5:30pm", "Yoga", "Stephanie"], ["5:30pm", "Total Strength", "Samantha"]] },
      { day: "Tuesday", classes: [["9:15am", "Spinning", "Cara"], ["10:15am", "Yoga", "Stephanie"], ["11:30am", "Strength Training 101", "Dylan"], ["4:15pm", "Zumba", "Peg"], ["5:30pm", "Rebounding, Butts & Guts", "Melissa"]] },
      { day: "Wednesday", classes: [["6:30am", "Yoga", "Brian"], ["10:15am", "Barre", "Mya"], ["11:30am", "Pilates", "Melissa"], ["4:15pm", "Zumba", "Peg"], ["5:30pm", "Yoga", "Brian"], ["5:30pm", "Total Strength", "Samantha"]] },
      { day: "Thursday", classes: [["9:15am", "Spinning", "Cara"], ["10:15am", "Yoga", "Stephanie"], ["11:30am", "Strength Training 101", "Dylan"], ["5:30pm", "Pilates", "Melissa"]] },
      { day: "Friday", classes: [["9:15am", "Zumba", "Peg"], ["10:30am", "Strength Training 2.0", "Dylan"], ["11:30am", "Rebounding", "Melissa"]] },
      { day: "Saturday", classes: [["9:30am", "Spinning", "Cara"]] }
    ]
  },

  about: {
    eyebrow: "About the club",
    title: "Family owned, and local.",
    paragraphs: [
      "Dan and Leslie Doenges are passionate about promoting health and wellness in their hometown of Rutland. Vermont Sport & Fitness has welcomed people of every age and fitness level for 30 years.",
      "The club is staffed during all open hours, with 12 health and fitness professionals, certified trainers and instructors, and a tennis staff led by Head Pro Rob Purdy."
    ],
    chips: ["Family owned", "Staffed every open hour", "All levels welcome"],
    image: "img/entrance.jpg",
    alt: "The walkway to the entrance of Vermont Sport & Fitness"
  },

  pricing: {
    eyebrow: "Memberships",
    title: "Gym and tennis, priced monthly.",
    sub: "Gym memberships include full gym access, classes and free training sessions. Tennis memberships include full gym access too.",
    groups: [
      { name: "Gym membership", note: "Full gym access · classes included", rows: [["Student", "$54 / month"], ["Adult (1 person)", "$64 / month"], ["Couple (2 people)", "$118 / month"], ["Family (3-6 members)", "$162 / month"]] },
      { name: "Tennis membership", note: "Unlimited court time · leagues included · full gym access", rows: [["Individual", "$107 / month"], ["Couple", "$204 / month"], ["Free intro hit with a pro", "Included"]] },
      { name: "Passes & training", note: "No membership needed for passes", rows: [["Day pass", "$15"], ["10-pass (good for one year)", "$135"], ["Personal training", "$67 / hour"], ["Tennis lessons", "$75 / hour"]] }
    ],
    fine: "Personal training also comes in a $315 five-hour package and tennis lessons in a $325 five-hour package. Guest court rentals for tennis and pickleball are $25 per person for up to 2 hours."
  },

  amenities: {
    eyebrow: "At the club",
    title: "More than a gym.",
    items: [
      "Cardio room", "Two weight rooms", "Indoor walking track", "Three indoor tennis courts", "Four outdoor clay courts",
      "Six indoor pickleball courts", "Indoor basketball", "Outdoor pool", "Steam room", "Full locker rooms", "Kids Chill Zone", "Junior tennis academy"
    ]
  },

  quotes: {
    eyebrow: "From the club's website",
    title: "What members say.",
    items: [
      ["I've been a member since July of 2019 and I have to say this place is great...great staff..clean and friendly atmosphere and a wide variety of exercise and training options!", "Todd C."],
      ["Very organized and friendly staff that coordinates over 20 tennis leagues and contracts per week. Sauna and full locker rooms on site.", "Tim C."]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll set up a visit, a tour or your first class.",
    formTitle: "Schedule a visit",
    interests: ["A visit or tour", "Gym membership", "Tennis membership", "Day pass", "Group classes", "Personal training", "Tennis lessons or clinics", "Junior tennis"],
    submit: "Send"
  },

  contact: {
    address: "40 Curtis Ave, Rutland, VT 05701",
    phone: "(802) 775-9916",
    email: "vtsportandfitness@gmail.com",
    hours: ["Mon-Fri 5am-9pm", "Sat-Sun 7:30am-6pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about VS&F: memberships, classes, tennis…",
    greeting: "Hi! I'm the Vermont Sport & Fitness assistant. Ask me about memberships, classes, tennis, day passes or scheduling a visit.",
    suggestions: ["How much is a membership?", "How much is tennis?", "Can I get a day pass?", "What are your hours?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have Dan or Leslie get back to you directly.",
    done: "Got it, {first}! I've passed this to Dan and Leslie, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Gym membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "gym"],
        a: "Gym memberships are billed monthly and include full gym access, classes and free training sessions:\n• Student: $54\n• Adult: $64\n• Couple: $118\n• Family (3-6 members): $162\n\nWant to try it first? A day pass is $15.",
        follow: "Can I get a day pass?" },
      { topic: "Tennis membership", weight: 3, keys: ["tennis membership", "tennis member", "how much is tennis", "tennis price", "tennis cost", "unlimited court", "court time"],
        a: "A tennis membership is $107 a month for one person or $204 for a couple. It includes unlimited court time, leagues, a free intro hit with a pro and full gym access." },
      { topic: "Leagues and clinics", weight: 3, keys: ["league", "leagues", "clinic", "clinics", "contract", "doubles", "singles", "find a game", "level"],
        a: "There are 20+ leagues and contracts each week for all levels, and a pro will go out on court with you to find the right group. Weekly 3.5 clinics run Thursdays 10:30am-noon (fall, winter and spring) and Saturdays 9-10:30am year round, limited to 12 players." },
      { topic: "Day pass", weight: 3, keys: ["day pass", "daypass", "drop in", "drop-in", "one day", "visiting", "guest", "try it", "10 pass", "10-pass", "ten pass", "non-member", "non member"],
        a: "A day pass is $15 per person and includes the gym, classes, basketball, the pool and the steam room. A 10-pass is $135 for 10 visits and is good for one year. Buy at the front desk." },
      { topic: "Class schedule", weight: 3, keys: ["class", "classes", "yoga", "spin", "spinning", "zumba", "pilates", "barre", "rebounding", "strength training", "schedule"],
        a: "Classes run Monday through Saturday, 20+ per week: yoga, spinning, barre, Zumba, rebounding, Pilates and strength training. All classes are included with membership, and beginners are always welcome. Ask for a specific day and I'll pull it up." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "one on one", "1 on 1", "orientation", "training session"],
        a: "Personal training is $67 per hour, or $315 for a 5-hour package. We match you with the trainer who fits you best and build workouts around your goals.\n\nI'll have the front desk reach out to set one up. What's your name?",
        capture: true },
      { topic: "Tennis lessons", weight: 3, keys: ["lesson", "lessons", "tennis pro", "private tennis", "rob purdy", "learn tennis"],
        a: "Tennis lessons are $75 per hour, or $325 for a 5-hour package, with certified tennis professionals led by Head Pro Rob Purdy.\n\nI'll have someone reach out to set up a lesson. What's your name?",
        capture: true },
      { topic: "Visit", weight: 3, keys: ["tour", "visit", "look around", "come by", "stop by", "check it out", "see the club", "show me around"],
        a: "We'd love to show you around! Tell us when works and we'll set up a visit. What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "weekend", "sunday", "saturday"],
        a: "We're open Monday-Friday 5am-9pm and Saturday-Sunday 7:30am-6pm. The club is staffed at all open hours." },
      { topic: "Pool and steam room", weight: 3, keys: ["pool", "swim", "steam", "locker", "sauna"],
        a: "There's an outdoor pool you can reach through the full-service locker rooms, plus a newly renovated eucalyptus steam room. Both are included with a day pass or membership." },
      { topic: "Pickleball and basketball", weight: 3, keys: ["pickleball", "basketball", "court rental", "rent a court", "birthday"],
        a: "We have six indoor pickleball courts. Guest rentals are $25 per person for 2-7 players (up to 2 hours) or $20 per person for 8+. Basketball has a half court and a training court, available year round with membership. Birthday court rentals are $199 for up to 10 people for up to 2 hours." },
      { topic: "Junior tennis", weight: 3, keys: ["junior", "kids", "child", "children", "camp", "youth", "academy"],
        a: "We run a Junior Tennis Academy for first-time players ages 7-14, and the Vermont Five Star Tennis Camp for ages 6-16 in the summer. I can have someone call you with the current dates. What's your name?",
        capture: true },
      { topic: "Location", keys: ["where", "address", "location", "direction", "curtis", "rutland", "parking"],
        a: "We're at 40 Curtis Ave in Rutland, VT 05701. Call us at (802) 775-9916." }
    ]
  },

  bts: {
    sampleTopic: "Visit",
    recentLeads: [["Karen Whitlow", "Website chat · Tennis membership", "Joined"], ["Marcus Bellamy", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Vermont Sport & Fitness! {asked}\n\nWe're open Monday-Friday 5am-9pm and Saturday-Sunday 7:30am-6pm, gym memberships start at $54 a month, and a day pass is $15 if you'd like to try us first. Just reply with a time that works and we'll show you around.\n\nSee you soon,\nVermont Sport & Fitness\n(802) 775-9916"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Want a look around first? We'll set up a visit whenever works for you.”"],
      ["Day 7", "“Gym memberships from $54 a month, tennis from $107. Want us to get you set up?”"]
    ],
    report: [["34", "new enquiries"], ["14", "visited or bought a day pass"], ["8", "new members"], ["$663", "in new monthly dues (5 Adult, 2 Couple, 1 Tennis)"]],
    cta: {
      title: "Want this running at VS&F?",
      text: "Right now, the tennis page still reads “Register online now – limited spots available” for the June 15th – July 30th, 2026 Vermont Five Star Tennis Camp, and the class schedule sits behind “VIEW PDF CLASS SCHEDULE →”. Switchboard answers every question in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
