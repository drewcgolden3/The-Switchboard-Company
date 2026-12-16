/* FFC Fitness & Pickleball Club (also "Fountain Fitness Center"), 1150 NJ-17,
   Ramsey NJ 07446. The site leads with "FFC Fitness & Pickleball Club" in its
   page title, logo and hero; the footer and app say "Fountain Fitness Center".
   Phone 201-282-5225, hours Mon-Thu 5a-10p, Fri 5a-9p, Sat-Sun 7a-6p.
   Facts come from fountainfitnesscenter.com, checked 2026-12-16: /, /memberships,
   /find-a-class (class list), /personal-training (package prices),
   /new-pickleball-courts, /swim-lessons (The Swim Station tuition),
   /day-camp (Summer 2027 pricing), /birthday-parties-events, /adult-events,
   /join-today (testimonials, amenities).
   Drew's observation: the club offers a huge range and it all competes for
   attention. This demo gives each offering its own card, its own section and
   its own prices. Pitch angles: the home page says "Request a FREE 1 Day Pass"
   while /memberships says "Apply For a THREE Day Pass!"; /memberships shows
   "$0 ENROLLMENT" next to "$49 enrollment fee". Monthly membership rates are
   not published as text ("Inquire / Join"), so they are not stated here.
   Photos are from the club's own pages. The logo is white on transparent, so
   a wordmark is used. Don't add claims that aren't in these sources. */
