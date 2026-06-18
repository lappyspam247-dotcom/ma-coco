import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Star, Eye, Heart, Share2, XSquare } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);
  const [likedItems, setLikedItems] = useState<Record<string, boolean>>({});

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'Behind The Scenes', label: 'Preparation (BTS)' },
    { id: 'Artisanal Preparation', label: 'Drizzle Craft' },
    { id: 'Cafe Vibe', label: 'Boutique Vibes' },
    { id: 'Signature Detail', label: 'Ingredients' }
  ];

  const filteredGallery = GALLERY_ITEMS.filter((item) => {
    return selectedCategory === 'all' || item.category === selectedCategory;
  });

  const handleToggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getAspectClass = (as: 'wide' | 'tall' | 'square') => {
    if (as === 'wide') return 'aspect-[16/10] md:col-span-2';
    if (as === 'tall') return 'aspect-[3/4] md:row-span-2';
    return 'aspect-square';
  };

  return (
    <section id="gallery" className="relative py-24 bg-neutral-950 overflow-hidden">
      
      {/* Decorative separator line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-brown-800 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Title */}
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-gold-400 mb-3 block">
          Instagram Gallery
        </span>
        <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-brand-cream-100 uppercase tracking-tight">
          Sights Worth Sharing
        </h2>
        <div className="w-16 h-1 bg-brand-gold-500 mx-auto rounded-full mt-4 mb-4"></div>
        <p className="text-gray-400 font-sans font-light text-sm sm:text-base max-w-2xl mx-auto mb-12">
          Browse through authentic snapshots of our active dessert boutiques, behind-the-scenes whipping, and rich customer smiles. Tag <strong className="text-brand-gold-400">@mathickshakes</strong> to get featured!
        </p>

        {/* Filter categories capsules row */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 max-w-3xl mx-auto">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-xs font-display font-semibold px-4.5 py-2.5 rounded-full border transition-all duration-300 ${
                  isActive
                    ? 'border-brand-gold-500 bg-brand-gold-500 text-brand-brown-950 font-black'
                    : 'border-brand-brown-800 bg-brand-brown-950/40 text-brand-cream-300 hover:text-brand-gold-400 hover:border-brand-brown-700'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Masonry / Custom Responsive Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item) => {
              const isLiked = !!likedItems[item.id];
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setActiveLightboxItem(item)}
                  className={`relative overflow-hidden rounded-3xl bg-brand-brown-950 border border-brand-brown-800/80 cursor-pointer shadow group ${getAspectClass(item.aspectRatio)}`}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />

                  {/* Dark Glassmorphic Info and Action Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                    <span className="text-[10px] font-mono text-brand-gold-400 uppercase tracking-widest bg-brand-brown-900/80 border border-brand-gold-500/10 px-2.5 py-1 rounded-md self-start">
                      {item.category}
                    </span>

                    <div className="text-left">
                      <h4 className="font-display font-extrabold text-sm text-white uppercase tracking-tight truncate mb-2">
                        {item.title}
                      </h4>

                      <div className="flex items-center justify-between border-t border-white/10 pt-3 mt-1 text-xs">
                        <span className="text-gray-400 flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5" /> Quick View
                        </span>

                        <div className="flex items-center gap-3">
                          <button
                            onClick={(e) => handleToggleLike(item.id, e)}
                            className="p-1 rounded-full text-white hover:text-red-500 active:scale-95 transition-transform"
                          >
                            <Heart className={`w-4.5 h-4.5 ${isLiked ? 'text-red-500 fill-red-500 animate-pulse' : ''}`} />
                          </button>
                          <Share2 className="w-4.5 h-4.5 text-white hover:text-brand-gold-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Live Instagram footer indicator */}
        <div className="mt-12 text-center">
          <motion.a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-brand-brown-900 border border-brand-brown-800 text-sm font-semibold text-brand-cream-100 hover:border-brand-gold-400 hover:text-brand-gold-400 transition-colors cursor-pointer"
          >
            <Instagram className="w-4.5 h-4.5 text-brand-gold-400" />
            <span>Join @MAThickShakes Community</span>
          </motion.a>
        </div>

      </div>

      {/* DYNAMIC LIGHTBOX OVERLAY */}
      <AnimatePresence>
        {activeLightboxItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md cursor-zoom-out"
            onClick={() => setActiveLightboxItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="relative w-full max-w-4xl max-h-[85vh] overflow-hidden rounded-3xl bg-brand-brown-950 border border-brand-brown-800 flex flex-col md:flex-row cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button top-right */}
              <button
                onClick={() => setActiveLightboxItem(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/65 text-gray-400 hover:text-white hover:scale-105 transition-all"
              >
                ✕
              </button>

              {/* Photo Area */}
              <div className="w-full md:w-[65%] h-[40vh] md:h-[70vh] bg-neutral-900 border-r border-brand-brown-900">
                <img
                  src={activeLightboxItem.imageUrl}
                  alt={activeLightboxItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text Meta Area */}
              <div className="w-full md:w-[35%] p-6 sm:p-8 flex flex-col justify-between bg-brand-brown-950">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-brand-gold-400 uppercase font-extrabold block mb-2">
                    {activeLightboxItem.category}
                  </span>
                  <h3 className="font-display font-black text-xl text-brand-cream-100 uppercase mb-4">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed mb-6">
                    A beautiful snippet of our brand heritage. Whipped meticulously to ensure premium dessert textures. Share this or order the match online right away!
                  </p>
                </div>

                <div className="border-t border-brand-brown-900/85 pt-6 space-y-4 text-xs font-mono">
                  <div className="flex justify-between items-center text-gray-500">
                    <span>Double Glazed Prep</span>
                    <span className="text-brand-cream-200">100% Chef Verified</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-500">
                    <span>Status</span>
                    <span className="text-brand-gold-400 text-right">Trending On Instagram</span>
                  </div>

                  <button
                    onClick={() => {
                      setActiveLightboxItem(null);
                      const element = document.getElementById('menu');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-gold-500 to-amber-500 text-brand-brown-950 font-display font-extrabold text-xs tracking-wider uppercase text-center mt-4"
                  >
                    Go Order Shakes
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
