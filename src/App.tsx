import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';
import { Menu, X, MessageCircle, Phone, CheckCircle, ArrowRight, Instagram, Facebook, Star, Flame, Trophy, Users, Dumbbell, Timer, Zap, MapPin, Globe } from 'lucide-react';
import { translations } from './translations';

// --- UTILS ---

const useCounter = (end: number, duration: number = 2000, trigger: boolean = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration, trigger]);
  return count;
};

// --- COMPONENTS ---

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-neon-yellow origin-left z-[110]"
      style={{ scaleX }}
    />
  );
};

const ScrollSection = ({ children, id, className = "" }: { children: React.ReactNode, id?: string, className?: string }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    className={`section-padding ${className}`}
  >
    {children}
  </motion.section>
);

const InteractiveCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const x = useSpring(0, { stiffness: 300, damping: 30 });
  const y = useSpring(0, { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const rotateY = ((mouseX - width / 2) / (width / 2)) * 10;
    const rotateX = ((mouseY - height / 2) / (height / 2)) * -10;
    x.set(rotateX);
    y.set(rotateY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: x, rotateY: y, transformStyle: "preserve-3d" }}
      whileHover={{ scale: 1.05, y: -5 }}
      className={`perspective-1000 ${className}`}
    >
      {children}
    </motion.div>
  );
};

const StatCounter = ({ end, label }: { end: number, label: string }) => {
  const [hasTriggered, setHasTriggered] = useState(false);
  const count = useCounter(end, 2000, hasTriggered);
  const isFinished = count === end && hasTriggered;
  
  return (
    <div className="p-12 text-center border-r border-white/10 last:border-r-0">
      <motion.div
        onViewportEnter={() => setHasTriggered(true)}
        viewport={{ once: true }}
        animate={isFinished ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.3 }}
        className="text-7xl md:text-8xl font-display font-black text-neon-yellow mb-2 italic"
      >
        {count}+
      </motion.div>
      <p className="text-white/40 uppercase tracking-widest text-[10px] font-black">{label}</p>
    </div>
  );
};

const AnimatedNumber = ({ value, trigger }: { value: number, trigger: boolean }) => {
  const count = useCounter(value, 2000, trigger);
  return <>{count}</>;
};

