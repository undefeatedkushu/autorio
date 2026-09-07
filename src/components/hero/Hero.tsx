import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-108px)] overflow-hidden">

      {/* =========================================
          HERO IMAGE
      ========================================= */}

      <div className="absolute inset-0">

        <Image
          src="/images/hero-car.jpg"
          alt="Premium modified sports car"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

      </div>

      {/* =========================================
          DARK OVERLAY
      ========================================= */}

      <div className="absolute inset-0 bg-black/45" />

      {/* LEFT GRADIENT
          Makes text easier to read
      */}

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/65 to-transparent" />

      {/* BOTTOM GRADIENT */}

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent" />

      {/* =========================================
          CONTENT
      ========================================= */}

      <div className="container-main relative flex min-h-[calc(100vh-108px)] items-center">

        <div className="max-w-4xl py-24">

          {/* Eyebrow */}

          <p className="mb-6 text-[11px] font-semibold tracking-[0.2em] text-white uppercase">
            Premium Automotive Accessories
          </p>

          {/* Main Heading */}

          <h1 className="heading-xl max-w-4xl">
            Upgrade
            <br />
            Your Drive.
          </h1>

          {/* Description */}

          <p className="mt-8 max-w-lg text-base leading-relaxed text-[#d4d4d4] md:text-lg">
            Premium accessories for cars and motorcycles.
            Designed to elevate the way you drive.
          </p>

          {/* Buttons */}

          <div className="mt-10 flex flex-wrap gap-3">

            <a
              href="/shop/cars"
              className="btn-primary group"
            >
              Shop Cars

              <ArrowRight
                size={15}
                strokeWidth={1.5}
                className="ml-3 transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="/shop/bikes"
              className="btn-secondary group"
            >
              Shop Bikes

              <ArrowRight
                size={15}
                strokeWidth={1.5}
                className="ml-3 transition-transform group-hover:translate-x-1"
              />
            </a>

          </div>

        </div>

      </div>

      {/* =========================================
          SCROLL INDICATOR
      ========================================= */}

      <div className="absolute bottom-8 right-8 hidden items-center gap-3 md:flex">

        <span className="text-[9px] font-semibold tracking-[0.2em] text-white/60 uppercase">
          Scroll to explore
        </span>

        <div className="h-px w-12 bg-white/40" />

      </div>

    </section>
  );
}