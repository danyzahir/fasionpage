export type ProductCategory = 
  | 'All'
  | 'Backpacks'
  | 'Jackets'
  | 'Casual Shoes'
  | 'Dresses & Tops'
  | 'Handbags & Bags'
  | 'Watches'
  | 'T-Shirts'
  | 'Belts'
  | 'Accessories';

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  isFeatured?: boolean;
  isNew?: boolean;
  isBestSelling?: boolean;
  isTopRated?: boolean;
  badge?: string;
  sku: string;
  description: string;
  details: string[];
  colors: string[];
  sizes: string[];
  stock: number;
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export interface FilterState {
  category: ProductCategory;
  minPrice: number;
  maxPrice: number;
  rating: number;
  searchQuery: string;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest';
  inStockOnly: boolean;
}

export type PageView = 'home' | 'shop' | 'product-detail' | 'cart' | 'wishlist' | 'checkout' | 'blog' | 'about';
