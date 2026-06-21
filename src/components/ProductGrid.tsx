import React, { Component } from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';
import { styles } from '../styles/theme';

interface ProductGridProps {
  products: Product[];
}

class ProductGrid extends Component<ProductGridProps> {
  render(): JSX.Element {
    const { products } = this.props;

    if (!products.length) {
      return (
        <div style={styles.emptyState}>
          <p>No products found. Try adjusting your filters.</p>
        </div>
      );
    }

    return (
      <div style={styles.grid} data-testid="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    );
  }
}

export default ProductGrid;
