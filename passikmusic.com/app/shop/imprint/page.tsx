import type { Metadata } from "next";

export const metadata: Metadata = { title: "Imprint | PASSIK" };

export default function Imprint() {
  return (
    <section className="sheet legal">
      <h1>Who runs this shop</h1>
      <p className="test-note">Draft. The marked places are still open, and a professional should check the text before the first sale.</p>
      <div><h2>Responsible for this shop</h2><p><mark>[name of the owner]</mark></p><p><mark>[street, postcode, town, country]</mark></p></div>
      <div><h2>Contact</h2><p><mark>[contact email]</mark></p></div>
      <div><h2>Company details</h2><p><mark>[company register number, if registered]</mark></p><p><mark>[VAT number, if registered]</mark></p></div>
      <div><h2>Credits</h2><p>Subchain is built with the JUCE framework. The typefaces Archivo by Omnibus-Type and Unbounded are used under the <a href="https://openfontlicense.org">SIL Open Font License</a>. The pictures show the plugin itself.</p></div>
    </section>
  );
}
