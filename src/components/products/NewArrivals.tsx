import { ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import ProductGrid from "./ProductGrid";

export default function NewArrivals() {
  const newProducts = products.filter(
    (product) => product.badge === "NEW"
  );

  return (
    <section className="section bg-[#0a0a0a]">

      <div className="container-main">

        {/* HEADER */}

        <div className="mb-10 flex items-end justify-between">

          <div>

            <p className="mb-3 text-[10px] font-semibold tracking-[0.18em] text-[#737373] uppercase">
              Fresh from the garage
            </p>

            <h2 className="heading-md">
              New Arrivals
            </h2>

          </div>

          <a
            href="/shop/new-arrivals"
            className="hidden items-center gap-2 text-[10px] font-semibold tracking-[0.1em] uppercase transition-colors hover:text-[#a3a3a3] sm:flex"
          >
            View All

            <ArrowRight
              size={14}
              strokeWidth={1.4}
            />
          </a>

        </div>

        {/* PRODUCTS */}

        <ProductGrid products={newProducts} />

        {/* MOBILE VIEW ALL */}

        <div className="mt-8 sm:hidden">

          <a
            href="/shop/new-arrivals"
            className="btn-secondary w-full"
          >
            View All New Arrivals

            <ArrowRight
              size={14}
              strokeWidth={1.4}
              className="ml-3"
            />
          </a>

        </div>

      </div>

    </section>
  );
}