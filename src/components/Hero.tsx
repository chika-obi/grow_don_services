import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    title: "Oil & Gas Excellence",
    subtitle: "Premium Chemical Solutions",
    description: "Driving efficiency in Nigeria's energy sector through high-quality production chemicals and drilling fluids.",
    image: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?q=80&w=2070&auto=format&fit=crop",
    alt: "Offshore oil platform representing Grow Dons services in Nigeria's energy sector",
    color: "#0F172A"
  },
  {
    title: "Mining Innovation",
    subtitle: "Sustainable Resource Growth",
    description: "Providing trusted chemical products for the mining industry, from exploration to refining.",
    image: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=2070&auto=format&fit=crop",
    alt: "Mining operation showing Grow Dons' commitment to sustainable chemical solutions",
    color: "#B45309"
  },
  {
    title: "Industrial Prowess",
    subtitle: "Comprehensive Tank Cleaning",
    description: "Advanced industrial cleaning services ensuring operational excellence for vessels and storage tanks.",
    image: "https://images.unsplash.com/photo-1605152276897-4f618f831968?q=80&w=2070&auto=format&fit=crop",
    alt: "Industrial tank cleaning service by Grow Dons Services Limited",
    color: "#F59E0B"
  },
  {
    title: "Global Standards",
    subtitle: "Indigenous Expertise",
    description: "A trusted technical partner bridging the gap with international quality and local efficiency.",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop",
    alt: "Technical engineer representing Grow Dons' indigenous expertise and global standards",
    color: "#1E293B"
  }
];

