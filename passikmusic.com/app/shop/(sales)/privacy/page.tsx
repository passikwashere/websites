import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy | PASSIK" };

export default function Privacy() {
  return (
    <section className="sheet legal">
      <h1>What this shop stores</h1>
      <p className="test-note">Draft. The marked places are still open, and a professional should check the text before the first sale.</p>
      <div><h2>What the shop saves</h2><p>When you order: your name, your email address, the products, the price, the time and a random download link. In the present test shop this goes into one file on the computer that runs the shop and nowhere else.</p></div>
      <div><h2>What stays in your browser</h2><p>The products in your basket, in the local storage of your browser. It disappears when you empty the basket or place the order.</p></div>
      <div><h2>What the shop does not do</h2><p>The shop pages set no cookies, count no visitors and load nothing from other servers. The rest of this website shows preview pictures and videos from YouTube.</p></div>
      <div><h2>Who is responsible</h2><p><mark>[name of the owner]</mark>, <mark>[street, postcode, town, country]</mark>. Write to <mark>[contact email]</mark> to see, correct or delete what is saved about you.</p><p>Hosting: <mark>[hosting provider and country]</mark>. Payment: <mark>[payment provider and its privacy policy]</mark>. How long orders are kept: <mark>[retention period]</mark>.</p></div>
      <div><h2>The plugins</h2><p>Subchain sends nothing over the internet. It stores your presets on your Mac and its settings in your project.</p></div>
    </section>
  );
}
