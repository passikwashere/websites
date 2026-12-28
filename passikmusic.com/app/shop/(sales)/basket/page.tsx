import type { Metadata } from "next";
import Basket from "./Basket";

export const metadata: Metadata = { title: "Basket | PASSIK" };

export default function BasketPage() {
  return (
    <section className="sheet">
      <h1>Basket</h1>
      <Basket />
    </section>
  );
}
