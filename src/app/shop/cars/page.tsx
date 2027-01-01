import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import ProductGrid from "@/components/products/ProductGrid";

import { prisma } from "@/lib/prisma";

export default async function CarsPage() {
  const products = await prisma.product.findMany({
    where: {
      category: "CAR",
      isActive: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const carProducts = products.map((product) => ({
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
              Performance
            </p>

            <h1 className="heading-lg">
              Shop Cars
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-6 text-[#737373]">
              Explore our performance exhaust systems for cars.
            </p>
          </div>

          {carProducts.length > 0 ? (
            <ProductGrid products={carProducts} />
          ) : (
            <div className="border border-white/10 px-6 py-16 text-center">
              <p className="text-sm text-[#737373]">
                Car exhaust products are coming soon.
              </p>
            </div>
          )}

        </div>
      </section>

      <Footer />
    </main>
  );
}