import { readFile } from "node:fs/promises";
import { NextResponse } from "next/server";
import { findDownload, findOrder } from "@/lib/orders";
import { shopOpen } from "@/lib/shop";

export async function GET(_: Request, { params }: { params: Promise<{ key: string; slug: string }> }) {
  const { key, slug } = await params;
  const order = shopOpen ? await findOrder(key) : undefined;
  const download = order?.lines.some((l) => l.slug === slug) ? await findDownload(slug) : undefined;
  if (!download) return NextResponse.json({ error: "There is no download behind this link." }, { status: 404 });
  return new NextResponse(new Uint8Array(await readFile(download.path)), {
    headers: {
      "content-type": "application/zip",
      "content-disposition": `attachment; filename="${download.name}"`,
      "cache-control": "no-store",
    },
  });
}
