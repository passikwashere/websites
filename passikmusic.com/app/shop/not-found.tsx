import Link from "next/link";
import { shopOpen } from "@/lib/shop";

export default function NotFound() {
  return (
    <section className="sheet">
      <h1>Nothing here</h1>
      <p className="lead">There is no page at this address.</p>
      {shopOpen && <p>For a download, open the page of your order again. Check that you copied the whole address.</p>}
      <p><Link className="buy" href="/shop">Go to the shop</Link></p>
    </section>
  );
}
