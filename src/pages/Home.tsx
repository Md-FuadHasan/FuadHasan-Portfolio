import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '@/src/components/Hero';
import Skills from '@/src/components/Skills';
import Experience from '@/src/components/Experience';
import Certifications from '@/src/components/Certifications';
import Education from '@/src/components/Education';
import Languages from '@/src/components/Languages';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Parallax background elements
    gsap.to(".parallax-bg", {
      yPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true
      }
    });

    // Horizontal text scroll
    gsap.to(".scrolling-text", {
      xPercent: -50,
      ease: "none",
      scrollTrigger: {
        trigger: ".scrolling-text-container",
        start: "top bottom",
        end: "bottom top",
        scrub: 1
      }
    });
  }, []);

  return (
    <motion.main
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col overflow-hidden"
    >
      <section id="home" className="relative min-h-screen flex items-center justify-center">
        <Hero />
        
        {/* Parallax Background Text */}
        <div className="scrolling-text-container absolute top-1/2 left-0 w-full overflow-hidden select-none pointer-events-none opacity-[0.04] z-0 -translate-y-1/2">
          <div className="scrolling-text whitespace-nowrap text-[35vw] font-black uppercase leading-none text-blue-500 italic">
             INNOVATION • PERFORMANCE • SECURITY • INFRASTRUCTURE • INNOVATION • PERFORMANCE • SECURITY • INFRASTRUCTURE •
          </div>
        </div>
      </section>
      
      <section id="experience" className="section-container relative z-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-24">
          <Experience />
          <div id="skills" className="w-full max-w-4xl">
            <Skills />
          </div>
        </div>
      </section>

      <section id="education" className="section-container relative z-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-16">
          <Education />
          <div className="space-y-16">
            <Languages />
            <Certifications />
          </div>
        </div>
      </section>

      {/* Modern Contact Section */}
      <section id="contact" className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <span className="label-style">Ready to build?</span>
            <h2 className="text-6xl sm:text-8xl font-black uppercase tracking-tighter">
              Get In <span className="text-gradient">Touch</span>
            </h2>
          </motion.div>
          
          <p className="text-gray-400 text-xl font-light">
            Currently looking for new opportunities in IT Infrastructure and AI implementations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8">
            <a 
              href="mailto:hasanmdfuad@gmail.com"
              className="btn-primary"
            >
              Email Me
            </a>
            <div className="text-gray-500 font-mono text-sm uppercase tracking-widest">
              Available Worldwide
            </div>
          </div>
        </div>
      </section>
    </motion.main>
  );
}

