/**
 * Site content.
 *
 * Placeholder copy and data live here so the CMS wiring (blueprint §11) has a
 * single shape to target later. Anything marked PLACEHOLDER is unverified and
 * must be confirmed with the client before launch — the blueprint's source
 * caution in §15 applies to hours, address, phone, capacities and prices.
 */

import { images, type ImageName } from "./images";

export const site = {
  name: "Rebellion Beachside Bar and Bistro",
  shortName: "Rebellion Beachside",
  /* What the mark on the page actually reads. The header carries the script
     alone, so this — not the full trading name — is the accessible name for
     it: alt text on a logo should say what a sighted visitor sees, and the
     full name would announce two lines that are not there. `name` still
     governs the metadata, the title and the structured data. */
  markName: "Rebellion",
  parent: "Rebellion Restaurants",
  tagline: "Rebel against the ordinary.",
  /* The description is the one place the plain words belong: "wine bar" and
     "seafood" are searched heavily in Cocoa Beach and appeared nowhere in the
     site's own copy. The voice survives it; the title stays clean. */
  description:
    "French-American bistro and wine bar in Cocoa Beach, two blocks from the water \u2014 steak frites, seafood off this coast, and a cellar worth sitting at.",
  /* Address and phone taken from rebellionrestaurants.com, which corrects the
     values in the design comp (200 N Orlando Ave / 321.784.9463 — comp dummy
     text). Still worth a final check against the Google Business Profile, since
     NAP has to match everywhere for local search (blueprint §11). */
  address: {
    street: "26 N Orlando Ave",
    city: "Cocoa Beach",
    state: "FL",
    zip: "32931",
  },
  phone: "321.613.2210",
  phoneHref: "tel:+13216132210",
  email: "michelle@rebellionwinebar.com",
  /* Toast e-gift cards. Off-site, so every link to it opens in a new tab. */
  /**
   * Where the merch is actually sold — a separate WooCommerce install holding
   * group-wide "Rebellion" apparel, which is why the bistro sells it too. The
   * catalogue is rendered on /shop in our own design; this is the checkout it
   * hands off to, and the origin scripts/fetch-shop.mjs reads from.
   */
  storeUrl: "https://shop.rebellionwinebar.com/",
  giftCardUrl:
    "https://order.toasttab.com/egiftcards/rebellion-beachside-bar-and-bistro-26-north-orlando-avenue",
  /* Where private-event inquiries land, confirmed by the client. Separate from
     the general address on purpose: the events inbox is watched to a
     same-business-day promise and the general one is not. */
  eventsEmail: "michelle@rebellionwinebar.com",
  /* Every Reserve CTA points here rather than straight out to the booking
     platform, so campaigns land on a page we control and can measure
     (blueprint §06 measurement layer). See `reservations` below. */
  reserveUrl: "/reserve",
  mapUrl: "https://maps.google.com/?q=26+N+Orlando+Ave+Cocoa+Beach+FL+32931",
  social: {
    instagram: "https://www.instagram.com/rebellionbeachside/",
    facebook:
      "https://www.facebook.com/people/Rebellion-Beachside-Bar-Bistro/61563434782165/",
  },
  /**
   * Third-party pages that are this restaurant, declared so search engines
   * treat them and this site as one entity rather than several.
   *
   * It matters more here than it usually would. In October the site ranked at
   * an average position of 6.5 for its own name, because OpenTable's listing
   * pages sit above it; naming them here is how we say they are the same
   * business. Only pages confirmed to resolve belong in this list — a wrong
   * one teaches the opposite lesson.
   */
  listings: {
    resy: "https://resy.com/cities/cocoa-beach-fl/venues/rebellion-beachside-bar-and-bistro",
    openTable:
      "https://www.opentable.com/r/rebellion-beachside-bar-and-bistro-cocoa-beach",
  },
} as const;

