// Every app on the site comes from this list. To add an app, copy an entry and fill it in.
//
// status:     "available" | "beta" | "coming-soon"
// platforms:  any of "iPad", "iPhone", "Web", "Mac"
// categories: shown as filter chips; reuse existing names where you can
// links:      appStore / web / page / support / privacy; leave out what doesn't exist yet
// featured:   used to break ties in the order (available apps come first, then featured ones)
// eyebrow, headline: the small label and big title on the app's card on the home page
// screenshots: one or two images for that card; shotKind "tablet" shows a single wide iPad screenshot
// screenshotsLight: optional light-mode versions of the same screenshots, shown when the site is in light mode
// priceNote:  the line under the card's buttons. Say "No subscription" here for apps that have none:
//             the rest of the site deliberately doesn't promise that, so future apps can have one.
//
// Every app gets a Share button (share.js). It shares links.page, or else appStore or web.

window.ENGELDEV_APPS = [
  {
    id: "cubetimer",
    name: "Cube Timer",
    tagline: "A two-hand speedcubing timer for iPhone and iPad, for every WCA puzzle. Lift to start, put your hands down to stop.",
    description:
      "Works like a competition timer: rest both hands on the pads, lift to start, put them down to stop. " +
      "Inspection with +2 and DNF, Ao5 and Ao12 that follow competition rules, progress charts, " +
      "every WCA puzzle from 2×2 to 7×7 and Megaminx, family profiles, iCloud sync, and Game Center leaderboards " +
      "and challenges to compete with friends and family.",
    eyebrow: "Speedcubing",
    headline: "A two-hand timer that works like the real one",
    screenshots: ["assets/cubetimer/armed-lift-to-start.jpg"],
    shotKind: "tablet",
    priceNote: "Free 7-day trial, then a one-time purchase. No subscription.",
    icon: "assets/cubetimer-icon.png",
    screenshot: "assets/cubetimer/armed-lift-to-start.jpg",
    screenshotAlt: "Cube Timer on iPad with both hand pads green and the message Lift both hands to start",
    status: "available",
    statusNote: "Available now on the App Store for iPhone and iPad",
    platforms: ["iPhone", "iPad"],
    categories: ["Games & Puzzles", "Sports & Timing"],
    pricing: "Free 7-day trial, then one-time purchase",
    highlights: ["No subscription", "Two-hand pads", "Every WCA puzzle", "Competition inspection", "Ao5 · Ao12", "Progress charts", "iCloud sync", "Family profiles", "Compete with friends"],
    links: {
      page: "cubetimer/",
      support: "cubetimer/support.html",
      changelog: "cubetimer/changelog.html",
      privacy: "cubetimer/privacy.html",
      appStore: "https://apps.apple.com/us/app/cube-timer-multi-cuber/id6839761557",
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
    eyebrow: "Family habits",
    headline: "Turn daily tasks into a family adventure",
    screenshots: ["assets/groupquest/todays-tasks.jpg", "assets/groupquest/history-calendar.jpg"],
    screenshotsLight: ["assets/groupquest/todays-tasks-light.jpg", "assets/groupquest/history-calendar-light.jpg"],
    priceNote: "Free 14-day trial, then $14.99 once. No subscription.",
    icon: "assets/groupquest-icon.png",
    screenshot: "assets/groupquest/todays-tasks.jpg",
    screenshotAlt: "Group Quest on a phone: today's tasks with points, a 29-day streak and a 1.5x multiplier",
    status: "available",
    statusNote: "Available now on the App Store and the web",
    platforms: ["iPhone", "iPad", "Web"],
    categories: ["Family", "Productivity"],
    pricing: "Free 14-day trial, then $14.99 lifetime access",
    highlights: ["No subscription", "Daily tasks", "Streak multipliers", "Points to allowance", "Family activities", "Leaderboard", "Monthly progress"],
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
    name: "Cube Timer for iPhone",
    note: "The same two-hand timer, sized for your phone.",
  },
  {
    name: "Repeating tasks in Group Quest",
    note: "Chores on certain days, weekly or monthly.",
  },
  {
    name: "Your idea here",
    note: "The next app could be the one you suggest.",
  },
];
