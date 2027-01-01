import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined");
}

const adapter = new PrismaPg({
  connectionString,
});

const prisma = new PrismaClient({ adapter });

const products = [
  {
    name: "Premium Motorcycle Phone Mount",
    slug: "premium-motorcycle-phone-mount",
    brand: "RideTech",
    description: "A premium motorcycle phone mount designed for secure and convenient navigation on the road.",
    category: "BIKE" as const,
    subcategory: "Accessories",
    type: "STANDARD" as const,
    price: 1599,
    compareAtPrice: 1999,
    rating: 4.8,
    reviewCount: 57,
    image: "/images/product-bike-mount.jpg",
    hoverImage: "/images/product-bike-mount-hover.jpg",
    badge: "BESTSELLER" as const,
    stock: 100,
    inStock: true,
    featured: true,
    isActive: true,
  },
  {
    name: "LED Motorcycle Auxiliary Lights",
    slug: "led-motorcycle-auxiliary-lights",
    brand: "Nova",
    description: "Bright auxiliary motorcycle lights for improved visibility and a distinctive road presence.",
    category: "BIKE" as const,
    subcategory: "Lighting",
    type: "STANDARD" as const,
    price: 2299,
    rating: 4.6,
    reviewCount: 29,
    image: "/images/product-bike-led.jpg",
    hoverImage: "/images/product-bike-led-hover.jpg",
    badge: "NEW" as const,
    stock: 100,
    inStock: true,
    featured: true,
    isActive: true,
  },
  {
    name: "Motorcycle Touring Tank Bag",
    slug: "motorcycle-touring-tank-bag",
    brand: "RideTech",
    description: "A practical motorcycle touring tank bag for carrying essentials during longer rides.",
    category: "BIKE" as const,
    subcategory: "Touring",
    type: "STANDARD" as const,
    price: 2499,
    compareAtPrice: 3199,
    rating: 4.7,
    reviewCount: 21,
    image: "/images/product-tank-bag.jpg",
    hoverImage: "/images/product-tank-bag-hover.jpg",
    badge: "SALE" as const,
    stock: 100,
    inStock: true,
    featured: true,
    isActive: true,
  },
  {
    name: "Performance Motorcycle Levers",
    slug: "performance-motorcycle-levers",
    brand: "Torque",
    description: "Performance-focused motorcycle levers designed for improved control and a refined riding setup.",
    category: "BIKE" as const,
    subcategory: "Performance",
    type: "STANDARD" as const,
    price: 1999,
    rating: 4.5,
    reviewCount: 16,
    image: "/images/product-bike-levers.jpg",
    hoverImage: "/images/product-bike-levers-hover.jpg",
    stock: 100,
    inStock: true,
    featured: true,
    isActive: true,
  },
];

async function main() {
  for (const product of products) {
    await prisma.product.upsert({
      where: {
        slug: product.slug,
      },
      update: product,
      create: product,
    });
  }

  console.log(`Seeded ${products.length} products.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });