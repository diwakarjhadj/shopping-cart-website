import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { observer } from 'mobx-react';
import { RootStore } from '../stores/RootStore';
import { styles } from '../styles/theme';

interface FooterProps {
  store: RootStore;
}

class Footer extends Component<FooterProps> {
  render(): JSX.Element {
    const { cartStore } = this.props.store;
    const { totalItems, totalPrice } = cartStore;

    return (
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <Link to="/cart" style={styles.footerCartLink}>
            <span>My Cart</span>
            {totalItems > 0 && (
              <span style={styles.badge} data-testid="cart-badge">
                {totalItems}
              </span>
            )}
          </Link>
          <span data-testid="cart-total">
            Total: <strong>${totalPrice.toFixed(2)}</strong>
          </span>
        </div>
      </footer>
    );
  }
}

export default observer(Footer);
