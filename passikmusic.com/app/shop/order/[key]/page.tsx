import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findDownload, findOrder } from "@/lib/orders";
import { findProduct, licencesText, money } from "@/lib/shop";

export const metadata: Metadata = { title: "Your order | PASSIK", robots: { index: false }, referrer: "no-referrer" };

export default async function OrderPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const order = await findOrder(key);
  if (!order) notFound();
  const lines = await Promise.all(order.lines.map(async (l) => ({ ...l, available: !!(await findDownload(l.slug)), version: findProduct(l.slug)?.version })));

  return (
    <section className="sheet">
      <h1>Your test order is in</h1>
      <div className="basket">
        <div>
          <h2>Download</h2>
          {lines.map((l) =>
            l.available ? (
              <p key={l.slug}><a className="buy" href={`/api/shop/download/${key}/${l.slug}`} download>Download {l.name} {l.version}</a></p>
            ) : (
              <p key={l.slug}>The installer of {l.name} is not in its folder at the moment. Your order is saved, open this page again later.</p>
            )
          )}
          <p>Keep the address of this page. You can download again from here.</p>
          <p className="test-note">This was a test order. No payment provider is connected and nothing was charged.</p>
          <dl className="facts">
            <div><dt>Order</dt><dd>{order.number}</dd></div>
            <div><dt>Date</dt><dd>{new Date(order.created).toLocaleString("en-GB", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Zurich" })}</dd></div>
            <div><dt>Products</dt><dd>{lines.map((l) => <span key={l.slug} className="block">{l.name}, {licencesText(l.licences)}</span>)}</dd></div>
            <div><dt>Total</dt><dd>{money(order.total)}</dd></div>
          </dl>
        </div>
        <div>
          <h2>Install it</h2>
          <ol>
            <li>Close your DAW, open the zip and double-click the installer.</li>
            <li>macOS says it cannot check the file, because the installer is not notarised by Apple yet. Click Done.</li>
            <li>Open System Settings, Privacy &amp; Security. Scroll down and click Open Anyway next to the installer.</li>
            <li>Follow the installer and enter your Mac password.</li>
            <li>Start your DAW. In Ableton Live, rescan the plug-ins in the settings.</li>
          </ol>
          <p>You find it in your DAW under PASSIK.</p>
        </div>
      </div>
    </section>
  );
}
