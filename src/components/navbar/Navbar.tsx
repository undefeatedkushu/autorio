"use client";

import { useState } from "react";
import {
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

const bikeCategories = [
  {
    title: "Accessories",
    items: [
      "Phone Mounts",
      "LED Lights",
      "Mirrors",
      "Levers",
      "Bike Covers",
      "USB Chargers",
    ],
  },
  {
    title: "Riding Gear",
    items: [
      "Helmets",
      "Gloves",
      "Jackets",
      "Boots",
    ],
  },
  {
    title: "Touring",
    items: [
      "Tank Bags",
      "Saddlebags",
      "Luggage",
      "Mounts",
    ],
  },
];

const carCategories = [
  {
    title: "Performance",
    items: ["Exhaust"],
  },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const [megaMenu, setMegaMenu] = useState<
    "bikes" | "cars" | null
  >(null);

  const activeCategories =
    megaMenu === "bikes"
      ? bikeCategories
      : carCategories;

  return (
    <>
      {/* Announcement Bar */}

      <div className="bg-white px-4 py-2 text-center text-[11px] font-semibold tracking-[0.12em] text-black uppercase">
        Premium accessories for cars & motorcycles
      </div>

      {/* Navbar */}

      <header className="sticky top-0 z-50 border-b border-[#262626] bg-[#0a0a0a]/95 backdrop-blur-md">

        <div className="container-main">

          <div className="flex h-[76px] items-center justify-between">

            {/* Mobile Button */}

            <button
              onClick={() =>
                setMobileMenuOpen(
                  !mobileMenuOpen
                )
              }
              className="mr-4 flex items-center justify-center md:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X
                  size={22}
                  strokeWidth={1.5}
                />
              ) : (
                <Menu
                  size={22}
                  strokeWidth={1.5}
                />
              )}
            </button>

            {/* Logo */}

            <a
              href="/"
              className="shrink-0 text-xl font-black tracking-[-0.04em] uppercase"
            >
              AUTO
              <span className="text-[#a3a3a3]">
                RIO
              </span>
            </a>

            {/* Desktop Navigation */}

            <nav className="hidden items-center gap-7 md:flex">

              {/* BIKES FIRST */}

              <button
                onClick={() =>
                  setMegaMenu(
                    megaMenu === "bikes"
                      ? null
                      : "bikes"
                  )
                }
                className="flex items-center gap-1 text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors hover:text-[#a3a3a3]"
              >
                Shop Bikes

                <ChevronDown
                  size={13}
                  strokeWidth={1.5}
                  className={`transition-transform ${
                    megaMenu === "bikes"
                      ? "rotate-180"
                      : ""
                  }`}
                />
              </button>

              {/* CARS SECOND */}

              <button
                onClick={() =>
                  setMegaMenu(
                    megaMenu === "cars"
                      ? null
                      : "cars"
                  )
                }
                className="flex items-center gap-1 text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors hover:text-[#a3a3a3]"
              >
                Shop Cars

                <ChevronDown
                  size={13}
                  strokeWidth={1.5}
                  className={`transition-transform ${
                    megaMenu === "cars"
                      ? "rotate-180"
                      : ""
                  }`}
                />
              </button>

              <a
                href="/brands"
                className="text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors hover:text-[#a3a3a3]"
              >
                Brands
              </a>

              <a
                href="/shop/new"
                className="text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors hover:text-[#a3a3a3]"
              >
                New Arrivals
              </a>

              <a
                href="/sale"
                className="text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors hover:text-[#a3a3a3]"
              >
                Sale
              </a>

            </nav>

            {/* Right Side */}

            <div className="flex items-center gap-4">

              <button
                className="hidden sm:flex"
                aria-label="Search"
              >
                <Search
                  size={19}
                  strokeWidth={1.5}
                />
              </button>

              <a
                href="/account"
                className="hidden sm:flex"
                aria-label="Account"
              >
                <UserRound
                  size={19}
                  strokeWidth={1.5}
                />
              </a>

              <a
                href="/wishlist"
                className="hidden sm:flex"
                aria-label="Wishlist"
              >
                <Heart
                  size={19}
                  strokeWidth={1.5}
                />
              </a>

              <a
                href="/cart"
                className="relative"
                aria-label="Cart"
              >
                <ShoppingBag
                  size={20}
                  strokeWidth={1.5}
                />

                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[9px] font-bold text-black">
                  0
                </span>
              </a>

            </div>

          </div>

        </div>

        {/* Desktop Mega Menu */}

        {megaMenu && (
          <div className="hidden border-t border-[#262626] bg-[#0d0d0d] md:block">

            <div className="container-main py-10">

              <div className="mb-8 flex items-end justify-between">

                <div>

                  <p className="mb-2 text-[10px] font-semibold tracking-[0.15em] text-[#737373] uppercase">
                    Explore
                  </p>

                  <h2 className="text-2xl font-bold tracking-[-0.03em] uppercase">
                    {megaMenu === "bikes"
                      ? "Bike Accessories"
                      : "Car Performance"}
                  </h2>

                </div>

                <a
                  href={
                    megaMenu === "bikes"
                      ? "/shop/bikes"
                      : "/shop/cars"
                  }
                  className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.1em] uppercase"
                >
                  View All

                  <ArrowRight
                    size={14}
                    strokeWidth={1.5}
                  />
                </a>

              </div>

              <div
                className={
                  megaMenu === "cars"
                    ? "grid max-w-sm grid-cols-1"
                    : "grid grid-cols-3 gap-12"
                }
              >

                {activeCategories.map(
                  (category) => (

                    <div key={category.title}>

                      <h3 className="mb-4 text-[11px] font-bold tracking-[0.12em] uppercase">
                        {category.title}
                      </h3>

                      <ul className="space-y-3">

                        {category.items.map(
                          (item) => (

                            <li key={item}>

                              <a
                                href={
                                  megaMenu === "cars"
                                    ? "/shop/cars/exhaust"
                                    : "#"
                                }
                                className="text-sm text-[#8f8f8f] transition-colors hover:text-white"
                              >
                                {item}
                              </a>

                            </li>

                          )
                        )}

                      </ul>

                    </div>

                  )
                )}

              </div>

            </div>

          </div>
        )}

      </header>

      {/* Mobile Menu */}

      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[108px] z-40 overflow-y-auto bg-[#0a0a0a] md:hidden">

          <div className="container-main py-8">

            {/* BIKES */}

            <details className="border-b border-[#262626]">

              <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-sm font-semibold tracking-[0.08em] uppercase">
                Shop Bikes

                <ChevronDown
                  size={18}
                  strokeWidth={1.5}
                />
              </summary>

              <div className="pb-6">

                {bikeCategories.map(
                  (category) => (

                    <div
                      key={category.title}
                      className="mb-6"
                    >

                      <h3 className="mb-3 text-[10px] font-bold tracking-[0.12em] uppercase">
                        {category.title}
                      </h3>

                      <div className="grid grid-cols-2 gap-3">

                        {category.items.map(
                          (item) => (

                            <a
                              key={item}
                              href="#"
                              className="text-sm text-[#8f8f8f]"
                            >
                              {item}
                            </a>

                          )
                        )}

                      </div>

                    </div>

                  )
                )}

              </div>

            </details>

            {/* CARS */}

            <details className="border-b border-[#262626]">

              <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-sm font-semibold tracking-[0.08em] uppercase">
                Shop Cars

                <ChevronDown
                  size={18}
                  strokeWidth={1.5}
                />
              </summary>

              <div className="pb-6">

                <p className="mb-3 text-[10px] font-bold tracking-[0.12em] uppercase">
                  Performance
                </p>

                <a
                  href="/shop/cars/exhaust"
                  className="text-sm text-[#8f8f8f]"
                >
                  Exhaust
                </a>

              </div>

            </details>

            <a
              href="/brands"
              className="block border-b border-[#262626] py-5 text-sm font-semibold tracking-[0.08em] uppercase"
            >
              Brands
            </a>

            <a
              href="/shop/new"
              className="block border-b border-[#262626] py-5 text-sm font-semibold tracking-[0.08em] uppercase"
            >
              New Arrivals
            </a>

            <a
              href="/sale"
              className="block border-b border-[#262626] py-5 text-sm font-semibold tracking-[0.08em] uppercase"
            >
              Sale
            </a>

            <div className="mt-8 grid grid-cols-2 gap-3">

              <button className="flex items-center justify-center gap-2 border border-[#262626] py-4 text-xs uppercase">
                <Search size={16} />
                Search
              </button>

              <a
                href="/account"
                className="flex items-center justify-center gap-2 border border-[#262626] py-4 text-xs uppercase"
              >
                <UserRound size={16} />
                Account
              </a>

              <a
                href="/wishlist"
                className="flex items-center justify-center gap-2 border border-[#262626] py-4 text-xs uppercase"
              >
                <Heart size={16} />
                Wishlist
              </a>

              <a
                href="/cart"
                className="flex items-center justify-center gap-2 border border-[#262626] py-4 text-xs uppercase"
              >
                <ShoppingBag size={16} />
                Cart
              </a>

            </div>

          </div>

        </div>
      )}
    </>
  );
}