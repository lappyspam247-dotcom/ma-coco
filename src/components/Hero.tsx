import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Trophy, ShieldCheck, Sparkles, MapPin } from 'lucide-react';
import MagnetLines from './MagnetLines';

interface HeroProps {
  onExploreMenu: () => void;
  onOrderNow: () => void;
}

export default function Hero({ onExploreMenu, onOrderNow }: HeroProps) {
  // Counters states
  const [flavors, setFlavors] = useState(0);
  const [locations, setLocations] = useState(0);
  const [satisfaction, setSatisfaction] = useState(0);

  useEffect(() => {
    // Smooth counting transition
    const flavorTimer = setInterval(() => {
      setFlavors((prev) => {
        if (prev >= 25) {
          clearInterval(flavorTimer);
          return 25;
        }
        return prev + 1;
      });
    }, 40);

    const locationTimer = setInterval(() => {
      setLocations((prev) => {
        if (prev >= 85) {
          clearInterval(locationTimer);
          return 85;
        }
        return prev + 2;
      });
    }, 25);

    const satisfactionTimer = setInterval(() => {
      setSatisfaction((prev) => {
        if (prev >= 100) {
          clearInterval(satisfactionTimer);
          return 100;
        }
        return prev + 2;
      });
    }, 15);

    return () => {
      clearInterval(flavorTimer);
      clearInterval(locationTimer);
      clearInterval(satisfactionTimer);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-[92vh] bg-neutral-950 flex flex-col justify-center overflow-hidden py-12 md:py-20 lg:py-24">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-radial-[circle_at_30%_20%] from-brand-brown-900/40 via-neutral-950 to-neutral-950 z-0"></div>
      
      {/* Interactive Magnet Lines Background Core */}
      <MagnetLines
        rows={12}
        columns={22}
        containerClassName="opacity-80 mix-blend-screen pointer-events-none"
        lineWidth="3px"
        lineHeight="22px"
        baseColor="rgba(180, 120, 50, 0.15)"
        activeColor="#fbbf24"
        activeDistance={170}
      />
      
      {/* Liquid fluid gold decorative blur */}
      <div className="absolute top-1/4 right-[5%] w-96 h-96 rounded-full bg-brand-gold-600/10 blur-[130px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-10 left-[10%] w-72 h-72 rounded-full bg-brand-brown-600/15 blur-[100px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Storytelling & Content Column */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-brown-900/80 border border-brand-gold-500/25 md:self-start mx-auto lg:mx-0 mb-6 text-xs text-brand-gold-400 font-display uppercase tracking-widest"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-gold-400 animate-spin" />
            <span>The India’s Thickest Masterpiece</span>
          </motion.div>

          {/* Epic Taglines */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 tracking-tight text-brand-cream-100 uppercase"
          >
            Think Thick Shakes. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold-400 via-brand-gold-300 to-amber-500 selection:bg-brand-gold-600 drop-shadow-sm">
              Think MA.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-brand-cream-200/90 font-sans font-light leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0"
          >
            “Thicker. Richer. Irresistible.” At MA, we don't just make shakes — we paint indulgent experiences in a glass. Hand-churned with rich artisanal flavors, premium ingredients, and custom cookie toppings that defy gravity.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12"
          >
            <motion.button
              onClick={onExploreMenu}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-gold-500 to-amber-500 text-brand-brown-950 font-display font-extrabold text-sm tracking-wide shadow-xl shadow-brand-gold-500/20 hover:from-brand-gold-400 hover:to-amber-400 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Explore Menu
              <ArrowRight className="w-4 h-4 text-brand-brown-950 stroke-[3px]" />
            </motion.button>

            <motion.button
              onClick={onOrderNow}
              whileHover={{ scale: 1.03, backgroundColor: 'rgba(250, 246, 240, 0.08)' }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-transparent text-brand-cream-100 hover:text-brand-gold-400 font-display font-bold text-sm tracking-wide border border-brand-cream-100/30 transition-all flex items-center justify-center gap-2"
            >
              Order Now
            </motion.button>
          </motion.div>

          {/* Trust points */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 xl:gap-6 border-t border-brand-brown-800/60 pt-8"
          >
            <div className="flex items-center gap-2.5 justify-center lg:justify-start">
              <Trophy className="w-5 h-5 text-brand-gold-400 shrink-0" />
              <div className="text-left">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-cream-300">Awards Winner</p>
                <p className="text-[11px] text-gray-500">Best Beverage 2025</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 justify-center lg:justify-start">
              <ShieldCheck className="w-5 h-5 text-brand-gold-400 shrink-0" />
              <div className="text-left">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-cream-300">100% Pure</p>
                <p className="text-[11px] text-gray-500">Zero Artificial Thickener</p>
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5 justify-center lg:justify-start">
              <MapPin className="w-5 h-5 text-brand-gold-400 shrink-0" />
              <div className="text-left">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-cream-300">Fast Delivery</p>
                <p className="text-[11px] text-gray-500">In 20 minutes hot cities</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Visual Showcase (3D-like, Floating objects) */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          {/* Background circle decorative glow */}
          <div className="absolute w-[80%] h-[80%] rounded-full bg-gradient-to-tr from-brand-gold-500/10 to-brand-brown-600/30 blur-[50px] -z-10 animate-spin-slow"></div>

          {/* Main Hero Beverage Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: 'spring' }}
            className="relative w-full max-w-[420px] aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-brand-brown-700/60 shadow-2xl shadow-brand-brown-950/80 group"
          >
            <img
              src="/src/assets/images/hero_ma_shakes_1781753379498.jpg"
              alt="Ultimate MA Thick Shakes Trio"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Dark gradient overlap at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-end p-6">
              <span className="text-[10px] font-mono tracking-widest text-brand-gold-400 uppercase font-extrabold mb-1">
                Gourmet Dessert Gallery
              </span>
              <p className="font-display font-extrabold text-white text-xl uppercase tracking-tight">
                The Triple Crown
              </p>
              <p className="text-xs text-brand-cream-300">
                Brownie Choc ᛫ Lotus Speculoos ᛫ Alphonso Mango
              </p>
            </div>

            {/* Float badge sticker */}
            <div className="absolute top-4 right-4 bg-brand-gold-500 text-brand-brown-950 font-display font-extrabold text-xs px-3.5 py-1.5 rounded-full rotate-6 shadow-md border border-black/10">
              ₹25 OFF ON FIRST ORDER
            </div>
          </motion.div>

          {/* Floating dynamic ingredients (rendered via absolute nodes for spatial dynamism) */}
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-6 -left-6 bg-brand-brown-900 border border-brand-brown-700 p-3.5 rounded-2xl shadow-xl flex items-center gap-2 cursor-pointer hover:border-brand-gold-500 transition-colors"
          >
            <span className="text-2xl">🍫</span>
            <div className="text-left font-display">
              <p className="text-[10px] text-gray-500 font-semibold uppercase">Fudge Crumble</p>
              <p className="text-xs text-brand-cream-100 font-bold">100% Belgian Cocoa</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 15, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute -bottom-6 right-2 bg-brand-brown-900 border border-brand-brown-700 p-3.5 rounded-2xl shadow-xl flex items-center gap-2 cursor-pointer hover:border-brand-gold-500 transition-colors"
          >
            <span className="text-2xl">🍪</span>
            <div className="text-left font-display">
              <p className="text-[10px] text-gray-500 font-semibold uppercase">Biscuit Base</p>
              <p className="text-xs text-brand-cream-100 font-bold">Lotus Biscoff Crisp</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Counters Bar Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 md:mt-24 w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 bg-brand-brown-900/60 border border-brand-brown-800/80 rounded-3xl p-6 md:p-10 backdrop-blur-md">
          {/* Counter 1 */}
          <div className="text-center md:text-left flex flex-col justify-center items-center md:items-start border-b md:border-b-0 md:border-r border-brand-brown-800/80 pb-6 md:pb-0 md:pr-8 last:border-0 last:pr-0">
            <h3 className="font-display font-black text-4xl lg:text-5xl text-brand-gold-400 mb-1">
              {flavors}+
            </h3>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-cream-100 mb-1">
              Signature Flavors
            </p>
            <p className="text-xs text-gray-400 max-w-xs">
              From loaded hazelnut Ferrero to sweet saffron Gulab Jamun dessert fusions.
              Every flavor and addition crafted inside house.
            </p>
          </div>

          {/* Counter 2 */}
          <div className="text-center md:text-left flex flex-col justify-center items-center md:items-start border-b md:border-b-0 md:border-r border-brand-brown-800/80 py-6 md:py-0 md:px-8 last:border-0 last:pr-0">
            <h3 className="font-display font-black text-4xl lg:text-5xl text-brand-gold-400 mb-1">
              {locations}+
            </h3>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-cream-100 mb-1">
              Outlets Across India
            </p>
            <p className="text-xs text-gray-400 max-w-xs">
              Savor premium liquid luxury in Mumbai, Delhi, Ahmedabad, Bangalore, and growing.
              Each store designed for premium fun.
            </p>
          </div>

          {/* Counter 3 */}
          <div className="text-center md:text-left flex flex-col justify-center items-center md:items-start pt-6 md:pt-0 md:pl-8">
            <h3 className="font-display font-black text-4xl lg:text-5xl text-brand-gold-400 mb-1">
              {satisfaction}%
            </h3>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-cream-100 mb-1">
              Pure Indulgence
            </p>
            <p className="text-xs text-gray-400 max-w-xs">
              Crafted using zero artificial water dilution or vegetable fats — just premium condensed cream and authentic inputs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
