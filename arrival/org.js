/* The arrival config of Rhebe's AstroLog, read by arrival.js (kit v1.7.1). Served by this AstroLog
   itself (https://rhebekahstar.github.io/changelog-astro-public/arrival/): the site at Rhebe's address
   has no /arrival/ folder to share.

   A gift: Christopher W, a friend, set this home up and looks after it. Nothing here speaks for Rhebe
   yet, and Rhebe decides what stays. Every link here is one the home's own public pages already show
   (the organisation's profile, rhebekahstar.github.io), and nothing is said in Rhebe's name. Rhebe by
   name, never a pronoun. New Zealand English.
   Turned off on purpose: "what's new" (it would keep the time of each visit in the browser), giving, the
   pledge and any wallet (no address is ever supplied by a helper), a donate page, a contact window
   (how a guest reaches Rhebe is Rhebe's to decide), Gravatar, any analytics and the pointer trail.
   English only: no language list, so the kit never asks for a language pack.
   The first-visit welcome is on (Christopher, Dec 14, 2026: every home he keeps gets the welcome on a first
   visit, no different from anyone else). Its words say only what this record is, and nothing in Rhebe's name.
   Strings shown in the guide and the windows may hold simple HTML. */
(function () {
  var ROOT = "https://rhebekahstar.github.io";
  // This AstroLog's own pages, root-relative: the kit is served from the same origin, so these work
  // the same in local preview and on GitHub Pages.
  var LOG = "/changelog-astro-public";
  var GH = "https://github.com/RhebekahStar";
  var PREVIEW = "https://drasticstatic.github.io/rhebekahstar-preview/";
  var READING = ROOT + "/reading-room-public/";
  var PROCEDURES = GH + "/ops-standard-operating-procedures-public";
  var GIFT = GH + "/.github/blob/main/OPENING-YOUR-GIFT.md";
  var WELCOME = GH + "/.github/blob/main/WELCOME.md";
  // Lamp amber, silver and the colours of first light, each dimmed until it reads on both schemes:
  // the guide's progress mark, one per step.
  var LAMPS = ["#a17c50", "#7588a9", "#af7c6f", "#878b94", "#c2945c", "#8991aa", "#a2947b", "#aca39e"];

  // Anyone without a picture gets the site's sign: a fermata, lamp amber on the night. No initials are
  // guessed from a name, and no picture is fetched from another site.
  function fermataAvatar() {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
      '<rect width="32" height="32" fill="#04050b"/>' +
      '<path d="M4 23C4 13.6 9.2 7 16 7s12 6.6 12 16h-2.2C25.8 15.6 21.6 10.6 16 10.6S6.2 15.6 6.2 23z" fill="#f4b96e"/>' +
      '<circle cx="16" cy="21" r="2.6" fill="#f4b96e"/></svg>'
    );
  }

  window.ARRIVAL = {
    org: {
      short: "RhebekahStar",
      name: "AstroLog",
      motto: "Everything done to Rhebe's home, in plain words.",
      about:
        "RhebekahStar is a place being kept for Rhebe on GitHub. Christopher W, a friend, set it up as a gift and looks after it: an address kept for a website, and a few quiet rooms around it. This record says what was done to it, and when. Nothing here speaks for Rhebe yet, and Rhebe decides what stays.",
      mark: { src: LOG + "/assets/favicon.svg" },
      home: {
        label: "rhebekahstar.github.io",
        href: ROOT + "/",
        text: "The address kept for Rhebe's site. It says a ride is on its way, and nothing more until Rhebe says so.",
      },
      welcomeNote: null,
      welcomePlaceholder: "Kept for Rhebe: a few words of welcome, in Rhebe's own words, if Rhebe would like them.",
    },

    // Choices are kept under this one key in this browser only. The site itself keeps nothing, so there
    // is no older key to read.
    storage: { key: "rhebekahstar-astrolog" },

    // The site's two schemes, each a real place.
    modes: [
      { id: "night", name: "Night", note: "The road under the southern sky. The first scheme for everyone.", swatch: ["#04050b", "#f4b96e"], dark: true },
      { id: "daybreak", name: "Daybreak", note: "The same road at first light.", swatch: ["#f4eee3", "#1f2a55"], calm: true },
    ],
    defaultMode: "night",

    // The first-visit welcome, "Choose how you arrive" (on since Dec 14, 2026): once for each visitor, once more
    // after a change to how it is remembered, and again from Welcome at the foot of every page.

    // Reading mode: one tap for Daybreak, nothing moving, more contrast and a comfortable line length.
    reading: { light: "daybreak" },

    // No "what's new" count: it would keep the time of each visit in the browser.
    news: false,

    // Nothing drifts behind these pages. Steady only lets menus and windows open with a short movement.
    motions: [
      { id: "still", name: "Still", icon: "pause", note: "Nothing moves unless you touch it." },
      { id: "steady", name: "Steady", icon: "wind", note: "Menus and windows open with a short movement." },
    ],
    defaultMotion: "steady",
    stillMotion: "still",

    // No trail behind the pointer: the site moves only when the visitor's hand or the breath moves it.
    cursor: false,

    wedges: LAMPS,

    // No Gravatar for anyone (no domain listed), and no personal email is ever hashed into a page.
    avatar: { shape: "circle", roleDomains: [], svg: fermataAvatar },

    // No donate page and no pledge: giving is Rhebe's decision, and no helper supplies an address.
    essentials: { donate: false },
    give: { enabled: false },

    nav: {
      label: "RhebekahStar",
      fold: 1100,
      items: [
        { id: "portal", label: "The site", icon: "moon-stars", href: ROOT + "/", priority: 1, note: "rhebekahstar.github.io: a ride is on its way" },
        { id: "porch", label: "Porch", icon: "door-open", href: LOG + "/", exact: true, priority: 1, note: "This record's front door" },
        { id: "changelog", label: "Changelog", icon: "clock-counter-clockwise", href: LOG + "/changelog", priority: 3, note: "What changed, newest first" },
        { id: "library", label: "Library", icon: "books", href: LOG + "/library", priority: 2, note: "How it works" },
        { id: "ledger", label: "Ledger", icon: "scroll", href: LOG + "/ledger", priority: 2, note: "Every public change, in plain words" },
        { id: "map", label: "Map", icon: "map-trifold", href: LOG + "/map", priority: 2, note: "Every place, with a picture of each" },
        {
          id: "home",
          label: "Rhebe's home",
          icon: "github-logo",
          priority: 3,
          items: [
            { id: "preview", label: "The preview", icon: "eye", href: PREVIEW, note: "The site being built in the open. A draft; Rhebe decides what stays" },
            { id: "github", label: "RhebekahStar on GitHub", icon: "github-logo", href: GH, note: "The organisation's page, and every room" },
            { id: "reading", label: "Reading room", icon: "stack", href: READING, note: "For visitors: only what an owner lists" },
            { id: "procedures", label: "Procedures", icon: "list-checks", href: PROCEDURES, note: "The procedures listed for visitors" },
          ],
        },
        {
          id: "about",
          label: "About",
          icon: "info",
          priority: 1,
          items: [
            { id: "roadmap", label: "Roadmap", icon: "path", href: LOG + "/roadmap", note: "What is kept for Rhebe. Rhebe's call" },
            { id: "sustainability", label: "Sustainability", icon: "plant", href: LOG + "/sustainability", note: "What keeps these pages running" },
            { id: "gift", label: "Opening your gift", icon: "gift", href: GIFT, note: "What has been given, in plain words" },
          ],
        },
      ],
    },
    footer: {
      label: "RhebekahStar, all the ways around",
      groups: [
        { label: "Explore", icon: "compass", items: ["portal", "porch", "changelog", "library", "ledger", "map"] },
        { label: "Rhebe's home", icon: "github-logo", items: ["preview", "github", "reading", "procedures"] },
        { label: "About this record", icon: "wrench", items: ["roadmap", "sustainability", "gift", { id: "guide", label: "Welcome guide", icon: "signpost", href: "#welcome", open: "guide" }] },
      ],
      note: "Christopher W, a friend, set this home up as a gift and looks after it. Nothing here speaks for Rhebe yet, and Rhebe decides what stays. Code MIT, words CC BY-SA 4.0. The RhebekahStar name, and any mark that arrives later, is Rhebe's.",
    },

    dock: { scroll: true },

    record: {
      intro: "This AstroLog has two halves.",
      share:
        "Sharing one change? Every entry and every write-up has its own preview card. Paste its link into a message and it arrives with its title and summary. The <strong>Copy a link</strong> button under each one does the copying.",
      changelog: {
        name: "The changelog",
        text: "Every change to the site at Rhebe's address and to Rhebe's home on GitHub, newest first. Each entry opens with a one-line summary, with the full story folded underneath.",
        href: LOG + "/changelog",
        label: "Read the changelog",
      },
      library: {
        name: "The library",
        text: "Longer write-ups on how these pages are built and why. The changelog says what changed; the library explains how it works.",
        href: LOG + "/library",
        label: "Open the library",
      },
      ledger: {
        name: "The ledger",
        text: "Every public change to the code of Rhebe's home on GitHub, in plain words: grouped by day and by kind, and linked to the change itself. For anyone who would rather not open GitHub. It refreshes every day.",
        href: LOG + "/ledger",
        label: "Open the ledger",
      },
    },

    sites: {
      portal: {
        name: "rhebekahstar.github.io",
        what: "The address kept for Rhebe's site. It says a ride is on its way, and nothing more until Rhebe says so.",
      },
      astrolog: {
        name: "Rhebe's AstroLog",
        what: "This AstroLog is the plain-words record of everything done to Rhebe's home on GitHub since it was set up: what changed, when, and why.",
      },
    },

    guide: {
      // Six steps and the way back to the site. No community step: these pages name no community.
      order: ["welcome", "record", "search", "light", "motion", "people", "home"],
      light: {
        text: "These pages wear the two schemes of the site's first offer: Night, the road under the southern sky, and Daybreak, the same road at first light. Night comes first for everyone.",
      },
      motion: {
        text: "Choose how much moves, how large the text is, and whether you would like more contrast for reading.",
      },
      people: {
        text: "Every entry says who did the work. So far that is Christopher W, a friend, with Alfred (Claude Code), an AI helper. When Rhebe or anyone Rhebe invites makes a change, they are credited the way they choose.",
        fine: "Nobody's picture or email is used here: anyone without a picture gets the fermata, the site's sign for hold.",
      },
    },
    guideFinale: "You have seen every part. Come in.",

    words: {
      enter: "Come in",
      intro: "This is the record of what is done to Rhebe's home on GitHub. Pick a scheme, how much movement you'd like, and how much contrast. Change any of it later from the scheme and motion controls in the header, or from Welcome at the foot of every page.",
      welcomeAgainNote: "The scheme, motion and contrast can be chosen again at any time: Welcome, at the foot of every page and in the cookie's card, opens this choice again.",
      light: "Scheme",
      drawer: "Scheme and motion",
      lightTitle: "Pick a scheme",
      nothing: "Nothing matches yet. Try a month, a name, or the word scheme.",
      readingNote: "One tap for the calmest page: Daybreak, nothing moving, more contrast and shorter lines. Tap again to go back to how you had it.",
      motionFine: "In the header, the pause button switches motion off and on in one click{reading}.",
      searchActionsHtml: "Actions: type <em>scheme</em>, <em>still</em> or <em>contrast</em> to change how the page looks.",
      guideAgain: "You can open this guide again any time from the scheme and motion drawer, or by pressing ?",
      searchTip: "Anywhere on these pages, any time: every change, write-up and page, and the rooms of Rhebe's home.",
    },

    search: {
      sources: [{ url: LOG + "/search.json" }],
      // The rooms of Rhebe's home that its own public pages already show.
      items: [
        { t: "The site: rhebekahstar.github.io", k: "the site", i: "moon-stars", h: ROOT + "/", pin: true, x: "home site website address holding ride on its way" },
        { t: "The preview", k: "the site", i: "eye", h: PREVIEW, pin: true, x: "preview draft built in the open ride silver car night road" },
        { t: "RhebekahStar on GitHub", k: "GitHub", i: "github-logo", h: GH, x: "organisation organization profile repositories code home" },
        { t: "Opening your gift", k: "GitHub", i: "gift", h: GIFT, x: "gift opening plain words first ten minutes" },
        { t: "A welcome, for Rhebe", k: "GitHub", i: "hand-heart", h: WELCOME, x: "welcome what is here invitations" },
        { t: "The reading room, for visitors", k: "GitHub", i: "stack", h: READING, x: "reading room public pages" },
        { t: "Procedures, for visitors", k: "GitHub", i: "list-checks", h: PROCEDURES, x: "procedures sop how it is done" },
        { t: "Brand assets: a first offer", k: "GitHub", i: "palette", h: GH + "/brand-assets", x: "brand colours colors type fermata sign night daybreak" },
        { t: "How the site is built", k: "GitHub", i: "code", h: GH + "/rhebekahstar.github.io", x: "source code website repository site" },
      ],
    },
  };
})();
