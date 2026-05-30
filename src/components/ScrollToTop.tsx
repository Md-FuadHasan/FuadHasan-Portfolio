import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp } from 'lucide-react';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Appear when scrolled past ~400px (roughly past hero section)
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          id="btn-scroll-to-top"
          initial={{ opacity: 0, scale: 0.8, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 15 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 p-3 rounded-full backdrop-blur-md bg-gradient-to-r from-purple-600 to-pink-600 text-white border border-white/10 hover:border-white/30 shadow-sm hover:shadow-md hover:brightness-110 active:scale-90 transition-all duration-300 group cursor-pointer pointer-events-auto"
          aria-label="Scroll to top"
        >
          <ChevronUp 
            size={20} 
            className="text-white group-hover:-translate-y-0.5 transition-transform duration-300" 
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
