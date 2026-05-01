import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { ChevronRight, Menu, MapPin, Phone, ArrowUpRight, MousePointer2 } from "lucide-react";
import Showcase from "./components/Showcase";
import Inventory from "./components/Inventory";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Fleet", type: "page" },
  { name: "Yachts", type: "page" },
  { name: "Villas", type: "page" },
  { name: "Jet Skis", type: "page" },
  { name: "About", href: "#about" },
];

const faqItems = [
  { q: "What is AIO Lifestyle?", a: "AIO Lifestyle is a premium luxury concierge service in South Florida. We offer an all-in-one experience including exotic car rentals, private yacht charters, luxury BnB/villa stays, and jet ski adventures." },
  { q: "Where are you located?", a: "We are primarily based in South Florida (Miami, Fort Lauderdale, Palm Beach), but we also offer services across Tampa, Orlando, and New York." },
  { q: "What are the requirements for car rentals?", a: "A valid driver's license, proof of insurance, and being at least 21 years of age (25 for high-tier models)." },
  { q: "Do you offer delivery?", a: "Yes, we provide door-to-door delivery for all vehicles and coordinate transportation for yacht and villa check-ins." },
  { q: "How can I contact support?", a: "You can reach our dedicated support team 24/7 at support@aiolifestyle.com or via DM on our social channels." },
];

const specs = [
  { val: "AIO", label: "Luxury Hub" },
  { val: "Elite", label: "Asset Class" },
  { val: "FL/NY", label: "Network" },
  { val: "24/7", label: "Concierge" },
];

