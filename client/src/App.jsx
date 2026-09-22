import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import QuoteModal from './components/QuoteModal';

import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import CustomStudioPage from './pages/CustomStudioPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  const handleAddToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item._id === product._id && !item.isCustom);
      if (existing && !product.isCustom) {
        return prev.map(item => item._id === product._id ? { ...item, quantity: (item.quantity || 1) + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div class="min-h-screen flex flex-col bg-background text-on-surface">
      {/* Navigation Header */}
      <Navbar 
        activePage={activePage}
        setActivePage={setActivePage}
        cartCount={cart.reduce((sum, i) => sum + (i.quantity || 1), 0)}
        openCart={() => setIsCartOpen(true)}
      />

      {/* Main View Router */}
      <main class="flex-grow">
        {activePage === 'home' && (
          <HomePage 
            setActivePage={setActivePage} 
            openQuoteModal={() => setIsQuoteModalOpen(true)} 
          />
        )}

        {activePage === 'shop' && (
          <ShopPage 
            onAddToCart={handleAddToCart} 
          />
        )}

        {activePage === 'studio' && (
          <CustomStudioPage 
            onAddToCart={handleAddToCart}
            openQuoteModal={() => setIsQuoteModalOpen(true)}
          />
        )}

        {activePage === 'admin' && (
          <AdminPage />
        )}
      </main>

      {/* Footer */}
      <Footer 
        openQuoteModal={() => setIsQuoteModalOpen(true)}
        setActivePage={setActivePage}
      />

      {/* Cart Slide-Over Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        setCart={setCart}
        clearCart={handleClearCart}
      />

      {/* Request Quote Modal */}
      <QuoteModal 
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />
    </div>
  );
}
