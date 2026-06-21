import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { styles } from '../styles/theme';

interface ProductCardProps {
  product: Product;
}

class ProductCard extends Component<ProductCardProps> {
  render(): JSX.Element {
    const { product } = this.props;
    const image = product.images?.[0] || 'https://via.placeholder.com/300x200?text=No+Image';

    return (
      <Link
        to={`/product/${product.id}/details`}
        style={styles.card}
        data-testid={`product-card-${product.id}`}
      >
        <img src={image} alt={product.title} style={styles.cardImage} loading="lazy" />
        <div style={styles.cardBody}>
          <h3 style={styles.cardTitle}>{product.title}</h3>
          <p style={styles.cardPrice}>${product.price.toFixed(2)}</p>
        </div>
      </Link>
    );
  }
}

export default ProductCard;
