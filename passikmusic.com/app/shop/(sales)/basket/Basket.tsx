"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { emptyBasket, setLicences, useBasket } from "@/lib/basket";
import { MAX_LICENCES, money, products, sum } from "@/lib/shop";

const checks: Record<string, (form: HTMLFormElement) => string> = {
  name: (f) => (value(f, "name").length >= 2 ? "" : "Enter your name, so it can go on the invoice."),
  email: (f) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value(f, "email")) ? "" : "Enter a full email address, like name@example.com."),
  terms: (f) => (new FormData(f).has("terms") ? "" : "Accept the terms to place the order."),
};
const value = (f: HTMLFormElement, field: string) => String(new FormData(f).get(field) ?? "").trim();

export default function Basket() {
  const router = useRouter();
  const { ready, basket } = useBasket();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failed, setFailed] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const lines = products.filter((p) => basket[p.slug]).map((p) => ({ ...p, licences: basket[p.slug] }));

  if (!ready || status === "sent") return <p role="status">{ready ? "Opening your order" : "Loading your basket"}</p>;
  if (!lines.length)
    return (
      <>
        <p className="lead">There is nothing in your basket yet.</p>
        <p><Link className="buy" href="/shop">See the plugins</Link></p>
      </>
    );

  const recheck = (e: React.FormEvent<HTMLFormElement>) => {
    const field = (e.target as HTMLInputElement).name;
    if (errors[field]) setErrors({ ...errors, [field]: checks[field](e.currentTarget) });
  };

  async function order(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status !== "idle") return;
    const form = e.currentTarget;
    const show = (found: Record<string, string>) => {
      setErrors(found);
      form.querySelector<HTMLElement>(Object.keys(checks).filter((f) => found[f]).map((f) => `[name=${f}]`).join() || "button")?.focus();
    };
    setFailed("");
    const wrong = Object.entries(checks).map(([field, check]) => [field, check(form)]).filter(([, message]) => message);
    if (wrong.length) return show(Object.fromEntries(wrong));

    setStatus("sending");
    try {
      const response = await fetch("/api/shop/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: value(form, "name"), email: value(form, "email"), terms: true, basket }),
      });
      const data = await response.json();
      if (response.ok) {
        setStatus("sent");
        emptyBasket();
        return router.push(`/shop/order/${data.key}`);
      }
      if (response.status !== 422) throw new Error(data.error);
      show(data.errors);
      setFailed(data.errors.basket ?? "");
    } catch (error) {
      console.error(error);
      setFailed("The order did not reach the shop and nothing was saved. Try it again in a moment.");
    }
    setStatus("idle");
  }

  const field = (name: string) => ({ name, id: name, "aria-describedby": `${name}-error`, "aria-invalid": errors[name] ? true : undefined });
  const message = (name: string) => <p className="field-error" id={`${name}-error`}>{errors[name]}</p>;

  return (
    <div className="basket">
      <div>
        <h2>Your order</h2>
        <ul className="items">
          {lines.map((l) => (
            <li key={l.slug} className="item">
              <Image {...l.image} alt="" sizes="240px" />
              <div>
                <h3><Link href={`/shop/${l.slug}`}>{l.name} {l.version}</Link></h3>
                <p>{money(l.price)} for each licence</p>
                <div className="amounts" role="group" aria-label={`Licences of ${l.name}`}>
                  <button type="button" className="step-key" aria-label="One licence less" disabled={l.licences <= 1} onClick={() => setLicences(l.slug, l.licences - 1)}>-</button>
                  <output>{l.licences}</output>
                  <button type="button" className="step-key" aria-label="One licence more" disabled={l.licences >= MAX_LICENCES} onClick={() => setLicences(l.slug, l.licences + 1)}>+</button>
                  <button type="button" className="plain" onClick={() => setLicences(l.slug, 0)}>Remove</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="total"><span>Total</span><span>{money(sum(lines))}</span></p>
      </div>
      <form noValidate onSubmit={order} onInput={recheck} aria-labelledby="details">
        <h2 id="details">Your details</h2>
        <p className="test-note">Test shop. No payment provider is connected, so nothing is charged and the order is only saved on this computer.</p>
        <label htmlFor="name">Name</label>
        <input {...field("name")} autoComplete="name" maxLength={120} required />
        {message("name")}
        <label htmlFor="email">Email</label>
        <input {...field("email")} type="email" autoComplete="email" maxLength={200} required />
        {message("email")}
        <div className="check">
          <input {...field("terms")} type="checkbox" required />
          <label htmlFor="terms">I accept the <Link href="/shop/terms">terms</Link> and have read the <Link href="/shop/privacy">privacy notes</Link>.</label>
        </div>
        {message("terms")}
        {failed && <p className="field-error" role="alert">{failed}</p>}
        <button type="submit" className="buy ink" disabled={status === "sending"}>{status === "sending" ? "Placing the order" : "Place test order"}</button>
      </form>
    </div>
  );
}
