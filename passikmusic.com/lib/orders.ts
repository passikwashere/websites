import "server-only";
import { randomBytes } from "node:crypto";
import { mkdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { CURRENCY, findProduct, sum } from "./shop";

// Test orders: one file on this computer, ignored by git. The live shop needs a database and a payment provider.
const folder = join(/* turbopackIgnore: true */ process.cwd(), "data");
const file = join(folder, "orders.json");

export interface OrderLine {
  slug: string;
  name: string;
  price: number;
  licences: number;
}
export interface Order {
  number: string;
  key: string;
  test: true;
  created: string;
  name: string;
  email: string;
  lines: OrderLine[];
  total: number;
  currency: string;
}

async function readOrders(): Promise<Order[]> {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

// One write after the other, so two orders at once cannot overwrite each other.
let writing: Promise<unknown> = Promise.resolve();

export function addOrder(customer: { name: string; email: string }, items: { slug: string; licences: number }[]): Promise<Order> {
  const next = writing.then(async () => {
    const orders = await readOrders();
    const lines = items.map(({ slug, licences }) => {
      const { name, price } = findProduct(slug)!;
      return { slug, name, price, licences };
    });
    const order: Order = {
      number: `T-${1001 + orders.length}`,
      key: randomBytes(24).toString("hex"),
      test: true,
      created: new Date().toISOString(),
      ...customer,
      lines,
      total: sum(lines),
      currency: CURRENCY,
    };
    await mkdir(folder, { recursive: true });
    await writeFile(file + ".tmp", JSON.stringify([...orders, order], null, 2));
    await rename(file + ".tmp", file);
    return order;
  });
  writing = next.catch(() => {});
  return next;
}

export async function findOrder(key: string) {
  if (!/^[0-9a-f]{48}$/.test(key)) return undefined;
  return (await readOrders()).find((o) => o.key === key);
}

/** The installer of a product, or undefined when it is not in its folder. */
export async function findDownload(slug: string) {
  const product = findProduct(slug);
  const downloads = process.env.SHOP_DOWNLOADS;
  if (!product || !downloads) return undefined;
  const name = `${product.name} ${product.version}.zip`;
  const path = join(/* turbopackIgnore: true */ downloads, name);
  return stat(path).then(
    (info) => (info.isFile() ? { name, path } : undefined),
    () => undefined
  );
}
