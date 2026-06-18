import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube, Send, CheckCircle2, ChevronRight } from 'lucide-react';

interface ContactOrderProps {
  onOrderClick: () => void;
}

export default function ContactOrder({ onOrderClick }: ContactOrderProps) {
  // Contact state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formMsg, setFormMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formPhone.trim()) return;

    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsComplete(true);

      // reset
      setFormName('');
      setFormEmail('');
      setFormPhone('');
      setFormMsg('');

      // timeout success panel
      setTimeout(() => {
        setIsComplete(false);
      }, 3500);
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-24 bg-neutral-950 overflow-hidden">
      
      {/* Curved glowing gold background node */}
      <div className="absolute bottom-[-10%] right-[30%] w-[350px] h-[350px] rounded-full bg-brand-gold-500/5 blur-[120px] -z-10 animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core Conversion Taglines Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-gold-400 mb-3 block">
            Begin Indulging Today
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-brand-cream-100 uppercase tracking-tight leading-none mb-4">
            Bring Happiness, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold-400 to-amber-500">
              One Thick Shake At A Time
            </span>
          </h2>
          <div className="w-16 h-1 bg-brand-gold-500 mx-auto rounded-full my-4"></div>
          <p className="text-gray-400 font-sans font-light text-sm sm:text-base max-w-2xl mx-auto">
            Ready to experience the thickest, richest, most delicious shakes? Drop us a catering request, query, or order direct and let us make your day memorable.
          </p>
        </div>

        {/* Form and Contact Meta Info Box Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
          
          {/* Brand Info & Address Details Panel (Left Column) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10 rounded-[2rem] bg-brand-brown-950 border border-brand-brown-800 text-left relative overflow-hidden">
            {/* Top gold line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-gold-500 to-amber-500" />

            <div className="space-y-8">
              <div>
                <h3 className="font-display font-extrabold text-2xl text-brand-cream-100 uppercase mb-2">MA Headquarters</h3>
                <p className="text-gray-400 text-xs sm:text-sm font-light">MA Culinary Holdings Private Limited. Sourcing organic premium milk gelato and candy additives since 2023.</p>
              </div>

              {/* Direct Address List */}
              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-brown-900 border border-brand-brown-800 flex items-center justify-center shrink-0 text-brand-gold-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-display font-bold text-xs text-brand-cream-100 uppercase">Premium Office</span>
                    <p className="text-xs text-gray-400 leading-relaxed">Carter Road Promenade, Bandra West, Mumbai — 400050</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-brown-900 border border-brand-brown-800 flex items-center justify-center shrink-0 text-brand-gold-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-display font-bold text-xs text-brand-cream-100 uppercase">Inquire Email</span>
                    <p className="text-xs text-gray-400 hover:text-brand-gold-400 transition-colors">hello@mathickshakes.live</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-brown-900 border border-brand-brown-800 flex items-center justify-center shrink-0 text-brand-gold-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-display font-bold text-xs text-brand-cream-100 uppercase">Support Phone</span>
                    <p className="text-xs text-gray-400 leading-relaxed">+91 98765 43210 (11:00 AM — Late Night)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Platforms Links */}
            <div className="mt-10 pt-8 border-t border-brand-brown-900">
              <p className="text-[10px] mt-1 text-gray-500 font-mono uppercase tracking-widest mb-4">Follow the sweetness stream</p>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-11 h-11 rounded-xl bg-brand-brown-900 border border-brand-brown-800 flex items-center justify-center text-brand-cream-200 hover:bg-brand-gold-500 hover:text-brand-brown-950 hover:scale-105 transition-all"
                  aria-label="Instagram link"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-11 h-11 rounded-xl bg-brand-brown-900 border border-brand-brown-800 flex items-center justify-center text-brand-cream-200 hover:bg-brand-gold-500 hover:text-brand-brown-950 hover:scale-105 transition-all"
                  aria-label="Facebook link"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-11 h-11 rounded-xl bg-brand-brown-900 border border-brand-brown-800 flex items-center justify-center text-brand-cream-200 hover:bg-brand-gold-500 hover:text-brand-brown-950 hover:scale-105 transition-all"
                  aria-label="YouTube link"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Interactive Form Panel (Right Column) */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-[2rem] bg-brand-brown-900/40 border border-brand-brown-800 backdrop-blur-sm relative flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {isComplete ? (
                <motion.div
                  key="success-form-msg"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="my-auto text-center py-12 flex flex-col items-center justify-center"
                >
                  <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-brand-brown-950 mb-4 shadow-xl shadow-green-500/10 animate-bounce">
                    <CheckCircle2 className="w-8 h-8 stroke-[3.5px]" />
                  </div>
                  <h3 className="font-display font-black text-2xl text-brand-cream-100 uppercase mb-2 tracking-tight">Message Received!</h3>
                  <p className="text-sm text-gray-400 font-light max-w-sm">
                    Thank you, <strong className="text-white">chef</strong>. Your support query has been dispatched directly. Our brand customer team will call your registered phone in 15 minutes.
                  </p>
                </motion.div>
              ) : (
                <form key="contact-form-self" onSubmit={handleSendMessage} className="space-y-5">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-brand-cream-100 uppercase">Corporate, Catering, or Customer Query</h3>
                    <p className="text-xs text-gray-500 mt-1">Submit your details and we will respond instantly.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1">Your Full Name *</label>
                      <input
                        required
                        type="text"
                        placeholder="Riya Sharma"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full text-xs text-white bg-brand-brown-950 placeholder-gray-600 p-3.5 rounded-xl border border-brand-brown-800 outline-none focus:border-brand-gold-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1">Email Address *</label>
                      <input
                        required
                        type="email"
                        placeholder="riya@gmail.com"
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        className="w-full text-xs text-white bg-brand-brown-950 placeholder-gray-600 p-3.5 rounded-xl border border-brand-brown-800 outline-none focus:border-brand-gold-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1">Registered Mobile Number *</label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      className="w-full text-xs text-white bg-brand-brown-950 placeholder-gray-600 p-3.5 rounded-xl border border-brand-brown-800 outline-none focus:border-brand-gold-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1">Detailed Message or Event Requirements *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Write your beautiful query (or tell us about catering splits!)..."
                      value={formMsg}
                      onChange={(e) => setFormMsg(e.target.value)}
                      className="w-full text-xs text-white bg-brand-brown-950 placeholder-gray-600 p-3.5 rounded-xl border border-brand-brown-800 outline-none focus:border-brand-gold-500 resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-2">
                    <p className="text-[10px] text-gray-500 font-sans">
                      * Strictly respecting your data privacy rules.
                    </p>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-brand-gold-500 to-amber-500 text-brand-brown-950 font-display font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-brand-gold-500/10 hover:from-brand-gold-400 hover:to-amber-400 transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4 stroke-[2.5px]" />
                      <span>{isSubmitting ? 'Sending Request...' : 'Send Message'}</span>
                    </button>
                  </div>
                </form>
              )}
            </AnimatePresence>

            <div className="border-t border-brand-brown-900 mt-8 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] block text-gray-500 font-mono uppercase">Immediate Craving?</span>
                <span className="font-display font-black text-sm text-brand-cream-100 uppercase">Spun to order right now!</span>
              </div>
              <button
                onClick={onOrderClick}
                className="px-5 py-3 rounded-xl bg-brand-brown-900 border border-brand-gold-500/20 text-brand-gold-400 font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-brand-brown-800"
              >
                <span>Launch Direct Order</span> <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
