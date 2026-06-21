import React, { Component } from 'react';
import { Category, FilterState } from '../types';
import { styles } from '../styles/theme';

interface FilterBarProps {
  categories: Category[];
  selectedCategories: number[];
  sort: FilterState['sort'];
  onFilterChange: (filters: FilterState) => void;
}

class FilterBar extends Component<FilterBarProps> {
  handleCategoryToggle = (categoryId: number): void => {
    const { selectedCategories, onFilterChange, sort } = this.props;
    const updated = selectedCategories.includes(categoryId)
      ? selectedCategories.filter((id) => id !== categoryId)
      : [...selectedCategories, categoryId];
    onFilterChange({ categories: updated, sort });
  };

  handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    const { selectedCategories, onFilterChange } = this.props;
    onFilterChange({
      categories: selectedCategories,
      sort: e.target.value as FilterState['sort'],
    });
  };

  render(): JSX.Element {
    const { categories, selectedCategories, sort } = this.props;

    return (
      <section style={styles.filterBar} aria-label="Product filters">
        <div style={styles.filterGroup}>
          <span style={styles.filterLabel}>Categories:</span>
          {categories.map((cat) => {
            const isActive = selectedCategories.includes(cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => this.handleCategoryToggle(cat.id)}
                style={{
                  ...styles.categoryChip,
                  ...(isActive ? styles.categoryChipActive : {}),
                }}
                data-testid={`category-${cat.id}`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
        <div style={styles.filterGroup}>
          <label htmlFor="sort-select" style={styles.filterLabel}>
            Sort by:
          </label>
          <select
            id="sort-select"
            value={sort}
            onChange={this.handleSortChange}
            style={styles.select}
            data-testid="sort-select"
          >
            <option value="default">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="title-asc">Name: A to Z</option>
          </select>
        </div>
        {selectedCategories.length > 0 && (
          <button
            type="button"
            onClick={() => this.props.onFilterChange({ categories: [], sort })}
            style={{
              ...styles.button,
              ...styles.buttonSecondary,
              padding: '6px 14px',
              fontSize: '0.85rem',
            }}
            data-testid="clear-filters"
          >
            Clear Filters
          </button>
        )}
      </section>
    );
  }
}

export default FilterBar;
