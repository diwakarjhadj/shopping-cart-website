import React, { Component } from 'react';
import { Location, NavigateFunction } from 'react-router-dom';
import { observer } from 'mobx-react';
import FilterBar from '../components/FilterBar';
import ProductGrid from '../components/ProductGrid';
import { RootStore } from '../stores/RootStore';
import { FilterState } from '../types';
import { parseFiltersFromSearch, buildSearchFromFilters } from '../utils/urlFilters';
import { styles } from '../styles/theme';

interface HomePageProps {
  store: RootStore;
  navigate: NavigateFunction;
  location: Location;
}

class HomePage extends Component<HomePageProps> {
  componentDidMount(): void {
    const { productStore } = this.props.store;
    productStore.loadCategories();
    this.fetchProductsFromUrl();
  }

  componentDidUpdate(prevProps: HomePageProps): void {
    if (prevProps.location.search !== this.props.location.search) {
      this.fetchProductsFromUrl();
    }
  }

  fetchProductsFromUrl = (): void => {
    const { productStore } = this.props.store;
    const { categories, sort } = parseFiltersFromSearch(this.props.location.search);
    productStore.loadProducts({ categoryIds: categories, sort });
  };

  handleFilterChange = ({ categories, sort }: FilterState): void => {
    const search = buildSearchFromFilters({ categories, sort });
    this.props.navigate(`/${search}`);
  };

  render(): JSX.Element {
    const { productStore } = this.props.store;
    const { categories, sort } = parseFiltersFromSearch(this.props.location.search);

    return (
      <div className="page-enter">
        <h1 style={styles.pageTitle}>Products</h1>
        <FilterBar
          categories={productStore.categories}
          selectedCategories={categories}
          sort={sort}
          onFilterChange={this.handleFilterChange}
        />
        {productStore.loading && (
          <div style={styles.loading} data-testid="loading">
            Loading products...
          </div>
        )}
        {productStore.error && (
          <div style={styles.error} data-testid="error">
            {productStore.error}
          </div>
        )}
        {!productStore.loading && !productStore.error && (
          <ProductGrid products={productStore.products} />
        )}
      </div>
    );
  }
}

export default observer(HomePage);
