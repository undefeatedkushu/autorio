import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function ShopByCategory() {
  return (
    <section className="section bg-[#0a0a0a]">

      <div className="container-main">

        <div className="mb-10">

          <p className="mb-4 text-[10px] font-semibold tracking-[0.18em] text-[#737373] uppercase">
            Explore
          </p>

          <h2 className="heading-md">
            Shop Your Ride
          </h2>

        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

          {/* BIKE FIRST */}

          <a
            href="/shop/bikes"
            className="group relative min-h-[500px] overflow-hidden"
          >

            <Image
              src="/images/bike-category.jpg"
              alt="Bike accessories"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/35" />

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/50 to-transparent p-8 md:p-10">

              <p className="mb-2 text-[10px] font-semibold tracking-[0.15em] text-white/60 uppercase">
                Motorcycles
              </p>

              <div className="flex items-end justify-between">

                <h3 className="text-3xl font-bold tracking-[-0.04em] uppercase md:text-4xl">
                  Shop Bikes
                </h3>

                <div className="flex h-11 w-11 items-center justify-center border border-white/40 transition-all group-hover:bg-white group-hover:text-black">

                  <ArrowUpRight
                    size={19}
                    strokeWidth={1.4}
                  />

                </div>

              </div>

            </div>

          </a>

          {/* CAR SECOND */}

          <a
            href="/shop/cars"
            className="group relative min-h-[500px] overflow-hidden"
          >

            <Image
              src="/images/car-category.jpg"
              alt="Car performance accessories"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/35" />

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/50 to-transparent p-8 md:p-10">

              <p className="mb-2 text-[10px] font-semibold tracking-[0.15em] text-white/60 uppercase">
                Performance
              </p>

              <div className="flex items-end justify-between">

                <div>

                  <h3 className="text-3xl font-bold tracking-[-0.04em] uppercase md:text-4xl">
                    Shop Cars
                  </h3>

                  <p className="mt-2 text-sm text-white/60">
                    Exhaust systems
                  </p>

                </div>

                <div className="flex h-11 w-11 items-center justify-center border border-white/40 transition-all group-hover:bg-white group-hover:text-black">

                  <ArrowUpRight
                    size={19}
                    strokeWidth={1.4}
                  />

                </div>

              </div>

            </div>

          </a>

        </div>

      </div>

    </section>
  );
}