const Navbar = ({ toggleMenu, lang, setLang }: { toggleMenu: () => void, lang: 'en' | 'hi', setLang: (l: 'en' | 'hi') => void }) => {
  const t = translations[lang].nav;
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-black/80 backdrop-blur-md border-b border-white/5">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-3"
      >
        <div className="w-10 h-10 bg-neon-yellow flex items-center justify-center rounded-sm rotate-45 shadow-[0_0_15px_rgba(204,255,0,0.3)]">
          <span className="text-black font-black -rotate-45 text-xl">R</span>
        </div>
        <div className="leading-none">
          <h1 className="text-xl font-black tracking-tighter uppercase">ROYAL FITNESS</h1>
          <p className="text-[10px] text-neon-yellow tracking-[0.2em] font-bold uppercase">GYM BETTIAH</p>
        </div>
      </motion.div>
      <div className="flex items-center gap-4 md:gap-6">
        <div className="hidden md:flex space-x-6 text-[10px] font-bold uppercase tracking-widest text-white/50">
          {[
            { id: 'home', label: t.home },
            { id: 'transformations', label: t.results },
            { id: 'pricing', label: t.plans }
          ].map((item, i) => (
            <motion.a 
              key={item.id}
              href={`#${item.id}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="hover:text-neon-yellow transition-colors"
            >
              {item.label}
            </motion.a>
          ))}
        </div>

        {/* Language Toggle */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
          className="flex items-center gap-2 px-3 py-1.5 border border-white/10 rounded-full bg-white/5 text-[10px] font-black uppercase tracking-widest hover:border-neon-yellow transition-all"
        >
          <Globe size={14} className="text-neon-yellow" />
          <span>{lang === 'en' ? 'हिंदी' : 'ENG'}</span>
        </motion.button>

        <motion.button 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={toggleMenu}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-10 h-10 flex flex-col justify-center items-center space-y-1.5 border-2 border-neon-yellow p-2 hover:bg-neon-yellow transition-all group"
          id="menu-toggle"
        >
          <div className="w-full h-[2px] bg-neon-yellow group-hover:bg-black transition-colors"></div>
          <div className="w-2/3 h-[2px] bg-neon-yellow group-hover:bg-black self-end transition-colors"></div>
          <div className="w-full h-[2px] bg-neon-yellow group-hover:bg-black transition-colors"></div>
        </motion.button>
      </div>
    </nav>
  );
};

const FullMenu = ({ isOpen, closeMenu, lang }: { isOpen: boolean, closeMenu: () => void, lang: 'en' | 'hi' }) => {
  const t = translations[lang].nav;
  const menuItems = [
    { name: t.home, id: 'home' },
    { name: t.about, id: 'about' },
    { name: t.whyUs, id: 'why' },
    { name: t.results, id: 'transformations' },
    { name: t.plans, id: 'pricing' },
    { name: t.tests, id: 'testimonials' },
    { name: t.nutrition, id: 'nutrition' },
    { name: t.contact, id: 'contact' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMenu}
            className="fixed inset-0 z-[95] bg-black/60 backdrop-blur-xl"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 35, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] z-[100] bg-dark-bg border-l border-white/5 shadow-2xl flex flex-col p-12"
          >
            <motion.button 
              whileHover={{ rotate: 90, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={closeMenu}
              className="self-end w-12 h-12 flex items-center justify-center bg-white/5 rounded-full hover:bg-neon-yellow hover:text-black transition-all mb-12"
            >
              <X className="w-6 h-6" />
            </motion.button>
            <div className="flex flex-col gap-6">
              {menuItems.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  whileHover={{ x: 10, color: '#ccff00' }}
                  className="font-display text-4xl sm:text-5xl font-black uppercase tracking-tighter italic transition-colors"
                >
                  {item.name}
                </motion.a>
              ))}
            </div>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-auto flex gap-6"
            >
              <Instagram className="w-6 h-6 opacity-50 hover:opacity-100 hover:text-neon-yellow transition-all cursor-pointer" />
              <Facebook className="w-6 h-6 opacity-50 hover:opacity-100 hover:text-neon-yellow transition-all cursor-pointer" />
              <MessageCircle className="w-6 h-6 text-neon-yellow cursor-pointer" />
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const OfferPopup = ({ isOpen, close, lang }: { isOpen: boolean, close: () => void, lang: 'en' | 'hi' }) => {
  const t = translations[lang].popup;
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
          />
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="relative bg-gradient-to-br from-[#111] via-[#0a0a0a] to-[#0a0a0a] border border-white/10 p-8 md:p-12 rounded-[20px] max-w-[600px] w-full shadow-[0_0_80px_rgba(204,255,0,0.15)] z-[160] overflow-hidden flex flex-col items-center text-center"
          >
            {/* Neon accent glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-neon-yellow/10 rounded-full blur-[80px]" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-neon-yellow/10 rounded-full blur-[80px]" />

            <motion.button 
              whileHover={{ rotate: 90, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={close} 
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-white/10 rounded-full hover:bg-white hover:text-black transition-all z-50 pointer-events-auto"
            >
              <X size={20} />
            </motion.button>

            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-red-600/10 border border-red-600/30 px-4 py-1 rounded-full mb-8"
            >
              <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
              <span className="text-[10px] text-red-600 font-black uppercase tracking-widest">{t.urgent}</span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-6xl font-display font-black leading-none uppercase italic mb-4 tracking-tighter"
            >
              {t.title} <br /><span className="text-neon-yellow">{t.available}</span>
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-white/90 font-bold uppercase tracking-tight mb-2"
            >
              {lang === 'hi' ? (
                <>
                  पहली Membership पर <motion.span 
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="text-red-500 inline-block px-1"
                  >20% OFF</motion.span> पाएं
                </>
              ) : (
                <>
                  Get <motion.span 
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="text-red-500 inline-block px-1"
                  >20% OFF</motion.span> on Your First Membership
                </>
              )}
            </motion.p>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-white/40 text-sm md:text-base uppercase tracking-widest font-bold mb-10"
            >
              {t.urgency}
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="w-full pointer-events-auto"
            >
              <motion.a 
                href="#pricing" 
                onClick={close}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{ boxShadow: ["0 0 0px rgba(204,255,0,0)", "0 0 30px rgba(204,255,0,0.3)", "0 0 0px rgba(204,255,0,0)"] }}
                transition={{ boxShadow: { repeat: Infinity, duration: 2 } }}
                className="block w-full bg-neon-yellow text-black font-black py-6 text-xl md:text-2xl uppercase italic tracking-tighter text-center shadow-[0_0_20px_rgba(204,255,0,0.2)] hover:bg-white transition-colors"
              >
                {t.cta}
              </motion.a>
              <button onClick={close} className="mt-6 text-white/20 text-xs font-black uppercase tracking-[0.2em] hover:text-white transition-colors">
                {t.noThanks}
              </button>
            </motion.div>

            <div className="mt-12 flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-neon-yellow/30">
              <span className="w-8 h-[1px] bg-white/5" />
              {t.brand}
              <span className="w-8 h-[1px] bg-white/5" />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Hero = ({ lang }: { lang: 'en' | 'hi' }) => {
  const t = translations[lang].hero;
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center text-center overflow-hidden">
      {/* 🖼 IMAGE SETUP - LAYER 0 (BOTTOM) */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            opacity: 1 
          }}
          className="w-full h-full"
        />
        
        {/* 🌫 OVERLAY - LAYER 1 (MIDDLE) */}
        <div 
          className="absolute inset-0 z-10"
          style={{
            background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.8))"
          }}
        />
      </div>

      {/* 📝 CONTENT - LAYER 2 (TOP) */}
      <div className="relative z-20 max-w-5xl px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block px-4 py-2 border border-[#b6ff00] rounded-full mb-6 bg-black/40 backdrop-blur-sm shadow-[0_0_15px_rgba(182,255,0,0.3)]"
        >
          <span className="text-[#b6ff00] text-xs font-black uppercase tracking-[0.3em]">
            {t.badge}
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[40px] md:text-8xl font-display font-black leading-[1.2] uppercase italic mb-8 tracking-tighter"
          style={{ 
            color: '#b6ff00',
            textShadow: '0 0 10px rgba(182, 255, 0, 0.6), 0 5px 20px rgba(0, 0, 0, 0.9)'
          }}
        >
          {t.title} <span className="text-white">{lang === 'en' ? 'Your' : ''}</span><br />
          <span className="inline-block" style={{ color: 'transparent', WebkitTextStroke: '2px #b6ff00' }}>{t.fitness}</span> {t.goals}
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-white text-sm md:text-xl mb-12 max-w-lg mx-auto font-bold leading-relaxed"
          style={{ 
            textShadow: '0 2px 10px rgba(0,0,0,1)'
          }}
        >
          {t.desc}
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <motion.a 
            href="#pricing"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(182,255,0,0.6)" }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 bg-[#b6ff00] text-black font-black uppercase italic tracking-wider text-lg shadow-[0_0_20px_rgba(182,255,0,0.4)] hover:bg-white transition-all w-full md:w-auto"
          >
            {t.joinNow}
          </motion.a>
          <motion.a 
            href={`https://wa.me/919128608880?text=${lang === 'en' ? 'Hi Royal Fitness, I want to join!' : 'नमस्ते Royal Fitness, मुझे जिम ज्वाइन करना है!'}`}
            target="_blank"
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.2)" }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 border-2 border-white text-white font-black uppercase italic tracking-wider text-lg hover:bg-white/10 backdrop-blur-sm transition-all w-full md:w-auto"
            style={{ textShadow: '0 1px 5px rgba(0,0,0,0.8)' }}
          >
            {t.chatWa}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

const ProblemSection = ({ lang }: { lang: 'en' | 'hi' }) => {
  const t = translations[lang].problem;
  return (
    <ScrollSection id="about" className="bg-white/[0.02] border-y border-white/5">
      <div className="text-center mb-16 px-4">
        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-responsive-heading mb-4 leading-none"
        >
          {t.title} <br /><span className="text-red-600 outline-text">{t.loseWeight}</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-white/50 text-base md:text-xl font-bold uppercase tracking-widest mt-6"
        >
          {t.solution}
        </motion.p>
      </div>
      <div className="grid md:grid-cols-3 gap-0 border border-white/10">
        {[
          { title: t.item1Title, desc: t.item1Desc, icon: <Timer className="text-red-500" /> },
          { title: t.item2Title, desc: t.item2Desc, icon: <Users className="text-red-500" /> },
          { title: t.item3Title, desc: t.item3Desc, icon: <Zap className="text-red-500" /> }
        ].map((item, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="p-12 border border-white/5 bg-black/40 hover:bg-white/[0.03] transition-colors group cursor-pointer"
          >
            <div className="mb-6 scale-150 origin-left opacity-30 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">{item.icon}</div>
            <h3 className="text-3xl font-black mb-4 uppercase italic tracking-tighter group-hover:text-red-500 transition-colors">{item.title}</h3>
            <p className="text-white/50 text-lg leading-tight font-medium group-hover:text-white/80 transition-colors">{item.desc}</p>
          </motion.div>
        ))}
      </div>
      <div className="text-center mt-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
          className="bg-[#111] border-l-4 border-neon-yellow p-12 mb-12 text-left max-w-3xl mx-auto shadow-2xl transition-all cursor-default"
        >
          <h3 className="text-4xl font-black mb-4 italic uppercase leading-none">“{t.quote}”</h3>
          <p className="text-white/60 text-xl">{t.quoteDesc}</p>
        </motion.div>
        <motion.a 
          href="#pricing" 
          whileHover={{ x: 15 }}
          className="inline-flex items-center gap-4 text-3xl font-black text-neon-yellow transition-all italic uppercase tracking-tighter"
        >
          {t.cta} <ArrowRight size={32} />
        </motion.a>
      </div>
    </ScrollSection>
  );
};

const TrustSection = ({ lang }: { lang: 'en' | 'hi' }) => {
  const t = translations[lang].stats;
  return (
    <ScrollSection id="why" className="border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-white/10 overflow-hidden">
        <StatCounter end={200} label={t.members} />
        <StatCounter end={100} label={t.transformations} />
        <StatCounter end={24} label={t.access} />
      </div>
    </ScrollSection>
  );
};

const Services = ({ lang }: { lang: 'en' | 'hi' }) => {
  const t = translations[lang].services;
  return (
    <ScrollSection id="services" className="bg-black">
      <div className="mb-12">
        <motion.h2 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-display font-black uppercase italic mb-4"
        >
          {t.title} <span className="text-neon-green">{t.subtitle}</span>
        </motion.h2>
        <p className="text-white/60 font-bold uppercase tracking-widest text-sm">{t.desc}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: t.pt.title, desc: t.pt.desc, icon: <Users />, label: t.pt.label },
          { title: t.weight.title, desc: t.weight.desc, icon: <Dumbbell />, label: t.weight.label },
          { title: t.cycling.title, desc: t.cycling.desc, icon: <Zap />, label: t.cycling.label },
          { title: t.nutrition.title, desc: t.nutrition.desc, icon: <Timer />, label: t.nutrition.label }
        ].map((service, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="h-full"
          >
            <InteractiveCard className="h-full">
              <div className="group relative brutalist-card flex flex-col h-full bg-card-bg/40 backdrop-blur-sm border border-white/5 hover:border-neon-yellow/40 transition-all duration-500">
                <div className="w-12 h-12 bg-neon-yellow text-black rounded-none flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <span className="text-xs font-black text-neon-yellow uppercase tracking-widest mb-2">{service.label}</span>
                <h3 className="text-2xl font-black mb-4 italic uppercase tracking-tighter">{service.title}</h3>
                <p className="text-white/40 mb-8 flex-grow leading-tight">{service.desc}</p>
                <a href="#pricing" className="mt-auto inline-flex items-center gap-2 font-black uppercase text-xs tracking-widest hover:text-neon-yellow transition-colors">
                  Explore <ArrowRight size={14} />
                </a>
              </div>
            </InteractiveCard>
          </motion.div>
        ))}
      </div>
    </ScrollSection>
  );
};

const MembershipSection = ({ lang }: { lang: 'en' | 'hi' }) => {
  const t = translations[lang].pricing;
  return (
    <ScrollSection id="pricing">
      <div className="text-center mb-16">
        <h2 className="text-responsive-heading mb-4">{t.title} <br /><span className="outline-text">{t.membership}</span></h2>
        <p className="text-white/40 font-bold uppercase tracking-widest text-sm mt-4">{t.demand}</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { ...t.plans.premium, popular: true },
          { ...t.plans.basic, popular: false },
          { ...t.plans.pt, popular: false }
        ].map((plan, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="h-full"
          >
            <InteractiveCard className="h-full">
              <div className={`relative brutalist-card flex flex-col h-full bg-card-bg/60 backdrop-blur-md ${plan.popular ? 'border-neon-yellow ring-1 ring-neon-yellow shadow-[0_0_30px_rgba(204,255,0,0.1)]' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-neon-yellow rotate-45 flex items-end justify-center pb-2 shadow-xl z-20">
                    <span className="text-[10px] font-black text-black -rotate-45 uppercase tracking-tighter">{t.popular}</span>
                  </div>
                )}
                <h3 className="text-3xl font-display font-black mb-2 uppercase italic tracking-tighter">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className={`text-5xl font-black italic ${plan.popular || plan.price === '2500' ? 'text-neon-yellow' : ''}`}>₹{plan.price}</span>
                  <span className="text-white/40 font-bold text-xs uppercase tracking-widest">{t.perMonth}</span>
                </div>
                <ul className="flex flex-col gap-4 mb-10 flex-grow">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-white/70 font-medium text-sm">
                      <CheckCircle size={14} className="text-neon-yellow flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <motion.a 
                  href="#contact" 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`glow-button py-5 text-center uppercase font-black tracking-widest transition-all ${plan.popular ? 'glow-button-green' : 'bg-white/10 hover:bg-white hover:text-black border border-white/20'}`}
                >
                  {t.joinNow}
                </motion.a>
              </div>
            </InteractiveCard>
          </motion.div>
        ))}
      </div>
    </ScrollSection>
  );
};

const Transformations = ({ lang }: { lang: 'en' | 'hi' }) => {
  const t = translations[lang].results;
  return (
    <ScrollSection id="transformations" className="bg-black overflow-hidden">
      <div className="text-center mb-12">
        <h2 className="text-responsive-heading mb-4">{t.title} <span className="text-neon-yellow">{t.subtitle}</span></h2>
      </div>
      <div className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar">
        {[1, 2, 3, 4].map(i => (
          <motion.div 
            key={i} 
            whileHover={{ scale: 1.02 }}
            className="min-w-[300px] md:min-w-[450px] snap-center aspect-[4/3] bg-card-bg border border-white/10 rounded-none overflow-hidden relative group"
          >
             <motion.img 
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.8 }}
              src={`https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop`} 
              alt={t.transformation} 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black to-transparent">
               <div className="flex justify-between items-end">
                  <div>
                    <h4 className="text-2xl font-black italic uppercase tracking-tighter">{lang === 'en' ? 'Rahul S.' : 'राहुल एस.'}</h4>
                    <p className="text-neon-yellow text-xs font-bold uppercase tracking-widest">{t.lost}</p>
                  </div>
                  <div className="px-4 py-2 bg-white/10 border border-white/10 text-[10px] font-black uppercase tracking-widest backdrop-blur-md">{t.beforeAfter}</div>
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </ScrollSection>
  );
};

const NutritionSection = ({ lang }: { lang: 'en' | 'hi' }) => {
  const t = translations[lang].nutrition;
  const items = [
    { name: t.items.protein, cat: t.categories.supplements },
    { name: t.items.peanut, cat: t.categories.diet },
    { name: t.items.gain, cat: t.categories.plans },
    { name: t.items.loss, cat: t.categories.plans },
    { name: t.items.creatine, cat: t.categories.supplements },
    { name: t.items.consult, cat: t.categories.plans }
  ];

  return (
    <ScrollSection id="nutrition">
      <div className="mb-12 text-center">
        <h2 className="text-responsive-heading mb-4">{t.title} <span className="text-neon-yellow">{t.subtitle}</span></h2>
        <p className="text-white/60 font-bold uppercase tracking-widest text-sm">{t.desc}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="h-full"
          >
            <InteractiveCard className="h-full">
              <div className="p-8 bg-card-bg border border-white/5 rounded-none cursor-pointer group hover:border-neon-yellow/50 transition-all h-full flex flex-col justify-between">
                <div className="flex justify-between items-start mb-6">
                  <span className="px-3 py-1 bg-neon-yellow text-black text-[10px] font-black uppercase rounded-none tracking-widest">{item.cat}</span>
                  <div className="group-hover:translate-x-2 transition-transform">
                    <ArrowRight size={20} />
                  </div>
                </div>
                <h3 className="text-3xl font-display font-black uppercase italic leading-none truncate">{item.name}</h3>
              </div>
            </InteractiveCard>
          </motion.div>
        ))}
      </div>
    </ScrollSection>
  );
};

const Testimonials = ({ lang }: { lang: 'en' | 'hi' }) => {
  const [active, setActive] = useState(0);
  const t = translations[lang].testimonials;
  const list = t.list;

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % list.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [list.length]);

  return (
    <ScrollSection id="testimonials" className="bg-black/40">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-responsive-heading mb-12">{t.title} <span className="text-neon-yellow">{t.subtitle}</span></h2>
        <div className="relative overflow-hidden min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute w-full px-8"
            >
              <div className="flex justify-center mb-6 gap-1">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="#ccff00" className="text-neon-yellow" />)}
              </div>
              <p className="text-2xl md:text-3xl font-bold italic text-white/80 mb-8 leading-tight">
                "{list[active].text}"
              </p>
              <h4 className="text-xl font-black uppercase tracking-tighter text-neon-yellow">{list[active].name}</h4>
              <p className="text-[10px] uppercase font-bold tracking-widest text-white/40 mt-1">{list[active].role}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex justify-center gap-3 mt-12">
          {list.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-12 h-1 bg-white/10 transition-all ${active === i ? 'bg-neon-yellow !w-24' : ''}`}
            />
          ))}
        </div>
      </div>
    </ScrollSection>
  );
};

