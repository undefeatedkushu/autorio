import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import ProductGrid from "@/components/products/ProductGrid";

import { prisma } from "@/lib/prisma";

export default async function BikesPage() {
  const products = await prisma.product.findMany({
    where: {
      category: "BIKE",
      isActive: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const bikeProducts = products.map((product) => ({
    id: product.id,
    name: product.name,
    slug: product.slug,
    brand: product.brand,
    category: product.category.toLowerCase() as "bike" | "car",
    subcategory: product.subcategory,
    price: Number(product.price),
    compareAtPrice: product.compareAtPrice
      ? Number(product.compareAtPrice)
      : undefined,
    rating: Number(product.rating),
    reviewCount: product.reviewCount,
    image: product.image,
    hoverImage: product.hoverImage ?? undefined,
    badge: product.badge ?? undefined,
    inStock: product.inStock,
    featured: product.featured,
  }));

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <section className="section">
        <div className="container-main">

          <div className="mb-10">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.18em] text-[#737373] uppercase">
              Motorcycles
            </p>

            <h1 className="heading-lg">
              Shop Bikes
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-6 text-[#737373]">
              Explore our motorcycle accessories and performance products.
            </p>
          </div>

          <ProductGrid products={bikeProducts} />

        </div>
      </section>

      <Footer />
    </main>
  );
}