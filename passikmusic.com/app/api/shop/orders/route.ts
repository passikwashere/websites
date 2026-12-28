import { NextResponse } from "next/server";
import { addOrder } from "@/lib/orders";
import { findProduct, MAX_LICENCES, shopOpen } from "@/lib/shop";

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  if (!shopOpen) return NextResponse.json({ error: "The shop is not open yet." }, { status: 404 });
  // Other websites cannot send this content type without permission.
  if (!req.headers.get("content-type")?.startsWith("application/json")) return NextResponse.json({ error: "Invalid request." }, { status: 415 });

  let body: Record<string, unknown>;
  try {
    body = Object(await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = clip(body.name, 120);
  const email = clip(body.email, 200);
  const items = Object.entries(Object(body.basket)).map(([slug, licences]) => ({ slug, licences: Number(licences) }));

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Enter your name, so it can go on the invoice.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Enter a full email address, like name@example.com.";
  if (body.terms !== true) errors.terms = "Accept the terms to place the order.";
  if (!items.length || items.some((i) => !findProduct(i.slug) || !Number.isInteger(i.licences) || i.licences < 1 || i.licences > MAX_LICENCES))
    errors.basket = `Your basket cannot be ordered like this. Choose between 1 and ${MAX_LICENCES} licences.`;
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  try {
    const { key } = await addOrder({ name, email }, items);
    return NextResponse.json({ key }, { status: 201 });
  } catch (error) {
    console.error("[shop] order could not be saved", error);
    return NextResponse.json({ error: "The order could not be saved." }, { status: 500 });
  }
}
