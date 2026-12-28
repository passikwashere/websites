import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { shopOpen } from "@/lib/shop";
import "./shop.css";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  if (!shopOpen) notFound();
  return (
    <div className="shop">
      <a href="#main" className="skip">Skip to content</a>
      <Navigation />
      <main id="main">{children}</main>
      <ul className="shop-legal">
        <li><Link href="/shop">All plugins</Link></li>
        <li><Link href="/shop/terms">Terms</Link></li>
        <li><Link href="/shop/privacy">Privacy</Link></li>
        <li><Link href="/shop/imprint">Imprint</Link></li>
      </ul>
      <Footer />
    </div>
  );
}
