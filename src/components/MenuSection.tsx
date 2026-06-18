import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, Star, ShoppingBag, Check, Flame, ChevronRight } from 'lucide-react';
import { MenuItem } from '../types';
import { SIGNATURE_ITEMS } from '../data';

interface MenuSectionProps {
  onAddItemToCart: (item: MenuItem, customization?: { extraBrownie?: boolean; extraSauce?: boolean; extraWhip?: boolean }) => void;
}

export default function MenuSection({ onAddItemToCart }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCustomizer, setSelectedCustomizer] = useState<MenuItem | null>(null);

  // Customization toppings state
  const [custom褐ExtraBrownie, setCustomExtraBrownie] = useState(false);
  const [customExtraSauce, setCustomExtraSauce] = useState(false);
  const [customExtraWhip, setCustomExtraWhip] = useState(false);

  const categories = [
    { id: 'all', label: 'All Shakes' },
    { id: 'Chocolate loaded', label: 'Chocolate Loaded' },
    { id: 'Indulgence', label: 'Premium Indulgence' },
    { id: 'Classic & Fusion', label: 'Desi Fusion' },
    { id: 'Fruit specials', label: 'Fresh Fruits' }
  ];

  const filteredItems = SIGNATURE_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleOpenCustomizer = (item: MenuItem) => {
    setSelectedCustomizer(item);
    setCustomExtraBrownie(false);
    setCustomExtraSauce(false);
    setCustomExtraWhip(false);
  };

  const handleConfirmCustomization = () => {
    if (selectedCustomizer) {
      onAddItemToCart(selectedCustomizer, {
        extraBrownie: custom褐ExtraBrownie,
        extraSauce: customExtraSauce,
        extraWhip: customExtraWhip
      });
      setSelectedCustomizer(null);
    }
  };

  return (
    <section id="menu" className="relative py-24 bg-neutral-950">
      
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-brown-800 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Title Group */}
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-gold-400 mb-3 block">
          Our Curated Menu
        </span>
        <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl mb-4 text-brand-cream-100 uppercase tracking-tight">
          Explore Our Thick Masterpieces
        </h2>
        <div className="w-16 h-1 bg-brand-gold-500 mx-auto rounded-full mb-8"></div>
        <p className="text-gray-400 max-w-2xl mx-auto font-sans font-light text-sm sm:text-base mb-12">
          Hand-spun dense cream blended with premium sweets, seasonal high-quality pulps, and baked crust crumbles. Every shake is a complete gourmet dessert experience.
        </p>

        {/* Filter Bar Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 bg-brand-brown-900/40 p-4 border border-brand-brown-800/80 rounded-3xl backdrop-blur-sm max-w-5xl mx-auto">
          
          {/* Tabs Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full md:w-auto">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`text-xs sm:text-sm font-display font-semibold px-4.5 py-2.5 rounded-xl transition-all duration-300 relative ${
                    isActive ? 'text-brand-brown-950 font-extrabold' : 'text-brand-cream-300 hover:text-brand-gold-400 hover:bg-white/5'
                  }`}
                >
                  <span className="relative z-10">{cat.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="menuActiveTabGlow"
                      className="absolute inset-0 bg-brand-gold-500 rounded-xl"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-500">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search ingredients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs sm:text-sm text-brand-cream-100 bg-brand-brown-950 placeholder-gray-500 py-2.5 pl-10 pr-4 rounded-xl border border-brand-brown-800 outline-none focus:border-brand-gold-500 transition-colors"
            />
          </div>
        </div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto text-left"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6 }}
                className="relative flex flex-col h-full rounded-[2rem] bg-brand-brown-950 border border-brand-brown-800/80 overflow-hidden shadow-xl hover:shadow-2xl hover:border-brand-gold-500/40 group"
              >
                {/* Product Zooming Photo Layer */}
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-brand-brown-900 border-b border-brand-brown-900">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  {/* Decorative tag overlay */}
                  {item.tag && (
                    <span className="absolute top-4 left-4 text-[10px] font-display font-extrabold text-brand-brown-950 bg-brand-gold-400 px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                      {item.tag}
                    </span>
                  )}
                  {/* Fluid density tag */}
                  <span className="absolute bottom-4 right-4 text-[10px] bg-black/70 backdrop-blur-md text-brand-cream-100 px-2.5 py-1 rounded-lg font-mono tracking-widest uppercase border border-white/5">
                    100% thick
                  </span>
                </div>

                {/* Info Content Block */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Rating + Price Header */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-brand-cream-400 text-xs font-mono font-medium tracking-wide">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-1 bg-brand-brown-900 px-2 py-0.5 rounded-md text-[11px] text-brand-gold-400 border border-brand-brown-800">
                      <Star className="w-3 h-3 fill-brand-gold-400 text-brand-gold-400" />
                      <span>{item.rating}</span>
                    </div>
                  </div>

                  {/* Product Title */}
                  <h3 className="font-display font-extrabold text-lg text-brand-cream-100 mb-2 group-hover:text-brand-gold-400 transition-colors">
                    {item.name}
                  </h3>

                  {/* Flavor Description */}
                  <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed mb-4 line-clamp-2">
                    {item.description}
                  </p>

                  {/* Ingredients Spans */}
                  <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                    {item.ingredients.map((ing) => (
                      <span key={ing} className="text-[10px] bg-brand-brown-900 text-brand-cream-300 px-2 py-0.5 rounded-md border border-brand-brown-800">
                        {ing}
                      </span>
                    ))}
                  </div>

                  {/* Quality Dials */}
                  {item.stats && (
                    <div className="space-y-2 border-t border-brand-brown-900 pt-4 mb-4 select-none">
                      <div className="flex justify-between items-center text-[10px] font-mono text-gray-500 uppercase">
                        <span>Sweetness</span>
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((lvl) => (
                            <span key={lvl} className={`w-2 h-1.5 rounded-full ${lvl <= item.stats!.sweetness ? 'bg-amber-500' : 'bg-brand-brown-800'}`} />
                          ))}
                        </div>
                      </div>
                      <div className="flex justify-between items-center text-[10px] font-mono text-gray-500 uppercase">
                        <span>Thickness Dial</span>
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((lvl) => (
                            <span key={lvl} className={`w-2 h-1.5 rounded-full ${lvl <= item.stats!.thickness ? 'bg-brand-gold-500' : 'bg-brand-brown-800'}`} />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Price + Action Button */}
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-brand-brown-900">
                    <div>
                      <span className="text-[10px] block text-gray-500 font-mono tracking-wider uppercase">Price</span>
                      <span className="font-display font-black text-lg text-brand-gold-400">₹{item.price}</span>
                    </div>

                    <motion.button
                      onClick={() => handleOpenCustomizer(item)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="cursor-pointer py-2 px-4 rounded-xl bg-gradient-to-r from-brand-gold-500 to-amber-500 text-brand-brown-950 font-display font-extrabold text-xs tracking-wider flex items-center gap-2 shadow-lg shadow-brand-gold-500/10 group-hover:from-brand-gold-400 group-hover:to-amber-400"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 stroke-[2.5px]" />
                      <span>Order Now</span>
                    </motion.button>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredItems.length === 0 && (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-sm italic font-light">No premium shakes match your exact query. Try refining your keywords!</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* QUICK CUSTOMIZATION MODAL POPUP */}
      <AnimatePresence>
        {selectedCustomizer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="w-full max-w-lg bg-brand-brown-950 border border-brand-brown-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden"
            >
              {/* Gold gradient glow banner decoration */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-gold-500 to-amber-500" />
              
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-brand-gold-400 uppercase font-extrabold block mb-1">
                    Customizer Hub ᛫ MA Special
                  </span>
                  <h3 className="font-display font-extrabold text-xl text-brand-cream-100">
                    Customize “{selectedCustomizer.name}”
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedCustomizer(null)}
                  className="p-1 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Product Card Micro Spec */}
              <div className="flex gap-4 p-4 rounded-2xl bg-brand-brown-900 border border-brand-brown-800/80 mb-6">
                <img
                  src={selectedCustomizer.imageUrl}
                  alt={selectedCustomizer.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div className="flex-grow flex flex-col justify-center">
                  <p className="text-xs text-gray-400 font-light line-clamp-2 mb-1">{selectedCustomizer.description}</p>
                  <p className="text-sm font-display font-extrabold text-brand-gold-400">₹{selectedCustomizer.price}</p>
                </div>
              </div>

              {/* Toppings Checklist */}
              <div className="space-y-3 mb-8">
                <p className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-2">Elevate with premium additions</p>
                
                {/* Checkbox 1 */}
                <label className="flex items-center justify-between p-3.5 rounded-xl border border-brand-brown-800 hover:border-brand-gold-500/30 bg-brand-brown-900/30 cursor-pointer select-none transition-colors">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={custom褐ExtraBrownie}
                      onChange={(e) => setCustomExtraBrownie(e.target.checked)}
                      className="accent-brand-gold-500 w-4.5 h-4.5 cursor-pointer rounded"
                    />
                    <div className="text-left">
                      <span className="text-xs sm:text-sm font-semibold text-brand-cream-100">Triple Baked Fudge Brownie Block</span>
                      <p className="text-[10px] text-gray-500">Adds incredible chewy texture</p>
                    </div>
                  </div>
                  <span className="text-xs font-display font-bold text-brand-gold-400">+₹45</span>
                </label>

                {/* Checkbox 2 */}
                <label className="flex items-center justify-between p-3.5 rounded-xl border border-brand-brown-800 hover:border-brand-gold-500/30 bg-brand-brown-900/30 cursor-pointer select-none transition-colors">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={customExtraSauce}
                      onChange={(e) => setCustomExtraSauce(e.target.checked)}
                      className="accent-brand-gold-500 w-4.5 h-4.5 cursor-pointer rounded"
                    />
                    <div className="text-left">
                      <span className="text-xs sm:text-sm font-semibold text-brand-cream-100">Extra Hot Caramel/Cocoa Drizzle</span>
                      <p className="text-[10px] text-gray-500">Double glazed wall layering</p>
                    </div>
                  </div>
                  <span className="text-xs font-display font-bold text-brand-gold-400">+₹20</span>
                </label>

                {/* Checkbox 3 */}
                <label className="flex items-center justify-between p-3.5 rounded-xl border border-brand-brown-800 hover:border-brand-gold-500/30 bg-brand-brown-900/30 cursor-pointer select-none transition-colors">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={customExtraWhip}
                      onChange={(e) => setCustomExtraWhip(e.target.checked)}
                      className="accent-brand-gold-500 w-4.5 h-4.5 cursor-pointer rounded"
                    />
                    <div className="text-left">
                      <span className="text-xs sm:text-sm font-semibold text-brand-cream-100">Thick Dairy Whipped Cream Swirl</span>
                      <p className="text-[10px] text-gray-500">Cloud top finish with cookie dust</p>
                    </div>
                  </div>
                  <span className="text-xs font-display font-bold text-brand-gold-400">+₹15</span>
                </label>
              </div>

              {/* Total Calculation & CTA */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-brand-brown-900">
                <div className="text-center sm:text-left">
                  <span className="text-[10px] block text-gray-500 font-mono uppercase">Calculated Total</span>
                  <span className="font-display font-black text-2xl text-brand-gold-400">
                    ₹{selectedCustomizer.price + 
                      (custom褐ExtraBrownie ? 45 : 0) + 
                      (customExtraSauce ? 20 : 0) + 
                      (customExtraWhip ? 15 : 0)
                    }
                  </span>
                </div>

                <div className="flex gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => setSelectedCustomizer(null)}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl border border-brand-brown-800 text-brand-cream-300 font-display text-xs font-medium hover:bg-white/5"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmCustomization}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-brand-gold-500 to-amber-500 text-brand-brown-950 font-display font-black text-xs uppercase tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-brand-gold-500/20"
                  >
                    <ShoppingBag className="w-4 h-4 stroke-[2.5px]" />
                    Add Indulgence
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
