/**
 * Map apps shown in the portfolio on /products.
 * Each was opened live on Dec 21, 2026 before it was listed.
 * Old Pasadena, Westport and Little Rock demos opened live on Dec 25, 2026.
 * Left off for now: Bourbon Guide (no live link yet), Chapel Hill walkbook
 * (its live page shows the Boulder walkbook).
 */
export type MapAppBadge = "Live" | "New" | "Fan guide" | "Unofficial prototype";

export type MapApp = {
  name: string;
  place: string;
  blurb: string;
  href: string;
  badge: MapAppBadge;
};

export type MapAppGroup = {
  id: string;
  title: string;
  intro: string;
  apps: MapApp[];
};

export const mapAppGroups: MapAppGroup[] = [
  {
    id: "passports",
    title: "Walking passports",
    intro:
      "One main street, a set of stops, and a stamp on your phone at each one. No app or account.",
    apps: [
      {
        name: "Haywood Hoppers",
        place: "Haywood Road, West Asheville, NC",
        blurb: "Our home street: 40-plus local spots and a ten-stop coffee passport.",
        href: "https://wavl-guide.vercel.app",
        badge: "Live",
      },
      {
        name: "Naples Strolling Guide",
        place: "Fifth Ave South, Naples, FL",
        blurb: "Ten stops through Old Naples: coffee, tea, books and a diner on the bay.",
        href: "https://naples-pass.vercel.app",
        badge: "Live",
      },
      {
        name: "Cedarburg Hopper",
        place: "Washington Ave, Cedarburg, WI",
        blurb: "Ten stops down a historic main street, ending across the covered bridge.",
        href: "https://cedarburg-hopper.vercel.app",
        badge: "Live",
      },
      {
        name: "Bay View B-Side",
        place: "KK Ave, Milwaukee, WI",
        blurb: "Sixteen stops in three zones, plus a five-shop Deep Cuts walk.",
        href: "https://bayview-hopper.vercel.app",
        badge: "New",
      },
      {
        name: "Asbury Park Postmarks",
        place: "Asbury Park, NJ",
        blurb: "Collect a postcard at each of 16 stops, from Bangs Avenue to the Boardwalk.",
        href: "https://asbury-park-postcards.vercel.app",
        badge: "Live",
      },
      {
        name: "Mount Airy Walkbook",
        place: "N Main St, Mount Airy, NC",
        blurb: "Twelve stops on Mayberry's main street, with a hidden collection to find.",
        href: "https://mt-airy-walkbook.vercel.app",
        badge: "Live",
      },
      {
        name: "Golden Walkbook",
        place: "Washington Ave, Golden, CO",
        blurb: "The front porch of the Rockies, in ten stops.",
        href: "https://golden-walkbook.vercel.app",
        badge: "Live",
      },
      {
        name: "Boulder Walkbook",
        place: "Pearl Street, Boulder, CO",
        blurb: "A ten-stop coffee passport along Pearl Street.",
        href: "https://boulder-walkbook.vercel.app",
        badge: "Live",
      },
      {
        name: "Santa Fe Walkbook",
        place: "Canyon Road, Santa Fe, NM",
        blurb: "A ten-stop art passport on Canyon Road's gallery mile.",
        href: "https://santafe-walkbook.vercel.app",
        badge: "Live",
      },
      {
        name: "Old Pasadena Walkbook",
        place: "Old Pasadena, Pasadena, CA",
        blurb: "Ten stops through the alleys, galleries and side streets of Pasadena's original downtown.",
        href: "https://old-pasadena-walkbook.vercel.app",
        badge: "New",
      },
      {
        name: "Downtown Westport Walkbook",
        place: "Main Street, Westport, CT",
        blurb: "Ten stops from the Saugatuck River to Main Street.",
        href: "https://westport-walkbook.vercel.app",
        badge: "New",
      },
      {
        name: "Little Rock Walkbook",
        place: "Downtown Little Rock, AR",
        blurb: "Ten stops from the Old State House to the river rock that named the city.",
        href: "https://little-rock-walkbook.vercel.app",
        badge: "New",
      },
    ],
  },
  {
    id: "road-trips",
    title: "Road trip and network maps",
    intro: "Many locations across many cities, on one map you can filter and plan from.",
    apps: [
      {
        name: "Billy Reid Road Trip",
        place: "16 stores in 10 states and DC",
        blurb: "Plan a trip across every store, with a map, filters and a trip list.",
        href: "https://roadtrip-billy-reid.vercel.app",
        badge: "Fan guide",
      },
      {
        name: "Switchyards Passport",
        place: "40 work clubs in 16 cities",
        blurb: "One card that tracks visits to every club, from Asheville to Savannah.",
        href: "https://switchyards-passport.vercel.app",
        badge: "Unofficial prototype",
      },
    ],
  },
  {
    id: "directories",
    title: "Town directories",
    intro: "A searchable, sortable guide to a downtown's shops, food and services.",
    apps: [
      {
        name: "Downtown Boone Guide",
        place: "King Street, Boone, NC",
        blurb: "Coffee, food, clothing and more, with search, filters and tap-to-call.",
        href: "https://boone-guide.vercel.app",
        badge: "Live",
      },
    ],
  },
];

export const mapAppCount = mapAppGroups.reduce((n, g) => n + g.apps.length, 0);
