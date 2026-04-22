import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden w-full">
      <div className="max-w-7xl w-full flex flex-col items-center justify-center text-center relative z-10 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 inline-flex items-center gap-3 px-6 py-2 rounded-full glass-morphism text-[11px] font-bold uppercase tracking-[0.3em] text-blue-400"
        >
          <span className="status-dot animate-pulse" />
          System Operational
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="big-text text-white uppercase mb-8 select-none text-center w-full"
        >
          FUAD <br />
          <span className="text-gradient">HASAN</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="max-w-4xl mx-auto space-y-12 w-full flex flex-col items-center"
        >
          <div className="space-y-6 text-center">
            <p className="text-3xl sm:text-5xl text-slate-300 font-extralight leading-none tracking-tighter">
              Vibe AI Coder + Website Designer.
            </p>
            <p className="text-lg sm:text-xl text-slate-500 font-mono uppercase tracking-[0.2em]">
              IT Support Lead @ <span className="text-white text-center">Alrai Food Industries</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 pt-8">
            <a 
              href="mailto:hasanmdfuad@gmail.com"
              className="btn-primary flex items-center justify-center"
            >
              <span className="relative z-10">Launch Project</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