const ContactForm = ({ lang }: { lang: 'en' | 'hi' }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const t = translations[lang].contact;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 1500);
  };

  return (
    <ScrollSection id="contact" className="bg-[#ccff00] text-black">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-responsive-heading mb-8">{t.title1} <br /> {t.title2}</h2>
          <p className="text-lg md:text-xl font-bold mb-10 opacity-70 leading-tight">{t.desc}</p>
          
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-6 group">
              <div className="w-16 h-16 bg-black text-white rounded-none flex items-center justify-center transition-transform group-hover:rotate-45">
                <MapPin size={32} />
              </div>
              <div className="leading-tight">
                <h4 className="font-black uppercase italic text-xl">{t.facility}</h4>
                <p className="font-bold opacity-60">{t.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-16 h-16 bg-black text-white rounded-none flex items-center justify-center transition-transform group-hover:rotate-45">
                <Phone size={32} />
              </div>
              <div className="leading-tight">
                <h4 className="font-black uppercase italic text-xl">{t.call}</h4>
                <p className="font-bold opacity-60">{t.phone}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-black p-10 rounded-none shadow-[20px_20px_0px_rgba(0,0,0,0.2)]">
          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-20">
              <div className="w-20 h-20 bg-neon-yellow/20 text-neon-yellow rounded-none flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} />
              </div>
              <h3 className="text-4xl font-black mb-4 italic text-white uppercase">{t.successTitle}</h3>
               <p className="text-white/60 text-lg">{t.successDesc}</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="relative group">
                <label className="block text-[10px] font-black text-white/40 mb-2 tracking-[0.2em]">{t.form.name}</label>
                <input 
                  required
                  type="text" 
                  placeholder={t.form.namePlaceholder}
                  className="w-full bg-white/5 border-b-2 border-white/20 px-0 py-4 text-white text-xl placeholder-white/10 focus:border-neon-yellow outline-none transition-colors font-bold uppercase italic"
                />
              </div>
              <div className="relative group">
                <label className="block text-[10px] font-black text-white/40 mb-2 tracking-[0.2em]">{t.form.phone}</label>
                <input 
                  required
                  type="tel" 
                  placeholder={t.form.phonePlaceholder}
                  className="w-full bg-white/5 border-b-2 border-white/20 px-0 py-4 text-white text-xl placeholder-white/10 focus:border-neon-yellow outline-none transition-colors font-bold uppercase italic"
                />
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-neon-yellow text-black font-black uppercase py-6 text-2xl italic tracking-tighter hover:bg-white transition-all shadow-[0_10px_30px_rgba(204,255,0,0.2)]"
              >
                {loading ? t.form.processing : t.form.submit}
              </button>
              <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.1em] text-center">{t.form.dataProtection}</p>
            </form>
          )}
        </div>
      </div>
    </ScrollSection>
  );
};

