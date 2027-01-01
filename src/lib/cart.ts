import type { Product } from "@/types/product";

export interface GuestCartItem {
  product: Product;
  quantity: number;
}

const CART_STORAGE_KEY = "autorior_guest_cart";

export function getGuestCart(): GuestCartItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);

    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed;
  } catch {
    return [];
  }
}

function saveGuestCart(items: GuestCartItem[]) {
  localStorage.setItem(
    CART_STORAGE_KEY,
    JSON.stringify(items)
  );

  window.dispatchEvent(new Event("guest-cart-updated"));
}

export function addToGuestCart(
  product: Product,
  quantity = 1
) {
  const cart = getGuestCart();

  const existingItem = cart.find(
    (item) => item.product.id === product.id
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      product,
      quantity,
    });
  }

  saveGuestCart(cart);
}

export function updateGuestCartQuantity(
  productId: string,
  quantity: number
) {
  const cart = getGuestCart();

  const item = cart.find(
    (cartItem) => cartItem.product.id === productId
  );

  if (!item) {
    return;
  }

  if (quantity <= 0) {
    removeFromGuestCart(productId);
    return;
  }

  item.quantity = quantity;

  saveGuestCart(cart);
}

export function removeFromGuestCart(
  productId: string
) {
  const cart = getGuestCart().filter(
    (item) => item.product.id !== productId
  );

  saveGuestCart(cart);
}

export function clearGuestCart() {
  localStorage.removeItem(CART_STORAGE_KEY);

  window.dispatchEvent(new Event("guest-cart-updated"));
}

export function getGuestCartCount() {
  return getGuestCart().reduce(
    (total, item) => total + item.quantity,
    0
  );
}