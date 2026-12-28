"use client";

import { useSyncExternalStore } from "react";
import { findProduct, MAX_LICENCES } from "./shop";

const KEY = "passik-basket";
const CHANGED = "passik-basket-changed";
type Basket = Record<string, number>;

// Without local storage (some private windows) the basket lasts until the page is reloaded.
let memory = "{}";
const read = () => {
  try {
    return localStorage.getItem(KEY) ?? "{}";
  } catch {
    return memory;
  }
};

function parse(text: string | null): Basket {
  if (text === null) return {};
  try {
    const known = Object.entries(JSON.parse(text)).filter(([slug, n]) => findProduct(slug) && Number.isInteger(n) && (n as number) > 0);
    return Object.fromEntries(known.map(([slug, n]) => [slug, Math.min(MAX_LICENCES, n as number)]));
  } catch {
    return {};
  }
}

function write(basket: Basket) {
  memory = JSON.stringify(basket);
  try {
    localStorage.setItem(KEY, memory);
  } catch {
    // kept in memory
  }
  window.dispatchEvent(new Event(CHANGED));
}

export function setLicences(slug: string, licences: number) {
  const basket = parse(read());
  if (licences > 0) basket[slug] = Math.min(MAX_LICENCES, licences);
  else delete basket[slug];
  write(basket);
}
export const addToBasket = (slug: string) => setLicences(slug, Math.max(1, parse(read())[slug] ?? 0));
export const emptyBasket = () => write({});

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGED, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGED, onChange);
  };
}

/** `ready` is false while the server version is shown, which cannot know the basket. */
export function useBasket() {
  const text = useSyncExternalStore<string | null>(subscribe, read, () => null);
  const basket = parse(text);
  return { ready: text !== null, basket, count: Object.values(basket).reduce((a, b) => a + b, 0) };
}