/**
 * Reservations (blueprint §11).
 *
 * Filling in `venueId` and `apiKey` for a booking target turns its inline Resy
 * widget on. Until then that target falls back to the deep link if it has one,
 * and to calling the restaurant if it doesn't — the reserve path never dead-ends
 * on missing configuration.
 *
 * Both values are public by design: Resy's embed runs client-side and the key
 * only identifies the venue to the widget. Nothing secret belongs here.
 *
 * `bookings` is a map because more than one thing can be bookable — the dining
 * room and any separate space or ticketed series each get their own entry, and
 * `<ResyWidget booking="…" />` picks one.
 */
export const reservations = {
  platform: "resy" as const,
  /** Resy's embed script. Loaded lazily, only on pages that mount a widget. */
  embedScript: "https://widgets.resy.com/embed.js",
  bookings: {
    diningRoom: {
      label: "Dining room",
      /* From the restaurant's Resy widget embed. Both are public by design —
         Resy's own snippet ships them in client-side HTML on every site that
         books through it — so they are not a secret and belong in the repo.
         With these present the inline widget replaces the deep link. */
      venueId: 97439 as number | null,
      apiKey: "6EsxlDIKjqnHkjK5HnWk9H5y51sJcjAO" as string | null,
      /** The venue's live Resy page. Used until the widget keys are in, and as
          the path that still works if the embed script fails. */
      deepLink:
        "https://resy.com/cities/cocoa-beach-fl/venues/rebellion-beachside-bar-and-bistro" as
          | string
          | null,
    },
  },
} as const;

export type BookingKey = keyof typeof reservations.bookings;

/**
 * Confirmed by the client, August 2026.
 *
 * Happy hour and kitchen close are still unconfirmed and
 * are not claimed anywhere on the site.
 */
export const hours = [
  // `on` is the weekday numbers the row covers, Sunday 0 — it lets the
  // "Tonight" strip pick the row that actually applies without parsing "Mon – Thu".
  { days: "Mon – Thu", time: "3:30PM – 9PM", on: [1, 2, 3, 4] },
  { days: "Fri", time: "3:30PM – 10PM", on: [5] },
  { days: "Sat", time: "3:30PM – 12AM", on: [6] },
  { days: "Sun", time: "5PM – 9PM", on: [0] },
];

/**
 * The same hours in the shape schema.org wants, for the Restaurant structured
 * data. Kept beside the display version rather than derived from it: parsing
 * "3:30PM – 12AM" back into 24-hour times is more ways to be wrong than
 * writing it twice, and this is the copy Google reads.
 *
 * Saturday closes at midnight, which is 00:00 — the specification's way of
 * saying the day ends rather than that it never opens.
 */
export const openingHours = [
  { days: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "15:30", closes: "21:00" },
  { days: ["Sunday"], opens: "17:00", closes: "21:00" },
  { days: ["Friday"], opens: "15:30", closes: "22:00" },
  { days: ["Saturday"], opens: "15:30", closes: "00:00" },
];

/**
 * What is switched on.
 *
 * `bottleShop` is off while the site is merged into the client's hosting. The
 * code stays whole — the route, the section, the card, the footer link — and
 * flipping this back to true restores all of it at once. Hiding it by deleting
 * pages would mean rebuilding them later from memory.
 */
export const flags = {
  bottleShop: false,

  /**
   * Whether search engines may index this build.
   *
   * Off for previews and for the merge rehearsal, so a staging copy cannot
   * outrank the client's live pages or get indexed at the wrong URL. Turn it
   * on — or set NEXT_PUBLIC_INDEXABLE=true — as the last step of going live,
   * after the URL is final.
   */
  indexable: process.env.NEXT_PUBLIC_INDEXABLE === "true",
} as const;

/** Primary navigation — blueprint §06, ordered by intent, not department. */
export const nav: { label: string; href: string; external?: boolean }[] = [
  { label: "Menus", href: "/menus" },
  { label: "Happenings", href: "/happenings" },
  { label: "Private Events", href: "/private-events" },
  ...(flags.bottleShop ? [{ label: "Bottle Shop", href: "/bottle-shop" }] : []),
  { label: "Shop", href: "/shop" },
  { label: "Story", href: "/story" },
  { label: "Visit", href: "/visit" },
];

