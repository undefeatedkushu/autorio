"use client";

import { useState } from "react";

interface RemoveCartItemButtonProps {
  itemId: string;
}

export default function RemoveCartItemButton({
  itemId,
}: RemoveCartItemButtonProps) {
  const [loading, setLoading] = useState(false);

  async function removeItem() {
    if (loading) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/cart", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          itemId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to remove item"
        );
      }

      window.location.reload();
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={removeItem}
      disabled={loading}
      className="mt-4 text-[10px] font-semibold tracking-[0.12em] text-[#737373] uppercase transition-colors hover:text-white disabled:opacity-40"
    >
      {loading ? "Removing..." : "Remove"}
    </button>
  );
}