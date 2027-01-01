"use client";

import { useEffect, useState } from "react";

export default function CartCount() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    async function loadCartCount() {
      try {
        const response = await fetch("/api/cart");

        if (!response.ok) {
          setCount(0);
          return;
        }

        const cart = await response.json();

        const totalQuantity = cart.items.reduce(
          (
            total: number,
            item: { quantity: number }
          ) => total + item.quantity,
          0
        );

        setCount(totalQuantity);
      } catch {
        setCount(0);
      }
    }

    loadCartCount();
  }, []);

  return (
    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[9px] font-bold text-black">
      {count}
    </span>
  );
}