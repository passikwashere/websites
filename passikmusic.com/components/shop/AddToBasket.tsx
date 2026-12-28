"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { addToBasket, useBasket } from "@/lib/basket";
import { shopOpen } from "@/lib/shop";

interface Props {
  slug: string;
  name: string;
  /** In the product list the visitor stays on the page, so they can add more than one product. */
  stay?: boolean;
}

export default function AddToBasket({ slug, name, stay }: Props) {
  const router = useRouter();
  const { basket } = useBasket();
  const [added, setAdded] = useState(false);
  const open = useRef<HTMLAnchorElement>(null);
  const inBasket = stay && slug in basket;

  // The button is replaced by the link, so keyboard focus moves along with it.
  useEffect(() => {
    if (added && inBasket) open.current?.focus();
  }, [added, inBasket]);

  if (!shopOpen) return <p className="soon">Coming soon</p>;

  return (
    <>
      {inBasket ? (
        <Link ref={open} href="/shop/basket" className="buy">
          Open basket
        </Link>
      ) : (
        <button
          type="button"
          className="buy"
          aria-label={`Add ${name} to basket`}
          onClick={() => {
            addToBasket(slug);
            if (stay) setAdded(true);
            else router.push("/shop/basket");
          }}
        >
          Add to basket
        </button>
      )}
      {stay && (
        <span role="status" className="sr-only">
          {added && inBasket ? `${name} is in your basket.` : ""}
        </span>
      )}
    </>
  );
}
