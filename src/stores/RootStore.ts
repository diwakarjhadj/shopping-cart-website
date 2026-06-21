import { makeAutoObservable, runInAction } from 'mobx';
import { fetchProducts, fetchCategories } from '../api/client';
import { CartItem, Category, Product, ProductFilters } from '../types';

const CART_STORAGE_KEY = 'shopease-cart';

export class CartStore {
  items: CartItem[] = [];

  constructor() {
    makeAutoObservable(this);
    this.loadFromStorage();
  }

  loadFromStorage(): void {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        this.items = JSON.parse(stored) as CartItem[];
      }
    } catch {
      this.items = [];
    }
  }

  persistToStorage(): void {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
  }

  addItem(product: Product): void {
    const existing = this.items.find((item) => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.images?.[0] || '',
        quantity: 1,
      });
    }
    this.persistToStorage();
  }

  removeItem(productId: number): void {
    this.items = this.items.filter((item) => item.id !== productId);
    this.persistToStorage();
  }

  updateQuantity(productId: number, quantity: number): void {
    const item = this.items.find((i) => i.id === productId);
    if (!item) return;
    if (quantity <= 0) {
      this.removeItem(productId);
    } else {
      item.quantity = quantity;
      this.persistToStorage();
    }
  }

  get totalItems(): number {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  get totalPrice(): number {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  clearCart(): void {
    this.items = [];
    this.persistToStorage();
  }
}

export class ProductStore {
  products: Product[] = [];
  categories: Category[] = [];
  loading = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  async loadCategories(): Promise<void> {
    try {
      const data = await fetchCategories();
      runInAction(() => {
        this.categories = data;
      });
    } catch (err) {
      runInAction(() => {
        this.error = err instanceof Error ? err.message : 'Failed to load categories';
      });
    }
  }

  async loadProducts(filters: ProductFilters = {}): Promise<void> {
    this.loading = true;
    this.error = null;
    try {
      const data = await fetchProducts(filters);
      runInAction(() => {
        this.products = data;
        this.loading = false;
      });
    } catch (err) {
      runInAction(() => {
        this.error = err instanceof Error ? err.message : 'Failed to load products';
        this.loading = false;
      });
    }
  }

  getProductById(id: string | number): Product | undefined {
    return this.products.find((p) => p.id === Number(id));
  }
}

export class RootStore {
  cartStore: CartStore;
  productStore: ProductStore;

  constructor() {
    this.cartStore = new CartStore();
    this.productStore = new ProductStore();
  }
}

export const rootStore = new RootStore();
