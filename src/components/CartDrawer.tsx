import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ArrowRight, ShieldCheck, Ticket, Calendar, Utensils, Check } from 'lucide-react';
import { MenuItem } from '../types';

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

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoAppliedMsg, setPromoAppliedMsg] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSucceeded, setCheckoutSucceeded] = useState(false);

  // Delivery options
  const [addressLine, setAddressLine] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  const calculateItemPrice = (ci: CartItem) => {
    let price = ci.item.price;
    if (ci.customization?.extraBrownie) price += 45;
    if (ci.customization?.extraSauce) price += 20;
    if (ci.customization?.extraWhip) price += 15;
    return price * ci.quantity;
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, ci) => acc + calculateItemPrice(ci), 0);
  };

  const handleApplyPromo = () => {
    const formattedCode = promoCode.trim().toUpperCase();
    if (formattedCode === 'THICKNESS25') {
      setPromoDiscount(25);
      setPromoAppliedMsg('Voucher code THICKNESS25 applied successfully! (₹25 Off)');
    } else if (formattedCode === 'FIRSTLOVE') {
      const discountVal = Math.round(calculateSubtotal() * 0.15);
      setPromoDiscount(discountVal);
      setPromoAppliedMsg(`Promo code FIRSTLOVE applied! (15% Off - ₹${discountVal})`);
    } else {
      setPromoAppliedMsg('Invalid voucher code. Try "THICKNESS25" or "FIRSTLOVE"!');
      setTimeout(() => setPromoAppliedMsg(''), 3000);
    }
  };

  // Math totals
  const subtotal = calculateSubtotal();
  const taxGst = Math.round(subtotal * 0.05); // 5% GST for normal restaurant beverage delivery
  const deliveryCharge = subtotal > 400 || subtotal === 0 ? 0 : 35;
  const grandTotal = Math.max(0, subtotal + taxGst + deliveryCharge - promoDiscount);

  const handleStartCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0 || !customerName.trim() || !customerPhone.trim() || !addressLine.trim()) return;

    setIsCheckingOut(true);

    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutSucceeded(true);
      
      setTimeout(() => {
        setCheckoutSucceeded(false);
        onClearCart();
        onClose();
        // Reset local form states
        setCustomerName('');
        setCustomerPhone('');
        setAddressLine('');
        setPromoCode('');
        setPromoDiscount(0);
        setPromoAppliedMsg('');
      }, 4000);
    }, 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop screen filter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black backdrop-blur-sm cursor-pointer"
          />

          {/* Drawer content holder panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="absolute top-0 bottom-0 right-0 w-full max-w-md bg-brand-brown-950 border-l border-brand-brown-800 shadow-2xl flex flex-col z-10"
          >
            {/* Header */}
            <div className="p-6 border-b border-brand-brown-900 flex items-center justify-between bg-brand-brown-900/40">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-brand-gold-500 animate-pulse"></span>
                <h3 className="font-display font-black text-lg text-brand-cream-100 uppercase tracking-tight">Your Dessert Bag</h3>
                <span className="text-xs text-gray-500">({cartItems.length} items)</span>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Close cart"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Check if already succeeded */}
            {checkoutSucceeded ? (
              <div className="flex-grow flex flex-col items-center justify-center p-8 text-center bg-brand-brown-950">
                {/* Shake Spin Loading Animation Mockup */}
                <div className="relative w-28 h-28 mb-6 flex items-center justify-center">
                  <span className="absolute inset-0 rounded-full border-4 border-dashed border-brand-gold-500 animate-spin"></span>
                  <span className="text-5xl">🥤</span>
                </div>
                <h3 className="font-display font-black text-2xl text-brand-gold-400 uppercase tracking-tight mb-2">Order Confirmed!</h3>
                <p className="text-brand-cream-100 font-extrabold text-sm mb-1">Our master cream chefs are active.</p>
                <p className="text-xs text-gray-400 font-light max-w-xs leading-relaxed">
                  Your premium thick shake is being slow-spun and double-glazed with biscuit crumbles. Delivery driver dispatched to <span className="text-white font-medium">{addressLine}</span>!
                </p>
                
                <div className="mt-8 p-4 bg-brand-brown-900 border border-brand-brown-850 rounded-2xl w-full max-w-xs space-y-2 text-xs font-mono text-left">
                  <div className="flex justify-between text-gray-500">
                    <span>Order Hash</span>
                    <span className="text-brand-cream-200">#MA-{(9000 + Math.floor(Math.random() * 1000))}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Preparation Method</span>
                    <span className="text-brand-gold-400">Extreme Spoonable</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Estimated Arrival</span>
                    <span className="text-green-500">22 minutes</span>
                  </div>
                </div>
              </div>
            ) : isCheckingOut ? (
              <div className="flex-grow flex flex-col items-center justify-center p-8 text-center bg-brand-brown-950">
                <div className="w-12 h-12 rounded-full border-4 border-t-brand-gold-500 border-r-brand-gold-500 border-b-transparent border-l-transparent animate-spin mb-4" />
                <h4 className="font-display font-bold text-lg text-brand-cream-100 uppercase">Securing Your Order...</h4>
                <p className="text-xs text-gray-500">Establishing transaction with MA kitchen dispatch...</p>
              </div>
            ) : (
              /* MAIN SHOPPING BAG AND FORM VIEWS */
              <>
                <div className="flex-grow overflow-y-auto p-6 space-y-6">
                  {cartItems.length === 0 ? (
                    <div className="text-center py-16 flex flex-col items-center justify-center space-y-4">
                      <span className="text-5xl opacity-40">🍨</span>
                      <h4 className="font-display font-extrabold text-brand-cream-100">Your bag is empty!</h4>
                      <p className="text-xs text-gray-500 max-w-xs leading-relaxed">Browse our signature loaded chocolate or fruit specials menu and customizer select toppings to add luxury here.</p>
                      <button
                        onClick={onClose}
                        className="py-2.5 px-5 rounded-xl bg-brand-brown-900 border border-brand-brown-800 text-xs font-semibold text-brand-gold-400 uppercase tracking-widest"
                      >
                        Let’s Add Shakes
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Items List */}
                      <div className="space-y-4">
                        <p className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">Items being spun</p>
                        {cartItems.map((ci) => {
                          const customCost = 
                            (ci.customization?.extraBrownie ? 45 : 0) + 
                            (ci.customization?.extraSauce ? 20 : 0) + 
                            (ci.customization?.extraWhip ? 15 : 0);
                          const totalItemPrice = (ci.item.price + customCost) * ci.quantity;

                          return (
                            <div key={ci.cartId} className="flex gap-4 p-4 rounded-2xl bg-brand-brown-900/50 border border-brand-brown-900 flex-col sm:flex-row">
                              
                              {/* Left Thumbnail */}
                              <img
                                src={ci.item.imageUrl}
                                alt={ci.item.name}
                                className="w-14 h-14 rounded-xl object-cover shrink-0"
                              />

                              {/* Center Title / Customizations */}
                              <div className="flex-grow text-left">
                                <h4 className="font-display font-extrabold text-sm text-brand-cream-100 mb-1 leading-snug">{ci.item.name}</h4>
                                <p className="text-[10px] text-gray-500 mb-2">Base: ₹{ci.item.price}</p>
                                
                                {/* Custom toppings indicators */}
                                {ci.customization && (ci.customization.extraBrownie || ci.customization.extraSauce || ci.customization.extraWhip) && (
                                  <div className="flex flex-wrap gap-1 mb-2">
                                    {ci.customization.extraBrownie && <span className="text-[8px] bg-brand-brown-950 text-brand-gold-400 px-1.5 py-0.5 rounded border border-brand-gold-500/10">+ Triple Fudge (+₹45)</span>}
                                    {ci.customization.extraSauce && <span className="text-[8px] bg-brand-brown-950 text-brand-gold-400 px-1.5 py-0.5 rounded border border-brand-gold-500/10">+ Hot Glaze (+₹20)</span>}
                                    {ci.customization.extraWhip && <span className="text-[8px] bg-brand-brown-950 text-brand-gold-400 px-1.5 py-0.5 rounded border border-brand-gold-500/10">+ Dairy Swirl (+₹15)</span>}
                                  </div>
                                )}

                                {/* Qty Multiplier Controls */}
                                <div className="flex items-center gap-3">
                                  <div className="flex items-center rounded-lg border border-brand-brown-800 bg-brand-brown-950 px-1">
                                    <button
                                      type="button"
                                      onClick={() => onUpdateQty(ci.cartId, -1)}
                                      className="px-2 py-1 text-gray-400 hover:text-white transition-colors"
                                    >
                                      -
                                    </button>
                                    <span className="text-xs text-brand-cream-100 font-extrabold px-1.5">{ci.quantity}</span>
                                    <button
                                      type="button"
                                      onClick={() => onUpdateQty(ci.cartId, 1)}
                                      className="px-2 py-1 text-gray-400 hover:text-white transition-colors"
                                    >
                                      +
                                    </button>
                                  </div>

                                  <button
                                    onClick={() => onRemoveItem(ci.cartId)}
                                    className="text-gray-500 hover:text-red-400 p-1.5 rounded-lg hover:bg-white/5 transition-colors"
                                    aria-label="Remove item"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>

                              {/* Right calculated individual price */}
                              <div className="text-right flex flex-col justify-between items-end sm:h-full">
                                <span className="font-display font-black text-sm text-brand-gold-400">
                                  ₹{totalItemPrice}
                                </span>
                              </div>

                            </div>
                          );
                        })}
                      </div>

                      {/* Distance Promo Codes Code Block */}
                      <div className="border-t border-brand-brown-900 pt-6">
                        <p className="text-[10px] font-mono tracking-widest text-gray-500 uppercase mb-2 text-left">Coupon Voucher Codes</p>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Enter: THICKNESS25 or FIRSTLOVE"
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value)}
                            className="flex-grow text-xs text-white bg-brand-brown-900 placeholder-gray-600 p-3 rounded-xl border border-brand-brown-800 outline-none focus:border-brand-gold-500"
                          />
                          <button
                            type="button"
                            onClick={handleApplyPromo}
                            className="bg-brand-brown-900 hover:bg-brand-brown-850 text-brand-gold-400 border border-brand-brown-800 px-4 rounded-xl font-display font-bold text-xs uppercase"
                          >
                            Apply
                          </button>
                        </div>
                        {promoAppliedMsg && (
                          <p className="text-[10px] text-brand-gold-400 text-left mt-1.5 font-mono">
                            {promoAppliedMsg}
                          </p>
                        )}
                      </div>

                      {/* Delivery Address Details Form */}
                      <form onSubmit={handleStartCheckout} className="border-t border-brand-brown-900 pt-6 text-left space-y-4">
                        <p className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">Instant Dispatch Address</p>
                        
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[9px] font-mono text-gray-500 uppercase mb-1">Your Name</label>
                            <input
                              required
                              type="text"
                              placeholder="Ananya"
                              value={customerName}
                              onChange={(e) => setCustomerName(e.target.value)}
                              className="w-full text-xs text-white bg-brand-brown-900 p-3 rounded-xl border border-brand-brown-800 outline-none focus:border-brand-gold-500"
                            />
                          </div>

                          <div>
                            <label className="block text-[9px] font-mono text-gray-500 uppercase mb-1">Mobile No</label>
                            <input
                              required
                              type="tel"
                              placeholder="+91 9988..."
                              value={customerPhone}
                              onChange={(e) => setCustomerPhone(e.target.value)}
                              className="w-full text-xs text-white bg-brand-brown-900 p-3 rounded-xl border border-brand-brown-800 outline-none focus:border-brand-gold-400"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[9px] font-mono text-gray-500 uppercase mb-1">Complete Delivery House/Hub Address</label>
                          <input
                            required
                            type="text"
                            placeholder="Flat 204, Carter Promenade Road, Bandra West"
                            value={addressLine}
                            onChange={(e) => setAddressLine(e.target.value)}
                            className="w-full text-xs text-white bg-brand-brown-900 p-3 rounded-xl border border-brand-brown-800 outline-none focus:border-brand-gold-500"
                          />
                        </div>

                        {/* Order Confirmation CTA */}
                        {subtotal > 0 && (
                          <button
                            type="submit"
                            className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-gold-500 to-amber-500 text-brand-brown-950 font-display font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg shadow-brand-gold-500/20"
                          >
                            <span>Place Indulgent Shake Order</span>
                            <ArrowRight className="w-4 h-4 stroke-[2.5px]" />
                          </button>
                        )}
                      </form>

                    </>
                  )}
                </div>

                {/* Totals computation footer summary */}
                {subtotal > 0 && (
                  <div className="bg-brand-brown-950 border-t border-brand-brown-900 p-6 space-y-2.5 text-xs text-left font-sans">
                    <div className="flex justify-between text-gray-400">
                      <span>Bag Subtotal</span>
                      <span className="text-brand-cream-100">₹{subtotal}</span>
                    </div>

                    {promoDiscount > 0 && (
                      <div className="flex justify-between text-brand-gold-400">
                        <span>Campaign Discount</span>
                        <span>-₹{promoDiscount}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-gray-400">
                      <span>Beverage GST (5%)</span>
                      <span className="text-brand-cream-100">+₹{taxGst}</span>
                    </div>

                    <div className="flex justify-between text-gray-400">
                      <span>Packaging & Delivery Charge</span>
                      <span className="text-brand-cream-100">
                        {deliveryCharge === 0 ? <strong className="text-green-500 uppercase text-[10px]">Free Delivery</strong> : `+₹${deliveryCharge}`}
                      </span>
                    </div>

                    <div className="border-t border-brand-brown-900/90 pt-3 mt-1.5 flex justify-between items-center text-sm">
                      <span className="font-display font-bold text-brand-cream-100 uppercase text-xs">Total Net Amount</span>
                      <span className="font-display font-black text-xl text-brand-gold-400">
                        ₹{grandTotal}
                      </span>
                    </div>

                    <div className="pt-2 flex items-center gap-2 justify-center text-[10px] text-gray-500">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Secured Culinary Pipeline ᛫ Deliver in 25 mins</span>
                    </div>
                  </div>
                )}
              </>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