window.CLUB = {
  slug: "fountain-fitness-ramsey",
  name: "FFC Fitness & Pickleball Club",
  shortName: "FFC",
  monogram: "FFC",
  logo: null,
  contactPerson: "the front desk",
  website: "fountainfitnesscenter.com",

  colors: {
    ink: "#12263a",
    "ink-2": "#45566a",
    "ink-3": "#8493a3",
    paper: "#f6f8fa",
    soft: "#e9eef3",
    line: "#d8e0e8",
    accent: "#1d4f7c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Barlow", body: "Inter", headingWeight: 800, headingTrack: "0.005em", headingCase: "uppercase" },

  nav: [["Offerings", "#services"], ["Classes", "#schedule"], ["Pickleball", "#about"], ["Pricing", "#pricing"]],

  hero: {
    eyebrow: "Ramsey, NJ · Fitness, pickleball, swim & kids",
    title: "Everything at FFC, one clear place to start.",
    sub: "A gym, five indoor pickleball courts, a heated pool, personal training, group classes and kids' programs, each with its own page, prices and next step.",
    image: "img/hero.jpg",
    alt: "The five indoor pickleball courts at FFC Fitness & Pickleball Club",
    position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["Find your program", "#services"],
    meta: "1150 NJ-17, Ramsey · 201-282-5225"
  },

  offer: {
    label: "Try it first",
    title: "Request a free day pass.",
    sub: "Fill in the form and the club sends you a free 1-day pass. Tell us the day and time you'd like to come in.",
    cta: "Request a pass"
  },

  services: {
    eyebrow: "Find your program",
    title: "Six things people come to FFC for.",
    sub: "Pick what you're here for and jump straight to it. Everything else stays out of the way.",
    items: [
      { title: "Gym & group classes", text: "A large cardio and strength floor, plus group fitness from cycle and Hyrox to yoga and H2O Fit.", meta: "See the class schedule" },
      { title: "Personal training", text: "Customized programs for weight loss, nutrition, functional training, power lifting, sports training and more, with NASM-certified trainers.", meta: "See package prices" },
      { title: "Indoor pickleball", text: "Five brand new courts with permanent fencing and viewing. Open play, clinics, leagues, socials and private lessons.", meta: "See how to book" },
      { title: "Swimming", text: "An indoor pool heated to 83 degrees all year. Member swim, lap swimming, aquatic classes and swim lessons from 3 months.", meta: "See lesson pricing" },
      { title: "Kids' camps", text: "Full-day summer and winter camps, plus kids' swim lessons and junior pickleball clinics.", meta: "See camp pricing" },
      { title: "Parties & events", text: "Birthday parties with pickleball, pool or both, and adult parties for birthdays, team outings and socials.", meta: "See party packages" }
    ],
    gallery: [
      ["img/pickleball.jpg", "Players on the indoor pickleball courts"],
      ["img/training.jpg", "A personal trainer working with a client"],
      ["img/swim.jpg", "A swim lesson in the FFC pool"],
      ["img/camp.jpg", "Kids at camp"],
      ["img/party.jpg", "A birthday party at FFC"]
    ]
  },

  schedule: {
    eyebrow: "Group fitness classes",
    title: "Classes, seven days a week.",
    sub: "Cycle, strength, Hyrox, sculpt, yoga and H2O Fit. Premium and Student memberships include unlimited classes; Basic is $7 per class.",
    days: [
      { day: "Monday", classes: [["8:30 AM", "Strength", ""], ["9:30 AM", "Cycle", ""], ["6:00 PM", "Circuit Fit", ""], ["6:15 PM", "Hatha-Vin Yoga Fusion", ""]] },
      { day: "Tuesday", classes: [["7:00 AM", "Built for Hyrox", ""], ["8:30 AM", "Body Blast", ""], ["9:30 AM", "Functional Mobility", ""], ["6:00 PM", "Cycle", ""], ["6:00 PM", "Sculpt", ""]] },
      { day: "Wednesday", classes: [["8:30 AM", "Halo Sculpt", ""], ["9:30 AM", "Sculpt & Move", ""], ["6:00 PM", "Built for Hyrox", ""], ["6:30 PM", "Flow Stretch Yoga", ""]] },
      { day: "Thursday", classes: [["6:00 AM", "Sunrise Yoga", ""], ["8:30 AM", "Stacked", ""], ["9:30 AM", "Core & Restore Yoga", ""], ["6:00 PM", "Cardio Kickbox & Sculpt", ""], ["6:30 PM", "H2O Fit", ""]] },
      { day: "Friday", classes: [["8:30 AM", "Power Fusion", ""], ["9:30 AM", "Cycle", ""]] },
      { day: "Saturday", classes: [["8:30 AM", "Total Body Pump", ""], ["9:30 AM", "Cycle", ""], ["10:00 AM", "Halo Sculpt", ""]] },
      { day: "Sunday", classes: [["8:30 AM", "Cycle", ""], ["9:30 AM", "Burn", ""], ["10:30 AM", "Flow Stretch Yoga", ""]] }
    ]
  },

  about: {
    eyebrow: "Indoor pickleball",
    title: "Five indoor courts, bookable online.",
    paragraphs: [
      "Five brand new courts with permanent fencing and viewing. Programs include open play, contract time (18 or 36 weeks), group classes and clinics, socials and tournaments, leagues, and private and semi-private lessons.",
      "Courts are booked through CourtReserve: create an account, choose Single, Gym + Pickleball or Guest, and reserve. An individual pickleball membership is $200 a year with 10% to 25% off pickleball programs and courts bookable up to 14 days ahead. Guests are $0 and can book up to 2 days ahead.",
      "Programming Head Coach Steven Loscher is a certified PPR instructor with eight years of teaching experience, and Jake Weisz is a PPR Level 2 coach."
    ],
    chips: ["Open play", "Leagues", "Clinics", "Private lessons", "Junior clinics"],
    image: "img/pickleball2.jpg",
    alt: "A player mid-swing on an FFC pickleball court"
  },

  pricing: {
    eyebrow: "Prices by program",
    title: "What each one costs.",
    sub: "Each offering has its own prices, listed here as the club publishes them.",
    groups: [
      { name: "Gym memberships", note: "Monthly rates and enrollment are confirmed by the club", rows: [["Basic", "Gym, pool, $7 per class"], ["Premium", "Unlimited classes, pickleball discount"], ["Premier Gold", "Adds unlimited guest passes"], ["Student (ages 18–24)", "Month to month"]] },
      { name: "Personal training", note: "NASM-certified trainers · packages", rows: [["45 min, 1 session", "$100"], ["45 min, 4 sessions", "$380"], ["45 min, 8 sessions", "$720"], ["60 min, 1 session", "$125"], ["60 min, 4 sessions", "$480"], ["60 min, 8 sessions", "$920"]] },
      { name: "Pickleball", note: "Booked through CourtReserve", rows: [["Individual membership", "$200 / year"], ["Guest (non-member)", "$0"], ["Member discount", "10%–25% off programs"]] },
      { name: "Swim lessons", note: "Ongoing weekly lessons from 3 months, taught by The Swim Station", rows: [["1 class a week", "$42"], ["2 classes a week", "$79.80"], ["Tuition processed", "1st of each month"]] },
      { name: "Summer day camp 2027", note: "Fountain Ridge Day Camp · ages 5 through 6th grade", rows: [["First child", "$579 / week"], ["Second child", "$569 / week"], ["Early drop-off or late pick-up", "$20 / session"]] },
      { name: "Birthday parties", note: "Instructor-led · the birthday star is free", rows: [["Mini Paddle Party (14 guests)", "$675"], ["Mini Splash Bash (14 guests)", "$650"], ["Splash & Paddle (14 guests)", "$750"], ["Each additional child", "+$20"]] }
    ],
    fine: "A $75 one-time annual maintenance fee applies to gym memberships. Guests may buy group class access for $7 per class. Premium memberships include 10% off spa services."
  },

  amenities: {
    eyebrow: "Also at FFC",
    title: "The rest of the club.",
    items: [
      "Cardio & strength floor", "Group fitness classes", "Five indoor pickleball courts", "Heated indoor pool",
      "Steam & sauna", "Locker rooms & showers", "Personal training", "Summer & winter camps",
      "Birthday parties", "Adult parties & events", "Club app for check-in & classes", "Red light therapy at The Fountain Spa"
    ]
  },

  quotes: {
    eyebrow: "From the club's site",
    title: "What members say.",
    items: [
      ["Spacious facility with great amenities (new pickleball courts, nice gym area, a clean and heated pool, sauna and steam room with plenty of showers and lockers), and most importantly, super friendly and helpful staff.", "Jacquelyn Egan"],
      ["The pickleball courts at FFC are fantastic! I love being able to play indoors regardless of the weather. The facility is clean, organized, and has a great community feel.", "Robert Anderson"]
    ]
  },

  book: {
    eyebrow: "Plan your visit",
    title: "Tell us what you're here for.",
    sub: "Pick your program and we'll point you to the right next step, whether that's a free day pass, a court, a trainer or camp.",
    formTitle: "Request a free day pass",
    interests: ["Free day pass", "Gym membership", "Group classes", "Personal training", "Pickleball", "Swim lessons", "Kids' camps", "Birthday party"],
    submit: "Send"
  },

  contact: {
    address: "1150 NJ-17, Ramsey, NJ 07446",
    phone: "201-282-5225",
    email: "vinny@thefountainspa.com",
    hours: ["Mon–Thu 5am–10pm", "Fri 5am–9pm", "Sat & Sun 7am–6pm"]
  },

  chat: {
    tip: "Hi! Not sure where to start? Ask me about the gym, pickleball, swim, training or camps.",
    greeting: "Hi! I'm the FFC Fitness & Pickleball Club assistant. Tell me what you're here for, whether that's the gym, pickleball, swimming, personal training, kids' camps or parties, and I'll point you to the right place.",
    suggestions: ["How do I book pickleball?", "How much is personal training?", "What swim lessons do you offer?", "Tell me about summer camp"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the front desk get back to you directly.",
    done: "Got it, {first}! I've passed this to the front desk, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Where to start", weight: 2, keys: ["what do you offer", "what do you have", "what is there", "programs", "offerings", "where do i start", "not sure", "everything"],
        a: "FFC has six main things:\n• Gym and group classes\n• Personal training\n• Five indoor pickleball courts\n• Swimming and swim lessons\n• Summer and winter kids' camps\n• Birthday and adult parties\n\nTell me which one you're after and I'll give you the details." },
      { topic: "Gym membership", weight: 2, keys: ["membership", "member", "join", "gym", "premier gold", "premium", "basic", "student", "how much is a membership", "monthly"],
        a: "There are four gym membership levels, each with gym floor and pool access:\n• Basic: $7 per group class attended\n• Premium: unlimited classes, discounted pickleball, 10% off spa services\n• Premier Gold: Premium plus unlimited guest passes (annual commit)\n• Student (ages 18–24): month to month with unlimited classes\n\nA $75 one-time annual maintenance fee applies. I'll have the front desk confirm current monthly rates and enrollment. What's your name?",
        capture: true },
      { topic: "Free day pass", weight: 3, keys: ["day pass", "free pass", "guest pass", "trial", "try it", "try a class", "three day", "3 day", "one day", "1 day"],
        a: "You can request a free pass on the site: add your name, email, cell and the day and time you'd like to come in, and the club sends you the pass. Want me to take your details? What's your name?",
        capture: true },
      { topic: "Class schedule", weight: 3, keys: ["class", "classes", "yoga", "cycle", "spin", "hyrox", "sculpt", "pump", "group fitness", "kickbox", "h2o"],
        a: "Group fitness runs seven days a week: cycle, strength, Hyrox, sculpt, yoga, kickbox and H2O Fit in the pool. Premium and Student memberships include unlimited classes, and Basic is $7 per class. Ask me about a specific day to see the times." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "nasm", "weight loss", "power lifting"],
        a: "Our NASM-certified trainers build customized programs for weight loss, nutrition, functional training, power lifting, sports training and more.\n\nPackages: 45-minute sessions are $100 (1), $380 (4) or $720 (8); 60-minute sessions are $125 (1), $480 (4) or $920 (8).\n\nWant a trainer to reach out? What's your name?",
        capture: true },
      { topic: "Pickleball booking", weight: 3, keys: ["pickleball", "pickle", "court", "open play", "league", "clinic", "paddle", "courtreserve", "court reserve"],
        a: "FFC has five indoor pickleball courts. Programs include open play, 18- or 36-week contract time, clinics, socials, leagues and private lessons. You book through CourtReserve: create an account and pick Single, Gym + Pickleball or Guest. An individual pickleball membership is $200 a year with 10% to 25% off programs, and guests are $0.",
        follow: "Do you offer pickleball lessons?" },
      { topic: "Pickleball lessons", weight: 3, keys: ["pickleball lesson", "pickleball coach", "coach", "learn pickleball", "private lesson", "semi-private"],
        a: "Yes, we offer private and semi-private pickleball lessons plus group classes and clinics. Our Programming Head Coach is Steven Loscher, a certified PPR instructor with eight years of teaching experience, and Jake Weisz is a PPR Level 2 coach. Want one of them to reach out? What's your name?",
        capture: true },
      { topic: "Swimming", weight: 3, keys: ["swim", "pool", "lessons", "lap", "baby swim", "toddler", "swim lesson", "lifeguard"],
        a: "The indoor pool is heated to 83 degrees all year, with member swim, lap swimming and aquatic classes. Swim lessons run year round, from 3 months, through The Swim Station: 1 class a week is $42 or 2 a week is $79.80, with tuition processed on the 1st of each month." },
      { topic: "Summer camp", weight: 3, keys: ["camp", "summer camp", "day camp", "winter camp", "fountain ridge", "kids camp"],
        a: "Fountain Ridge Day Camp runs an eight-week summer camp (June 28 to August 20, 2027) for ages 5 through 6th grade, with kid-friendly lunches included. It's $579 a week for the first child and $569 for a second, with early drop-off and late pick-up at $20 per session. Registration opens in early January. We also run winter camps, so ask and I'll pass on a question." },
      { topic: "Birthday parties", weight: 3, keys: ["birthday", "party", "parties", "event", "adult party", "team outing", "splash", "paddle party"],
        a: "Birthday parties are instructor-led, include a private party room and set-up and clean-up, and the birthday star is free. Options: Mini Paddle Party $675 (14 guests), Mini Splash Bash pool party $650, and the Splash & Paddle combo $750, plus $20 for each additional child. We also host adult parties. Want to book one? What's your name?",
        capture: true },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "sunday", "saturday", "weekend"],
        a: "Hours are Monday to Thursday 5am to 10pm, Friday 5am to 9pm, and Saturday and Sunday 7am to 6pm." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "parking", "ramsey", "route 17", "nj-17"],
        a: "We're at 1150 NJ-17 in Ramsey, NJ 07446, next to The Fountain Spa. Call 201-282-5225." }
    ]
  },

  bts: {
    sampleTopic: "Personal training",
    recentLeads: [["Melissa Grant", "Website chat · Pickleball lessons", "Booked"], ["Jordan Pierce", "Website form · Summer camp", "Joined"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in FFC Fitness & Pickleball Club! {asked}\n\nThe easiest next step is a free day pass: reply with the day and time you'd like to come in and we'll set it up. We're at 1150 NJ-17 in Ramsey.\n\nSee you soon,\nFFC Fitness & Pickleball Club\n201-282-5225"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's this week's class schedule.”"],
      ["Day 3", "“Want to try a court or the pool first? We'll set up your free day pass.”"],
      ["Day 7", "“We'd love to see you at FFC. Want us to save you a spot?”"]
    ],
    report: [["52", "new enquiries across every program"], ["21", "came in for a pass, a court or a tour"], ["11", "joined or booked"], ["9", "sorted to the right program automatically"]],
    cta: {
      title: "Want this running at FFC?",
      text: "Right now the home page says “Request a FREE 1 Day Pass” while the memberships page says “Apply For a THREE Day Pass!”, and the same page shows “$0 ENROLLMENT” next to a “$49 enrollment fee”. Switchboard answers every question in seconds, sends each person to the right program, captures every lead, and follows up until they come in.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
