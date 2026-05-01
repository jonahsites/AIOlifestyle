import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, Search, Filter } from 'lucide-react';

const categories = ["All", "Cars", "Yachts", "Villas", "Jet Skis"];

const assets = [
  // CARS
  { id: 1, name: "Lamborghini Huracan Performante", category: "Cars", price: 1495, specs: "631 HP | 201 MPH", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=800" },
  { id: 2, name: "Miami Blue Lamborghini Urus", category: "Cars", price: 1195, specs: "641 HP | 190 MPH", image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800" },
  { id: 5, name: "Rolls Royce Ghost", category: "Cars", price: 995, specs: "563 HP | 155 MPH", image: "https://images.unsplash.com/photo-1631215233157-5b865668d90f?auto=format&fit=crop&q=80&w=800" },
  
  // YACHTS
  { id: 101, name: "50' Azimut Atlantis", category: "Yachts", price: 3500, specs: "Captained | 12 Pax", image: "https://images.unsplash.com/photo-1567899832328-3c4acc1722ee?auto=format&fit=crop&q=80&w=800" },
  { id: 102, name: "70' Sunseeker Predator", category: "Yachts", price: 5500, specs: "Luxury Crew | 13 Pax", image: "https://images.unsplash.com/photo-1559827291-72ee739d0d9a?auto=format&fit=crop&q=80&w=800" },

  // VILLAS / BnB
  { id: 201, name: "The Venetian Estate", category: "Villas", price: 2500, specs: "6 Bed | 7 Bath | Pool", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800" },
  { id: 202, name: "Modern Waterfront Mansion", category: "Villas", price: 4500, specs: "8 Bed | 10 Bath | Dock", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800" },

  // JET SKIS
  { id: 301, name: "Yamaha Waverunner EX", category: "Jet Skis", price: 150, specs: "3 Seater | High Speed", image: "https://images.unsplash.com/photo-1555431189-d58b41230ab0?auto=format&fit=crop&q=80&w=800" },
  { id: 302, name: "Sea-Doo Spark Trixx", category: "Jet Skis", price: 175, specs: "2 Seater | Stunt Ready", image: "https://images.unsplash.com/photo-1635345393223-96b48873752e?auto=format&fit=crop&q=80&w=800" },
];

interface InventoryProps {
  onClose: () => void;
}

const Inventory: React.FC<InventoryProps> = ({ onClose }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredAssets = assets.filter(asset => 
    (activeCategory === "All" || asset.category === activeCategory) &&
    asset.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-luxury-black overflow-y-auto px-6 py-10 md:px-16"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-12 md:mb-20">
          <div className="max-w-[80%] md:max-w-none">
            <div className="text-accent text-[8px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.5em] font-extrabold mb-4 text-electric">AIO Lifestyle Premium Assets</div>
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-tight md:leading-none">
              All-In-One <br/> <span className="text-white/20 text-outline">Excellence</span> on Demand.
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-3 md:p-4 border border-white/10 rounded-full hover:bg-red-600/10 hover:border-red-600/40 transition-electric pointer-events-auto shrink-0"
          >
            <X size={20} className="md:w-6 md:h-6" />
          </button>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row gap-8 justify-between items-center mb-12 md:mb-16 border-b border-white/5 pb-10">
          <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-electric ${
                  activeCategory === cat ? 'bg-red-600 text-white shadow-[0_0_15px_#ff000033]' : 'bg-white/5 border border-white/10 text-white/40 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
            <input 
              type="text"
              placeholder="Search assets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-sm py-4 pl-12 pr-6 text-sm focus:outline-none focus:border-red-600/40 placeholder:text-white/20"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-2 md:px-0">
          <AnimatePresence mode="popLayout">
            {filteredAssets.map((asset) => (
              <motion.div
                key={asset.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-[#08080a] border border-white/5 hover:border-red-600/20 transition-all overflow-hidden"
              >
                {/* Image */}
                <div className="aspect-[4/3] sm:aspect-square overflow-hidden relative">
                  <img 
                    src={asset.image} 
                    alt={asset.name} 
                    className="w-full h-full object-cover grayscale opacity-60 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-4 py-2 border border-white/10 rounded-sm">
                    <span className="text-[10px] font-bold text-red-500">${asset.price}/DAY</span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6 md:p-8">
                  <div className="text-[8px] md:text-[9px] uppercase tracking-widest text-white/30 mb-2">{asset.category}</div>
                  <h3 className="text-lg md:text-xl font-bold uppercase tracking-tighter mb-4 md:mb-6 group-hover:text-red-500 transition-colors">{asset.name}</h3>
                  <div className="border-t border-white/5 pt-4 md:pt-6">
                    <div className="text-[8px] md:text-[9px] uppercase text-white/20 tracking-widest mb-1">Specifications</div>
                    <div className="text-xs md:text-sm font-bold tracking-tighter">{asset.specs}</div>
                  </div>
                </div>

                {/* Bottom Bar */}
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-red-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                
                <button className="absolute bottom-8 right-8 w-10 h-10 bg-red-600 text-white rounded-sm flex items-center justify-center translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all delay-100">
                  <ArrowUpRight size={18} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredAssets.length === 0 && (
          <div className="py-40 text-center">
            <p className="text-white/20 uppercase tracking-[0.5em] text-xs">No matching assets found in our collection.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Inventory;
