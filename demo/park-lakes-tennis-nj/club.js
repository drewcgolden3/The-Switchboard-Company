/* Park Lakes Tennis & Paddle Club, 20 Rainbow Trail, Mountain Lakes NJ 07046.
   Members-only private racquet club, est. 1940.
   Facts from parklakestennis.org, checked 2026-12-19: home, /about, /membership
   (+ the Member Renewal/Application PDF), /club-info, /history, /competition,
   /socials, /scrambles, /padel-court-in-nj-morris-county, /contact-us.
   Joining: download the PDF, email it to the treasurer, pay by Zelle, Venmo or check.
   The racquets pro is listed differently on two pages, so no pro is named here.
   Photo and tree mark are the club's own. Don't add claims beyond those sources. */
window.CLUB = {
  slug: "park-lakes-tennis-nj",
  name: "Park Lakes Tennis & Paddle",
  shortName: "Park Lakes",
  monogram: "PL",
  logo: "img/logo.png",
  logoName: true,
  contactPerson: "the Park Lakes team",
  website: "parklakestennis.org",

  colors: {
    ink: "#14261a",
    "ink-2": "#46564a",
    "ink-3": "#85918a",
    paper: "#f8f7f2",
    soft: "#ecebe2",
    line: "#dddccf",
    accent: "#1e5b2c",
    "accent-ink": "#ffffff"
  },
  fonts: { heading: "Barlow Semi Condensed", body: "Fira Sans", headingWeight: 700, headingTrack: "0.01em", headingCase: "uppercase" },

  nav: [],

  hero: {
    eyebrow: "Mountain Lakes, NJ · Private racquet club · Est. 1940",
    title: "Red clay in the woods. Racquets all year.",
    sub: "Red clay tennis, platform tennis, padel and pickleball on one annual membership, with no extra court fees.",
    image: "img/hero.jpg",
    alt: "Members playing on the red clay courts below the deck at Park Lakes",
    position: "50% 55%",
    cta: "Ask about membership",
    secondary: ["See memberships", "#pricing"],
    meta: "20 Rainbow Trail, Mountain Lakes, NJ 07046"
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
    formTitle: "Ask about membership"
  },

  book: {
    eyebrow: "Membership",
    title: "Come see the club.",
    sub: "Tell us what you play and what you'd like to know.",
    formTitle: "Ask about membership",
    interests: ["Visiting the club", "Single membership", "Family membership", "Junior or Associate membership", "Lessons or teams", "Just keeping in touch"],
    submit: "Send my question"
  },

  contact: {
    address: "20 Rainbow Trail, Mountain Lakes, NJ 07046",
    email: "play@parklakestennis.org",
    hours: ["Tennis May to November, courts open 8am (weather permitting)", "Paddle year-round, 8am to 10:30pm"]
  },

  chat: {
    tip: "Hi! Ask me anything about Park Lakes: dues, courts, padel, joining…",
    greeting: "Hi! I'm the Park Lakes Tennis & Paddle assistant. Ask me about membership dues, how to join, the courts, or visiting the club.",
    suggestions: ["How much is membership?", "How do I join?", "Do you have padel?", "Can I visit the club?"],
    fallback: "Good question. I don't want to guess on that one, so I'll have the Park Lakes team get back to you directly.",
    done: "Got it, {first}! I've passed this to the Park Lakes team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    faqs: [
      { topic: "Visiting the club", weight: 3, keys: ["visit", "tour", "look around", "come by", "stop by", "see the club", "check it out", "try it", "trial"],
        a: "Park Lakes is a members-only club, so I'll have the team get in touch about seeing it. What's your name?",
        capture: true },
      { topic: "How to join", weight: 3, keys: ["how do i join", "how to join", "how can i join", "apply", "application", "sign up", "signup", "become a member", "membership form", "how do i pay", "zelle", "venmo"],
        a: "Fill out the membership form (on the Membership page) and email it to the treasurer at pltc.treasury@gmail.com. Then send payment by Zelle (preferred), Venmo (add 5% for fees) or check.",
        follow: "How much is membership?" },
      { topic: "Membership dues", weight: 2, keys: ["how much", "price", "cost", "dues", "rates", "membership", "annual", "per year", "fees"],
        a: "Annual dues, sales tax included:\n• Single (over 29): $1,546.06\n• Family (same household): $2,319.09\n• Junior (up to 25): $373.19\n• Associate single (26-29): $778.36\n• Associate family (26-29): $1,162.21\n\nNew members also pay a one-time initiation fee and a $300 bond.",
        follow: "What is the initiation fee?" },
      { topic: "Initiation fee & bond", weight: 3, keys: ["initiation", "bond", "one time", "one-time", "joining fee", "refundable"],
        a: "One-time, for new members (tax included): Single $799.69, Family $1,066.25, Associate $266.56, Associate family $426.50. Junior initiation is waived. There's also a $300 bond, refundable on request after 3 years." },
      { topic: "Joining mid-year", weight: 3, keys: ["prorate", "pro-rate", "pro rate", "mid-year", "mid season", "midseason", "during the season", "join now", "any time"],
        a: "Yes, you can join during the season. New member dues are pro-rated to the months remaining in the calendar year." },
      { topic: "Juniors & age groups", weight: 3, keys: ["junior", "kids", "child", "children", "teen", "student", "under 30", "young adult", "associate"],
        a: "Junior membership (up to age 25) is $373.19 a year with initiation waived. Ages 26-29 get Associate rates: $778.36 single or $1,162.21 family. All tax included." },
      { topic: "Padel", weight: 3, keys: ["padel"],
        a: "Yes, our first padel court is open. Members play unlimited padel with no court fees, and padel courts can be reserved through CourtReserve." },
      { topic: "Platform tennis", weight: 3, keys: ["platform", "paddle", "winter", "lights", "at night"],
        a: "We have 6 lighted platform tennis (paddle) courts, open year-round from 8am to 10:30pm, with no court reservations to deal with." },
      { topic: "Tennis", weight: 2, keys: ["tennis court", "clay", "outdoor tennis", "tennis season", "when does tennis"],
        a: "Tennis is on 5 red clay courts from May to November. Courts open at 8am, weather permitting." },
      { topic: "Pickleball", weight: 3, keys: ["pickle"],
        a: "Yes, there are 3 standalone pickleball courts, included in membership." },
      { topic: "Scrambles & meeting players", weight: 3, keys: ["scramble", "partner", "don't know anyone", "meet people", "find a game", "social"],
        a: "Scrambles are a just-show-up way to get games: tennis Sundays 9am to 1pm in season, paddle Saturdays 8:30 to 10am from about early October to mid-April. There are also tennis and paddle socials with food and drinks." },
      { topic: "Teams & lessons", weight: 3, keys: ["team", "league", "compete", "lesson", "clinic", "instruction", "coach", "pro shop"],
        a: "Park Lakes has men's and women's tennis and paddle teams, plus instruction and clinics. I'll have the team send you the details. What's your name?",
        capture: true },
      { topic: "Guests", weight: 3, keys: ["guest", "bring a friend", "non-member", "non member", "day pass", "drop in", "public"],
        a: "It's a members-only club. Guests are welcome when a member comes with them." },
      { topic: "Location", keys: ["where", "address", "location", "direction", "mountain lakes"],
        a: "We're at 20 Rainbow Trail, Mountain Lakes, NJ 07046, in a quiet wooded area." }
    ]
  },

  bts: {
    sampleTopic: "Membership dues",
    recentLeads: [["Dana Whitfield", "Website form · Visiting the club", "Booked"], ["Marcus Lowell", "Website chat · Family membership", "Joined"], ["Priya Raman", "Website chat · Just keeping in touch", "Nurturing"]],
    reply: {
      subject: "Thanks for reaching out, {first}!",
      body: "Hi {first},\n\nThanks for your interest in Park Lakes Tennis & Paddle! {asked}\n\nWe're at 20 Rainbow Trail in Mountain Lakes, with red clay tennis, platform tennis, padel and pickleball on one annual membership. Reply with a day that works if you'd like to see the club.\n\nSee you on the courts,\nPark Lakes Tennis & Paddle"
    },
    followups: [
      ["Day 1", "“Thanks for your interest, {first}. Here are the dues and how joining works.”"],
      ["Day 3", "“Want to see the courts, {first}? Tell us a day that works.”"],
      ["Day 7", "“Any questions before you send in the membership form, {first}?”"]
    ],
    report: [["24", "new enquiries"], ["9", "asked to visit"], ["4", "new members"], ["$6,184", "in annual dues (4 × Single)"]],
    cta: {
      title: "Want this running at Park Lakes?",
      text: "Switchboard answers questions right away, captures every lead and follows up automatically.",
      button: "Get started",
      url: "https://switchboardcompany.com/early-access",
      fine: "Or just reply to Drew's email."
    }
  }
};
