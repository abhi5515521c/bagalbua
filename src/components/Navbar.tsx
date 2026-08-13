import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X, Flame } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItemCount, toggleCart } = useCart();
  const { isAuthenticated, openAuthModal } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#2a2a2a] py-4 shadow-2xl'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Left */}
          <Link to="/" className="group flex items-center gap-3 py-1">
            <img
              src="/logo.png"
              alt="BAGALBUA"
              className="h-10 sm:h-14 md:h-16 w-auto object-contain transition-all duration-300 group-hover:scale-105 drop-shadow-[0_0_15px_rgba(185,28,28,0.4)]"
            />
            <span className="hidden md:inline-block px-2.5 py-1 text-[10px] uppercase font-mono tracking-widest bg-[#b91c1c]/10 text-[#b91c1c] border border-[#b91c1c]/30 rounded font-bold">
              DROP 01 LIVE
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              to="/collections"
              className={`text-xs font-semibold uppercase tracking-widest hover:text-[#b91c1c] transition-colors ${
                location.pathname === '/collections' && !location.search ? 'text-[#b91c1c]' : 'text-[#a3a3a3]'
              }`}
            >
              Shop All
            </Link>
            <Link
              to="/collections?tier=TEAM%20OG"
              className={`text-xs font-semibold uppercase tracking-widest hover:text-[#b91c1c] transition-colors ${
                location.search.includes('TEAM%20OG') ? 'text-[#b91c1c]' : 'text-[#a3a3a3]'
              }`}
            >
              Team OG
            </Link>
            <Link
              to="/collections?tier=TEAM%20PANJA"
              className={`text-xs font-semibold uppercase tracking-widest hover:text-[#b91c1c] transition-colors ${
                location.search.includes('TEAM%20PANJA') ? 'text-[#b91c1c]' : 'text-[#a3a3a3]'
              }`}
            >
              Team Panja
            </Link>
            <Link
              to="/collections?tier=TEAM%20PK"
              className={`text-xs font-semibold uppercase tracking-widest hover:text-[#b91c1c] transition-colors ${
                location.search.includes('TEAM%20PK') ? 'text-[#b91c1c]' : 'text-[#a3a3a3]'
              }`}
            >
              Team PK
            </Link>
            <Link
              to="/about"
              className={`text-xs font-semibold uppercase tracking-widest hover:text-[#b91c1c] transition-colors ${
                location.pathname === '/about' ? 'text-[#b91c1c]' : 'text-[#a3a3a3]'
              }`}
            >
              Brand Story
            </Link>
          </nav>

          {/* Desktop Right Action Icons */}
          <div className="flex items-center space-x-5">
            <button
              onClick={onOpenSearch}
              aria-label="Search Catalog"
              className="p-2 text-[#a3a3a3] hover:text-white transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {isAuthenticated ? (
              <Link
                to="/account"
                aria-label="Account Dashboard"
                className="p-2 text-[#a3a3a3] hover:text-[#b91c1c] transition-colors"
              >
                <User className="w-5 h-5" />
              </Link>
            ) : (
              <button
                onClick={openAuthModal}
                aria-label="Sign In"
                className="p-2 text-[#a3a3a3] hover:text-white transition-colors"
              >
                <User className="w-5 h-5" />
              </button>
            )}

            <button
              onClick={toggleCart}
              aria-label="Shopping Cart"
              className="relative p-2 text-[#a3a3a3] hover:text-white transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#b91c1c] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-[#0a0a0a] animate-scale-in">
                  {totalItemCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="md:hidden p-2 text-[#a3a3a3] hover:text-white focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#b91c1c]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Full-Screen Dark Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[73px] bg-[#0a0a0a]/98 backdrop-blur-xl z-50 border-t border-[#2a2a2a] flex flex-col justify-between p-6 animate-fade-in">
          <div className="space-y-6 pt-4">
            <Link
              to="/"
              className="block font-heading text-3xl tracking-widest text-[#f2f2f2] hover:text-[#b91c1c]"
            >
              HOME
            </Link>
            <Link
              to="/collections"
              className="block font-heading text-2xl sm:text-3xl tracking-widest text-[#f2f2f2] hover:text-[#b91c1c]"
            >
              SHOP ALL TEES
            </Link>
            <Link
              to="/collections?tier=TEAM%20OG"
              className="block font-heading text-2xl sm:text-3xl tracking-widest text-[#b91c1c] hover:text-white"
            >
              TEAM OG
            </Link>
            <Link
              to="/collections?tier=TEAM%20PANJA"
              className="block font-heading text-2xl sm:text-3xl tracking-widest text-[#b91c1c] hover:text-white"
            >
              TEAM PANJA
            </Link>
            <Link
              to="/collections?tier=TEAM%20PK"
              className="block font-heading text-2xl sm:text-3xl tracking-widest text-[#b91c1c] hover:text-white"
            >
              TEAM PK
            </Link>
            <Link
              to="/about"
              className="block font-heading text-2xl sm:text-3xl tracking-widest text-[#a3a3a3] hover:text-white"
            >
              THE BRAND
            </Link>
          </div>

          <div className="border-t border-[#2a2a2a] pt-6 space-y-4">
            {isAuthenticated ? (
              <Link
                to="/account"
                className="w-full block text-center py-3 bg-[#141414] border border-[#2a2a2a] font-mono text-xs uppercase tracking-widest text-white rounded"
              >
                My Account
              </Link>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openAuthModal();
                }}
                className="w-full text-center py-3 bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest rounded hover:bg-red-700"
              >
                Sign In / Join VIP List
              </button>
            )}

            <div className="flex justify-between text-xs text-[#a3a3a3] font-mono tracking-widest pt-2">
              <span>EXCLUDED DROPS 2026</span>
              <span>FREE PAN-INDIA DELIVERY OVER ₹1500</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
