// Every app on the site comes from this list. To add an app, copy an entry and fill it in.
//
// status:     "available" | "beta" | "coming-soon"
// platforms:  any of "iPad", "iPhone", "Web", "Mac"
// categories: shown as filter chips; reuse existing names where you can
// links:      appStore / web / page / support / privacy; leave out what doesn't exist yet
// featured:   true puts the app in the spotlight at the top (the first featured app wins)
//
// Every app gets a Share button (share.js). It shares links.page, or else appStore or web.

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
      changelog: "cubetimer/changelog.html",
      privacy: "cubetimer/privacy.html",
      // appStore: "https://apps.apple.com/app/id6839761557",   ← uncomment when it's live
    },
    featured: true,
    added: "2026-11-26",
  },
  {
    id: "groupquest",
    name: "Group Quest",
    tagline: "Turn daily tasks into an adventure for the whole family. On iPhone, iPad and the web.",
    description:
      "Set daily tasks, and kids earn points, build streaks with multipliers and turn points into allowance " +
      "money. Siblings compete on the leaderboard, families vote on activities to unlock together, and " +
      "monthly calendars show every task, streak and milestone. Get it on the App Store for iPhone and " +
      "iPad, or use it in any browser, all on the same family account.",
    icon: "assets/groupquest-icon.png",
    screenshot: "assets/groupquest/todays-tasks.jpg",
    screenshotAlt: "Group Quest on a phone: today's tasks with points, a 29-day streak and a 1.5x multiplier",
    status: "available",
    statusNote: "Available now on the App Store and the web",
    platforms: ["iPhone", "iPad", "Web"],
    categories: ["Family", "Productivity"],
    pricing: "Free 14-day trial, then $14.99 lifetime access",
    highlights: ["Daily tasks", "Streak multipliers", "Points to allowance", "Family activities", "Leaderboard", "Monthly progress"],
    links: {
      appStore: "https://apps.apple.com/us/app/group-quest-family-habits/id6841237913",
      web: "https://groupquest.app/",
      page: "groupquest/",
      support: "groupquest/support.html",
      changelog: "groupquest/changelog.html",
      privacy: "groupquest/privacy.html",
    },
    featured: false,
    added: "2026-11-01",
  },
];

// Ideas in progress, shown under "Coming next". Keep these short; move an entry into ENGELDEV_APPS when it ships.
window.ENGELDEV_UPCOMING = [
  {
    name: "Your idea here",
    note: "Have an app you wish existed? Send it to support@engeldev.com.",
  },
];
