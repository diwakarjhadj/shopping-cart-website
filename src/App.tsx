import React, { Component } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation,
  useParams,
} from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import { styles, globalCSS } from './styles/theme';

function HomePageWrapper(): JSX.Element {
  const store = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  return <HomePage store={store} navigate={navigate} location={location} />;
}

function ProductDetailWrapper(): JSX.Element {
  const store = useStore();
  const { id } = useParams();
  return <ProductDetailPage store={store} productId={id} />;
}

function CartPageWrapper(): JSX.Element {
  const store = useStore();
  return <CartPage store={store} />;
}

function AppLayout(): JSX.Element {
  const store = useStore();

  return (
    <div style={styles.app}>
      <style>{globalCSS}</style>
      <Header />
      <main style={styles.main}>
        <Routes>
          <Route path="/" element={<HomePageWrapper />} />
          <Route path="/product/:id/details" element={<ProductDetailWrapper />} />
          <Route path="/cart" element={<CartPageWrapper />} />
        </Routes>
      </main>
      <Footer store={store} />
    </div>
  );
}

class App extends Component {
  render(): JSX.Element {
    return (
      <StoreProvider>
        <BrowserRouter>
          <AppLayout />
        </BrowserRouter>
      </StoreProvider>
    );
  }
}

export default App;
