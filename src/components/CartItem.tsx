import React, { Component } from 'react';
import { observer } from 'mobx-react';
import { CartItem as CartItemType } from '../types';
import { RootStore } from '../stores/RootStore';
import { styles } from '../styles/theme';

interface CartItemProps {
  item: CartItemType;
  store: RootStore;
}

class CartItem extends Component<CartItemProps> {
  handleRemove = (): void => {
    this.props.store.cartStore.removeItem(this.props.item.id);
  };

  handleDecrease = (): void => {
    const { item } = this.props;
    this.props.store.cartStore.updateQuantity(item.id, item.quantity - 1);
  };

  handleIncrease = (): void => {
    const { item } = this.props;
    this.props.store.cartStore.updateQuantity(item.id, item.quantity + 1);
  };

  render(): JSX.Element {
    const { item } = this.props;

    return (
      <article style={styles.cartItem} data-testid={`cart-item-${item.id}`}>
        <img
          src={item.image || 'https://via.placeholder.com/80?text=Item'}
          alt={item.title}
          style={styles.cartItemImage}
        />
        <div style={styles.cartItemInfo}>
          <h3 style={styles.cartItemTitle}>{item.title}</h3>
          <p style={styles.cartItemPrice}>${item.price.toFixed(2)}</p>
        </div>
        <div style={styles.quantityControl}>
          <button
            type="button"
            onClick={this.handleDecrease}
            style={styles.quantityBtn}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span data-testid={`quantity-${item.id}`}>{item.quantity}</span>
          <button
            type="button"
            onClick={this.handleIncrease}
            style={styles.quantityBtn}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <button
          type="button"
          onClick={this.handleRemove}
          style={{ ...styles.button, ...styles.buttonDanger, padding: '8px 16px' }}
          data-testid={`remove-${item.id}`}
        >
          Remove
        </button>
      </article>
    );
  }
}

export default observer(CartItem);
