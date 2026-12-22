/* Hamptons Gym Corp: Southampton Gym (395 County Rd 39A, Southampton NY 11968, (631) 283-4770,
   21,000 sq ft, steam rooms) and Sag Harbor Gym (1 Bay St, Sag Harbor NY 11963, (631) 725-0707,
   nearly 14,000 sq ft, dry sauna, waterfront). One membership covers both.
   Facts come from hamptonsgymcorp.com, checked 2026-12-22: /southampton-gym, /sag-harbor-gym,
   /membership-plans, /personal-training, /FAQ, /freeze-cancellation, /about-us, /locations.
   Location pages and FAQ give 5:00 AM weekday opening; the site header's "Today's Hours"
   showed 5:30 AM. This uses 5:00.
   The home page's first-month-free promo (ends Jan 10, 2027) is left out on purpose: it goes stale.
   Hero photo is the Southampton weight room; logo is the club's own bulldog. */
window.CLUB = {
  "slug": "hamptons-gym-corp",
  "name": "Hamptons Gym Corp",
  "shortName": "Hamptons Gym",
  "monogram": "HG",
  "logo": "img/logo.png",
  "contactPerson": "the Hamptons Gym team",
  "website": "hamptonsgymcorp.com",
  "colors": {
    "ink": "#1f1a18",
    "ink-2": "#55493f",
    "ink-3": "#958a82",
    "paper": "#faf8f6",
    "soft": "#f1ece8",
    "line": "#e2dad4",
    "accent": "#a33b32",
    "accent-ink": "#ffffff"
  },
  "fonts": {
    "heading": "Bebas Neue",
    "body": "Montserrat",
    "headingWeight": 400,
    "headingTrack": "0.02em",
    "headingCase": "uppercase"
  },
  "nav": [],
  "hero": {
    "eyebrow": "Southampton · Sag Harbor",
    "title": "Two gyms. One membership.",
    "sub": "Open-access training in Southampton and Sag Harbor, with one-on-one personal training when you want it.",
    "image": "img/hero.jpg",
    "alt": "Weight room at the Hamptons Gym Corp Southampton Gym",
    "position": "50% 55%",
    "cta": "Ask about joining",
    "secondary": [
      "See memberships",
      "#pricing"
    ],
    "meta": "Southampton (631) 283-4770 · Sag Harbor (631) 725-0707"
  },
  "offer": null,
  "services": null,
  "schedule": null,
  "about": null,
  "pricing": null,
  "amenities": null,
  "quotes": null,
  "lite": {
    "title": "Answer every enquiry. Capture every lead. Follow up automatically.",
    "sub": "Try the assistant, fill in the form, and watch step 3 fill in with your name.",
    "formTitle": "Ask about joining"
  },
  "book": {
    "eyebrow": "Ask about joining",
    "title": "Southampton or Sag Harbor.",
    "sub": "Tell us what you're looking for and which gym is closer. Not ready to join? Pick \"Just keeping in touch\".",
    "formTitle": "Ask about joining",
    "interests": [
      "Month-to-month membership",
      "Student or senior rate",
      "1 week or 1 month pass",
      "Day pass",
      "Personal training",
      "Just keeping in touch"
    ],
    "submit": "Send my request"
  },
  "contact": {
    "address": "395 County Rd 39A, Southampton, NY 11968 · 1 Bay St, Sag Harbor, NY 11963",
    "phone": "(631) 283-4770",
    "email": "info@hamptonsgymcorp.com",
    "hours": [
      "Both gyms: Mon–Fri 5am–9:30pm",
      "Both gyms: Sat–Sun 6am–7pm"
    ]
  },
  "chat": {
    "tip": "Hi! Ask me about either gym: passes, memberships, sauna, steam room, training…",
    "greeting": "Hi! I'm the Hamptons Gym Corp assistant for our Southampton and Sag Harbor gyms. Ask me about memberships, passes, hours, amenities or personal training.",
    "suggestions": [
      "Does one membership cover both gyms?",
      "How much is a day pass?",
      "Which gym has the sauna?",
      "What does personal training cost?"
    ],
    "fallback": "Good question. I don't want to guess on that one, so I'll have the Hamptons Gym team get back to you directly.",
    "done": "Got it, {first}! I've passed this to the Hamptons Gym team, and you'll hear back shortly. Anything else I can help with in the meantime?",
    "faqs": [
      {
        "topic": "Both gyms",
        "weight": 3,
        "keys": [
          "both gyms",
          "both locations",
          "one membership",
          "two locations",
          "both clubs",
          "other gym",
          "other location",
          "either gym",
          "use all",
          "cover both"
        ],
        "a": "Yes. Every membership, the 1 week and 1 month passes and the day pass are valid at both the Southampton Gym and the Sag Harbor Gym."
      },
      {
        "topic": "Day pass",
        "weight": 3,
        "keys": [
          "day pass",
          "daypass",
          "drop in",
          "drop-in",
          "one day",
          "single visit",
          "visitor",
          "visiting",
          "guest",
          "bring a friend"
        ],
        "a": "A day pass is $40, good during operating hours on the date you buy it, at either gym. There are no guest passes, so a guest would use a day pass."
      },
      {
        "topic": "Short-term passes",
        "weight": 3,
        "keys": [
          "week pass",
          "1 week",
          "one week",
          "weekly",
          "month pass",
          "1 month",
          "one month",
          "short term",
          "short-term",
          "summer",
          "vacation"
        ],
        "a": "Both are paid in full and work at both gyms:\n• 1 week: $129\n• 1 month: $199\n\nThese passes can't be frozen or transferred, written notice of cancellation is required, and the early cancellation fee is $149."
      },
      {
        "topic": "Student & senior rates",
        "weight": 3,
        "keys": [
          "student",
          "senior",
          "discount",
          "65",
          "college",
          "school id"
        ],
        "a": "Month-to-month is $89 for students 21 and under with a valid student ID, and $89 for members 65 and older. The regular rate is $99. The $39 annual fee and cancellation terms apply too."
      },
      {
        "topic": "Membership pricing",
        "keys": [
          "membership",
          "join",
          "how much",
          "price",
          "cost",
          "monthly",
          "per month",
          "sign up",
          "signup",
          "rates",
          "plans",
          "month to month",
          "month-to-month"
        ],
        "a": "Month-to-month is $99 a month, with access to both gyms. Students (21 and under) and seniors (65+) pay $89. There's a $39 annual fee that starts 6 months after you sign up, a 2 month minimum, and 25 days' written notice to cancel.\n\nShort stay? 1 week is $129, 1 month is $199, and a day pass is $40.",
        "follow": "Does one membership cover both gyms?"
      },
      {
        "topic": "Cancel or freeze",
        "weight": 3,
        "keys": [
          "cancel",
          "cancellation",
          "freeze",
          "pause",
          "contract",
          "commitment",
          "notice"
        ],
        "a": "Month-to-month needs 25 days' written notice, and you can cancel through the Member Portal. A $149 early fee applies inside a commitment period. Regular month-to-month members can freeze once a year after the commitment period, for up to 6 months, at $10 a month."
      },
      {
        "topic": "Sauna & steam room",
        "weight": 3,
        "keys": [
          "sauna",
          "steam",
          "steam room",
          "recovery"
        ],
        "a": "Sag Harbor Gym has a dry sauna. Southampton Gym has steam rooms."
      },
      {
        "topic": "Lockers, showers & towels",
        "weight": 3,
        "keys": [
          "locker",
          "shower",
          "towel",
          "padlock",
          "change room",
          "changing"
        ],
        "a": "Both gyms have locker rooms and showers, and memberships include hand towels. At Southampton, bring your own lock."
      },
      {
        "topic": "Parking",
        "weight": 3,
        "keys": [
          "parking",
          "park my",
          "park there",
          "can i park",
          "where to park",
          "malloy",
          "parking lot"
        ],
        "a": "Both gyms have parking. Southampton has ample parking off County Rd 39A. At Sag Harbor, if you use the Malloy lot, there's a strict 2 hour limit in the summer and cars can be booted."
      },
      {
        "topic": "Personal training",
        "weight": 3,
        "keys": [
          "personal train",
          "trainer",
          "training",
          "one on one",
          "1 on 1",
          "1-on-1",
          "coach",
          "session"
        ],
        "a": "One-on-one sessions are by appointment at both gyms. Members pay $149.99 per 1 hour session, or $1,399 for a 10-pack. Non-members pay $174.99, which includes gym access that day.\n\nI can have the team match you with a trainer. What's your name?",
        "capture": true
      },
      {
        "topic": "Your own trainer",
        "weight": 3,
        "keys": [
          "own trainer",
          "outside trainer",
          "independent",
          "my trainer",
          "bring a trainer"
        ],
        "a": "Yes, approved independent trainers can work with clients here. I'll have the team send you the requirements. What's your name?",
        "capture": true
      },
      {
        "topic": "Equipment",
        "weight": 2,
        "keys": [
          "equipment",
          "squat",
          "rack",
          "boxing",
          "cardio",
          "treadmill",
          "free weights",
          "stepmill",
          "climbmill",
          "glute",
          "how big",
          "square feet"
        ],
        "a": "Southampton is the 21,000 sq. ft. flagship with squat racks, boxing bags, ClimbMill, a Booty Builder glute circuit and Freemotion treadmills. Sag Harbor is nearly 14,000 sq. ft. with strength and cardio areas, functional space, Matrix stepmills and Assault Bikes."
      },
      {
        "topic": "Classes",
        "weight": 3,
        "keys": [
          "class",
          "classes",
          "group fitness",
          "yoga",
          "spin",
          "pilates",
          "zumba"
        ],
        "a": "Memberships are open-gym: train at your own pace, with optional one-on-one personal training. For anything class-related I'd rather have the team answer. What's your name?",
        "capture": true
      },
      {
        "topic": "Hours",
        "weight": 2,
        "keys": [
          "hours",
          "open",
          "close",
          "closing",
          "what time",
          "staffed",
          "early",
          "late"
        ],
        "a": "Both gyms are open and fully staffed Monday to Friday 5:00 AM to 9:30 PM, and weekends 6:00 AM to 7:00 PM."
      },
      {
        "topic": "Location",
        "keys": [
          "where",
          "address",
          "location",
          "direction",
          "southampton",
          "sag harbor",
          "phone number"
        ],
        "a": "• Southampton Gym: 395 County Rd 39A, (631) 283-4770\n• Sag Harbor Gym: 1 Bay St, near Long Wharf, (631) 725-0707"
      }
    ]
  },
  "bts": {
    "sampleTopic": "Month-to-month membership",
    "recentLeads": [
      [
        "Dana Whitfield",
        "Website form · Personal training",
        "Booked"
      ],
      [
        "Marcus Lowell",
        "Website chat · Month-to-month membership",
        "Joined"
      ],
      [
        "Priya Raman",
        "Website chat · Just keeping in touch",
        "Nurturing"
      ]
    ],
    "reply": {
      "subject": "Thanks for reaching out, {first}!",
      "body": "Hi {first},\n\nThanks for your interest in Hamptons Gym Corp! {asked}\n\nYou can train at both our Southampton Gym (395 County Rd 39A) and our Sag Harbor Gym (1 Bay St). Both are staffed weekdays 5am–9:30pm and weekends 6am–7pm. Reply with which one is closer and when you'd like to come in.\n\nSee you soon,\nHamptons Gym Corp"
    },
    "followups": [
      [
        "Day 1",
        "“Thanks for your interest, {first}. One membership covers both Southampton and Sag Harbor.”"
      ],
      [
        "Day 3",
        "“Want to try it first, {first}? A day pass works at either gym.”"
      ],
      [
        "Day 7",
        "“Want help getting started, {first}? We can match you with a trainer.”"
      ]
    ],
    "report": [
      [
        "38",
        "new enquiries"
      ],
      [
        "17",
        "visited or took a pass"
      ],
      [
        "9",
        "new members"
      ],
      [
        "$891",
        "in new monthly dues (9 × month-to-month)"
      ]
    ],
    "cta": {
      "title": "Want this running at Hamptons Gym?",
      "text": "Every question about either gym answered in seconds, every lead captured, and follow-ups until they come in.",
      "button": "Get started",
      "url": "https://switchboardcompany.com/early-access",
      "fine": "Or just reply to Drew's email."
    }
  }
};