/** Module 02 — "Choose your Rebellion". Three ways in, no more. */
export const experiences: {
  key: string;
  title: string;
  line: string;
  cta: string;
  href: string;
  image: ImageName;
}[] = [
  {
    key: "dine",
    title: "Dine",
    line: "Chef-driven menus, craft cocktails & thoughtful wines.",
    cta: "Explore menus",
    href: "/menus",
    image: "dine",
  },
  {
    key: "gather",
    title: "Gather",
    line: "From date nights to big celebrations, we've got you.",
    cta: "Private events",
    href: "/private-events",
    image: "gather",
  },
  ...(flags.bottleShop
    ? [
        {
          key: "take-it-home",
          title: "Take It Home",
          line: "Curated wines, cocktails & provisions to enjoy anywhere.",
          cta: "Shop bottle shop",
          href: "/bottle-shop",
          image: "takeItHome" as const,
        },
      ]
    : []),
];

/** Module 04–06 — the three feature panels beneath the experience cards. */
export const features: {
  key: string;
  eyebrow: string;
  lines: string[];
  cta: string;
  href: string;
  image: ImageName;
  tone: "ink" | "ink-soft" | "oxblood";
}[] = [
  {
    key: "food",
    eyebrow: "Featured Food",
    lines: ["Seasonal ingredients.", "Big flavors.", "Zero shortcuts."],
    cta: "See what's cooking",
    href: "/menus",
    image: "featuredFood",
    tone: "ink",
  },
  {
    key: "cocktails",
    eyebrow: "Featured Cocktails",
    lines: ["Original pours,", "fresh ingredients,", "rebel spirit."],
    cta: "View cocktails",
    href: "/menus#cocktails-menu",
    image: "featuredCocktail",
    tone: "ink-soft",
  },
  {
    key: "events",
    eyebrow: "Private Events",
    lines: [
      "Birthdays, anniversaries,",
      "rehearsals, or full buyouts.",
      "Make it unforgettable.",
    ],
    cta: "Plan your event",
    href: "/private-events",
    image: "privateEvents",
    tone: "oxblood",
  },
];

export type Happening = {
  slug: string;
  /** ISO date. The calendar, homepage rail, event page and structured data all
      read this one source (blueprint §11, "single event data source"). */
  date: string;
  kind: string;
  title: string;
  /** Omitted while the kitchen is still setting the running order. */
  time?: string;
  blurb: string;
  image: ImageName;
  ticketed?: boolean;
  /** The event's own booking page. Falls back to the venue's Resy link. */
  url?: string;
};

