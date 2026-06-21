import got from 'got';
import { Category, Product, ProductFilters, SortOption } from '../types';

const BASE_URL = 'https://api.escuelajs.co/api/v1';

const client = got.extend({
  prefixUrl: BASE_URL,
  responseType: 'json',
  retry: { limit: 2 },
  timeout: { request: 15000 },
  headers: {
    Accept: 'application/json',
  },
});

export async function fetchCategories(): Promise<Category[]> {
  const response = await client.get<Category[]>('categories');
  return response.body;
}

function buildProductQuery({
  categoryId,
  sort,
}: {
  categoryId?: number;
  sort?: SortOption;
}): string {
  const searchParams = new URLSearchParams();

  if (categoryId) {
    searchParams.set('categoryId', String(categoryId));
  }

  if (sort === 'price-asc') {
    searchParams.set('order', 'asc');
    searchParams.set('sortBy', 'price');
  } else if (sort === 'price-desc') {
    searchParams.set('order', 'desc');
    searchParams.set('sortBy', 'price');
  } else if (sort === 'title-asc') {
    searchParams.set('order', 'asc');
    searchParams.set('sortBy', 'title');
  }

  return searchParams.toString();
}

async function fetchProductsForQuery(query: string): Promise<Product[]> {
  const url = query ? `products?${query}` : 'products';
  const response = await client.get<Product[]>(url);
  return response.body;
}

export async function fetchProducts({
  categoryIds = [],
  sort = 'default',
}: ProductFilters = {}): Promise<Product[]> {
  if (categoryIds.length === 0) {
    const query = buildProductQuery({ sort });
    return fetchProductsForQuery(query);
  }

  if (categoryIds.length === 1) {
    const query = buildProductQuery({ categoryId: categoryIds[0], sort });
    return fetchProductsForQuery(query);
  }

  const results = await Promise.all(
    categoryIds.map((categoryId) => {
      const query = buildProductQuery({ categoryId, sort });
      return fetchProductsForQuery(query);
    })
  );

  const merged = new Map<number, Product>();
  results.flat().forEach((product) => {
    merged.set(product.id, product);
  });

  return Array.from(merged.values());
}
