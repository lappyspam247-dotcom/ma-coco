import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, MapPin, Smile, Award, Flame, GlassWater, Milestone } from 'lucide-react';

export default function WhyChooseMA() {
  const points = [
    {
      icon: <Award className="w-6 h-6 text-brand-gold-400" />,
      title: "India’s Premium Shake Standard",
      description: "First brand to introduce ultra-thick slow-beaten technique with 100% pure organic milk solids, banning any cheap cornstarches, ice or water fractions."
    },
    {
      icon: <GlassWater className="w-6 h-6 text-brand-gold-400" />,
      title: "Perfect Blend of Taste & Texture",
      description: "Crafted specifically to deliver high-density spoonable consistency. Our thick shakes maintain their rich thickness even after 30 minutes of transport! "
    },
    {
      icon: <Sparkles className="w-6 h-6 text-brand-gold-400" />,
      title: "Wide Variety Of Exciting Flavors",
      description: "From loaded hazelnut chocolate fudge, caramelized Lotus Speculoos, to premium saffron Gulab Jamun rabdi fusion and Alphonso mango sun pulp."
    },
    {
      icon: <Smile className="w-6 h-6 text-brand-gold-400" />,
      title: "Affordable Premium Luxury",
      description: "Get five-star highbrow ingredients (Belgian cocoas, real Ferreros, toasted almonds) at friendly prices. Indulgent desserts accessible to everyone."
    },
    {
      icon: <Milestone className="w-6 h-6 text-brand-gold-400" />,
      title: "Made For Every Celebration",
      description: "Whip up sweet comfort for late-night cravings, family get-togethers, friends hangs, birthday splits or simple daily small self-rewards!"
    }
  ];

  return (
    <section id="why-ma" className="relative py-24 bg-neutral-950 overflow-hidden">
      {/* Curved background glowing path */}
      <div className="absolute top-1/2 left-[10%] w-[500px] h-[500px] rounded-full bg-brand-gold-600/5 blur-[150px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Title */}
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-gold-400 mb-3 block">
          The MA Quality Mark
        </span>
        <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl mb-4 text-brand-cream-100 uppercase tracking-tight">
          Why Everyone Loves MA
        </h2>
        <div className="w-16 h-1 bg-brand-gold-500 mx-auto rounded-full mb-12"></div>

        {/* Dynamic Display Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          
          {/* Big Visual Graphic Panel (Left column - responsive) */}
          <div className="lg:col-span-5 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative p-6 sm:p-8 rounded-[2.5rem] bg-brand-brown-950 border border-brand-brown-800/80 w-full max-w-[380px] overflow-hidden group select-none text-center"
            >
              {/* Dynamic light streak */}
              <div className="absolute inset-0 bg-radial-[circle_at_50%_0%] from-brand-gold-500/10 via-transparent to-transparent" />
              
              <div className="relative z-10">
                <span className="text-4xl mb-4 block">🥄</span>
                <h4 className="font-display font-extrabold text-2xl text-brand-cream-100 mb-2 uppercase">
                  Spoonable vs. Drinkable
                </h4>
                <p className="text-xs text-gray-400 mb-6 font-light leading-relaxed">
                  Most milkshakes are 60% water ice-cubes. MA is crafted with premium slow-churned condensed milk gelato so it stays dense, thick, and premium.
                </p>

                {/* Compare Bar Graph */}
                <div className="space-y-4 text-left border-t border-brand-brown-900 pt-6">
                  <div>
                    <div className="flex justify-between items-center text-[10px] uppercase font-mono mb-1 text-gray-500">
                      <span>MA Pure Milk Solid Density</span>
                      <span className="text-brand-gold-400">95% Dense</span>
                    </div>
                    <div className="w-full h-2 bg-brand-brown-900 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '95%' }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full bg-gradient-to-r from-brand-gold-500 to-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-[10px] uppercase font-mono mb-1 text-gray-500">
                      <span>Ordinary Milkshakes</span>
                      <span>35% Dense</span>
                    </div>
                    <div className="w-full h-2 bg-brand-brown-900 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '35%' }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="h-full bg-gray-600"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-8 bg-brand-brown-900 p-4 border border-brand-brown-850 rounded-2xl flex items-center justify-center gap-3">
                  <span className="text-lg">✨</span>
                  <span className="text-xs font-mono font-medium text-brand-gold-400 uppercase tracking-wider">
                    Official Spoon-Stand Certified
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Core Feature List (Right column) */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            {points.map((pt, i) => (
              <motion.div
                key={pt.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-4 sm:gap-5 group"
              >
                {/* Point Icon circle */}
                <div className="w-12 h-12 rounded-xl bg-brand-brown-900/60 border border-brand-brown-800 flex items-center justify-center shrink-0 group-hover:border-brand-gold-500 group-hover:bg-brand-brown-800 transition-colors">
                  {pt.icon}
                </div>

                {/* Point Copy */}
                <div>
                  <h3 className="font-display font-extrabold text-base md:text-lg text-brand-cream-100 mb-1 group-hover:text-brand-gold-400 transition-colors">
                    {pt.title}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed">
                    {pt.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
