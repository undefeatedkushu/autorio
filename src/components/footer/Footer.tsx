import {
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#262626] bg-[#080808]">

      <div className="container-main">

        {/* Main Footer */}

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">

          {/* Brand */}

          <div className="lg:col-span-2">

            <a
              href="/"
              className="text-2xl font-black tracking-[-0.04em] uppercase"
            >
              AUTO
              <span className="text-[#737373]">
                RIO
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-6 text-[#737373]">
              Premium accessories for motorcycles
              and performance-focused cars.
            </p>

            <div className="mt-7 flex gap-3">

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center border border-[#262626] transition-colors hover:border-white"
              >
                <FaInstagram size={17} />
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center border border-[#262626] transition-colors hover:border-white"
              >
                <FaYoutube size={17} />
              </a>

              <a
                href="#"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center border border-[#262626] transition-colors hover:border-white"
              >
                <FaWhatsapp size={17} />
              </a>

            </div>

          </div>

          {/* Shop */}

          <div>

            <h3 className="text-[10px] font-bold tracking-[0.15em] uppercase">
              Shop
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-[#737373]">

              <li>
                <a
                  href="/shop/bikes"
                  className="hover:text-white"
                >
                  Bike Accessories
                </a>
              </li>

              <li>
                <a
                  href="/shop/cars"
                  className="hover:text-white"
                >
                  Car Performance
                </a>
              </li>

              <li>
                <a
                  href="/shop/cars/exhaust"
                  className="hover:text-white"
                >
                  Exhaust
                </a>
              </li>

              <li>
                <a
                  href="/brands"
                  className="hover:text-white"
                >
                  Brands
                </a>
              </li>

            </ul>

          </div>

          {/* Customer */}

          <div>

            <h3 className="text-[10px] font-bold tracking-[0.15em] uppercase">
              Customer Care
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-[#737373]">

              <li>
                <a href="/contact">
                  Contact Us
                </a>
              </li>

              <li>
                <a href="/track-order">
                  Track Order
                </a>
              </li>

              <li>
                <a href="/shipping">
                  Shipping
                </a>
              </li>

              <li>
                <a href="/returns">
                  Returns
                </a>
              </li>

              <li>
                <a href="/faq">
                  FAQ
                </a>
              </li>

            </ul>

          </div>

          {/* Legal */}

          <div>

            <h3 className="text-[10px] font-bold tracking-[0.15em] uppercase">
              Information
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-[#737373]">

              <li>
                <a href="/about">
                  About
                </a>
              </li>

              <li>
                <a href="/privacy">
                  Privacy Policy
                </a>
              </li>

              <li>
                <a href="/terms">
                  Terms & Conditions
                </a>
              </li>

              <li>
                <a href="/refund-policy">
                  Refund Policy
                </a>
              </li>

            </ul>

          </div>

        </div>

        {/* Bottom */}

        <div className="flex flex-col gap-4 border-t border-[#262626] py-6 text-[10px] tracking-[0.08em] text-[#525252] uppercase sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {year} AUTORIO. All rights reserved.
          </p>

          <a
            href="/contact"
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            Need help?

            <ArrowRight
              size={12}
              strokeWidth={1.4}
            />
          </a>

        </div>

      </div>

    </footer>
  );
}