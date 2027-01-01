import Link from "next/link";

import CartItemControls from "@/components/cart/CartItemControls";
import RemoveCartItemButton from "@/components/cart/RemoveCartItemButton";

import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export default async function CartPage() {
  const session = await auth();

  if (!session?.user?.id) {
    return (
      <main className="min-h-screen bg-[#0a0a0a] text-white">
        <Navbar />

        <section className="section">
          <div className="container-main">
            <div className="mx-auto max-w-xl py-20 text-center">
              <p className="mb-3 text-[10px] font-semibold tracking-[0.18em] text-[#737373] uppercase">
                Your Cart
              </p>

              <h1 className="heading-lg">
                Please sign in
              </h1>

              <p className="mt-4 text-sm leading-6 text-[#737373]">
                Sign in to view and manage your cart.
              </p>

              <Link
                href="/login"
                className="btn-primary mt-8 inline-flex"
              >
                Sign In
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    );
  }

  const cart = await prisma.cart.findUnique({
    where: {
      userId: session.user.id,
    },
    include: {
      items: {
        include: {
          product: true,
        },
        orderBy: {
          id: "asc",
        },
      },
    },
  });

  const items = cart?.items ?? [];

  const subtotal = items.reduce(
    (total, item) =>
      total + Number(item.product.price) * item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <section className="section">
        <div className="container-main">

          <div className="mb-10">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.18em] text-[#737373] uppercase">
              Your Cart
            </p>

            <h1 className="heading-lg">
              Shopping Cart
            </h1>
          </div>

          {items.length === 0 ? (
            <div className="border border-[#262626] px-6 py-20 text-center">
              <h2 className="text-xl font-bold uppercase">
                Your cart is empty
              </h2>

              <p className="mt-3 text-sm text-[#737373]">
                Add something from the shop to get started.
              </p>

              <Link
                href="/shop/bikes"
                className="btn-primary mt-8 inline-flex"
              >
                Shop Bikes
              </Link>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1fr_360px]">

              {/* CART ITEMS */}

              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="border border-[#262626] p-5"
                  >
                    <div className="flex items-start justify-between gap-6">

                      <div>
                        <p className="text-[10px] font-semibold tracking-[0.12em] text-[#737373] uppercase">
                          {item.product.brand}
                        </p>

                        <h2 className="mt-2 text-lg font-semibold">
                          {item.product.name}
                        </h2>

                        <p className="mt-2 text-sm text-[#a3a3a3]">
                          ₹{Number(item.product.price).toLocaleString("en-IN")}
                        </p>
                        
                        <RemoveCartItemButton itemId={item.id} />
                      </div>
                        <div className="text-right">
                        <p className="mb-2 text-[10px] tracking-[0.12em] text-[#737373] uppercase">
                            Quantity
                        </p>

                        <CartItemControls
                            itemId={item.id}
                            quantity={item.quantity}
                            stock={item.product.stock}
                        />
                        </div>
                      
                    </div>
                  </div>
                ))}
              </div>

              {/* SUMMARY */}

              <aside className="h-fit border border-[#262626] p-6">

                <p className="text-[10px] font-semibold tracking-[0.15em] text-[#737373] uppercase">
                  Order Summary
                </p>

                <div className="mt-6 flex items-center justify-between border-b border-[#262626] pb-5">
                  <span className="text-sm text-[#a3a3a3]">
                    Subtotal
                  </span>

                  <span className="text-lg font-semibold">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <p className="mt-5 text-xs leading-5 text-[#737373]">
                  Shipping and taxes will be calculated during checkout.
                </p>

                <button
                  type="button"
                  disabled
                  className="btn-primary mt-6 w-full opacity-50"
                >
                  Checkout Coming Soon
                </button>

              </aside>

            </div>
          )}

        </div>
      </section>

      <Footer />
    </main>
  );
}