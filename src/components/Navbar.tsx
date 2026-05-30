import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Sparkles, 
  Briefcase, 
  GraduationCap, 
  Mail, 
  Menu, 
  X,
  Sun,
  Moon
} from 'lucide-react';
import { useTheme } from '../lib/ThemeContext';

const SECTIONS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'services', label: 'Services', icon: Sparkles },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);

  const isProgrammaticScrollRef = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (location.pathname !== '/') {
      return;
    }
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px', // Precise center focus tracking
      threshold: 0.1,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      if (isProgrammaticScrollRef.current) {
        return;
      }
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    SECTIONS.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => {
      observer.disconnect();
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [location.pathname]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (location.pathname !== '/') {
      return; // Permitted natural routing to Home with Hash
    }
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      isProgrammaticScrollRef.current = true;
      setActiveSection(id);
      setIsOpen(false);

      const offset = 90;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      scrollTimeoutRef.current = setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 1000);
    }
  };

  return (
    <nav className="sticky top-0 z-50 px-4 md:px-8 py-4 pointer-events-none">
      <div 
        className="max-w-5xl mx-auto flex items-center justify-center transition-all duration-300 relative"
      >
        {/* Dynamic Expanding Menu system - Right, for Desktop in its own premium glass pill */}
        <div className="hidden md:flex items-center gap-1.5 backdrop-blur-[20px] bg-slate-950/40 border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.40)] p-1.5 rounded-full relative pointer-events-auto">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id && location.pathname === '/';

            return (
              <a
                key={section.id}
                href={`/#${section.id}`}
                onClick={(e) => handleNavClick(e, section.id)}
                className="relative flex items-center h-10 px-4 py-2 cursor-pointer transition-all duration-300 rounded-full group select-none overflow-hidden"
              >
                {/* Active Soft Glass Highlighter */}
                {isActive && (
                  <motion.div
                    layoutId="activeNavBackground"
                    className="absolute inset-0 bg-white/10 border border-white/15 shadow-[0_4px_16px_rgba(255,255,255,0.08)] rounded-full z-0"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
                
                <div className="relative z-10 flex items-center gap-2">
                  <Icon 
                    size={15} 
                    className={`transition-all duration-300 ${
                      isActive 
                        ? 'text-white scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]' 
                        : 'text-gray-400 group-hover:text-white group-hover:scale-105'
                    }`} 
                  />
                  
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.span
                        initial={{ width: 0, opacity: 0, x: -6 }}
                        animate={{ width: 'auto', opacity: 1, x: 0 }}
                        exit={{ width: 0, opacity: 0, x: -6 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden whitespace-nowrap text-[10px] font-black uppercase tracking-wider text-white"
                      >
                        {section.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </a>
            );
          })}
        </div>

        {/* Desktop Theme Toggle on the absolute right of Nav container */}
        <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 pointer-events-auto">
          <div className="backdrop-blur-[20px] bg-slate-950/40 border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.40)] rounded-full p-1.5 transition-all duration-300">
            <button
              onClick={toggleTheme}
              className="p-2 text-gray-400 hover:text-white focus:outline-none transition-all rounded-full bg-white/[0.02] hover:bg-white/[0.05] cursor-pointer group relative flex items-center justify-center"
              title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {theme === 'dark' ? (
                <Sun size={18} className="text-orange-400 group-hover:rotate-45 transition-transform duration-500" />
              ) : (
                <Moon size={18} className="text-indigo-600 transition-transform duration-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Layout with Theme Switcher and Hamburger */}
        <div className="flex md:hidden items-center gap-2 pointer-events-auto">
          {/* Mobile Theme Toggle Pill */}
          <div className="backdrop-blur-[20px] bg-slate-950/40 border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.40)] rounded-full p-1.5 transition-all duration-300">
            <button
              onClick={toggleTheme}
              className="p-2 text-gray-400 hover:text-white focus:outline-none transition-colors rounded-full bg-white/[0.02] hover:bg-white/[0.05] flex items-center justify-center cursor-pointer"
              title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {theme === 'dark' ? (
                <Sun size={18} className="text-orange-400" />
              ) : (
                <Moon size={18} className="text-indigo-600" />
              )}
            </button>
          </div>

          {/* Mobile Hamburg toggle */}
          <div className="backdrop-blur-[20px] bg-slate-950/40 border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.40)] rounded-full p-1.5 transition-all duration-300">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-400 hover:text-white focus:outline-none transition-colors rounded-full bg-white/[0.02] hover:bg-white/[0.05] flex items-center justify-center"
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Modern Premium Mobile Expanding Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-5xl mx-auto mt-3 overflow-hidden pointer-events-auto rounded-[24px] backdrop-blur-[24px] bg-slate-950/90 border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.6)] md:hidden"
          >
            <div className="p-4 flex flex-col gap-2">
              {SECTIONS.map((section, idx) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id && location.pathname === '/';

                return (
                  <motion.a
                    key={section.id}
                    href={`/#${section.id}`}
                    onClick={(e) => handleNavClick(e, section.id)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={`flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all duration-300 ${
                      isActive 
                        ? 'bg-white/10 text-white border border-white/10 shadow-[0_4px_12px_rgba(255,255,255,0.05)]' 
                        : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <Icon size={18} className={isActive ? 'text-white' : 'text-gray-400'} />
                    <span className="text-xs font-black uppercase tracking-widest">{section.label}</span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