export const happenings: Happening[] = [
  {
    slug: "bordeaux-wine-class-dec-01",
    date: "2026-12-01",
    kind: "Wine Class",
    /* The restaurant's own title for this one. It opens a short Bordeaux
       series — three more follow it — and Sylvain Boulet is named only here
       because this is the only date the restaurant has named him for. If he
       leads all four, the other three should say so too. */
    title: "Exploring Bordeaux with Sylvain Boulet",
    time: "6:30PM",
    blurb:
      "An evening of wine, knowledge and a little rebellion. Seats are limited and booked through Resy.",
    image: "eventWineDinner",
    ticketed: true,
    url: "https://resy.com/cities/cocoa-beach-fl/venues/rebellion-beachside-bar-and-bistro/events/wine-education-class-2026-12-01-6",
  },
  {
    slug: "bordeaux-wine-class-dec-03",
    date: "2026-12-03",
    kind: "Wine Class",
    title: "Bordeaux Wine Education Class",
    time: "6:30PM",
    blurb:
      "An evening of wine, knowledge and a little rebellion. Seats are limited and booked through Resy.",
    image: "eventCocktailClass",
    ticketed: true,
    url: "https://resy.com/cities/cocoa-beach-fl/venues/rebellion-beachside-bar-and-bistro/events/bordeaux-wine-education-class-2026-12-03-6",
  },
  {
    slug: "bordeaux-wine-class-dec-08",
    date: "2026-12-08",
    kind: "Wine Class",
    title: "Bordeaux Wine Education Class",
    time: "6:30PM",
    blurb:
      "An evening of wine, knowledge and a little rebellion. Seats are limited and booked through Resy.",
    image: "eventWineDinner",
    ticketed: true,
    url: "https://resy.com/cities/cocoa-beach-fl/venues/rebellion-beachside-bar-and-bistro/events/bordeaux-wine-education-class-2026-12-08-6",
  },
  {
    slug: "bordeaux-wine-class-dec-10",
    date: "2026-12-10",
    kind: "Wine Class",
    title: "Bordeaux Wine Education Class",
    time: "6:30PM",
    blurb:
      "An evening of wine, knowledge and a little rebellion. Seats are limited and booked through Resy.",
    image: "eventCocktailClass",
    ticketed: true,
    url: "https://resy.com/cities/cocoa-beach-fl/venues/rebellion-beachside-bar-and-bistro/events/bordeaux-wine-education-class-2026-12-10-6",
  },
  {
    slug: "sparkling-wine-class-dec-15",
    date: "2026-12-15",
    kind: "Wine Class",
    title: "Sparkling Wine Education Class",
    time: "6:30PM",
    blurb:
      "An evening of wine, knowledge and a little rebellion. Seats are limited and booked through Resy.",
    image: "eventWineDinner",
    ticketed: true,
    url: "https://resy.com/cities/cocoa-beach-fl/venues/rebellion-beachside-bar-and-bistro/events/sparkling-wine-education-class-2026-12-15-6",
  },
  {
    slug: "sparkling-wine-class-dec-17",
    date: "2026-12-17",
    kind: "Wine Class",
    title: "Sparkling Wine Education Class",
    time: "6:30PM",
    blurb:
      "An evening of wine, knowledge and a little rebellion. Seats are limited and booked through Resy.",
    image: "eventCocktailClass",
    ticketed: true,
    url: "https://resy.com/cities/cocoa-beach-fl/venues/rebellion-beachside-bar-and-bistro/events/sparkling-wine-education-class-2026-12-17-6",
  },
  {
    slug: "sparkling-wine-class-dec-22",
    date: "2026-12-22",
    kind: "Wine Class",
    title: "Sparkling Wine Education Class",
    time: "6:30PM",
    blurb:
      "An evening of wine, knowledge and a little rebellion. Seats are limited and booked through Resy.",
    image: "eventWineDinner",
    ticketed: true,
    url: "https://resy.com/cities/cocoa-beach-fl/venues/rebellion-beachside-bar-and-bistro/events/sparkling-wine-education-class-2026-12-22-6",
  },
];

/**
 * The happenings worth showing: the ones that have not happened yet, earliest
 * first.
 *
 * The raw array is kept in whatever order events were added, which is not an
 * order anyone wants to read, and it keeps events after their date — the site
 * spent three weeks advertising a wine dinner and a drag brunch that were
 * already over.
 *
 * "Today" here is build time, because this is a static export — the filter
 * cannot run again until something rebuilds. That assumption broke three
 * times: a class on the 27th was still listed on the 29th, and four November
 * classes were still listed on the 13th, each time because nothing had
 * deployed since the dates went in. .github/workflows/rebuild.yml now rebuilds
 * the site every morning, which is what makes this filter true rather than
 * true-at-the-last-deploy.
 */
/**
 * Today in Cocoa Beach, not in UTC.
 *
 * The UTC date rolls over at 7pm local in winter, so a 6:30 class on a
 * Thursday was dropping off the calendar half an hour before it started.
 */
