import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MessageCircle, Send, Bookmark, Instagram, Users, Sparkles, Check } from 'lucide-react';

export default function SignatureExperience() {
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const [likes, setLikes] = useState([1420, 938, 2011]);
  const [hasLiked, setHasLiked] = useState([false, false, false]);

  const stories = [
    {
      user: 'priya.eats',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      shake: 'Lotus Biscoff Crumble Shake',
      phrase: 'Sunday indulgence sorted! Literal gravity-defying richness. 🤤🍨 #MAThickShakes #LotusSpeculoos',
      imageUrl: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80'
    },
    {
      user: 'the.foodie.couple',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      shake: 'Chocolate Lava Volcano',
      phrase: 'Double chocolate brownies chunks packed so dense we had to use a spoon. 🍫🔥 This is insane. @mathickshakes',
      imageUrl: 'https://images.unsplash.com/photo-1600718374662-0483d2b9da44?auto=format&fit=crop&w=600&q=80'
    },
    {
      user: 'ananya.iyer',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      shake: 'Gulab Jamun Rabdi Shake',
      phrase: 'A fusion made in heaven! Actual cardamomy Gulab Jamun chunks blended slow with pistachios! 🇮🇳✨ #SweetTooth',
      imageUrl: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const handleToggleLike = (idx: number) => {
    const updatedLikes = [...likes];
    const updatedHasLiked = [...hasLiked];

    if (updatedHasLiked[idx]) {
      updatedLikes[idx] -= 1;
      updatedHasLiked[idx] = false;
    } else {
      updatedLikes[idx] += 1;
      updatedHasLiked[idx] = true;
    }

    setLikes(updatedLikes);
    setHasLiked(updatedHasLiked);
  };

  return (
    <section id="experience" className="relative py-24 bg-neutral-950 overflow-hidden">
      
      {/* Decorative vertical lines */}
      <div className="absolute right-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-brand-brown-800/40 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Dynamic Interactive Instagram Post/Story Frame Box (Left Column) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
            <span className="font-mono text-[10px] text-brand-gold-400 tracking-widest uppercase mb-1 font-bold">
              📷 Interactive Brand Sandbox
            </span>

            {/* Instagram phone mockup layout container */}
            <div className="w-full max-w-[370px] bg-neutral-950 rounded-[2.5rem] border-8 border-brand-brown-900 shadow-2xl shadow-black/80 overflow-hidden text-white font-sans">
              
              {/* Instagram App Header Mockup */}
              <div className="px-4 py-3 border-b border-brand-brown-900 flex items-center justify-between text-xs font-semibold bg-brand-brown-950">
                <span className="flex items-center gap-1.5">
                  <Instagram className="w-4 h-4 text-brand-gold-400" />
                  mathickshakes.live
                </span>
                <span className="text-[10px] text-green-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></span>
                  Trending
                </span>
              </div>

              {/* Story users list */}
              <div className="px-4 py-3 border-b border-brand-brown-900 flex gap-3 overflow-x-auto bg-neutral-950">
                {stories.map((story, idx) => (
                  <button
                    key={story.user}
                    onClick={() => setActiveStoryIdx(idx)}
                    className="flex flex-col items-center gap-1 shrink-0 focus:outline-none"
                  >
                    <div className={`p-0.5 rounded-full ${
                      activeStoryIdx === idx ? 'bg-gradient-to-tr from-brand-gold-500 to-amber-500' : 'bg-brand-brown-800'
                    } transition-colors`}>
                      <img
                        src={story.avatarUrl}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full border-2 border-brand-brown-950 object-cover"
                      />
                    </div>
                    <span className="text-[9px] text-gray-500 font-mono truncate max-w-[48px]">
                      {story.user}
                    </span>
                  </button>
                ))}
              </div>

              {/* Instagram Main Post Photo Component */}
              <div className="relative w-full aspect-square overflow-hidden bg-brand-brown-900">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeStoryIdx}
                    src={stories[activeStoryIdx].imageUrl}
                    alt=""
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover"
                    onDoubleClick={() => handleToggleLike(activeStoryIdx)}
                  />
                </AnimatePresence>

                {/* Double-Tap Heart Animation Hint Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/15 pointer-events-none">
                  <span className="text-white text-[10px] font-mono tracking-wide px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md">
                    Double Tap to Like 💖
                  </span>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="px-4 py-3 flex items-center justify-between text-brand-cream-100 bg-brand-brown-950">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleToggleLike(activeStoryIdx)}
                    className="hover:scale-110 active:scale-95 transition-transform"
                  >
                    <Heart className={`w-5 h-5 ${hasLiked[activeStoryIdx] ? 'text-red-500 fill-red-500' : 'text-brand-cream-100'}`} />
                  </button>
                  <MessageCircle className="w-5 h-5 hover:text-brand-gold-400" />
                  <Send className="w-5 h-5 hover:text-brand-gold-400" />
                </div>
                <Bookmark className="w-5 h-5 hover:text-brand-gold-400" />
              </div>

              {/* Captions Block */}
              <div className="px-4 pb-4 pt-1 text-left bg-brand-brown-950 text-xs text-slate-300">
                <p className="font-semibold text-brand-cream-100 font-mono mb-1">
                  Liked by {likes[activeStoryIdx].toLocaleString()} dessert lovers
                </p>
                <p className="line-clamp-3">
                  <span className="font-extrabold text-brand-cream-100 font-mono mr-1.5">
                    {stories[activeStoryIdx].user}
                  </span>
                  {stories[activeStoryIdx].phrase}
                </p>
              </div>

            </div>

            {/* Custom Interactive Indicator Bars */}
            <div className="flex justify-center gap-1.5 mt-4">
              {stories.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStoryIdx(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    activeStoryIdx === idx ? 'w-6 bg-brand-gold-500' : 'w-2 bg-brand-brown-800'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Copy Description & Value Highlight (Right Column) */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-gold-400 mb-3 block">
              The Pure Sensory Vibe
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl mb-6 text-brand-cream-100 uppercase tracking-tight">
              More Than A Shake — <br />
              It’s An Experience
            </h2>
            <div className="w-16 h-1 bg-brand-gold-500 mx-auto lg:mx-0 rounded-full mb-8"></div>
            
            <p className="text-zinc-300 font-light text-sm sm:text-base leading-relaxed mb-6">
              “From the very first heavy sip to the very last spoonful drop, MA is dedicated to creating delicious, warm moments worth sharing.”
            </p>
            <p className="text-zinc-300 font-light text-sm sm:text-base leading-relaxed mb-8">
              Whether you are chilling with close friends inside our beautifully designed gold-glowing dessert boutique shops, capturing the perfect drip drizzle photo for your Instagram grid, or enjoying late-night premium brown container convenience inside your car, we turn indulgence into a youthful culture statement.
            </p>

            {/* Core Values Bullets with Tick Marks */}
            <div className="space-y-4">
              <div className="flex items-start gap-3 justify-center lg:justify-start text-left">
                <div className="w-5 h-5 rounded-full bg-brand-gold-500/15 flex items-center justify-center shrink-0 mt-0.5 border border-brand-gold-500/30">
                  <Check className="w-3.5 h-3.5 text-brand-gold-400 stroke-[3px]" />
                </div>
                <div>
                  <span className="font-display font-extrabold text-sm text-brand-cream-100 uppercase">Share-worthy Aesthetics</span>
                  <p className="text-xs text-gray-500">Decorated cups, custom double glazed syrup design and crunchy crumbles meant to stand out.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 justify-center lg:justify-start text-left">
                <div className="w-5 h-5 rounded-full bg-brand-gold-500/15 flex items-center justify-center shrink-0 mt-0.5 border border-brand-gold-500/30">
                  <Check className="w-3.5 h-3.5 text-brand-gold-400 stroke-[3px]" />
                </div>
                <div>
                  <span className="font-display font-extrabold text-sm text-brand-cream-100 uppercase">Late Night Boutique Vibe</span>
                  <p className="text-xs text-gray-500">Ambient coffee-house music, warm neon caramel glow filters, and friendly cafe servers.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 justify-center lg:justify-start text-left">
                <div className="w-5 h-5 rounded-full bg-brand-gold-500/15 flex items-center justify-center shrink-0 mt-0.5 border border-brand-gold-500/30">
                  <Check className="w-3.5 h-3.5 text-brand-gold-400 stroke-[3px]" />
                </div>
                <div>
                  <span className="font-display font-extrabold text-sm text-brand-cream-100 uppercase">Authentic Preparation</span>
                  <p className="text-xs text-gray-500">Every cup blended on-demand using authentic Italian blenders and raw premium toppings.</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
