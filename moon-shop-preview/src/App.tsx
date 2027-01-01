import { Suspense, lazy, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { priceFor, imageFor } from './data';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import CartDrawer from './components/CartDrawer';
import ScrollToTop from './components/ScrollToTop';
import { AuthProvider } from './context/AuthContext';
import { CartItem, Product } from './types';

const Shop = lazy(() => import('./pages/Shop'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const Checkout = lazy(() => import('./pages/Checkout'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Terms = lazy(() => import('./pages/Terms'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Shipping = lazy(() => import('./pages/Shipping'));
const Track = lazy(() => import('./pages/Track'));
const Sitemap = lazy(() => import('./pages/Sitemap'));
const Login = lazy(() => import('./pages/Login'));
const Account = lazy(() => import('./pages/Account'));

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (product: Product, weight?: string, quantity: number = 1) => {
    setCart(prevCart => {
      const targetWeight = weight || product.weightOptions[0];
      const existing = prevCart.find(item => item.id === product.id && item.selectedWeight === targetWeight);
      if (existing) {
        return prevCart.map(item =>
          (item.id === product.id && item.selectedWeight === targetWeight)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      // Pin the price and photo for the chosen pack size, not the product's default.
      return [
        ...prevCart,
        { ...product, price: priceFor(product, targetWeight), image: imageFor(product, targetWeight), quantity, selectedWeight: targetWeight },
      ];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number, weight: string) => {
    setCart(prev => prev.map(item => {
      if (item.id === id && item.selectedWeight === weight) {
        return { ...item, quantity: item.quantity + delta };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const handleRemoveFromCart = (id: string, weight: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.selectedWeight === weight)));
  };

  const handleClearCart = () => setCart([]);

  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-brand-dark overflow-x-hidden">
          <Header
            cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
            onOpenCart={() => setIsCartOpen(true)}
          />

          <main className="flex-grow">
            <Suspense fallback={<div className="min-h-[60vh]" />}>
              <Routes>
                <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
                <Route path="/shop" element={<Shop onAddToCart={handleAddToCart} />} />
                <Route path="/product/:id" element={<ProductDetails onAddToCart={handleAddToCart} />} />
                <Route path="/checkout" element={<Checkout cart={cart} onClearCart={handleClearCart} />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/shipping" element={<Shipping />} />
                <Route path="/track" element={<Track />} />
                <Route path="/sitemap" element={<Sitemap />} />
                <Route path="/login" element={<Login />} />
                <Route path="/account" element={<Account />} />
              </Routes>
            </Suspense>
          </main>

          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            items={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemove={handleRemoveFromCart}
          />

          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}
