import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { GrainOverlay } from './components/GrainOverlay';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { AuthModal } from './components/AuthModal';

import { HomePage } from './pages/HomePage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { OrderRequestPage } from './pages/OrderRequestPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { AdminOrdersPage } from './pages/AdminOrdersPage';
import { AccountPage } from './pages/AccountPage';
import { AboutPage } from './pages/AboutPage';
import { ShippingReturnsPage } from './pages/ShippingReturnsPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

export const App: React.FC = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="relative min-h-screen bg-[#0a0a0a] text-[#f2f2f2] font-sans selection:bg-[#b91c1c] selection:text-white flex flex-col justify-between overflow-x-hidden">
            
            {/* Atmosphere Film Grain Overlay */}
            <GrainOverlay />

            {/* Top Navigation */}
            <Navbar onOpenSearch={() => setIsSearchOpen(true)} />

            {/* Main Page Views */}
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/collections" element={<CollectionsPage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/request-order" element={<OrderRequestPage />} />
                <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
                <Route path="/admin/orders" element={<AdminOrdersPage />} />
                <Route path="/account" element={<AccountPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                {/* Redirect legacy cart/checkout routes to request-order */}
                <Route path="/cart" element={<Navigate to="/collections" replace />} />
                <Route path="/checkout" element={<Navigate to="/request-order" replace />} />
              </Routes>
            </main>

            {/* Global Footer */}
            <Footer />

            {/* Modals */}
            <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
            <AuthModal />

          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