function todayHere() {
  return new Date().toLocaleDateString("en-CA", {
    timeZone: "America/New_York",
  });
}

export const upcoming: Happening[] = [...happenings]
  .filter((e) => e.date >= todayHere())
  .sort((a, b) => a.date.localeCompare(b.date));

/* PLACEHOLDER — menus are illustrative. Real menus must be indexable HTML,
   never PDFs (blueprint §11, SEO/AEO). */

/**
 * The three ways a private party is served, as the restaurant offers them.
 *
 * The menus here are examples, not a fixed carte — the wording is Michelle's,
 * from the proposals she sends, and every one of them is finalised with the
 * guest against whatever the kitchen is cooking that month. Only the
 * family-style price is quoted because it is the only one she quotes: the
 * other two are priced on the selections.
 */
export const eventPackages: {
  id: string;
  name: string;
  price: string;
  priceNote?: string;
  line: string;
  best: string;
  courses: { heading: string; items: string[] }[];
}[] = [
  {
    id: "limited-menu",
    name: "Limited Menu",
    price: "Priced on the menu",
    line: "A smaller, curated menu where each guest chooses their own appetizer and entrée.",
    best: "Best when people want their own plate.",
    courses: [
      {
        heading: "Appetizers",
        items: ["Caesar Salad", "Burrata Caprese", "Arancini"],
      },
      {
        heading: "Entrées",
        items: ["Hanger Steak", "Roasted Chicken", "Fresh Catch", "Vegetarian Entrée"],
      },
    ],
  },
  {
    id: "family-style",
    name: "Family-Style Dinner",
    price: "$65",
    priceNote: "per person, typically — it moves with the selections",
    line: "Everything served to the table to share, one course after another.",
    best: "Best when the table should feel like one conversation.",
    courses: [
      {
        heading: "First Course",
        items: ["Fresh Baked Bread & Butter", "Caesar Salad", "Arancini"],
      },
      {
        heading: "Main Course",
        items: ["Hanger Steak", "Roasted Chicken", "Broccolini", "Tuscan Potatoes"],
      },
    ],
  },
  {
    id: "cocktail-hour",
    name: "Cocktail Hour",
    price: "Priced on the menu",
    line: "Passed hors d\u2019oeuvres and small plates, with a drinks package to match.",
    best: "Best when nobody should be sitting down.",
    courses: [
      {
        heading: "How it runs",
        items: [
          "A selection of bites and small plates, passed",
          "Beverage options built around the room",
          "No seated service — people move",
        ],
      },
    ],
  },
];

/** Blueprint §08 — private-events occasions. */
export const occasions = [
  {
    title: "Rehearsal Dinners",
    line: "Long table, one menu, no seating-chart drama.",
  },
  { title: "Milestone Celebrations", line: "Birthdays and anniversaries that earn a room." },
  { title: "Corporate Gatherings", line: "Off-sites, client dinners, and quiet deals." },
  { title: "Holiday Parties", line: "Company nights out and seasonal celebrations." },
  { title: "Wine Dinners", line: "Producer-led, paired, and properly poured." },
  { title: "Launches & Press", line: "Standing service, passed plates, full bar." },
  { title: "Full Buyouts", line: "The whole building, exactly your way." },
];

/**
 * How fast an event enquiry gets an answer. One promise, used everywhere the
 * site makes it (the facts row, the enquiry section, the FAQ), so the pages
 * can no longer disagree with each other.
 */
export const eventReplyTime = {
  /** For the facts row. */
  short: "Next business day",
  /** For the end of a sentence: "we will reply …". */
  sentence: "by the end of the next business day",
};

/**
 * The Wine Room's numbers, as Michelle confirmed them on Dec 13, 2026.
 *
 * A fact with no value stays off the site entirely: an unconfirmed capacity is
 * worse than none, because it is the number a planner commits to. The buyout's
 * standing count (about 150) waits on her final occupancy check, so it is not
 * listed yet.
 */
