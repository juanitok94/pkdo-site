/** The Brew Loyalty cards shown on /loyalty and /products. */
export type Program = {
  shop: string;
  card: string;
  where: string;
  reward: string;
  blurb: string;
  badge: "Template" | "Live" | "Pilot preview" | "Demo" | "Concept";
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
    shop: "Local ice cream parlor",
    card: "Scoop Club",
    where: "Concept for scoop shops",
    reward: "Buy 7 scoops, get the 8th free",
    blurb:
      "Not just coffee. Every scoop earns a punch, and the free one unlocks on the customer's phone.",
    badge: "Concept",
    image: "/loyalty/ice-cream.jpg",
    panel: "#b3466b",
    href: "https://brew-loyalty-demo.vercel.app",
    cta: "Try a sample card",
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
    shop: "Neighborhood nail salon",
    card: "Polish Pass",
    where: "Concept for salons and spas",
    reward: "Book 5 manicures, get the 6th free",
    blurb:
      "The same card works for appointments. Staff add a stamp at checkout, and regulars see their next free visit coming.",
    badge: "Concept",
    image: "/loyalty/nail-salon.jpg",
    panel: "#9c3f63",
    href: "https://brew-loyalty-demo.vercel.app",
    cta: "Try a sample card",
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

