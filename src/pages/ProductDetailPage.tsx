import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { observer } from 'mobx-react';
import { RootStore } from '../stores/RootStore';
import { styles } from '../styles/theme';

interface ProductDetailPageProps {
  store: RootStore;
  productId?: string;
}

interface ProductDetailPageState {
  addedFeedback: boolean;
}

class ProductDetailPage extends Component<ProductDetailPageProps, ProductDetailPageState> {
  state: ProductDetailPageState = {
    addedFeedback: false,
  };

  handleAddToCart = (): void => {
    const { store, productId } = this.props;
    if (!productId) return;
    const product = store.productStore.getProductById(productId);
    if (product) {
      store.cartStore.addItem(product);
      this.setState({ addedFeedback: true });
      setTimeout(() => this.setState({ addedFeedback: false }), 1500);
    }
  };

  render(): JSX.Element {
    const { store, productId } = this.props;
    const product = productId ? store.productStore.getProductById(productId) : undefined;

    if (!product) {
      return (
        <div className="page-enter">
          <Link to="/" style={styles.backLink} data-testid="back-to-home">
            ← Back to Home
          </Link>
          <div style={styles.emptyState}>
            <p>Product not found. Please browse products from the home page.</p>
            <Link
              to="/"
              style={{
                ...styles.button,
                ...styles.buttonPrimary,
                display: 'inline-block',
                marginTop: '16px',
              }}
            >
              Go to Home
            </Link>
          </div>
        </div>
      );
    }

    const image = product.images?.[0] || 'https://via.placeholder.com/600x400?text=No+Image';

    return (
      <div className="page-enter">
        <Link to="/" style={styles.backLink} data-testid="back-to-home">
          ← Back to Home
        </Link>
        <article
          style={{ ...styles.detailContainer, flexDirection: 'row' }}
          className="detail-layout"
          data-testid="product-detail"
        >
          <div>
            <img src={image} alt={product.title} style={styles.detailImage} />
          </div>
          <div>
            <h1 style={styles.detailTitle}>{product.title}</h1>
            <p style={styles.detailPrice}>${product.price.toFixed(2)}</p>
            <p style={styles.detailDescription}>{product.description}</p>
            <button
              type="button"
              onClick={this.handleAddToCart}
              style={{
                ...styles.button,
                ...styles.buttonPrimary,
                ...(this.state.addedFeedback ? styles.addedAnimation : {}),
              }}
              data-testid="add-to-cart"
            >
              {this.state.addedFeedback ? 'Added to Cart!' : 'Add to My Cart'}
            </button>
          </div>
        </article>
      </div>
    );
  }
}

export default observer(ProductDetailPage);