export default function App() {
  const [showInventory, setShowInventory] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.98]);

  return (
    <div className="relative bg-black font-sans selection:bg-red-500 selection:text-white overflow-x-hidden" id="home">
      {/* Background HUD Layers */}
      <div className="fixed inset-0 z-0 bg-grid-scan opacity-20 pointer-events-none" />
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-red-500/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-red-500/20 to-transparent" />
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white opacity-[0.02]" />
      </div>

      {/* Floating HUD Navigation */}
      <nav className="fixed top-4 md:top-8 left-1/2 -translate-x-1/2 z-100 flex items-center gap-2 px-2 py-2 bg-black/80 backdrop-blur-2xl border border-white/10 rounded-full pointer-events-auto w-[90%] md:w-auto overflow-hidden">
        <div className="flex items-center gap-3 px-4 md:px-6 py-2 border-r border-white/10 shrink-0">
          <img 
            src="https://static.wixstatic.com/media/9b08b6_a757945d0a2a482abd4d42f8674f9b5d~mv2.png/v1/crop/x_0,y_0,w_7309,h_5881/fill/w_586,h_472,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/AIO%20ICON%20%2B%20WORDMARK%20W.png" 
            alt="AIO Lifestyle" 
            className="h-6 md:h-8 w-auto"
          />
        </div>
        <div className="flex items-center gap-1 md:gap-4 px-2 overflow-x-auto no-scrollbar pointer-events-auto">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                if (link.type === "page") {
                  e.preventDefault();
                  setShowInventory(true);
                }
              }}
              className="px-3 md:px-4 py-2 text-[8px] md:text-[9px] uppercase tracking-widest font-bold text-white/50 hover:text-white transition-electric cursor-pointer rounded-full hover:bg-red-600/10 whitespace-nowrap"
            >
              {link.name}
            </motion.a>
          ))}
        </div>
        <button 
          onClick={() => setShowInventory(true)}
          className="ml-auto md:ml-2 bg-red-600 text-white px-4 md:px-6 py-2 rounded-full text-[8px] md:text-[9px] font-extrabold uppercase tracking-widest hover:bg-red-500 transition-electric shadow-[0_0_20px_rgba(255,0,0,0.4)] shrink-0"
        >
          Book
        </button>
      </nav>

      {/* HERO SECTION: ELECTRIC LUXURY */}
      <motion.section 
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative z-10 min-h-screen flex flex-col justify-center items-center px-6 md:px-24 pt-40 md:pt-32"
      >
        <div className="w-full max-w-[1600px] grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-12 items-center lg:items-end">
          {/* Left: Aggressive Typography */}
          <div className="relative z-20">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-4 mb-6 md:mb-8">
                <div className="w-8 md:w-12 h-0.5 bg-red-600 shadow-[0_0_10px_#ff0000]" />
                <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.5em] md:tracking-[0.8em] text-red-500 text-electric">All-In-One Luxury</span>
              </div>
              <h1 className="text-5xl sm:text-7xl md:text-9xl lg:text-[140px] font-bold leading-[0.9] md:leading-[0.8] uppercase tracking-[-0.04em] md:tracking-[-0.06em] mb-8 md:mb-12 text-center lg:text-left">
                ELEVATE <br/> 
                <span className="text-red-600 italic">EVERYTHING.</span>
              </h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-12 max-w-md border-t border-white/10 pt-8 md:pt-12 mx-auto lg:mx-0">
                <div className="text-center lg:text-left">
                  <p className="text-[8px] md:text-[9px] uppercase tracking-widest text-white/30 mb-2">Curated Lifestyle</p>
                  <p className="text-xs md:text-sm font-medium leading-relaxed">Exclusive experiences for those who expect more from life.</p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="text-[8px] md:text-[9px] uppercase tracking-widest text-white/30 mb-2">Base of Operations</p>
                  <p className="text-xs md:text-sm font-medium leading-relaxed">South Florida / NY / International.</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Technical Data + Visual */}
          <div className="relative group w-full max-w-lg mx-auto lg:max-w-none">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="relative aspect-square sm:aspect-3/4 w-full bg-luxury-grey rounded-sm overflow-hidden corner-bracket border border-white/5"
            >
              <img 
                src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-100 transition-electric"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black transition-opacity group-hover:opacity-40" />
              
              {/* HUD Elements on Image */}
              <div className="absolute top-8 left-8 flex flex-col gap-1">
                <span className="text-[8px] font-mono text-white/50 tracking-widest uppercase">SYSTM_AIO_PRO_01</span>
                <div className="w-10 h-0.5 bg-red-600 shadow-[0_0_10px_#ff0000]" />
              </div>

              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-4xl font-bold mb-1 tracking-tighter">AIO ELITE</p>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-red-500 font-bold text-electric">Premium Dynamics</p>
                  </div>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <MousePointer2 className="text-red-600/40" size={32} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Global Specs - HUD Strips */}
        <div className="w-full max-w-[1600px] mt-16 md:mt-24 border-y border-white/5 grid grid-cols-2 lg:grid-cols-4 gap-0 divide-x divide-white/5">
          {specs.map((spec, i) => (
            <div key={i} className="px-6 md:px-10 py-8 md:py-12 flex flex-col gap-2 group cursor-crosshair hover:bg-red-600/5 transition-electric border-b lg:border-b-0 border-white/5 last:border-b-0 lg:last:border-b-0 sm:border-r sm:even:border-r-0 lg:even:border-r">
              <span className="text-[8px] md:text-[9px] font-mono text-white/20 tracking-widest uppercase">[{i.toString().padStart(2, '0')}] {spec.label}</span>
              <span className="text-2xl md:text-4xl font-bold tracking-tighter group-hover:text-red-600 transition-electric uppercase">{spec.val}</span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* SHOWCASE SECTION */}
      <div id="fleet" className="relative z-10">
        <Showcase />
      </div>

      {/* SERVICES: BENTO DATA GRID */}
      <section id="services" className="relative z-20 py-24 md:py-40 bg-black px-6 md:px-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-16 md:mb-24">
            <div className="max-w-2xl">
              <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.5em] md:tracking-[0.8em] text-red-500 mb-6 block">The AIO Ecosystem</span>
              <h2 className="text-5xl md:text-8xl font-bold tracking-tighter uppercase leading-[0.9] md:leading-[0.85]">Luxury <br className="hidden md:block"/> <span className="text-red-600 italic">Redefined.</span></h2>
            </div>
            <div className="flex flex-col items-start md:items-end text-left md:text-right">
              <p className="text-white/40 text-xs md:text-sm leading-relaxed max-w-xs mb-8 uppercase tracking-widest font-mono">
                Cars / Yachts / BnB / Jet Skis
              </p>
              <div className="flex gap-2">
                {[1, 2, 3].map(i => <div key={i} className="w-1.5 h-1.5 bg-red-600 shadow-[0_0_5px_#ff0000]" />)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[300px] md:auto-rows-[400px]">
            {/* Featured Bento Item */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="md:col-span-8 group relative bg-luxury-grey rounded-sm overflow-hidden border border-white/5 corner-bracket"
            >
              <img src="https://static.wixstatic.com/media/dfb3c4_c0a36ab317df453aa2e9e293710567a1~mv2.jpg" className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-editorial grayscale group-hover:grayscale-0" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent h-full" />
              <div className="absolute bottom-12 left-12">
                <span className="text-[10px] font-bold text-red-500 mb-4 block uppercase tracking-widest font-mono">MOD_PHOTO_PRO</span>
                <h3 className="text-4xl font-bold mb-4 uppercase">Visual Documentation</h3>
                <p className="text-white/40 text-sm max-w-xs uppercase tracking-widest leading-loose">High-fidelity photography for elite fleet documentation.</p>
              </div>
              <div className="absolute top-12 right-12 text-3xl font-bold text-white/10 group-hover:text-red-500/40 transition-colors">01</div>
            </motion.div>

            {/* Square Bento Item */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="md:col-span-4 group bg-red-600 p-12 rounded-sm flex flex-col justify-between hover:bg-red-700 transition-colors cursor-pointer"
            >
              <div className="text-white">
                <span className="text-[10px] font-bold text-white/50 mb-4 block uppercase tracking-widest font-mono">MOD_ROM_PKG</span>
                <h3 className="text-4xl font-bold mb-6 uppercase">Redline Experience</h3>
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-white/70 text-xs uppercase tracking-[0.2em] leading-relaxed">Turbocharge your events with bespoke automotive styling and concierge delivery.</p>
                <ArrowUpRight size={48} className="text-white/20 group-hover:text-white transition-all transform group-hover:translate-x-2 group-hover:-translate-y-2" />
              </div>
            </motion.div>

            {/* Small Bento Item */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="md:col-span-4 bg-luxury-grey p-8 md:p-10 border border-white/5 hover:border-red-500/40 transition-colors"
            >
              <div className="flex flex-col h-full justify-between gap-6">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 flex items-center justify-center rounded-sm">
                  <Phone size={18} className="text-red-500" />
                </div>
                <div>
                  <h4 className="text-base md:text-lg font-bold mb-2 uppercase">24/7 Logistics</h4>
                  <p className="text-white/30 text-[9px] md:text-[10px] uppercase tracking-widest leading-relaxed">Round-the-clock technical and logistical support for all clients.</p>
                </div>
              </div>
            </motion.div>

            {/* Horizontal Bento Item */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="md:col-span-8 group relative bg-luxury-grey rounded-sm overflow-hidden border border-white/5 flex items-center p-8 md:p-12"
            >
              <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center w-full">
                <div className="w-20 h-20 md:w-24 md:h-24 border border-red-500/40 flex items-center justify-center rounded-full hud-glow shrink-0">
                  <div className="w-12 h-12 md:w-16 md:h-16 border border-white/10 rounded-full animate-pulse" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 uppercase">VIP Precision Delivery</h3>
                  <p className="text-white/40 text-xs md:text-sm uppercase tracking-widest leading-loose">Automated coordinate tracking and delivery to any of our served multi-state locations.</p>
                </div>
                <button className="w-full md:w-auto px-8 py-4 bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest hover:bg-red-600 transition-colors shrink-0">Inquire</button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ABOUT: INDUSTRIAL STYLE */}
      <section id="about" className="relative z-20 py-24 md:py-48 bg-black">
        <div className="max-w-[1400px] mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-6 mb-8 md:mb-12">
                <div className="w-12 md:w-20 h-[1px] bg-red-600" />
                <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.5em] md:tracking-[0.8em] text-red-500">Core Protocol</span>
              </div>
              <h2 className="text-5xl md:text-9xl font-bold tracking-tighter uppercase leading-[0.9] md:leading-[0.85] mb-8 md:mb-12 text-center lg:text-left">Total <br/> <span className="text-outline">Command.</span></h2>
              <div className="space-y-6 md:space-y-8 text-white/50 text-base md:text-xl leading-relaxed font-light font-mono text-center lg:text-left">
                <p>
                  &gt; AIO LIFESTYLE IS MORE THAN LUXURY.<br/>
                  &gt; WE ARE THE PREMIER CONCIERGE OF SOUTH FLORIDA & BEYOND.
                </p>
                <p className="text-xs md:text-base text-white/30 uppercase tracking-widest leading-loose">
                  Our ecosystem is a curated selection of life's finest assets. We provide the tools for an elevated existence, maintained to surgical standards and delivered with absolute efficiency.
                </p>
              </div>
              <div className="mt-12 md:mt-16 grid grid-cols-2 gap-8 md:gap-12 border-t border-white/5 pt-12 md:pt-16">
                <div className="text-center lg:text-left">
                  <p className="text-3xl md:text-5xl font-bold mb-2">FL/NY</p>
                  <p className="text-[8px] md:text-[9px] uppercase tracking-[0.4em] text-red-500 font-bold">Primary Hubs</p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="text-3xl md:text-5xl font-bold mb-2">100%</p>
                  <p className="text-[8px] md:text-[9px] uppercase tracking-[0.4em] text-red-500 font-bold">Execution</p>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 relative aspect-[4/3] sm:aspect-3/4 bg-white/[0.02] border border-white/10 flex items-center justify-center p-8 md:p-12 corner-bracket">
              <div className="absolute inset-0 opacity-10 blur-3xl bg-red-600/20" />
              <img 
                src="https://static.wixstatic.com/media/dfb3c4_b6f26321e375441caaf70f3e26f8cef5~mv2.jpg" 
                className="w-full h-full object-cover border border-white/5 grayscale"
                referrerPolicy="no-referrer"
              />
              {/* Technical Overlay */}
              <div className="absolute top-1/2 left-0 w-full h-px bg-red-600/40" />
              <div className="absolute top-0 left-1/2 w-px h-full bg-red-600/40" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="relative z-20 py-24 md:py-40 bg-black px-6 md:px-16 border-t border-white/5">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <span className="text-[10px] font-bold uppercase tracking-[0.8em] text-red-500 mb-6 block">Common Inquiries</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-[0.85]">Intel <br/> <span className="text-outline">Database.</span></h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] transition-colors rounded-sm overflow-hidden">
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full p-6 md:p-8 flex justify-between items-center text-left"
                >
                  <span className="text-xs md:text-sm font-bold uppercase tracking-widest pr-8">{item.q}</span>
                  <div className={`shrink-0 transition-transform duration-300 ${activeFaq === i ? 'rotate-180' : ''}`}>
                    <ChevronRight size={20} className="text-red-500" />
                  </div>
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-8 pt-0 text-xs md:text-sm text-white/40 leading-relaxed uppercase tracking-widest font-mono border-t border-white/5 mt-0">
                        &gt; {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER: AIO HUB */}
      <footer id="contact" className="relative z-20 bg-luxury-black border-t border-white/5 px-6 md:px-16 pt-24 md:pt-40 pb-20">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-20 mb-20 md:mb-32">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-4 mb-8 md:mb-12 justify-center md:justify-start">
              <img 
                src="https://static.wixstatic.com/media/9b08b6_a757945d0a2a482abd4d42f8674f9b5d~mv2.png/v1/crop/x_0,y_0,w_7309,h_5881/fill/w_586,h_472,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/AIO%20ICON%20%2B%20WORDMARK%20W.png" 
                alt="AIO Lifestyle" 
                className="h-8 md:h-10 w-auto"
              />
            </div>
            <div className="flex flex-col gap-4 text-[9px] font-mono uppercase tracking-[0.2em] text-white/30 text-center md:text-left">
              <p>BASE: SOUTH FLORIDA / GLOBAL</p>
              <p>STATUS: OPERATIONAL_24/7</p>
              <p>CONTACT: support@aiolifestyle.com</p>
            </div>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.6em] mb-8 md:mb-12 text-red-500">Asset Selection</h4>
            <div className="flex flex-col gap-6 md:gap-8 text-[11px] font-bold uppercase tracking-[0.3em] text-white/50">
              {["Fleet", "Yachts", "Villas", "Jet Skis"].map(label => (
                <a key={label} href="#" className="hover:text-red-500 transition-electric w-fit mx-auto md:mx-0">{label}</a>
              ))}
            </div>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.6em] mb-8 md:mb-12 text-red-500">Reach Out</h4>
            <div className="flex flex-col gap-6 md:gap-8 text-[11px] font-bold uppercase tracking-[0.3em] text-white/30">
              <p>DM for Bookings</p>
              <p>support@aiolifestyle.com</p>
              <p>South Florida Hub</p>
            </div>
          </div>

          <div className="relative p-8 md:p-12 bg-white/[0.02] border border-white/10 corner-bracket overflow-hidden group">
            <div className="absolute inset-0 bg-red-600/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <h4 className="relative text-[10px] font-black uppercase tracking-[0.4em] mb-8 text-white text-center md:text-left">Experience AIO</h4>
            <button 
              onClick={() => setShowInventory(true)}
              className="relative w-full py-5 bg-red-600 text-white text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all hud-glow shadow-[0_0_20px_#ff000033]"
            >
              Enter Inventory
            </button>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[8px] md:text-[9px] font-mono tracking-[0.2em] md:tracking-[0.4em] text-white/10 uppercase text-center">© 2026 AIO LIFESTYLE GROUP // ALL_RIGHTS_RESERVED.</p>
          <div className="hidden md:flex gap-10">
            {["Terms", "Privacy", "Concierge"].map(link => (
              <a key={link} href="#" className="text-[9px] font-mono tracking-[0.4em] text-white/10 hover:text-red-500 transition-electric uppercase">{link}</a>
            ))}
          </div>
        </div>
      </footer>

      {/* Grid Lines Global Overlay */}
      <div className="fixed inset-0 z-10 pointer-events-none border-x border-white opacity-[0.03] mx-auto max-w-[1400px]" />

      {/* Fleet Overlay Component */}
      <AnimatePresence>
        {showInventory && (
          <Inventory onClose={() => setShowInventory(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}



