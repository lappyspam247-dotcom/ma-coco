/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import MenuSection from './components/MenuSection';
import WhyChooseMA from './components/WhyChooseMA';
import SignatureExperience from './components/SignatureExperience';
import Locations from './components/Locations';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import ContactOrder from './components/ContactOrder';
import CartDrawer from './components/CartDrawer';
import IntroSequence from './components/IntroSequence';
import { MenuItem } from './types';
import { Coffee, ShoppingCart, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';

interface CartItem {
  cartId: string;
  item: MenuItem;
  quantity: number;
  customization?: {
    extraBrownie?: boolean;
    extraSauce?: boolean;
    extraWhip?: boolean;
  };
}

export default function App() {
  const [introFinished, setIntroFinished] = useState(() => {
    return sessionStorage.getItem('ma_intro_completed') === 'true';
  });
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Set up intersection observer to track user's active page section
  useEffect(() => {
    const sections = [
      'home',
      'about',
      'menu',
      'why-ma',
      'experience',
      'locations',
      'gallery',
      'reviews',
      'contact'
    ];

    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // Trigger when section occupies center screen
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  // Cart operations
  const handleAddItemToCart = (
    item: MenuItem,
    customization?: { extraBrownie?: boolean; extraSauce?: boolean; extraWhip?: boolean }
  ) => {
    // Generate unique ID based on item selection and selected toppings
    const customKey = `${item.id}-${customization?.extraBrownie ? 'y' : 'n'}-${customization?.extraSauce ? 'y' : 'n'}-${customization?.extraWhip ? 'y' : 'n'}`;

    setCartItems((prevItems) => {
      const existingIdx = prevItems.findIndex((ci) => ci.cartId === customKey);
      if (existingIdx > -1) {
        const updated = [...prevItems];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        return [
          ...prevItems,
          {
            cartId: customKey,
            item,
            quantity: 1,
            customization
          }
        ];
      }
    });

    // Automatically pop open cart drawer to guide ordering action!
    setIsCartOpen(true);
  };

  const handleUpdateQty = (cartId: string, delta: number) => {
    setCartItems((prevItems) => {
      return prevItems
        .map((ci) => {
          if (ci.cartId === cartId) {
            const newQty = ci.quantity + delta;
            return { ...ci, quantity: newQty };
          }
          return ci;
        })
        .filter((ci) => ci.quantity > 0);
    });
  };

  const handleRemoveItem = (cartId: string) => {
    setCartItems((prevItems) => prevItems.filter((ci) => ci.cartId !== cartId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleScrollToSection = (id: string) => {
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

  const handleIntroComplete = () => {
    sessionStorage.setItem('ma_intro_completed', 'true');
    setIntroFinished(true);
  };

  const totalCartCount = cartItems.reduce((acc, ci) => acc + ci.quantity, 0);

  if (!introFinished) {
    return <IntroSequence onComplete={handleIntroComplete} />;
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-brand-cream-100 flex flex-col antialiased selection:bg-brand-gold-500 selection:text-brand-brown-950">
      
      {/* Dynamic top ticker bar */}
      <div className="w-full bg-gradient-to-r from-brand-brown-950 via-brand-gold-600 to-brand-brown-950 border-b border-brand-brown-850 py-2.5 text-center px-4 relative z-50">
        <p className="text-[10px] sm:text-xs font-display tracking-widest text-brand-cream-100 uppercase font-extrabold flex items-center justify-center gap-1.5 animate-pulse">
          <Sparkles className="w-4 h-4 text-brand-gold-300" />
          <span>ORDER SECURED ON-DEMAND INDULGENCE ᛫ 20% OFF LATE NIGHT DELIVERIES CODE: mathick20</span>
          <Sparkles className="w-4 h-4 text-brand-gold-300" />
        </p>
      </div>

      {/* Primary Sticky Header */}
      <Header
        cartCount={totalCartCount}
        onCartClick={() => setIsCartOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Grid Sections */}
      <main className="flex-grow">
        {/* 1. Home / Hero section */}
        <Hero
          onExploreMenu={() => handleScrollToSection('menu')}
          onOrderNow={() => {
            // scroll right into the menu section
            handleScrollToSection('menu');
          }}
        />

        {/* 2. About MA section */}
        <About />

        {/* 3. Interactive Menu showcase section */}
        <MenuSection onAddItemToCart={handleAddItemToCart} />

        {/* 4. Quality Trust "Why Choose MA" Section */}
        <WhyChooseMA />

        {/* 5. Custom Instagram Vibe Section */}
        <SignatureExperience />

        {/* 6. Outlets / Geolocation distance checkerSection */}
        <Locations />

        {/* 7. Masonry Image Gallery section */}
        <Gallery />

        {/* 8. Verified Reviews section */}
        <Reviews />

        {/* 9. Contact / Conversions feedback section */}
        <ContactOrder onOrderClick={() => handleScrollToSection('menu')} />
      </main>

      {/* Sticky Bottom Floater badge (Mobile Cart prompt) */}
      {totalCartCount > 0 && !isCartOpen && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-6 right-6 z-40 lg:hidden"
        >
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 px-5 py-4 rounded-full bg-brand-gold-500 text-brand-brown-950 font-display font-extrabold text-sm uppercase tracking-wider shadow-2xl shadow-brand-gold-500/30"
          >
            <ShoppingCart className="w-5 h-5 fill-brand-brown-950" />
            <span>Bag ({totalCartCount})</span>
          </button>
        </motion.div>
      )}

      {/* Checkout cart sidebar slider */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Footer copyright */}
      <footer className="bg-brand-brown-950 border-t border-brand-brown-900 py-12 text-center text-xs text-gray-500 mt-auto select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center justify-center gap-1.5 font-display font-black text-brand-cream-300 text-base">
            <Coffee className="w-5 h-5 text-brand-gold-500" />
            <span>MA THICK SHAKES</span>
          </div>
          <p className="max-w-md mx-auto font-light text-slate-400">
            India’s premium dessert thick shake boutique. Delivering creamy, dense, hand-churned dairy comfort from Mumbai to Bangalore.
          </p>
          <div className="pt-4 border-t border-brand-brown-900 flex flex-col md:flex-row items-center justify-between text-[11px] gap-4">
            <p>© 2026 MA Thick Shakes Inc. All gourmet rights reserved.</p>
            <div className="flex gap-6 text-gray-500 font-mono">
              <a href="#about" onClick={(e) => { e.preventDefault(); handleScrollToSection('about'); }} className="hover:text-brand-gold-400">Philosophy</a>
              <a href="#menu" onClick={(e) => { e.preventDefault(); handleScrollToSection('menu'); }} className="hover:text-brand-gold-400">Gourmet Churns</a>
              <a href="#locations" onClick={(e) => { e.preventDefault(); handleScrollToSection('locations'); }} className="hover:text-brand-gold-400">Outlets</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
