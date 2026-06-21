import { FilterState, SortOption } from '../types';

export function parseFiltersFromSearch(search = ''): FilterState {
  const normalized = search || '';
  const params = new URLSearchParams(normalized.startsWith('?') ? normalized.slice(1) : normalized);
  const categories = params.getAll('category').map(Number).filter(Boolean);
  const sort = (params.get('sort') as SortOption) || 'default';
  return { categories, sort };
}

export function buildSearchFromFilters({ categories = [], sort = 'default' }: FilterState): string {
  const params = new URLSearchParams();
  categories.forEach((id) => params.append('category', String(id)));
  if (sort && sort !== 'default') {
    params.set('sort', sort);
  }
  const query = params.toString();
  return query ? `?${query}` : '';
}
