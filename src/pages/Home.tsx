import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '@/src/components/Hero';
import Services from '@/src/components/Services';
import Skills from '@/src/components/Skills';
import Experience from '@/src/components/Experience';
import Certifications from '@/src/components/Certifications';
import Education from '@/src/components/Education';
import Languages from '@/src/components/Languages';
import ContactForm from '@/src/components/ContactForm';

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
        scrub: 1.5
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
        scrub: 1.8
      }
    });
  }, []);

  return (
    <motion.main
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col overflow-hidden"
    >
      <section id="home" className="relative min-h-[75vh] flex items-center justify-center">
        <Hero />
        
        {/* Parallax Background Text */}
        <div className="scrolling-text-container absolute top-1/2 left-0 w-full overflow-hidden select-none pointer-events-none opacity-[0.04] z-0 -translate-y-1/2">
          <div className="scrolling-text whitespace-nowrap text-[35vw] font-black uppercase leading-none text-blue-500 italic">
             INNOVATION • PERFORMANCE • SECURITY • INFRASTRUCTURE • INNOVATION • PERFORMANCE • SECURITY • INFRASTRUCTURE •
          </div>
        </div>
      </section>
      
      <section id="services" className="section-container h-[100vh] min-h-[100vh] !pt-28 md:!pt-36 lg:!pt-44 flex flex-col justify-center pb-12 relative z-10">
        <Services />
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
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            
            {/* Left Side: Text and Information */}
            <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-32 text-center lg:text-left">
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <span className="label-style">Ready to build?</span>
                  <h2 className="text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter leading-none">
                    Get In <br className="hidden lg:block" /><span className="text-gradient">Touch</span>
                  </h2>
                </motion.div>
                
                <p className="text-gray-400 text-base sm:text-lg font-light leading-relaxed max-w-lg mx-auto lg:mx-0">
                  Currently looking for new opportunities in IT Infrastructure and AI implementations. Send a secure transmission via the form.
                </p>
              </div>

              <div className="flex flex-col gap-6 pt-8 border-t border-white/5 text-center lg:text-left max-w-lg mx-auto lg:mx-0">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500">Direct Transmission Email</span>
                  <div>
                    <a 
                      href="mailto:hasanmdfuad@gmail.com"
                      className="text-white hover:text-purple-400 transition-colors font-mono text-sm underline underline-offset-4 decoration-purple-500/50"
                    >
                      hasanmdfuad@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500">Service Coverage</span>
                  <div className="text-gray-300 font-mono text-[11px] uppercase tracking-widest">
                    Available Worldwide
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Contact Form */}
            <div className="lg:col-span-7 w-full">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>
    </motion.main>
  );
}

