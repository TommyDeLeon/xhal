/**
 * The three selected projects. Every claim below was checked against the
 * project's own repository on 25 September 2026 (CodeLock b63d53e, Tenant101
 * d121122) or against a recorded run; the evidence ledgers live in the film
 * repositories (codelock-film, tenant101-film). Odreeyohan Resort's facts were
 * checked against the live site on 1 December 2026.
 *
 * A limit sits next to the claim it limits. Keep it that way when editing.
 */

export type Film = {
  /** Web encodes under /films/<slug>/. */
  landscape: string;
  portrait: string;
  poster: string;
  /** WebVTT text description of what happens on screen. */
  descriptions: string;
  seconds: number;
  /** Visible on the poster and in the summary when the footage is staged. */
  note: string;
  /** One-paragraph text alternative, always shown beside the player. */
  summary: string;
  credits: string | null;
};

/**
 * A real product capture. Sources live in assets/work/; `npm run images` writes
 * /images/work/<name>-<width>.{avif,webp,jpg} at `width` and half of it.
 */
export type Shot = {
  src: string;
  alt: string;
  /** Size of the largest published file. */
  width: number;
  height: number;
  /** What it is, and what is demo data. Shown under the image. */
  caption: string;
  /** Used only once its file exists; the build does not require it. */
  optional?: true;
};

export type StoryKey = "problem" | "does" | "part" | "decision" | "limits";
export type StorySection = { key?: StoryKey; heading: string; body: string[] };

export type Project = {
  slug: string;
  name: string;
  /** One sentence. What it is for, in plain words. */
  purpose: string;
  /** Short label above the name, e.g. "Windows focus tool". */
  kind: string;
  /** Who did the work. Team work is never presented as solo. */
  credit: string;
  /** What state it is actually in. */
  status: string;
  /** One-line versions for the home page. Keep team credit and release state. */
  creditShort: string;
  statusShort: string;
  /** Page <title> and meta description for /work/<slug>/. */
  title: string;
  description: string;
  /**
   * The film is shown only when all its files are published (see lib/media.ts);
   * until then the first available shot leads, and no play control appears.
   */
  film?: Film;
  /** Real captures. The first available one leads; the rest form a gallery. */
  shots: Shot[];
  /** Main story: problem, what it does, contribution, one decision, limits. */
  story: StorySection[];
  /** Optional deeper engineering notes, below the main story. */
  notes: StorySection[];
  links: { label: string; href: string }[];
  facts: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: "codelock",
    name: "CodeLock",
    kind: "Windows focus tool",
    purpose:
      "A Windows focus timer you earn your way out of: when time is up, solve a coding problem to unlock your screen.",
    credit: "Solo project. I built all of it: the server, the code sandbox, the lock screen and the Windows app.",
    status: "A personal tool, not released. Only the Windows desktop app enforces the lock.",
    creditShort: "Solo project",
    statusShort: "Not released",
    title: "CodeLock: a focus timer you earn your way out of",
    description:
      "A Windows focus tool that unlocks only when you solve a coding problem correctly and fast enough, with a plain record of what it does and does not stop.",
    film: {
      landscape: "/films/codelock/codelock-landscape-720.mp4",
      portrait: "/films/codelock/codelock-portrait-720.mp4",
      poster: "/images/posters/codelock",
      descriptions: "/films/codelock/codelock-descriptions.vtt",
      seconds: 34,
      note: "The real desktop app, on a local test server. The wait is cut, typing is sped up, and the voice is synthetic.",
      summary:
        "A 15-minute focus block starts from the dashboard. When the timer reaches zero, the desktop app takes over the whole screen with a programming problem, Two Sum. The first attempt is typed and submitted; it fails three of five tests, so the lock stays. The fix passes every test within the 162 ms speed budget, and the screen is released.",
      credits: "Music: “Envision” by Kevin MacLeod (incompetech.com), CC BY 4.0. Click: Kenney, CC0.",
    },
    shots: [
      {
        src: "/images/work/codelock-lock",
        alt: "CodeLock's desktop lock screen: a programming problem on the left and a code editor on the right.",
        width: 1440,
        height: 900,
        caption: "The desktop lock screen, captured from the running app.",
      },
      {
        src: "/images/work/codelock-demo-verdict",
        alt: "The CodeLock browser demo showing a correct answer marked too slow: 259 ms against a 48 ms budget.",
        width: 1440,
        height: 900,
        caption: "The browser demo: a correct but slow answer keeps the lock on.",
      },
      {
        src: "/images/work/codelock-dashboard",
        alt: "The CodeLock dashboard with focus block lengths, a run log of past sessions and personal bests.",
        width: 1440,
        height: 900,
        caption: "The dashboard, where a focus block starts.",
      },
    ],
    story: [
      {
        key: "problem",
        heading: "The problem",
        body: [
          "Every focus app I tried had a dismiss button, and the person it was meant to stop could always reach it.",
        ],
      },
      {
        key: "does",
        heading: "What it does",
        body: [
          "When the timer ends, the desktop app takes the screen and serves a coding problem. Every test must pass, within a time budget for its language. A correct but slow answer keeps you locked.",
        ],
      },
      {
        key: "decision",
        heading: "One decision",
        body: [
          "At first the app decided its own unlock, so anything that could talk to it could fake a pass. Now only the server can unlock, with a signed note for that one session, checked where the lock screen can't reach. Against a live lock, a forged note and an empty one were both rejected.",
        ],
      },
      {
        key: "limits",
        heading: "What works today, and its limits",
        body: [
          "It runs on one Windows machine, with 420 API tests and 46 for the desktop shell. It is a commitment device, not security: ending the process, Ctrl+Alt+Del or a power-off still get you out. The browser demo shows the challenge but can't lock anything.",
        ],
      },
    ],
    notes: [
      {
        heading: "Making “fast enough” fair",
        body: [
          "Languages start up at different speeds, so each problem carries a budget per language rather than one number. The limit is the known good time plus 35 percent, with a fixed 40 milliseconds on top, and you get the better of two runs. The fixed margin keeps a very quick problem measuring your code rather than timing noise.",
          "Correctness and speed are checked separately, so a wrong answer is never told it was merely slow.",
        ],
      },
      {
        heading: "The double-click bug",
        body: [
          "Ending a session used to read the state, check it, then write. Two requests arriving together both passed the check: a double-click could spend two skips, or push a paused deadline forward twice. Each ending path is now a single database write that names the state it expects, so the database decides who wins.",
        ],
      },
    ],
    links: [
      { label: "Try the browser demo", href: "https://codelock.tommydeleon.com" },
      { label: "Read the source on GitHub", href: "https://github.com/TommyDeLeon/codelock" },
    ],
    facts: [
      { label: "Built", value: "August–September 2026" },
      { label: "Platform", value: "Windows desktop (Electron), with a browser demo" },
      { label: "Stack", value: "TypeScript, Node, Express, Postgres, Docker, Next.js" },
    ],
  },
  {
    slug: "tenant101",
    name: "Tenant101",
    kind: "Rent records web app",
    purpose:
      "Rent records for landlords and tenants in the Philippines. Tenants pay by GCash, Maya or card, and the balance updates itself.",
    credit:
      "Team project. I built most of it, including the PayMongo payments, payment review and balance calculations. My mentor owns the product.",
    status: "In development, not launched. Shown with demo data only.",
    creditShort: "Team project, built mostly by me",
    statusShort: "Not launched",
    title: "Tenant101: rent that records itself",
    description:
      "A property and tenant management app where a tenant pays rent from their phone with GCash, Maya or a card, and the balance updates on its own once PayMongo confirms the payment.",
    film: {
      landscape: "/films/tenant101/tenant101-landscape-720.mp4",
      portrait: "/films/tenant101/tenant101-portrait-720.mp4",
      poster: "/images/posters/tenant101",
      descriptions: "/films/tenant101/tenant101-descriptions.vtt",
      seconds: 38,
      note: "Demo data in PayMongo's test mode, so no real money moved. Typing is sped up, and the voice is synthetic.",
      summary:
        "On a phone, a tenant sees ₱81,675 owed on a unit, taps Pay and picks GCash. They finish on PayMongo's checkout and its GCash test page, then return to the app, where the unit already reads Paid up, ₱0.00. PayMongo's signed notice recorded the payment; nobody approved it by hand.",
      credits: "Music: “Inspired” by Kevin MacLeod (incompetech.com), CC BY 4.0. Click: Kenney, CC0.",
    },
    // Real phone screens from the owner's local test copy. Until these files are
    // added, the page shows a labelled illustration of the payment flow instead.
    shots: [
      {
        src: "/images/work/tenant101-home",
        alt: "Tenant101 on a phone: a tenant's home screen with each rental's balance and a Pay this rental button.",
        width: 720,
        height: 1560,
        caption: "Tenant's home screen. Demo data on a local test copy.",
        optional: true,
      },
      {
        src: "/images/work/tenant101-overview",
        alt: "Tenant101 on a phone: the landlord's overview with collected, outstanding and overdue totals.",
        width: 720,
        height: 1560,
        caption: "Landlord's overview. Demo data on a local test copy.",
        optional: true,
      },
      {
        src: "/images/work/tenant101-support",
        alt: "Tenant101 on a phone: a support thread about a GCash payment not showing on the tenant's balance.",
        width: 720,
        height: 1560,
        caption: "A support thread. Demo data on a local test copy.",
        optional: true,
      },
    ],
    story: [
      {
        key: "problem",
        heading: "The problem",
        body: [
          "Small landlords track rent in notebooks and chat threads. A GCash screenshot gets lost, and nobody is sure what is still owed.",
        ],
      },
      {
        key: "does",
        heading: "What it does",
        body: [
          "Tenants see what they owe and pay by GCash, Maya or card through the landlord's own PayMongo account. The balance updates once PayMongo confirms: no receipt to upload, nothing to approve. Cash is reported and reviewed by the landlord.",
        ],
      },
      {
        key: "decision",
        heading: "One decision",
        body: [
          "Coming back from checkout proves nothing, so the app ignores it. A payment is recorded only when PayMongo's signed notice checks out: a tenant who closes the tab is still credited, and a forged return is not. Balances are always worked out from recorded payments, in whole centavos.",
        ],
      },
      {
        key: "limits",
        heading: "What works today, and its limits",
        body: [
          "The film's flow runs end to end on a local copy with invented data. It isn't launched: online payments are verified only in PayMongo's test mode, and the terms still need legal review.",
        ],
      },
    ],
    notes: [],
    links: [],
    facts: [
      { label: "Built", value: "February–September 2026" },
      { label: "Platform", value: "Web app, designed for phones first" },
      { label: "Stack", value: "TypeScript, Next.js, React, Postgres, Prisma" },
    ],
  },
  {
    slug: "odreeyohan-resort",
    name: "Odreeyohan Resort",
    kind: "Resort website",
    purpose:
      "A website for a private resort in Oas, Albay. Guests choose a room or the whole resort, then ask about their date by Messenger, phone, text or email.",
    credit: "Client project. I designed and built the site and wrote its copy. The photos are the resort's own.",
    status: "Live at odreeyohanresort.com since November 2026. Bookings are still confirmed by the owners, by reply.",
    creditShort: "Client project",
    statusShort: "Live",
    title: "Odreeyohan Resort: a resort website that ends in a conversation",
    description:
      "A live website for a private resort in Oas, Albay that turns a guest's plans into a ready-to-send inquiry by Messenger, text or email, instead of a booking engine.",
    shots: [
      {
        src: "/images/work/odreeyohan-home",
        alt: "Odreeyohan Resort homepage: a pool framed by palms behind the headline Your private escape, with an orange Ask about availability button.",
        width: 1440,
        height: 810,
        caption: "The live homepage at odreeyohanresort.com.",
      },
      {
        src: "/images/work/odreeyohan-rooms",
        alt: "The Rooms page showing Room 1, which sleeps up to 8 guests, with bedroom and bathroom photos and an Ask about Room 1 button.",
        width: 1440,
        height: 810,
        caption: "The rooms page, where each room links straight into an inquiry.",
      },
      {
        src: "/images/work/odreeyohan-inquire",
        alt: "The inquiry page composer for Room 1, showing a drafted availability message above a Copy and open Messenger button and a Text this message button.",
        width: 1440,
        height: 810,
        caption: "The browser-side inquiry composer, pre-filled from a Room 1 link.",
      },
    ],
    story: [
      {
        key: "problem",
        heading: "The problem",
        body: [
          "Before booking, guests ask the same things: which room fits their group, day use or overnight, and how to find the place. The site had to answer those before the first message, and make that message easy to send.",
        ],
      },
      {
        key: "does",
        heading: "What it does",
        body: [
          "The site shows the four rooms and the whole resort, for day use or overnight, with photos, directions and answers to common questions. Every option links to an inquiry page that drafts the guest's message, ready to send by Messenger, text or email.",
        ],
      },
      {
        key: "decision",
        heading: "One decision",
        body: [
          "No booking engine. The owners confirm dates and rates themselves, so an online calendar would only go stale and promise what they hadn't agreed to. The inquiry page writes the message in the guest's browser and hands it to Messenger, text or email. The site itself stores and sends nothing.",
        ],
      },
      {
        key: "limits",
        heading: "What works today, and its limits",
        body: [
          "Eight static pages, with no server and no tracking, checked on real phones, with Lighthouse and an automated test suite, and approved by the owners. Messenger fills in the drafted message only where it can, so the button also copies it for the guest to paste. Rates aren't published: guests get them by reply. With no tracking, I can't say how many inquiries it brings.",
        ],
      },
    ],
    notes: [],
    links: [{ label: "Visit odreeyohanresort.com", href: "https://odreeyohanresort.com/" }],
    facts: [
      { label: "Built", value: "November 2026" },
      { label: "Platform", value: "Static website on Cloudflare Pages" },
      { label: "Stack", value: "HTML, CSS, JavaScript, a small Node build script" },
    ],
  },
];

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);
