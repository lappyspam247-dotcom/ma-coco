import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, Flame, Coffee } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  activeSection: string;
}

export default function Header({ cartCount, onCartClick, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About MA' },
    { id: 'menu', label: 'Menu' },
    { id: 'why-ma', label: 'Why MA' },
    { id: 'experience', label: 'Experience' },
    { id: 'locations', label: 'Locations' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleScroll = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-brand-brown-800/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <motion.a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleScroll('home');
            }}
            className="flex items-center gap-2 group cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-10 h-10 rounded-xl bg-brand-gold-500 flex items-center justify-center shadow-lg shadow-brand-gold-500/20 group-hover:bg-brand-gold-400 transition-colors">
              <Coffee className="w-6 h-6 text-brand-brown-950 font-bold" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-2xl tracking-tighter text-brand-cream-100 flex items-center gap-1.5">
                MA <span className="text-brand-gold-500 relative">THICK SHAKES
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-brand-gold-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                </span>
              </span>
              <span className="text-[9px] font-mono tracking-widest text-brand-cream-300 uppercase">
                Premium Dessert Experience
              </span>
            </div>
          </motion.a>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleScroll(item.id);
                }}
                className={`relative py-2 text-sm font-display tracking-wide transition-colors duration-300 ${
                  isActive
                    ? 'text-brand-gold-400 font-semibold'
                    : 'text-brand-cream-200 hover:text-brand-gold-400'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold-400 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          {/* Order Online Live Pill */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-brown-850 border border-brand-gold-500/30 text-xs font-semibold text-brand-gold-400">
            <span className="relative flex h-20 w-2 h-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-gold-500"></span>
            </span>
            Delivery Active
          </div>

          {/* Cart Trigger Button */}
          <motion.button
            id="cart-trigger-btn"
            onClick={onCartClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative p-3 rounded-xl bg-brand-brown-800 text-brand-cream-100 border border-brand-brown-700 hover:border-brand-gold-500 hover:text-brand-gold-400 transition-colors flex items-center justify-center group"
            aria-label="View Cart"
          >
            <ShoppingBag className="w-5 h-5 group-hover:animate-bounce" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1.5 rounded-full bg-brand-gold-500 text-brand-brown-950 text-xs font-bold font-display flex items-center justify-center shadow-lg shadow-brand-gold-500/30 border border-brand-brown-900"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-3 rounded-xl lg:hidden bg-brand-brown-800 text-brand-cream-100 border border-brand-brown-700 hover:text-brand-gold-400 transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden w-full bg-brand-brown-950 border-t border-brand-brown-800/80 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleScroll(item.id)}
                  className={`text-left py-2 px-3 text-base rounded-lg font-display font-medium tracking-wide transition-colors ${
                    activeSection === item.id
                      ? 'text-brand-brown-950 bg-brand-gold-500'
                      : 'text-brand-cream-100 hover:bg-brand-brown-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-brand-brown-800 px-3">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-gold-500"></span>
                </span>
                <span className="text-sm font-semibold text-brand-gold-400">85+ Active Dessert Outlets across India</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
