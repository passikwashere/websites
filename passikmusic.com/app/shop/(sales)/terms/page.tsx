import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms | PASSIK" };

export default function Terms() {
  return (
    <section className="sheet legal">
      <h1>Terms of the shop</h1>
      <p className="test-note">Draft. The marked places are still open, and a professional should check the text before the first sale.</p>
      <div><h2>Who sells</h2><p>The plugins are sold by <mark>[name of the owner]</mark>, <mark>[street, postcode, town, country]</mark>. Contact: <mark>[contact email]</mark>.</p></div>
      <div><h2>What you get</h2><p>A licence to use the plugin you ordered, as a download. System and formats are listed on its page. The price is the one shown in the basket when you order.</p><p><mark>[number of computers per licence]</mark>, <mark>[whether updates are included, and for how long]</mark></p></div>
      <div><h2>What you may do</h2><p>Use the plugin in your own music and in work for others, including releases you earn money with. You may not pass on or resell the installer.</p></div>
      <div><h2>Payment and delivery</h2><p>Payment: <mark>[payment provider and methods]</mark>. The download is available on the order page right after the order.</p><p>At the moment the shop runs in test mode. Orders are not binding and nothing is charged.</p></div>
      <div><h2>Returns</h2><p><mark>[refund rule and right of withdrawal for downloads]</mark></p></div>
      <div><h2>Limits</h2><p>Save your project before you try a new plugin. Liability: <mark>[liability clause under the applicable law]</mark>.</p><p>Applicable law and place of jurisdiction: <mark>[country, court]</mark>.</p></div>
    </section>
  );
}
