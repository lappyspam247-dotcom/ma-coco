import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquarePlus, User, Check, Quote } from 'lucide-react';
import { REVIEWS } from '../data';
import { Review } from '../types';

export default function Reviews() {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [showReviewForm, setShowReviewForm] = useState(false);
  
  // Custom review states
  const [newAuthor, setNewAuthor] = useState('');
  const [newCity, setNewCity] = useState('Mumbai');
  const [newRating, setNewRating] = useState(5);
  const [newText, setNewText] = useState('');
  const [newShakeChoice, setNewShakeChoice] = useState('Lotus Speculoos Dream');
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newText.trim()) return;

    const addedReview: Review = {
      id: `r-user-${Date.now()}`,
      author: newAuthor,
      city: newCity,
      rating: newRating,
      text: newText,
      avatarUrl: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(newAuthor)}`, // high fidelity generic avatar API
      shakeChoice: newShakeChoice
    };

    setReviewsList([addedReview, ...reviewsList]);
    setSubmittedMessage(true);

    // Reset fields
    setNewAuthor('');
    setNewText('');
    setNewRating(5);

    setTimeout(() => {
      setSubmittedMessage(false);
      setShowReviewForm(false);
    }, 2800);
  };

  return (
    <section id="reviews" className="relative py-24 bg-neutral-950 overflow-hidden">
      
      {/* Wave glow path top border line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-brown-800 to-transparent text-center"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Header */}
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-gold-400 mb-3 block">
          Customer Voice
        </span>
        <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-brand-cream-100 uppercase tracking-tight">
          Why Everyone Loves MA
        </h2>
        <div className="w-16 h-1 bg-brand-gold-500 mx-auto rounded-full mt-4 mb-4"></div>
        <p className="text-gray-400 font-sans font-light text-sm sm:text-base max-w-2xl mx-auto mb-12">
          Read real reviews from our delightful active community who have discovered what dessert-like premium thick milkshakes are supposed to feel like.
        </p>

        {/* Action button to show/hide leave review form */}
        <div className="mb-12">
          <motion.button
            onClick={() => setShowReviewForm(!showReviewForm)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-brown-900 border border-brand-brown-800 text-xs font-display font-extrabold text-brand-gold-400 hover:border-brand-gold-500 uppercase tracking-widest cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>{showReviewForm ? 'Back To Stories' : 'Share Your Experience'}</span>
          </motion.button>
        </div>

        {/* Dynamic Display Area */}
        <div className="max-w-5xl mx-auto relative min-h-[350px]">
          <AnimatePresence mode="wait">
            {showReviewForm ? (
              /* LEAVE A REVIEW FORM PANEL */
              <motion.div
                key="review-form-panel"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="max-w-lg mx-auto p-6 sm:p-8 rounded-[2rem] bg-brand-brown-900/60 border border-brand-brown-800 backdrop-blur-md text-left"
              >
                {submittedMessage ? (
                  <div className="text-center py-12 flex flex-col items-center justify-center">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-brand-brown-950 mb-4 animate-bounce">
                      <Check className="w-6 h-6 stroke-[3px]" />
                    </div>
                    <h3 className="font-display font-extrabold text-lg text-brand-cream-100 mb-2">Review Submitted Live!</h3>
                    <p className="text-xs text-gray-400 font-light max-w-xs">Your opinion has been uploaded directly to our customer feedback wall. Thank you for celebrating sweetness with us!</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitReview} className="space-y-4">
                    <h3 className="font-display font-extrabold text-lg text-brand-cream-100 mb-4 uppercase">
                      Share Your Experience
                    </h3>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1">Your Full Name</label>
                        <input
                          required
                          type="text"
                          placeholder="Riya Sharma"
                          value={newAuthor}
                          onChange={(e) => setNewAuthor(e.target.value)}
                          className="w-full text-xs text-white bg-brand-brown-950 p-3 rounded-xl border border-brand-brown-800 outline-none focus:border-brand-gold-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1">City Hub</label>
                        <select
                          value={newCity}
                          onChange={(e) => setNewCity(e.target.value)}
                          className="w-full text-xs text-white bg-brand-brown-950 p-3 rounded-xl border border-brand-brown-800 outline-none focus:border-brand-gold-500"
                        >
                          <option value="Mumbai">Mumbai</option>
                          <option value="Delhi">Delhi NCR</option>
                          <option value="Ahmedabad">Ahmedabad</option>
                          <option value="Bangalore">Bangalore</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1">Favorite Shake</label>
                        <select
                          value={newShakeChoice}
                          onChange={(e) => setNewShakeChoice(e.target.value)}
                          className="w-full text-xs text-white bg-brand-brown-950 p-3 rounded-xl border border-brand-brown-800 outline-none focus:border-brand-gold-500"
                        >
                          <option value="Ferrero Rich Hazelnut Shake">Ferrero Hazelnut</option>
                          <option value="Chocolate Lava Volcano">Chocolate Lava</option>
                          <option value="KitKat Wafer Crunch">KitKat Wafer</option>
                          <option value="Lotus Speculoos Dream">Lotus Speculoos</option>
                          <option value="Gulab Jamun Premium Fusion">Gulab Jamun Fusion</option>
                          <option value="Royal Alphonso Velvet">Alphonso Velvet</option>
                        </select>
                      </div>

                      {/* STAR SELECTION RATING */}
                      <div>
                        <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1">Sensory Rating</label>
                        <div className="flex gap-1 h-10 items-center justify-start bg-brand-brown-950 px-3 rounded-xl border border-brand-brown-800">
                          {[1, 2, 3, 4, 5].map((stars) => (
                            <button
                              key={stars}
                              type="button"
                              onClick={() => setNewRating(stars)}
                              className="focus:outline-none"
                            >
                              <Star className={`w-5 h-5 ${stars <= newRating ? 'text-brand-gold-400 fill-brand-gold-400' : 'text-gray-600'}`} />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-gray-500 uppercase mb-1">Your Honest Feedback Message</label>
                      <textarea
                        required
                        rows={3}
                        placeholder="MA serves one of the richest thick shakes I’ve ever tried. Perfect texture and amazing flavors."
                        value={newText}
                        onChange={(e) => setNewText(e.target.value)}
                        className="w-full text-xs text-white bg-brand-brown-950 p-3 rounded-xl border border-brand-brown-800 outline-none focus:border-brand-gold-500 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-gold-500 to-amber-500 text-brand-brown-950 font-display font-extrabold text-xs tracking-wider uppercase mt-2 shadow-lg shadow-brand-gold-500/20"
                    >
                      Publish Feedback LIVE
                    </button>
                  </form>
                )}
              </motion.div>
            ) : (
              /* REVIEWS GRID WALL */
              <motion.div
                key="reviews-wall-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
              >
                {reviewsList.map((review, idx) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.08, 0.4) }}
                    className="p-6 md:p-8 rounded-[2rem] bg-brand-brown-950 border border-brand-brown-800 text-left flex flex-col justify-between relative group hover:border-brand-gold-500/30 transition-all select-none"
                  >
                    {/* Quotation icon */}
                    <div className="absolute right-6 top-6 text-brand-brown-800 group-hover:text-brand-gold-500/10 transition-colors">
                      <Quote className="w-10 h-10 rotate-180" />
                    </div>

                    <div>
                      {/* Rating stars */}
                      <div className="flex gap-0.5 mb-4 text-brand-gold-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-brand-gold-400' : 'text-gray-700'}`} />
                        ))}
                      </div>

                      {/* Content text */}
                      <p className="text-brand-cream-100 text-xs sm:text-sm font-light leading-relaxed mb-6 italic z-10 relative">
                        “{review.text}”
                      </p>
                    </div>

                    {/* Review Author Bio row */}
                    <div className="flex items-center gap-3 pt-4 border-t border-brand-brown-900/80 mt-2">
                      <img
                        src={review.avatarUrl}
                        alt={review.author}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-full border border-brand-brown-800 object-cover bg-brand-brown-900"
                      />
                      <div className="text-left">
                        <span className="font-display font-extrabold text-sm text-brand-cream-100 block">
                          {review.author}
                        </span>
                        <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
                          <span>Verified Guest</span>
                          <span>᛫</span>
                          <span>{review.city}</span>
                        </div>
                      </div>

                      {/* Purchased Shake Tag */}
                      <span className="ml-auto text-[9px] bg-brand-brown-900 text-brand-gold-400 px-2 py-1 rounded-md border border-brand-brown-800 font-mono hidden sm:inline-block">
                        {review.shakeChoice}
                      </span>
                    </div>

                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
