import { notFound } from "next/navigation";
import { shopOpen } from "@/lib/shop";

/** Everything needed to buy. It answers 404 until the shop sells. */
export default function SalesLayout({ children }: { children: React.ReactNode }) {
  if (!shopOpen) notFound();
  return children;
}
