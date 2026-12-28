// Everything the shop sells. A new product needs an entry here and a page in app/shop/<slug>/.

export const CURRENCY = "CHF";
export const MAX_LICENCES = 10;

// Whether the shop sells. There is no payment provider yet, so the live site shows the products as "Coming soon"
// and hides basket, orders and legal pages. To look at a production build that sells: NEXT_PUBLIC_SHOP_PREVIEW=1 npm run build
export const shopOpen = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOP_PREVIEW === "1";

export interface Product {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  price: number;
  /** The download is "<name> <version>.zip" in the folder SHOP_DOWNLOADS. */
  version: string;
  formats: string;
  image: { src: string; width: number; height: number; alt: string };
}

export const products: Product[] = [
  {
    slug: "subchain",
    name: "Subchain",
    kind: "Multiband sidechain for kick and bass",
    summary:
      "Three bands, each with its own ducking curve. The sub clears the kick while the mids keep rolling, and what still collides turns red.",
    price: 9.99,
    version: "1.3.0",
    formats: "Audio Unit and VST3 for Mac",
    image: {
      src: "/shop/subchain/plugin-duck.png",
      width: 1960,
      height: 1480,
      alt: "The Duck page of Subchain: three bands on top, the ducking curve with kick, bass and their overlap below.",
    },
  },
];

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
export const money = (value: number) => `${CURRENCY} ${value.toFixed(2)}`;
/** Counted in cents, so 3 x 9.99 is 29.97. */
export const sum = (lines: { price: number; licences: number }[]) =>
  lines.reduce((total, l) => total + Math.round(l.price * 100) * l.licences, 0) / 100;
export const licencesText = (n: number) => `${n} ${n === 1 ? "licence" : "licences"}`;
