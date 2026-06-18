import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Trophy, Heart, Coffee, Leaf, Stars } from 'lucide-react';

export default function About() {
  const cards = [
    {
      icon: <Leaf className="w-8 h-8 text-brand-gold-400" />,
      title: "Premium Ingredients",
      desc: "Carefully selected input items for stellar taste, sourced from Italian cocoa farms and authentic regional Alfonso groves.",
      color: "from-amber-500/20 to-transparent"
    },
    {
      icon: <Coffee className="w-8 h-8 text-brand-gold-400" />,
      title: "Thick Shake Perfection",
      desc: "An extra creamy texture that defies gravity. No ice-crystals, no water dilution. Just pure premium indulgence in every sip.",
      color: "from-amber-600/20 to-transparent"
    },
    {
      icon: <Stars className="w-8 h-8 text-brand-gold-400" />,
      title: "Fresh Flavors",
      desc: "Classic comfort favorites fused with bold, modern Indian and Western dessert twists, freshly spun for your mood.",
      color: "from-yellow-600/20 to-transparent"
    },
    {
      icon: <Heart className="w-8 h-8 text-brand-gold-400" />,
      title: "Made With Love",
      desc: "Every glass is custom spun, glazed, and layered with artisanal whipped creams by our passionate shake crew.",
      color: "from-amber-700/20 to-transparent"
    }
  ];

  return (
    <section id="about" className="relative py-20 bg-neutral-950 overflow-hidden">
      {/* Decorative top wave/glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-brown-700/60 to-transparent"></div>
      <div className="absolute top-1/4 right-[20%] w-72 h-72 rounded-full bg-amber-500/5 blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Section Storytelling Column */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-gold-400 mb-3 block">
              Our Origin Story
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl mb-6 text-brand-cream-100 uppercase tracking-tight leading-none">
              Crafted With Passion, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold-400 to-amber-500">
                Blented With Love
              </span>
            </h2>
            <p className="text-brand-cream-200/90 text-sm sm:text-base font-light leading-relaxed mb-6">
              MA Thick Shakes was created with a bold vision: to forever transform ordinary milkshakes into a premium dessert lifestyle experience. We believed people deserved more than sweet milk water — they deserved a thick, velvety cup of absolute joy.
            </p>
            <p className="text-brand-cream-200/90 text-sm sm:text-base font-light leading-relaxed mb-8">
              By combining rich, cold-spun creams, crunchy high-end candies, and authentic regional desserts under one premium atmosphere, we curate shake moments that can be enjoyed with friends, shared on Instagram, and savored late into the night.
            </p>

            {/* Quick stats highlights */}
            <div className="grid grid-cols-3 gap-4 border-t border-brand-brown-850 pt-8 text-left max-w-md mx-auto lg:mx-0">
              <div>
                <span className="block font-display font-extrabold text-2xl text-brand-gold-400">100%</span>
                <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold">Cream Craft</span>
              </div>
              <div>
                <span className="block font-display font-extrabold text-2xl text-brand-gold-400">No Ice</span>
                <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold">Zero Dilution</span>
              </div>
              <div>
                <span className="block font-display font-extrabold text-2xl text-brand-gold-400">Fresh</span>
                <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold">Turn Churned</span>
              </div>
            </div>
          </div>

          {/* Cards Grid Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-brand-brown-900/40 border border-brand-brown-800/80 backdrop-blur-sm group select-none"
              >
                {/* Background color block glow */}
                <div className={`absolute inset-0 bg-gradient-to-b ${card.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Card Icon */}
                <div className="relative mb-5 p-3.5 w-14 h-14 rounded-2xl bg-brand-brown-850 border border-brand-brown-800 group-hover:border-brand-gold-500 group-hover:bg-brand-brown-800 transition-all flex items-center justify-center">
                  {card.icon}
                </div>

                {/* Card Text */}
                <h3 className="relative font-display font-extrabold text-lg text-brand-cream-100 mb-2 transition-colors group-hover:text-brand-gold-400">
                  {card.title}
                </h3>
                <p className="relative text-sm text-gray-400 font-light leading-relaxed">
                  {card.desc}
                </p>

                {/* Decorative background number hint */}
                <div className="absolute right-4 bottom-2 font-display font-black text-6xl text-brand-brown-850/30 group-hover:text-brand-gold-500/5 select-none pointer-events-none transition-colors">
                  0{i + 1}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
