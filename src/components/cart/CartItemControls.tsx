"use client";

import { useState } from "react";

interface CartItemControlsProps {
  itemId: string;
  quantity: number;
  stock: number;
}

export default function CartItemControls({
  itemId,
  quantity,
  stock,
}: CartItemControlsProps) {
  const [currentQuantity, setCurrentQuantity] =
    useState(quantity);

  const [loading, setLoading] = useState(false);

  async function updateQuantity(nextQuantity: number) {
    if (nextQuantity < 1 || nextQuantity > stock || loading) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/cart", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          itemId,
          quantity: nextQuantity,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to update cart");
      }

      setCurrentQuantity(nextQuantity);

      window.location.reload();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="inline-flex items-center border border-[#262626]">
      <button
        type="button"
        onClick={() => updateQuantity(currentQuantity - 1)}
        disabled={loading || currentQuantity <= 1}
        className="flex h-9 w-9 items-center justify-center text-lg transition-colors hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-30"
        aria-label="Decrease quantity"
      >
        −
      </button>

      <span className="flex h-9 min-w-10 items-center justify-center border-x border-[#262626] px-3 text-sm">
        {currentQuantity}
      </span>

      <button
        type="button"
        onClick={() => updateQuantity(currentQuantity + 1)}
        disabled={
          loading || currentQuantity >= stock
        }
        className="flex h-9 w-9 items-center justify-center text-lg transition-colors hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-30"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}