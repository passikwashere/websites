"use client";

export default function ShopError({ reset }: { reset: () => void }) {
  return (
    <section className="sheet">
      <h1>The shop did not answer</h1>
      <p className="lead">Nothing was changed. If you placed an order, it is saved.</p>
      <p><button type="button" className="buy" onClick={reset}>Try again</button></p>
    </section>
  );
}
