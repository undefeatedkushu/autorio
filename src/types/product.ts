export type ProductCategory =
  | "car"
  | "bike";

export type ProductBadge =
  | "NEW"
  | "SALE"
  | "BESTSELLER";

export interface Product {
  id: string;

  name: string;

  slug: string;

  brand: string;

  category: ProductCategory;

  subcategory: string;

  price: number;

  compareAtPrice?: number;

  rating: number;

  reviewCount: number;

  image: string;

  hoverImage?: string;

  badge?: ProductBadge;

  inStock: boolean;

  featured?: boolean;
}