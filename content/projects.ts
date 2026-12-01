/**
 * The three selected projects. Tenant101's claims were checked against its
 * repository on 25 September 2026 (d121122) or against a recorded run; the
 * evidence ledger lives in its film repository (tenant101-film). Odreeyohan
 * Resort's facts were checked against the live site on 1 December 2026, and
 * Packet Path's against its live site and its own validation ledger on the
 * same day.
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
  /** Short label above the name, e.g. "Resort website". */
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
    slug: "odreeyohan-resort",
    name: "Odreeyohan Resort",
    kind: "Resort website",
    purpose:
      "A website for a private resort in Oas, Albay. Guests choose a room or the whole resort, then ask about their date by Messenger, phone, text or email.",
    credit: "My first client project. I designed and built the site and wrote its copy. The photos are the resort's own.",
    status: "Live at odreeyohanresort.com since November 2026. Bookings are still confirmed by the owners, by reply.",
    creditShort: "First client project",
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
  {
    slug: "packet-path",
    name: "Packet Path",
    kind: "CCNA study web app",
    purpose:
      "A 15-week CCNA course that runs in the browser, with interactive explainers, a subnetting drill and lab plans to practise with.",
    credit: "Solo project, built with AI help. I designed the course, directed the build and checked the content.",
    status: "Live at network.tommydeleon.com since November 2026. Progress is saved only in your own browser.",
    creditShort: "Solo project, AI-assisted",
    statusShort: "Live",
    title: "Packet Path: a CCNA course you practise, not just read",
    description:
      "A browser-based CCNA 200-301 course with interactive explainers, a subnetting drill that names your mistake and spaced review, with a plain record of what has and hasn't been checked.",
    shots: [
      {
        src: "/images/work/packet-path-home",
        alt: "Packet Path home screen: a left course rail beside a photo of a router behind the headline Learn networking by doing it, with a Continue learning button.",
        width: 1440,
        height: 810,
        caption: "The live home screen at network.tommydeleon.com.",
      },
      {
        src: "/images/work/packet-path-explainer",
        alt: "Week 2 interactive IPv4 bit visualizer for 192.168.10.77/26, showing 26 blue network bits, 6 green host bits, the subnet mask, network, broadcast and usable host range, and an octet number line split into blocks of 64.",
        width: 1440,
        height: 810,
        caption: "The Week 2 IPv4 bit explainer, updating network and host bits live.",
      },
      {
        src: "/images/work/packet-path-drill",
        alt: "Packet Path subnetting drill after checking an answer, showing six filled input fields above a red feedback box that names two mistakes: giving the network address as the first usable host, and forgetting to subtract two from the usable hosts.",
        width: 1440,
        height: 810,
        caption: "The subnetting drill, naming specific mistakes instead of only marking answers wrong.",
      },
    ],
    story: [
      {
        key: "problem",
        heading: "The problem",
        body: [
          "Most CCNA study is reading and recognising the right answer. Subnetting and troubleshooting only stick with practice, and a wrong answer rarely says what went wrong.",
        ],
      },
      {
        key: "does",
        heading: "What it does",
        body: [
          "Thirteen weeks of lessons and a two-week capstone. Each lesson week has an interactive explainer, such as building a packet layer by layer or checking a packet against an access list line by line. A subnetting drill makes new problems and names the specific mistake. Reviews come back after 1, 7, 21 and 45 days, and Packet Tracer lab plans cover the hands-on work.",
        ],
      },
      {
        key: "decision",
        heading: "One decision",
        body: [
          "It keeps what you did unassisted separate from what you report yourself, so it never claims more readiness than it has seen. Everything runs in the browser, with no account and no server. Progress stays on the device, with a JSON file to back it up.",
        ],
      },
      {
        key: "limits",
        heading: "What works today, and its limits",
        body: [
          "Its own ledger records 3,000 network and broadcast problems and 2,000 host-count problems from the drill checked with no mismatches, and 130 quiz questions audited. It can't run Packet Tracer, and no lab has been run in Packet Tracer to verify it; some lab features are marked unverified. It predicts neither an exam pass nor a job offer.",
        ],
      },
    ],
    notes: [],
    links: [{ label: "Try Packet Path", href: "https://network.tommydeleon.com/" }],
    facts: [
      { label: "Built", value: "November 2026" },
      { label: "Platform", value: "Web app that runs entirely in the browser" },
      { label: "Stack", value: "HTML, CSS, JavaScript, a Node build script, Vercel" },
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
];

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);
