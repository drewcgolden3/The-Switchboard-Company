/* Green Mountain Community Fitness (GMCF), 652 Granger Road, Barre, VT 05641.
   Facts come from gmcf.life: /, /about, /faq, /contact-us, /personaltraining,
   /aquatics, /pickleball, checked 2026-12-08. Email info@gmcf.life (contact
   page footer), phone 802-223-6161. Memberships and passes from the home page
   pricing section. Photos and logo are from the club's own site. Don't add
   claims that aren't in those sources. */
window.CLUB = {
  slug: "green-mountain-community-fitness",
  name: "Green Mountain Community Fitness",
  shortName: "GMCF",
  monogram: "GMCF",
  logo: "img/logo.png",
  contactPerson: "the GMCF front desk",
  website: "gmcf.life",

  colors: {
    ink: "#1a1a1a", "ink-2": "#4a4f4f", "ink-3": "#8a9090",
    paper: "#f7f7f4", soft: "#ecefec", line: "#dcdfdb",
    accent: "#007e7e", "accent-ink": "#ffffff"
  },
  fonts: { heading: "Archivo", body: "Inter", headingWeight: 800, headingTrack: "-0.02em" },

  nav: [["What we offer", "#services"], ["Memberships", "#pricing"], ["Amenities", "#amenities"], ["Contact", "#book"]],

  hero: {
    eyebrow: "Barre, VT · Central Vermont's largest fitness facility",
    title: "Everyday stronger.",
    sub: "A 47,000 square foot home for swimming, classes, strength, pickleball and personal training, with a community that is on a first-name basis.",
    image: "img/hero.jpg", alt: "Swimmers in the pool at Green Mountain Community Fitness", position: "50% 50%",
    cta: "Plan your first visit",
    secondary: ["See memberships", "#pricing"],
    meta: "652 Granger Road, Barre · 802-223-6161"
  },

  offer: {
    label: "Try GMCF first",
    title: "Passes start at $20.",
    sub: "A 1-Day BASE Pass is $20 plus tax, with the gym, pool, hot tub, courts, sauna and locker rooms. Passes are available at the front desk.",
    cta: "Ask about a pass"
  },

  services: {
    eyebrow: "What we offer",
    title: "Boutique studio meets full-service fitness center.",
    sub: "Four studios, a functional fitness gym, a spacious fitness floor, a saltwater pool and hot tub, and locker rooms with saunas.",
    items: [
      { title: "Aquatics", text: "A 6-lane, 25-yard pool with shared lap swimming, swim lessons, aqua aerobics, KidSWIM, SwimClub and Masters.", meta: "No reservations for lap swim" },
      { title: "Classes", text: "FIT classes, studio classes like yoga and Pilates, rowing, kettlebells and HIIT, plus aquatics classes.", meta: "Unlimited with SUMMIT" },
      { title: "Personal training", text: "One-on-one, 2-on-1 and 3-on-1 training, remote coaching and in-depth performance analysis.", meta: "Intro: 3 sessions for $167" },
      { title: "Pickleball", text: "Six regulation indoor courts, daily open play on PB360, clinics, lessons and leagues.", meta: "Loaner paddles at the desk" }
    ],
    gallery: [
      ["img/floor.jpg", "Members training on the functional fitness floor"],
      ["img/rowing.jpg", "A member on a rowing machine"],
      ["img/lifting.jpg", "Two members lifting on a platform"],
      ["img/cycling.jpg", "A member in a group cycling class"],
      ["img/lanes.jpg", "A swimmer in the six-lane pool"]
    ]
  },

  schedule: null,

  about: {
    eyebrow: "About GMCF",
    title: "Fitness is better together.",
    paragraphs: [
      "GMCF is a community of people who gather daily to share a passion for movement. Staff and members are on a first-name basis, and all ages, ability levels and goals are welcome.",
      "Green Mountain Community Fitness is the largest fitness facility in central Vermont, with a 10,000 square foot fitness space, a saltwater pool, boutique studios and modern locker rooms."
    ],
    chips: ["47,000 sq ft", "Saltwater pool", "Six pickleball courts"],
    image: "img/classes.jpg",
    alt: "Members in a group fitness class"
  },

  pricing: {
    eyebrow: "Memberships & passes",
    title: "BASE or SUMMIT.",
    sub: "BASE covers every area of the facility. SUMMIT adds unlimited classes. Prices are monthly, plus tax.",
    groups: [
      { name: "BASE", note: "Gym, pool, hot tub, courts, sauna, locker rooms", rows: [["12-month commitment", "$92/mo"], ["Pay monthly", "$110/mo"], ["Senior (60+), 12-month", "$72/mo"], ["Student, 12-month", "$52/mo"]] },
      { name: "SUMMIT", note: "Everything in BASE plus unlimited classes", rows: [["12-month commitment", "$132/mo"], ["Pay monthly", "$150/mo"], ["Senior (60+), 12-month", "$112/mo"], ["Student, 12-month", "$92/mo"]] },
      { name: "Passes (BASE / SUMMIT)", note: "Short-term, non-recurring, from the front desk", rows: [["1-Day", "$20 / $25"], ["7-Day", "$57 / $67"], ["30-Day", "$117 / $157"], ["90-Day", "$337 / $457"]] }
    ],
    fine: "12-month rates carry a cancellation fee (currently $200) if you cancel early, and cancellations must be in at least 7 days before your renewal date. Reduced rates for a 2nd person, additional people and children (12 & under) are available. 7% sales tax applies to the BASE portion. Open Door Fund scholarships are available."
  },

  amenities: {
    eyebrow: "At GMCF",
    title: "Everything under one roof.",
    items: [
      "Saltwater pool", "Hot tub", "Saunas", "Six pickleball courts", "Free weights", "Nautilus machines",
      "Olympic lifting platforms", "Functional fitness space", "Four studios", "Coffee bar", "Towel service", "Physical therapy on site"
    ]
  },

  quotes: null,

  book: {
    eyebrow: "Plan your visit",
    title: "Come see it for yourself.",
    sub: "Tell us what you're interested in and we'll get right back to you.",
    formTitle: "Plan your first visit",
    interests: ["Membership", "Short-term pass", "Personal training", "Group classes", "Swim lessons", "Pickleball"],
    submit: "Send"
  },

  contact: {
    address: "652 Granger Road, Barre, VT 05641",
    phone: "802-223-6161",
    email: "info@gmcf.life",
    hours: ["Mon to Thu: 5am to 9pm", "Fri: 5am to 8pm", "Sat: 7am to 7pm", "Sun: 8am to 7pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about GMCF: memberships, pool, classes, pickleball…",
    greeting: "Hi! I'm the GMCF assistant. Ask me about memberships, passes, the pool, classes, pickleball or personal training.",
    suggestions: ["How much is a membership?", "What are your hours?", "Do I need a reservation for lap swim?", "How does pickleball work?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the GMCF team get back to you directly.",
    done: "Got it, {first}! I've passed this to the GMCF team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Membership pricing", keys: ["membership", "join", "member", "how much", "price", "cost", "monthly", "per month", "sign up", "rates", "contract", "base", "summit"],
        a: "There are two memberships:\n• BASE: $92/month on a 12-month commitment, or $110 pay-monthly. Covers the gym, pool, hot tub, courts, sauna and locker rooms.\n• SUMMIT: $132/month on 12 months, or $150 pay-monthly. Adds unlimited classes.\n\nPrices are plus tax. Reduced rates exist for seniors, students, children and additional people on one account.",
        follow: "Do you have short-term passes?" },
      { topic: "Short-term passes", weight: 3, keys: ["pass", "day pass", "drop in", "drop-in", "one day", "visiting", "try it", "7-day", "30-day", "90-day", "week pass"],
        a: "Passes don't auto-renew and are available at the front desk (or call 802-223-6161). BASE / SUMMIT:\n• 1-Day: $20 / $25\n• 7-Day: $57 / $67\n• 30-Day: $117 / $157\n• 90-Day: $337 / $457\n\nPlus tax. Return your 7-Day Pass card when done and get that amount off a new membership." },
      { topic: "Senior, student & child rates", weight: 3, keys: ["senior", "student", "child rate", "child membership", "kids membership", "discount", "reduced", "second person", "2nd person", "spouse", "family", "couple"],
        a: "On the 12-month BASE rate: Senior (60+) $72/month, Student $52, Child (12 & under) $32, and a 2nd person on the same account $62. On pay-monthly BASE: Senior $90, Student $70, Child $50, 2nd person $80. SUMMIT rates run $20 higher than BASE. Plus tax." },
      { topic: "Cancellation", weight: 3, keys: ["cancel", "cancellation", "hold", "freeze", "quit", "end my membership"],
        a: "Pay-monthly memberships have no cancellation fee. The 12-month rate has a cancellation fee (currently $200) if you cancel early. Either way, cancellations must be submitted at least 7 days before your monthly renewal date." },
      { topic: "Hours", weight: 2, keys: ["hours", "open", "close", "what time", "sunday", "saturday", "holiday", "early morning"],
        a: "We're open 7 days a week:\n• Mon to Thu: 5am to 9pm\n• Fri: 5am to 8pm\n• Sat: 7am to 7pm\n• Sun: 8am to 7pm\n\nWe close for holidays and some special events, so check our Google Business listing for specifics." },
      { topic: "Lap swim & pool", weight: 3, keys: ["lap swim", "swim", "pool", "lane", "reservation", "open swim", "lifeguard", "swimming"],
        a: "Our pool is 25 yards with 6 lanes, set to 80 degrees. Lap swim uses shared lanes and no reservations are required. Open Swim doesn't need one either, but check the pool schedule or call the front desk first in case a lesson or program is running. Open Swim is free for members; non-members pay a drop-in fee." },
      { topic: "Swim lessons & youth swim", weight: 3, keys: ["lesson", "learn to swim", "kidswim", "swimclub", "swim team", "masters", "streamline", "aqua aerobics", "water aerobics"],
        a: "We offer Red Cross-certified swim lessons (group and private), adult learn-to-swim, KidSWIM for kids up to 12, GMCF SwimClub for ages 13 to 18, and Masters for adults who can swim 50 yards without stopping. Aqua Aerobics, Streamline and Masters are classes you register for with class credits in the GMCF app or web portal.",
        capture: true },
      { topic: "Pickleball", weight: 3, keys: ["pickleball", "paddle", "court", "open play", "pb360", "basketball"],
        a: "We have six indoor regulation pickleball courts. The easiest way to play is a scheduled open-play session, organized by level, which you sign up for on PB360. Outside open play you can reserve a court through the GMCF app or by calling 802-223-6161. Non-members can drop in with a day pass, and loaner paddles are at the front desk." },
      { topic: "Personal training", weight: 3, keys: ["personal train", "trainer", "training", "one on one", "1 on 1", "remote coaching", "buddy", "performance analysis"],
        a: "New training clients get an intro package of 3 one-hour sessions for $167. 2-on-1 and 3-on-1 rates start at $49 and $39 per person, and a Performance Analysis is $150 with no membership required.\n\nI'll have the team set up a consult. What's your name?",
        capture: true },
      { topic: "Classes", weight: 2, keys: ["class", "classes", "fit4life", "pilates", "yoga", "schedule", "zumba", "crossfit", "rowing"],
        a: "We offer FIT classes, studio classes like yoga and Pilates, rowing, kettlebells, HIIT and aquatics classes, all on the class schedule at gmcf.life. If you're new to the FIT classes, start with GetFIT or FIT4life. SUMMIT includes unlimited classes, and non-members can drop in or buy a punch card." },
      { topic: "Childcare", weight: 4, keys: ["childcare", "child care", "daycare", "babysit", "my kids", "bring my child", "toddler"],
        a: "We don't offer on-site childcare. Children under 13 must be directly supervised and within eyesight of an adult at all times in the gym." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "granger", "barre", "vermont", "parking"],
        a: "We're at 652 Granger Road, Barre, VT 05641. Call 802-223-6161." }
    ]
  },

  bts: {
    sampleTopic: "Short-term passes",
    recentLeads: [["Dana Whitfield", "Website chat · SUMMIT membership", "Joined"], ["Marcus Ellery", "Website form · Personal training", "Booked"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Green Mountain Community Fitness! {asked}\n\nWe're open 7 days a week, and a 1-Day BASE Pass is $20 if you'd like to try us first. Just reply with a time that works and we'll get you started.\n\nSee you soon,\nGreen Mountain Community Fitness\n802-223-6161"
    },
    followups: [
      ["Day 1", "“Still thinking about it, {first}? Here's how our passes and memberships work.”"],
      ["Day 3", "“Want to try the pool or a class first? Stop by the front desk for a pass.”"],
      ["Day 7", "“BASE starts at $92/month on 12 months. Want us to get you set up?”"]
    ],
    report: [["34", "new enquiries"], ["14", "stopped in or bought a pass"], ["8", "new members"], ["$856", "in new monthly dues (5 BASE, 3 SUMMIT at 12-month rates)"]],
    cta: {
      title: "Want this running at GMCF?",
      text: "Switchboard answers every question about memberships, passes, the pool and classes in seconds, day or night, captures every lead, and follows up until they come in.",
      button: "Start your free month",
      url: "https://switchboardcompany.com/early-access",
      fine: "$0 up front · first 30 days free · cancel anytime. Or just reply to Drew's email."
    }
  }
};