const Footer = ({ lang }: { lang: 'en' | 'hi' }) => {
  const t = translations[lang].footer;
  return (
    <footer className="py-24 bg-black border-t border-white/5 text-center px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="flex flex-col items-center gap-6 mb-12">
          <div className="w-16 h-16 bg-neon-yellow flex items-center justify-center rounded-none rotate-45 mb-6">
            <span className="text-black font-black -rotate-45 text-3xl">R</span>
          </div>
          <h2 className="text-5xl font-display font-black italic uppercase tracking-tighter">ROYAL FITNESS</h2>
          <p className="max-w-md text-white/40 font-bold uppercase tracking-widest text-[10px]">{t.desc}</p>
        </div>
        
        <div className="flex justify-center gap-8 mb-12">
          <a href="#" className="p-4 bg-white/5 rounded-full hover:bg-neon-green hover:text-black transition-all"><Instagram /></a>
          <a href="#" className="p-4 bg-white/5 rounded-full hover:bg-neon-green hover:text-black transition-all"><Facebook /></a>
          <a href="#" className="p-4 bg-white/5 rounded-full hover:bg-neon-green hover:text-black transition-all"><MessageCircle /></a>
        </div>

        <div className="text-white/20 text-xs uppercase tracking-[0.2em]">
          {t.rights}
        </div>
      </div>
    </footer>
  );
};

