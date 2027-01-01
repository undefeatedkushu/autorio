"use client";

import Image from "next/image";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useState } from "react";
import { Product } from "@/types/product";
import { addToGuestCart } from "@/lib/cart";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const [wishlist, setWishlist] = useState(false);
  const [imageHovered, setImageHovered] = useState(false);

  function handleAddToCart(
    event: React.MouseEvent<HTMLButtonElement>
  ) {
    event.preventDefault();
    event.stopPropagation();

    addToGuestCart(product, 1);
  }

  const discount =
    product.compareAtPrice
      ? Math.round(
          ((product.compareAtPrice - product.price) /
            product.compareAtPrice) *
            100
        )
      : null;

  return (
    <article className="group">

      {/* =========================================
          IMAGE
      ========================================= */}

      <div
        className="product-card relative overflow-hidden bg-[#111111]"
        onMouseEnter={() => setImageHovered(true)}
        onMouseLeave={() => setImageHovered(false)}
      >

        <a
          href={`/product/${product.slug}`}
          className="block"
        >

          <div className="image-zoom relative aspect-square">

            <Image
              src={
                imageHovered && product.hoverImage
                  ? product.hoverImage
                  : product.image
              }
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover"
            />

          </div>

        </a>

        {/* Badge */}

        {product.badge && (

          <div className="absolute left-3 top-3">

            <span className="bg-white px-2.5 py-1.5 text-[9px] font-bold tracking-[0.1em] text-black uppercase">
              {product.badge}
            </span>

          </div>

        )}

        {/* Discount */}

        {discount && (

          <div className="absolute bottom-3 left-3">

            <span className="bg-black/80 px-2 py-1 text-[9px] font-semibold text-white backdrop-blur-sm">
              -{discount}%
            </span>

          </div>

        )}

        {/* Wishlist */}

        <button
          onClick={() => setWishlist(!wishlist)}
          aria-label="Add to wishlist"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-black/60 backdrop-blur-sm transition-colors hover:bg-white hover:text-black"
        >

          <Heart
            size={16}
            strokeWidth={1.4}
            fill={wishlist ? "currentColor" : "none"}
          />

        </button>

        {/* Quick Add */}

        <button
          type="button"
          onClick={handleAddToCart}
          className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center bg-white text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingBag
            size={16}
            strokeWidth={1.5}
          />
        </button>

      </div>

      {/* =========================================
          PRODUCT INFORMATION
      ========================================= */}

      <div className="pt-4">

        {/* Brand */}

        <p className="text-[9px] font-semibold tracking-[0.14em] text-[#737373] uppercase">
          {product.brand}
        </p>

        {/* Product name */}

        <a
          href={`/product/${product.slug}`}
          className="mt-1 block text-sm font-medium leading-snug text-white transition-colors hover:text-[#a3a3a3]"
        >
          {product.name}
        </a>

        {/* Rating */}

        <div className="mt-2 flex items-center gap-1.5">

          <div className="flex items-center gap-0.5">

            {[1, 2, 3, 4, 5].map(
              (star) => (

                <Star
                  key={star}
                  size={11}
                  strokeWidth={1.2}
                  fill={
                    star <= Math.round(product.rating)
                      ? "currentColor"
                      : "none"
                    }
                />

              )
            )}

          </div>

          <span className="text-[10px] text-[#737373]">
            ({product.reviewCount})
          </span>

        </div>

        {/* Price */}

        <div className="mt-3 flex items-center gap-2">

          <span className="text-sm font-semibold">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          {product.compareAtPrice && (

            <span className="text-xs text-[#737373] line-through">
              ₹
              {product.compareAtPrice.toLocaleString(
                "en-IN"
              )}
            </span>

          )}

        </div>

      </div>

    </article>
  );
}