export interface Category {
  id: number;
  name: string;
  slug: string;
  image: string;
  creationAt: string;
  updatedAt: string;
}

export interface Product {
  id: number;
  title: string;
  slug: string;
  price: number;
  description: string;
  category: Category;
  images: string[];
  creationAt?: string;
  updatedAt?: string;
}

export interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'title-asc';

export interface FilterState {
  categories: number[];
  sort: SortOption;
}

export interface ProductFilters {
  categoryIds?: number[];
  sort?: SortOption;
}
