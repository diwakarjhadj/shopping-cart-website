import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { observer } from 'mobx-react';
import CartItem from '../components/CartItem';
import { RootStore } from '../stores/RootStore';
import { styles } from '../styles/theme';

interface CartPageProps {
  store: RootStore;
}

class CartPage extends Component<CartPageProps> {
  render(): JSX.Element {
    const { cartStore } = this.props.store;
    const { items, totalPrice, totalItems } = cartStore;

    return (
      <div className="page-enter">
        <h1 style={styles.pageTitle}>My Cart</h1>
        {items.length === 0 ? (
          <div style={styles.emptyState} data-testid="empty-cart">
            <p>Your cart is empty.</p>
            <Link
              to="/"
              style={{
                ...styles.button,
                ...styles.buttonPrimary,
                display: 'inline-block',
                marginTop: '16px',
              }}
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div style={styles.cartList}>
              {items.map((item) => (
                <CartItem key={item.id} item={item} store={this.props.store} />
              ))}
            </div>
            <div style={styles.cartSummary} data-testid="cart-summary">
              <p style={{ margin: '0 0 8px 0' }}>
                Items: <strong>{totalItems}</strong>
              </p>
              <p style={{ margin: 0, fontSize: '1.25rem' }}>
                Total: <strong>${totalPrice.toFixed(2)}</strong>
              </p>
            </div>
          </>
        )}
      </div>
    );
  }
}

export default observer(CartPage);