export const venueCapacity: { label: string; value: string | null }[] = [
  { label: "Seated", value: "Up to 40" },
  { label: "Standing", value: "Up to 60" },
  { label: "Saturday minimum", value: "$2,500" },
  { label: "Full buyout", value: "Up to 100 seated" },
  { label: "Buyout minimum", value: "$8,000" },
];

const confirmedCapacity = venueCapacity.filter(
  (f): f is { label: string; value: string } => f.value !== null,
);

/**
 * The facts row on the Private Events page and the homepage reveal.
 *
 * Until any capacity is confirmed, the row says what is already true (the same
 * things the FAQ says) rather than showing guessed numbers.
 */
export const venueFacts: { label: string; value: string }[] = [
  ...(confirmedCapacity.length > 0
    ? confirmedCapacity
    : [
        { label: "Groups", value: "Small to full buyout" },
        { label: "Menus", value: "Three set formats" },
      ]),
  { label: "Reply", value: eventReplyTime.short },
];

/** Grid columns for the facts row at `sm` and up, so three facts don't leave a hole. */
export const venueFactsCols =
  venueFacts.length === 4
    ? "sm:grid-cols-4"
    : venueFacts.length === 5
      ? "sm:grid-cols-3 lg:grid-cols-5"
      : "sm:grid-cols-3";

/** Blueprint §09 — the bottle shop opens as a merchant's edit, not a catalog. */
export const collections = [
  { name: "Chillable Reds", count: 6 },
  { name: "Beachside Whites", count: 7 },
  { name: "Bubbles", count: 5 },
  { name: "Under $30", count: 9 },
  { name: "Staff Picks", count: 4 },
];

/* PLACEHOLDER — inventory, pricing and fulfillment come from the commerce
   platform selected in blueprint §11. */
export const bottles = [
  {
    name: "Sanguine Gamay",
    producer: "Domaine Coteaux",
    region: "Beaujolais, France",
    vintage: "2023",
    style: "Chillable red",
    price: "28",
    note: "Serve it cold. Argue with anyone who says otherwise.",
  },
  {
    name: "Salt & Slate Albariño",
    producer: "Bodega Ría",
    region: "Rías Baixas, Spain",
    vintage: "2024",
    style: "Coastal white",
    price: "24",
    note: "Tastes like the wind coming off the water at 5pm.",
  },
  {
    name: "Pét-Nat No. 4",
    producer: "Ferment Collective",
    region: "Loire Valley, France",
    vintage: "2024",
    style: "Sparkling",
    price: "32",
    note: "Cloudy, a little feral, gone by Sunday.",
  },
  {
    name: "Old Vine Carignan",
    producer: "Casa Vieja",
    region: "Maule, Chile",
    vintage: "2022",
    style: "Structured red",
    price: "26",
    note: "Eighty-year-old vines and a price that makes no sense.",
  },
];

/** Editorial marquee, blueprint §08. */
export const marqueeWords = [
  "Food",
  "Wine",
  "Cocktails",
  "Gatherings",
  "Cocoa Beach",
];

export { images };

/** Private-events proof points — the table beside the enquiry copy. */
export const eventProof = [
  {
    label: "Layouts",
    value: "Seated dinner, family-style, limited menu or cocktail reception",
  },
  {
    label: "AV",
    value: "Ask about AV for presentations, meetings or celebrations",
  },
  { label: "Access", value: "Step-free entry and accessible restrooms" },
  {
    label: "Parking",
    value: "Public parking, with a garage one block south",
  },
  { label: "Setting", value: "About two blocks from the ocean" },
];

/** The three things the Story page stands on (blueprint §03). */
export const storyPillars = [
  {
    title: "Defiance with taste",
    line: "We challenge convention through choices that are intelligent and edited — not loud for the sake of it.",
  },
  {
    title: "Hospitality with character",
    line: "Warm, observant service without scripts, stiffness, or performance.",
  },
  {
    title: "Curiosity, poured",
    line: "Wine, cocktails, food and classes exist to make discovery accessible.",
  },
];

