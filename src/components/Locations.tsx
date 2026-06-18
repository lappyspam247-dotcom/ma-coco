import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Clock, Search, Compass, Navigation, ArrowRight } from 'lucide-react';
import { OUTLETS } from '../data';
import { LocationStore } from '../types';

export default function Locations() {
  const [selectedCity, setSelectedCity] = useState<LocationStore>(OUTLETS[0]);
  const [pincodeSearch, setPincodeSearch] = useState('');
  const [calculatedDistance, setCalculatedDistance] = useState<string | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleSelectCity = (outlet: LocationStore) => {
    setSelectedCity(outlet);
    setCalculatedDistance(null);
    setPincodeSearch('');
  };

  const handleCalculateDistance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincodeSearch.trim() || pincodeSearch.length < 5) return;

    setIsCalculating(true);
    setCalculatedDistance(null);

    // Simulate distance calculation
    setTimeout(() => {
      const distances = ['1.8 km', '4.2 km', '2.9 km', '6.1 km'];
      const randomDistance = distances[Math.floor(Math.random() * distances.length)];
      setCalculatedDistance(randomDistance);
      setIsCalculating(false);
    }, 900);
  };

  return (
    <section id="locations" className="relative py-24 bg-neutral-950 overflow-hidden">
      
      {/* Decorative vertical lines */}
      <div className="absolute top-0 bottom-0 left-10 w-px bg-gradient-to-b from-brand-brown-800/20 via-brand-brown-800/40 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-gold-400 mb-2 block">
            Nationwide Presence
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-brand-cream-100 uppercase tracking-tight">
            Find MA Near You
          </h2>
          <div className="w-16 h-1 bg-brand-gold-500 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* List of Outlets & Interactive Distance Form (Left Column) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            
            {/* Quick cities selection row */}
            <div className="space-y-4 mb-6">
              <p className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-3 block">
                Select region to explore
              </p>
              <div className="grid grid-cols-2 gap-3">
                {OUTLETS.map((outlet) => {
                  const isSelected = selectedCity.city === outlet.city;
                  return (
                    <motion.button
                      key={outlet.city}
                      onClick={() => handleSelectCity(outlet)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`cursor-pointer px-4 py-3.5 rounded-2xl border text-sm font-display font-extrabold text-left transition-all flex items-center justify-between ${
                        isSelected
                          ? 'border-brand-gold-500 bg-brand-brown-900 text-brand-gold-400 font-black'
                          : 'border-brand-brown-800/80 bg-brand-brown-950 text-brand-cream-200 hover:border-brand-brown-700'
                      }`}
                    >
                      <span>{outlet.city}</span>
                      <MapPin className={`w-4 h-4 ${isSelected ? 'text-brand-gold-400' : 'text-gray-600'}`} />
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Active Store Showcase Detail Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCity.city}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="p-6 sm:p-8 rounded-[2rem] bg-brand-brown-900/60 border border-brand-brown-800 backdrop-blur-md flex-grow flex flex-col justify-between mb-6"
              >
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-brand-gold-400 bg-brand-brown-850 px-3 py-1 rounded-full border border-brand-gold-500/20 self-start inline-block mb-4">
                    Active Dessert Outlet
                  </span>
                  <h3 className="font-display font-extrabold text-2xl text-brand-cream-100 mb-4 flex items-center gap-2">
                    MA {selectedCity.city} Boutique
                  </h3>

                  <div className="space-y-4 text-xs sm:text-sm text-gray-300">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-brand-gold-400 shrink-0 mt-0.5" />
                      <p className="leading-relaxed text-brand-cream-200">{selectedCity.address}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-brand-gold-400 shrink-0" />
                      <p className="text-brand-cream-200">{selectedCity.phone}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-brand-gold-400 shrink-0" />
                      <p className="text-brand-cream-200">{selectedCity.timing}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-brand-brown-850 flex items-center gap-4 justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-[11px] uppercase tracking-wider text-green-500 font-semibold font-mono">Dine-in & Delivery Active</span>
                  </div>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-display font-medium text-brand-gold-400 hover:text-brand-gold-300 flex items-center gap-1"
                  >
                    Get Directions <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Simulated Nearest Distance Calculator Form */}
            <form onSubmit={handleCalculateDistance} className="p-5 rounded-2xl bg-brand-brown-950 border border-brand-brown-800">
              <p className="text-xs font-sans font-medium text-brand-cream-200 mb-2 flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-brand-gold-400" />
                Find Nearest Outlet Area (Distance check)
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter your Pincode (e.g. 400050)"
                  value={pincodeSearch}
                  onChange={(e) => setPincodeSearch(e.target.value.replace(/\D/g, ''))}
                  className="w-full text-xs sm:text-sm text-brand-cream-100 bg-brand-brown-900 placeholder-gray-500 p-3 rounded-xl border border-brand-brown-800 outline-none focus:border-brand-gold-400"
                />
                <button
                  type="submit"
                  className="bg-brand-gold-500 text-brand-brown-950 px-5 rounded-xl font-display font-extrabold text-xs tracking-wider uppercase flex items-center justify-center shrink-0 hover:bg-brand-gold-400 transition-colors"
                >
                  {isCalculating ? 'Checking...' : 'Check'}
                </button>
              </div>

              {/* Calculation Output Visual */}
              <AnimatePresence>
                {calculatedDistance && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 p-3 bg-brand-brown-900 border border-brand-gold-500/25 rounded-xl text-center text-xs text-brand-gold-400 overflow-hidden font-display flex items-center justify-center gap-2"
                  >
                    <Navigation className="w-3.5 h-3.5 animate-bounce stroke-[2.5px]" />
                    <span>Good news! The nearest MA Boutique is just <strong className="text-white text-sm">{calculatedDistance}</strong> away from you.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>

          </div>

          {/* Interactive Abstract Map Mockup Grid (Right Column) */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[350px] lg:min-h-[460px] rounded-[2.5rem] bg-brand-brown-950 border border-brand-brown-800 overflow-hidden select-none">
            
            {/* Map background style layers */}
            <div className="absolute inset-0 bg-radial-[circle_at_50%_50%] from-brand-brown-900/40 via-brand-brown-950 to-brand-brown-950" />
            
            {/* Fine Map grid pattern */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#faf6f0_1px,transparent_1px),linear-gradient(to_bottom,#faf6f0_1px,transparent_1px)] bg-[size:30px_30px]" />
            
            {/* Abstract India Coast outline graphic representing coordinates conceptually */}
            <div className="absolute inset-12 border border-brand-brown-800/40 rounded-full flex items-center justify-center animate-spin-slow">
              <div className="absolute w-[80%] h-[80%] border border-dashed border-brand-brown-800/40 rounded-full" />
            </div>

            {/* Interactive Pins on Map */}
            {OUTLETS.map((outlet) => {
              const isActive = selectedCity.city === outlet.city;
              return (
                <button
                  key={outlet.city}
                  onClick={() => handleSelectCity(outlet)}
                  style={{ left: `${outlet.coordinates.x}%`, top: `${outlet.coordinates.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group focus:outline-none"
                >
                  {/* Pin Circle Pulsar */}
                  <div className="relative flex items-center justify-center">
                    <span className={`absolute inline-flex rounded-full bg-brand-gold-500 opacity-75 ${
                      isActive ? 'h-10 w-10 animate-ping' : 'h-6 w-6 group-hover:animate-ping'
                    }`}></span>

                    <div className={`relative rounded-full flex items-center justify-center shadow-lg transition-all ${
                      isActive ? 'w-8 h-8 bg-brand-gold-500 scale-110 border-2 border-brand-brown-900' : 'w-5 h-5 bg-brand-brown-800 border border-brand-brown-700 hover:scale-105'
                    }`}>
                      <MapPin className={`stroke-[2.5px] ${
                        isActive ? 'w-4 h-4 text-brand-brown-950' : 'w-2.5 h-2.5 text-brand-gold-400'
                      }`} />
                    </div>
                  </div>

                  {/* Pin label city text bubble */}
                  <span className={`mt-1.5 px-2 py-0.5 rounded-md text-[9px] font-mono uppercase tracking-wider font-bold transition-all border shadow ${
                    isActive
                      ? 'bg-brand-gold-500 text-brand-brown-950 border-brand-gold-500 scale-110'
                      : 'bg-brand-brown-900 text-brand-cream-300 border-brand-brown-800 group-hover:text-brand-gold-400 group-hover:border-brand-gold-500/40'
                  }`}>
                    {outlet.city} Pinned
                  </span>
                </button>
              );
            })}

            {/* Bottom Floating Info Tag */}
            <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-brand-brown-900/80 border border-brand-brown-800 backdrop-blur-sm flex items-center gap-2.5 text-left">
              <span className="text-xl">📍</span>
              <div className="text-[10px] font-sans text-gray-400">
                <span className="text-brand-cream-100 font-semibold block uppercase font-mono">Interactive Location Sandbox</span>
                Click on map target pins to dynamically pull live outlet hours and contact details.
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
