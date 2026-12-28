import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AddToBasket from "@/components/shop/AddToBasket";
import { money, products } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Shop | PASSIK",
  description: "Audio plugins by PASSIK, as downloads.",
};

export default function Shop() {
  return (
    <section className="shop-list">
      <h1>Shop</h1>
      <p className="lead">Audio plugins I build for my own music.</p>
      <ul>
        {products.map((p, i) => (
          <li key={p.slug} className="product">
            <Link href={`/shop/${p.slug}`} className="product-picture" tabIndex={-1} aria-hidden="true">
              <Image {...p.image} alt="" sizes="(min-width: 864px) 58vw, 100vw" priority={i === 0} />
            </Link>
            <div className="product-text">
              <h2><Link href={`/shop/${p.slug}`}>{p.name}</Link></h2>
              <p className="statement">{p.kind}</p>
              <p>{p.summary}</p>
              <p className="product-facts">
                <strong>{money(p.price)}</strong>
                <span>{p.formats}</span>
              </p>
              <div className="product-actions">
                <AddToBasket slug={p.slug} name={p.name} stay />
                <Link href={`/shop/${p.slug}`} className="more">See and hear it</Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