/**
 * Visit-page FAQs.
 *
 * `link` is optional and appends a link to the answer, which is how the gift
 * card and the events address get in here without any of this becoming JSX.
 * Keeping it as data is the point: every word on the site should be editable
 * without opening a component.
 */
/**
 * The questions, phrased the way people type them.
 *
 * Driven by the 90-day search-terms data rather than by what we assumed people
 * wanted to know: cuisine, hours, wine and group size are all things Cocoa
 * Beach searches for by the thousand, and none of them had an answer here. The
 * wording matters as much as the facts — "what kind of food is it" is a query,
 * "Our cuisine" is not — because this array is also the FAQPage markup, and an
 * assistant answering a question matches a question.
 *
 * Every answer is checkable against the live menu or the hours above. Two
 * obvious ones are deliberately missing: happy hour and brunch. Both are
 * searched for heavily, and nobody has yet confirmed whether the restaurant
 * serves either. An FAQ that guesses sends people to a closed door.
 */
export const faqs: {
  q: string;
  a: string;
  link?: { href: string; text: string; after?: string };
}[] = [
  {
    q: "What kind of food is it?",
    a: "A French-American bistro. Steak frites, moules frites, a c\u00f4te de boeuf big enough for the table \u2014 and seafood off this coast, from blackened shrimp to hamachi tartare to whatever the fresh catch is that night.",
  },
  {
    q: "Do you take reservations?",
    a: "Yes, and we recommend them Thursday through Saturday. Walk-ins are always welcome at the bar.",
  },
  {
    q: "What time do you open?",
    a: "Half past three Monday through Saturday, five on Sunday. We close at nine Sunday through Thursday, ten on Friday, and midnight on Saturday.",
  },
  {
    q: "Is there a wine bar?",
    a: "The whole place is built round one. Fourteen wines by the glass, a cellar list of close to fifty bottles, and the Wine Room next door for private tastings and classes.",
    link: {
      href: "/happenings",
      text: "See what is coming up",
      after: ".",
    },
  },
  {
    q: "Where do I park?",
    a: "Public parking is available on the surrounding blocks, and there is a parking garage about one block south. Ride-share drop-off is at the front entrance.",
  },
  {
    q: "Can you host a party of 30?",
    a: "Comfortably. The Wine Room takes everything from a small group to a full buyout, with three set formats to choose from. Email ",
    link: {
      href: "mailto:michelle@rebellionwinebar.com?subject=Private%20event%20enquiry",
      text: "michelle@rebellionwinebar.com",
      after: ` and we will reply ${eventReplyTime.sentence}.`,
    },
  },
  {
    q: "Can I bring my own wine?",
    a: "Yes \u2014 corkage is $25 a bottle, for wines we do not already pour. Ask when you book.",
  },
  {
    q: "Is there anything for a vegetarian?",
    a: "Eggplant ravioli with smoked ricotta salata and arugula, and the sides run to broccolini and a black-truffle cauliflower gratin. Tell us when you book and the kitchen will work round most things.",
  },
  {
    q: "Are children welcome?",
    a: "Yes, right through dinner service, and we have a short menu for younger guests. The one exception is late night on Saturday, between 10pm and midnight.",
  },
  {
    q: "Is the restaurant accessible?",
    a: "Step-free entry, accessible restrooms, and space between tables for wheelchair access. Tell us what you need when you book and we will set the room accordingly.",
  },
  {
    q: "Do you sell gift cards?",
    a: "Yes \u2014 ",
    link: {
      href: "https://order.toasttab.com/egiftcards/rebellion-beachside-bar-and-bistro-26-north-orlando-avenue",
      text: "buy an e-gift card",
      after: ". It arrives by email and can be used on anything, any day. We keep physical cards at the restaurant too, if you would rather hand someone something.",
    },
  },
];
