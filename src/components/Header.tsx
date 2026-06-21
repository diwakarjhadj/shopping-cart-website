import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { observer } from 'mobx-react';
import { styles } from '../styles/theme';

class Header extends Component {
  render(): JSX.Element {
    return (
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <Link to="/" style={styles.logo}>
            ShopEase
          </Link>
          <nav style={styles.nav}>
            <Link to="/" style={styles.navLink}>
              Home
            </Link>
            <Link to="/cart" style={styles.navLink}>
              Cart
            </Link>
          </nav>
        </div>
      </header>
    );
  }
}

export default observer(Header);
