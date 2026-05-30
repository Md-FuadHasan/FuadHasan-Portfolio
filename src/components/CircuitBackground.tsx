import React from 'react';
import { motion } from 'motion/react';
import { useTheme } from '../lib/ThemeContext';

export default function CircuitBackground() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <div 
      className={`fixed inset-0 pointer-events-none overflow-hidden z-0 select-none bg-[length:300%_300%] animate-gradient-shift transition-all duration-700 ${
        isLight 
          ? 'bg-[linear-gradient(135deg,#f1f5f9_0%,#fafafa_30%,#e2e8f0_60%,#f1f5f9_100%)]' 
          : 'bg-[linear-gradient(135deg,#13284f_0%,#3d2110_25%,#17203b_50%,#251b3d_75%,#101d3a_100%)]'
      }`}
    >
      {/* Cinematic Screen Micro-Noise Overlay (High luxury/Editorial quality) */}
      <div className={`absolute inset-0 transition-opacity duration-700 ${isLight ? 'opacity-[0.045] bg-[radial-gradient(#000000_1px,transparent_1px)]' : 'opacity-[0.015] bg-[radial-gradient(#ffffff_1px,transparent_1px)]'} [background-size:24px_24px] pointer-events-none`} />

      {/* Background slowly drifting glow colors from Fuad's name gradient (Orange, White, Blue) */}
      <div className={`absolute inset-0 transition-all duration-700 filter blur-[150px] pointer-events-none ${isLight ? 'opacity-[0.22] mix-blend-multiply' : 'opacity-55 mix-blend-screen'}`}>
        {/* Soft Warm Orange Drifter (From Orange-400) */}
        <div className="absolute w-[65vw] h-[65vw] rounded-full bg-gradient-to-tr from-orange-400/20 via-orange-500/8 to-transparent -top-20 -left-20 animate-cinematic-drift-1" />
        
        {/* Soft Dreamy Blue Drifter (From Blue-400) */}
        <div className="absolute w-[60vw] h-[60vw] rounded-full bg-gradient-to-tr from-blue-400/20 via-indigo-500/8 to-transparent bottom-24 -right-20 animate-cinematic-drift-2" />
        
        {/* Clean Light Ambient Glow (From White / Slate) */}
        <div className="absolute w-[55vw] h-[55vw] rounded-full bg-gradient-to-tr from-white/12 via-slate-300/6 to-transparent top-1/4 left-1/3 animate-cinematic-drift-3" />
      </div>

      {/* High-End 3D Claymorphic Animated Background Objects */}
      <div className="absolute inset-0 pointer-events-none z-0">
        
        {/* 1. Terracotta Orange Clay Sphere - Floating Top Left */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            rotate: [0, 45, 0]
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute w-12 h-12 md:w-18 md:h-18 rounded-full top-[12%] left-[6%] md:left-[10%]"
          style={{
            background: "radial-gradient(circle at 35% 35%, #ffdcd0 0%, #fca5a5 100%)",
            boxShadow: "inset 6px 6px 12px rgba(255, 255, 255, 0.9), inset -6px -6px 12px rgba(185, 28, 28, 0.35), 0 15px 30px rgba(0, 0, 0, 0.25)",
            filter: "blur(0.5px)",
            opacity: 0.5
          }}
        />

        {/* 2. Cosmic Royal Blue Clay Capsule - Floating Mid Bottom Right */}
        <motion.div
          animate={{
            y: [0, 25, 0],
            x: [0, -10, 0],
            rotate: [-35, -15, -35]
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute w-8 h-16 md:w-12 md:h-24 rounded-full bottom-[15%] right-[5%] md:right-[10%]"
          style={{
            background: "radial-gradient(circle at 35% 25%, #e0f2fe 0%, #93c5fd 100%)",
            boxShadow: "inset 6px 10px 12px rgba(255, 255, 255, 0.9), inset -6px -10px 12px rgba(30, 58, 138, 0.35), 0 15px 30px rgba(0, 0, 0, 0.25)",
            filter: "blur(0.5px)",
            opacity: 0.5
          }}
        />

        {/* 3. Aesthetic Warm Sand Clay Sphere - Floating Mid Left */}
        <motion.div
          animate={{
            y: [0, -15, 0],
            x: [0, -8, 0],
            rotate: [0, -30, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute w-8 h-8 md:w-12 md:h-12 rounded-full top-[45%] left-[4%] md:left-[8%]"
          style={{
            background: "radial-gradient(circle at 35% 35%, #fafaf9 0%, #d6d3d1 100%)",
            boxShadow: "inset 5px 5px 10px rgba(255, 255, 255, 0.9), inset -5px -5px 10px rgba(120, 113, 108, 0.3), 0 10px 20px rgba(0, 0, 0, 0.2)",
            filter: "blur(0.5px)",
            opacity: 0.4
          }}
        />

        {/* 3. Elegant Violet Clay Sphere - Floating Mid Top Right */}
        <motion.div
          animate={{
            y: [0, -25, 0],
            x: [0, 15, 0],
            rotate: [0, 60, 0]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
          className="absolute w-10 h-10 md:w-14 md:h-14 rounded-full top-[22%] right-[6%] md:right-[12%]"
          style={{
            background: "radial-gradient(circle at 35% 35%, #f5f3ff 0%, #c084fc 100%)",
            boxShadow: "inset 6px 6px 12px rgba(255, 255, 255, 0.9), inset -6px -6px 12px rgba(109, 40, 217, 0.35), 0 15px 30px rgba(0, 0, 0, 0.25)",
            filter: "blur(0.5px)",
            opacity: 0.5
          }}
        />

        {/* 4. Fluid Emerald Clay Blob - Floating Bottom Left with Border-Radius Morphing */}
        <motion.div
          animate={{
            y: [0, 20, 0],
            x: [0, 10, 0],
            borderRadius: [
              "42% 58% 70% 30% / 45% 45% 55% 55%",
              "70% 30% 52% 48% / 60% 40% 60% 40%",
              "42% 58% 70% 30% / 45% 45% 55% 55%"
            ]
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5
          }}
          className="absolute w-10 h-10 md:w-14 md:h-14 bottom-[18%] left-[8%] md:left-[16%]"
          style={{
            background: "radial-gradient(circle at 32% 32%, #ecfdf5 0%, #6ee7b7 100%)",
            boxShadow: "inset 5px 5px 10px rgba(255, 255, 255, 0.9), inset -5px -5px 10px rgba(4, 120, 87, 0.35), 0 15px 30px rgba(0, 0, 0, 0.25)",
            filter: "blur(0.5px)",
            opacity: 0.5
          }}
        />

      </div>

      {/* Soft photographic overlay to preserve text legibility and rich contrast */}
      <div className={`absolute inset-0 transition-all duration-700 pointer-events-none bg-gradient-to-b ${
        isLight 
          ? 'from-[#f8fafc]/10 via-[#f1f5f9]/15 to-[#e2e8f0]/45 opacity-80' 
          : 'from-[#090f1d]/12 via-[#0a0f1d]/25 to-[#0a0f1d]/75'
      }`} />
    </div>
  );
}