export const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const prev = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <section id="home" className="relative h-[90vh] md:h-screen w-full bg-slate-950 overflow-hidden">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.15, filter: 'blur(10px)' }}
            animate={{ 
              opacity: 0.4, 
              scale: 1, 
              filter: 'blur(0px)',
              transition: { 
                duration: 2, 
                ease: [0.16, 1, 0.3, 1] 
              } 
            }}
            exit={{ 
              opacity: 0, 
              scale: 0.95,
              transition: { duration: 1.2 }
            }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${SLIDES[current].image})` }}
            aria-label={SLIDES[current].alt}
            role="img"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
        <div className="absolute inset-0 industrial-grid opacity-10" />
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 z-10 flex items-center pt-28 md:pt-20">
        <div className="container mx-auto px-6 h-full flex items-center">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
            {/* Main Text Content */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={{
                    initial: { opacity: 0 },
                    animate: { 
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.15
                      }
                    },
                    exit: { 
                      opacity: 0,
                      transition: { duration: 0.5 }
                    }
                  }}
                >
                  <motion.div 
                    variants={{
                      initial: { opacity: 0, x: -20 },
                      animate: { opacity: 1, x: 0 },
                      exit: { opacity: 0, x: 20 }
                    }}
                    className="flex items-center gap-3 mb-3 md:mb-6"
                  >
                    <div className="h-[1px] w-8 md:w-12 bg-brand-accent/50" />
                    <span className="text-[9px] sm:text-xs font-black uppercase tracking-[0.4em] text-brand-accent">
                      {SLIDES[current].subtitle}
                    </span>
                  </motion.div>
                  
                  <motion.h1 
                    variants={{
                      initial: { opacity: 0, y: 30 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0, y: -30 }
                    }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="text-2xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-3 md:mb-8 leading-[1] md:leading-[0.95] tracking-tighter"
                  >
                    {SLIDES[current].title.split(' ').map((word, i) => (
                      <React.Fragment key={i}>
                        <span className={i === 1 ? "text-brand-accent" : ""}>{word}</span>
                        {i === 1 ? <br className="hidden md:block" /> : " "}
                      </React.Fragment>
                    ))}
                  </motion.h1>
                  
                  <motion.p 
                    variants={{
                      initial: { opacity: 0, y: 20 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0, y: -20 }
                    }}
                    className="text-[10px] sm:text-base md:text-lg text-slate-400 mb-6 md:mb-12 leading-relaxed max-w-lg md:max-w-xl font-light"
                  >
                    {SLIDES[current].description}
                  </motion.p>
                  
                  <motion.div 
                    variants={{
                      initial: { opacity: 0, y: 10 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0, y: -10 }
                    }}
                    className="flex flex-col sm:flex-row gap-3 sm:gap-6"
                  >
                    <motion.a 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="#services" 
                      className="bg-brand-primary text-white px-6 md:px-10 py-3.5 md:py-5 rounded-xl md:rounded-[1.5rem] font-black uppercase tracking-widest text-[9px] md:text-[10px] flex items-center justify-center gap-3 hover:bg-brand-secondary transition-all shadow-2xl shadow-brand-primary/40 group whitespace-nowrap"
                    >
                      Sector Expertise <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                    </motion.a>
                    <motion.a 
                      whileHover={{ backgroundColor: "rgba(255,255,255,0.1)", scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="#contact" 
                      className="bg-white/5 backdrop-blur-2xl border border-white/10 text-white px-6 md:px-10 py-3.5 md:py-5 rounded-xl md:rounded-[1.5rem] font-black uppercase tracking-widest text-[9px] md:text-[10px] transition-all text-center whitespace-nowrap"
                    >
                      Technical Portal
                    </motion.a>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Structured Value Cards (Desktop Only) */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="grid gap-3 relative">
                 <div className="absolute -left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent" />
                 
                 {[
                   { label: "Compliance Rate", value: "100%", detail: "ISO 9001:2015 Standards" },
                   { label: "Safety Records", value: "Zero", detail: "Harm Incidents Record" },
                   { label: "Technical Edge", value: "Smart", detail: "Indigenous Formulation" }
                 ].map((metric, i) => (
                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 + 0.5 }}
                      key={i}
                      className="bg-white/5 backdrop-blur-md border border-white/5 p-4 xl:p-[20px] rounded-[1.25rem] group hover:bg-white/10 transition-all cursor-crosshair"
                    >
                      <div className="text-[8px] font-black uppercase tracking-widest text-slate-500 mb-1.5 group-hover:text-brand-accent transition-colors">{metric.label}</div>
                      <div className="text-xl xl:text-2xl font-black text-white group-hover:scale-105 transition-transform origin-left">{metric.value}</div>
                      <div className="text-[8px] font-bold text-slate-400 mt-1.5 italic leading-tight">{metric.detail}</div>
                    </motion.div>
                  ))}

                 {/* Gauge Decor */}
                 <div className="mt-4 flex items-center justify-between px-4">
                    <div className="flex gap-1">
                       {[...Array(8)].map((_, i) => (
                         <div key={i} className={`w-1 h-3 rounded-full ${i < 6 ? "bg-brand-accent" : "bg-white/10"}`} />
                       ))}
                    </div>
                    <span className="text-[9px] font-bold tracking-widest text-white/40 uppercase">Operational Status: Peak</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-6 md:bottom-12 right-4 md:right-12 z-20 flex items-center gap-4 md:gap-6">
        <div className="flex gap-2 md:gap-3">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-1.5 md:h-2 transition-all duration-700 rounded-full ${current === idx ? "w-10 md:w-16 bg-brand-accent" : "w-4 md:w-6 bg-white/20 hover:bg-white/40"}`}
            />
          ))}
        </div>
        <div className="flex gap-2 md:gap-3 ml-2 md:ml-4">
          <button onClick={prev} className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all backdrop-blur-sm">
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <button onClick={next} className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-brand-accent flex items-center justify-center text-brand-primary hover:scale-105 transition-all shadow-2xl shadow-brand-accent/30 active:scale-95">
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>
      </div>

      {/* Side Label */}
      <div className="absolute bottom-16 left-6 md:left-12 z-20 hidden lg:block">
        <div className="flex items-center gap-6 rotate-[-90deg] origin-left translate-y-[-100%] opacity-40">
          <span className="text-[11px] font-bold tracking-[0.6em] uppercase text-white whitespace-nowrap">Indigenous Excellence • RC: 1902045</span>
          <div className="w-20 h-[1px] bg-white" />
        </div>
      </div>
    </section>
  );
};
