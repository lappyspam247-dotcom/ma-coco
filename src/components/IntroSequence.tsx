import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Globe, ChevronRight, CornerDownRight, Play, Sparkles } from 'lucide-react';

interface IntroSequenceProps {
  onComplete: () => void;
}

type IntroPhase = 'serp' | 'clicking' | 'zoom-into-black' | 'neon-fb' | 'neon-yt' | 'neon-ig' | 'final-logo' | 'completed';

export default function IntroSequence({ onComplete }: IntroSequenceProps) {
  const [phase, setPhase] = useState<IntroPhase>('serp');
  const [cursorX, setCursorX] = useState(120);
  const [cursorY, setCursorY] = useState(400);

  useEffect(() => {
    // 1. Move cursor to the main search result
    const step1 = setTimeout(() => {
      setCursorX(320);
      setCursorY(290);
      setPhase('clicking');
    }, 1800);

    // 2. Trigger click, zoom in to black screen
    const step2 = setTimeout(() => {
      setPhase('zoom-into-black');
    }, 2800);

    // 3. Neon Flicker Sequence for Facebook
    const step3 = setTimeout(() => {
      setPhase('neon-fb');
    }, 4300);

    // 4. Neon Flicker Sequence for Youtube
    const step4 = setTimeout(() => {
      setPhase('neon-yt');
    }, 5100);

    // 5. Neon Flicker Sequence for Instagram
    const step5 = setTimeout(() => {
      setPhase('neon-ig');
    }, 5900);

    // 6. Reveal MA Thick Shakes Premium Brand Logo
    const step6 = setTimeout(() => {
      setPhase('final-logo');
    }, 6700);

    // 7. Complete and enter primary page
    const step7 = setTimeout(() => {
      setPhase('completed');
      onComplete();
    }, 9200);

    return () => {
      clearTimeout(step1);
      clearTimeout(step2);
      clearTimeout(step3);
      clearTimeout(step4);
      clearTimeout(step5);
      clearTimeout(step6);
      clearTimeout(step7);
    };
  }, [onComplete]);

  if (phase === 'completed') return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black overflow-hidden font-sans select-none">
      
      {/* Absolute skip instruction link */}
      <button
        onClick={onComplete}
        className="absolute bottom-6 right-6 z-101 px-4 py-2 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-neutral-400 hover:text-white text-xs tracking-widest font-mono border border-neutral-800/80 transition-all cursor-pointer flex items-center gap-1"
      >
        <span>Skip Sequence</span>
        <ChevronRight className="w-3.5 h-3.5" />
      </button>

      <AnimatePresence mode="wait">
        {/* PHASE 1: Mock Google SERP (Search Engine Result Page) */}
        {(phase === 'serp' || phase === 'clicking') && (
          <motion.div
            key="serp-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 2.2 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className="w-full h-full max-w-4xl mx-auto px-4 flex flex-col justify-center text-left"
          >
            {/* Google Glass Header Bar */}
            <div className="mb-8 border border-neutral-800 p-4 rounded-2xl bg-[#0f0f0f]/95 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold font-display tracking-tight text-white flex items-center">
                  G<span className="text-red-500">o</span><span className="text-yellow-500">o</span>g<span className="text-green-500">l</span>e
                </span>
                <div className="h-4 w-px bg-neutral-800 hidden sm:block"></div>
                <div className="relative w-full max-w-md">
                  <span className="absolute inset-y-0 left-3 flex items-center text-neutral-500">
                    <Search className="w-3.5 h-3.5" />
                  </span>
                  <div className="w-full text-xs text-brand-cream-100 bg-[#161616] py-2 pl-9 pr-4 rounded-full border border-neutral-800 font-mono">
                    who is the thickest shake brand in india?
                  </div>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono text-neutral-500">
                <span>About 14,200,000 results (0.32 seconds)</span>
              </div>
            </div>

            {/* Results Title Area */}
            <p className="text-xs font-mono text-neutral-500 mb-4 tracking-wider uppercase">Organic Search Results</p>

            {/* Primary Sponsored/Rank #1 Box result representation */}
            <div className="relative space-y-6">
              
              {/* Target Brand Result card click object */}
              <motion.div
                animate={phase === 'clicking' ? { scale: 0.98, borderColor: '#fbbf24' } : {}}
                className={`p-6 sm:p-8 rounded-[1.8rem] bg-[#0c0c0c] border border-neutral-800 relative z-10 transition-colors duration-300`}
                style={{ contentVisibility: 'auto' }}
              >
                {/* Result header path */}
                <div className="flex items-center gap-2 mb-2 text-neutral-400 text-xs font-mono">
                  <span className="w-6 h-6 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[10px]">🥤</span>
                  <span>https://mathickshakes.in</span>
                  <span className="text-neutral-600">› gourmet ᛫ experience</span>
                </div>

                {/* Primary Anchor Link text click target */}
                <h2 className="text-xl sm:text-2xl font-bold font-display text-amber-400 hover:underline mb-3 leading-snug flex items-center gap-2">
                  MA Thick Shakes: Thicker. Richer. Irresistible.
                  <span className="text-[10px] bg-amber-400/10 text-amber-400 px-2.5 py-0.5 rounded-full border border-amber-400/20 uppercase tracking-widest font-mono font-semibold">Rank #1</span>
                </h2>

                {/* Rich snippet description text block with custom labels */}
                <p className="text-sm text-neutral-400 font-light leading-relaxed mb-4">
                  India’s premium dessert thick shake experience. Churned slow with 100% pure organic milk solids, thick Belgian cocoa, whole Ferrero pralines and customized cookie butter toppings.
                </p>

                {/* Stars reviews metrics mockup */}
                <div className="flex items-center gap-4 text-xs font-mono text-neutral-500 border-t border-neutral-900 pt-4">
                  <div className="flex items-center gap-1">
                    <span className="text-amber-400">★★★★★</span>
                    <span>Rating: 4.9</span>
                  </div>
                  <span>᛫</span>
                  <span>95,000+ Votes</span>
                  <span>᛫</span>
                  <span>Late Night Active</span>
                </div>

                {/* Visual mouse cursor simulation */}
                <motion.div
                  className="absolute pointer-events-none z-50 flex flex-col items-center"
                  animate={{
                    x: cursorX,
                    y: cursorY,
                  }}
                  transition={{
                    duration: 1.4,
                    ease: [0.25, 1, 0.5, 1]
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.5 3V17.5L10 13L15.5 22.5L18.5 21L13 11.5L20 10L4.5 3Z" fill="white" stroke="black" strokeWidth="2" strokeLinejoin="miter" />
                  </svg>
                  {phase === 'clicking' && (
                    <motion.span
                      initial={{ scale: 0, opacity: 0.8 }}
                      animate={{ scale: 3, opacity: 0 }}
                      transition={{ duration: 0.6 }}
                      className="absolute w-6 h-6 rounded-full bg-amber-400 block"
                    />
                  )}
                </motion.div>
              </motion.div>

              {/* Distractor background placeholder results */}
              <div className="opacity-30 blur-[1px] p-5 rounded-2xl border border-neutral-900">
                <p className="text-xs text-neutral-600 mb-1 font-mono">other-juice-shop.com</p>
                <div className="h-4 w-48 bg-neutral-800 rounded mb-2"></div>
                <div className="h-3 w-72 bg-neutral-900 rounded"></div>
              </div>
            </div>
          </motion.div>
        )}

        {/* PHASE 2: Pitch Black / Neon Flicker Transitions */}
        {phase === 'zoom-into-black' && (
          <motion.div
            key="zoom-into-black-mesh"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black flex flex-col items-center justify-center font-mono"
          >
            {/* Quick transition pulse lines */}
            <motion.div
              animate={{ opacity: [0.1, 0.4, 0.1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="text-neutral-800 text-[10px] tracking-widest"
            >
              CRAFTING EXPERIENCE...
            </motion.div>
          </motion.div>
        )}

        {/* NEON FB LOGO */}
        {phase === 'neon-fb' && (
          <motion.div
            key="neon-facebook"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: [0, 1, 0.4, 1, 0.8, 1],
              scale: 1,
            }}
            exit={{ opacity: 0, scale: 1.15 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center justify-center text-center"
          >
            <div className="w-24 h-24 rounded-full flex items-center justify-center bg-black border-4 border-[#1877F2]/80 shadow-[0_0_50px_rgba(24,119,242,0.8)] filter drop-shadow-[0_0_15px_rgba(24,119,242,1)]">
              <svg className="w-12 h-12 fill-[#1877F2]" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
            </div>
            <span className="mt-4 font-mono text-[10px] tracking-[0.4em] text-[#1877F2] font-black uppercase text-glow-fb">
              FACEBOOK CRITICS ACTIVE
            </span>
          </motion.div>
        )}

        {/* NEON YT LOGO */}
        {phase === 'neon-yt' && (
          <motion.div
            key="neon-youtube"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{
              opacity: [0, 1, 0.3, 1, 0.7, 1],
              scale: 1,
            }}
            exit={{ opacity: 0, scale: 1.15 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center justify-center text-center"
          >
            <div className="w-24 h-24 rounded-full flex items-center justify-center bg-black border-4 border-[#FF0000]/80 shadow-[0_0_50px_rgba(255,0,0,0.8)] filter drop-shadow-[0_0_15px_rgba(255,0,0,1)]">
              <svg className="w-12 h-12 fill-[#FF0000]" viewBox="0 0 24 24">
                <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.53 3.5 12 3.5 12 3.5s-7.53 0-9.388.555A3.003 3.003 0 0 0 .502 6.163C0 8.07 0 12 0 12s0 3.93.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.47 20.5 12 20.5 12 20.5s7.53 0 9.388-.555a3.003 3.003 0 0 0 2.11-2.108C24 15.93 24 12 24 12s0-3.93-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </div>
            <span className="mt-4 font-mono text-[10px] tracking-[0.4em] text-[#FF0000] font-black uppercase">
              YOUTUBE CHANNELS TRENDING
            </span>
          </motion.div>
        )}

        {/* NEON INSTAGRAM LOGO */}
        {phase === 'neon-ig' && (
          <motion.div
            key="neon-instagram"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{
              opacity: [0, 1, 0.4, 1, 0.8, 1],
              scale: 1,
            }}
            exit={{ opacity: 0, scale: 1.15 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center justify-center text-center"
          >
            <div className="w-24 h-24 rounded-full flex items-center justify-center bg-black border-4 border-amber-400 shadow-[0_0_50px_rgba(251,191,36,0.8)] filter drop-shadow-[0_0_15px_rgba(251,191,36,1)]">
              <svg className="w-12 h-12 stroke-amber-400 stroke-2 fill-none" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </div>
            <span className="mt-4 font-mono text-[10px] tracking-[0.4em] text-amber-400 font-black uppercase">
              INSTAGRAM LIKES GENERATING
            </span>
          </motion.div>
        )}

        {/* PHASE 3: Final Brand Reveal */}
        {phase === 'final-logo' && (
          <motion.div
            key="final-brand-reveal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center justify-center text-center px-4"
          >
            {/* Minimalist 3D design cup gold accent */}
            <motion.div
              initial={{ rotate: -180, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="w-20 h-20 bg-gradient-to-tr from-brand-gold-500 to-amber-500 rounded-3xl flex items-center justify-center text-brand-brown-950 shadow-[0_0_40px_rgba(250,191,36,0.3)] mb-6 text-4xl"
            >
              🥤
            </motion.div>

            <motion.h1
              initial={{ letterSpacing: '0.1em' }}
              animate={{ letterSpacing: '0.2em' }}
              className="font-display font-black text-3xl sm:text-5xl text-white tracking-widest uppercase mb-2"
            >
              MA THICK SHAKES
            </motion.h1>

            <p className="font-mono text-[10px] text-amber-400 uppercase tracking-[0.5em] font-extrabold mb-8 animate-pulse">
              Thicker. Richer. Irresistible.
            </p>

            {/* Micro loading progress glow line */}
            <div className="w-48 h-1 bg-neutral-900 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.1, ease: 'easeInOut' }}
                className="h-full bg-gradient-to-r from-brand-gold-500 to-amber-500"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
