// Every app on the site comes from this list. To add an app, copy an entry and fill it in.
//
// status:     "available" | "beta" | "coming-soon"
// platforms:  any of "iPad", "iPhone", "Web", "Mac"
// categories: shown as filter chips; reuse existing names where you can
// links:      appStore / web / page / support / privacy; leave out what doesn't exist yet
// featured:   true puts the app in the spotlight at the top (the first featured app wins)

window.ENGELDEV_APPS = [
  {
    id: "cubetimer",
    name: "Cube Timer",
    tagline: "A two-hand speedcubing timer for iPad, with iPhone coming soon. Lift to start, put your hands down to stop.",
    description:
      "Works like a competition timer: rest both hands on the pads, lift to start, put them down to stop. " +
      "Inspection with +2 and DNF, Ao5 and Ao12 that follow competition rules, progress charts, " +
      "family profiles, and Game Center leaderboards and challenges to compete with friends and family.",
    icon: "assets/cubetimer-icon.png",
    screenshot: "assets/cubetimer/armed-lift-to-start.jpg",
    screenshotAlt: "Cube Timer on iPad with both hand pads green and the message Lift both hands to start",
    status: "coming-soon",
    statusNote: "Coming soon to the App Store",
    platforms: ["iPad", "iPhone"],
    categories: ["Games & Puzzles", "Sports & Timing"],
    pricing: "Free 7-day trial, then one-time purchase",
    highlights: ["Two-hand pads", "Competition inspection", "Ao5 · Ao12", "Progress charts", "Family profiles", "Compete with friends"],
    links: {
      page: "cubetimer/",
      support: "cubetimer/support.html",
      privacy: "cubetimer/privacy.html",
      // appStore: "https://apps.apple.com/app/id6839761557",   ← uncomment when it's live
    },
    featured: true,
    added: "2026-11-26",
  },
  {
    id: "groupquest",
    name: "Group Quest",
    tagline: "A gamified daily habit tracker for families, with streaks, points and rewards.",
    description:
      "Turn daily habits into a family game. Track habits together, build streaks, earn points and " +
      "unlock rewards. Use it today in any browser; a native iPhone and iPad app is on the way.",
    icon: "assets/groupquest-icon.png",
    status: "available",
    statusNote: "Available now on the web · iOS app coming",
    platforms: ["Web"],
    categories: ["Family", "Productivity"],
    pricing: "Web app",
    highlights: ["Habit tracking", "Streaks", "Points & rewards", "For families"],
    links: {
      web: "https://groupquest.app/",
    },
    featured: false,
    added: "2026-11-01",
  },
];

// Ideas in progress, shown under "Coming next". Keep these short; move an entry into ENGELDEV_APPS when it ships.
window.ENGELDEV_UPCOMING = [
  {
    name: "Group Quest for iPhone & iPad",
    note: "The family habit tracker as a native app, with widgets and notifications.",
  },
  {
    name: "Your idea here",
    note: "Have an app you wish existed? Send it to support@engeldev.com.",
  },
];