const StickyWhatsApp = ({ lang }: { lang: 'en' | 'hi' }) => (
  <motion.a 
    href="https://wa.me/919128608880" 
    target="_blank" 
    rel="noreferrer"
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    whileHover={{ scale: 1.1, rotate: 10 }}
    whileTap={{ scale: 0.9 }}
    className="fixed bottom-8 right-8 z-[80] w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.5)] cursor-pointer"
    title={lang === 'en' ? "Chat on WhatsApp" : "WhatsApp पर बात करें"}
  >
    <motion.div
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ repeat: Infinity, duration: 2 }}
    >
      <MessageCircle size={32} />
    </motion.div>
    <motion.div 
      animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="absolute inset-0 bg-[#25D366] rounded-full -z-10"
    />
  </motion.a>
);

// --- MAIN APP ---

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);
  const [lang, setLang] = useState<'en' | 'hi'>(() => {
    const saved = localStorage.getItem('royal_fitness_lang');
    return (saved === 'hi' || saved === 'en') ? saved : 'en';
  });

  useEffect(() => {
    localStorage.setItem('royal_fitness_lang', lang);
  }, [lang]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPopupOpen(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative overflow-x-hidden">
      <ScrollProgressBar />
      <Navbar toggleMenu={() => setMenuOpen(true)} lang={lang} setLang={setLang} />
      <FullMenu isOpen={menuOpen} closeMenu={() => setMenuOpen(false)} lang={lang} />
      <OfferPopup isOpen={popupOpen} close={() => setPopupOpen(false)} lang={lang} />
      <StickyWhatsApp lang={lang} />

      <main key={lang}>
        <Hero lang={lang} />
        <TrustSection lang={lang} />
        <ProblemSection lang={lang} />
        <Services lang={lang} />
        <MembershipSection lang={lang} />
        <Transformations lang={lang} />
        <NutritionSection lang={lang} />
        <Testimonials lang={lang} />
        <ContactForm lang={lang} />
      </main>

      <Footer lang={lang} />
      <div className="fixed bottom-0 left-0 w-full h-2 bg-gradient-to-r from-neon-yellow via-[#ffff00] to-neon-yellow z-[100]" />

      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden">
        <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] bg-neon-green/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[20%] left-[-10%] w-[600px] h-[600px] bg-neon-yellow/5 rounded-full blur-[150px]" />
      </div>
    </div>
  );
}
