/** The Brew Loyalty cards shown on /loyalty and /products. */
export type Program = {
  shop: string;
  card: string;
  where: string;
  reward: string;
  blurb: string;
  badge: "Template" | "Live" | "Pilot preview" | "Demo";
  image: string;
  /** Panel color behind the card picture, taken from the shop's own branding. */
  panel: string;
  href: string;
  cta: string;
  extra?: { label: string; href: string };
};

export const programs: Program[] = [
  {
    shop: "Odd's Cafe",
    card: "Odds Perk Pass",
    where: "West Asheville",
    reward: "Buy 9 coffee or tea drinks, get the 10th free",
    blurb:
      "Our first shop. Customers sign up at the counter and baristas add stamps from a shared phone.",
    badge: "Live",
    image: "/loyalty/odds.jpg",
    panel: "#8a2420",
    href: "https://brew-loyalty-mvp.vercel.app",
    cta: "See the sign-up page",
  },
  {
    shop: "The Hop",
    card: "Ice Cream Club",
    where: "Asheville",
    reward: "Free scoop after your 7th visit",
    blurb:
      "Not just coffee. A redrawn copy of The Hop's paper club card, with a staff screen to punch and redeem.",
    badge: "Demo",
    image: "/loyalty/the-hop.jpg",
    panel: "#7fbfa4",
    href: "https://brew-loyalty-mvp-git-the-hop-demo-john-keans-projects.vercel.app/the-hop",
    cta: "Try the demo",
    extra: {
      label: "Staff screen",
      href: "https://brew-loyalty-mvp-git-the-hop-demo-john-keans-projects.vercel.app/the-hop/staff",
    },
  },
  {
    shop: "Flora & Forage",
    card: "Coffee/Tea Punch Card",
    where: "Haywood Road, West Asheville",
    reward: "Buy 9, get the 10th free",
    blurb:
      "A digital copy of Flora's paper card. The paper card keeps working alongside it.",
    badge: "Pilot preview",
    image: "/loyalty/flora.jpg",
    panel: "#2b2a28",
    href: "https://brew-loyalty-mvp-git-forage-tenant-john-keans-projects.vercel.app/flora-forage",
    cta: "See the card",
  },
  {
    shop: "Your shop here",
    card: "White-label card",
    where: "Any independent shop",
    reward: "Buy 9, get the 10th free",
    blurb:
      "The starting point for every shop. We swap in your logo, colors, wording and reward so it looks like your paper card.",
    badge: "Template",
    image: "/loyalty/generic.jpg",
    panel: "#bf5a38",
    href: "https://brew-loyalty-demo.vercel.app",
    cta: "Try the template",
  },
];

