import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCollection } from 'react-firebase-hooks/firestore';
import { collection, query, orderBy } from 'firebase/firestore';
import { db } from '@/src/lib/firebase';
import { useTheme } from '../lib/ThemeContext';

export default function Hero() {
  const { theme } = useTheme();
  const [snapshot, loading] = useCollection(collection(db, 'profile'));
  const [rolesSnapshot, rolesLoading] = useCollection(
    query(collection(db, 'roles'), orderBy('order', 'asc'))
  );
  
  const profileDoc = snapshot?.docs[0]?.data();
  
  const title = profileDoc?.title || "Vibe AI Coder + Website Designer.";
  const role = (profileDoc?.role || "IT Support Lead").replace(/IT Support /i, "");
  const company = profileDoc?.company || "Alrai Food Industries";

  const dbRoles = rolesSnapshot ? rolesSnapshot.docs.map(doc => doc.data().text as string) : [];

  const roles = dbRoles.length > 0 ? dbRoles : [
    role,
    "Frontend Designer",
    "WordPress website designer",
    "Technical Support",
    "Hardware & Software Support",
    "Digital Marketing",
    "Social Media Marketing",
    "IT Inventory Managing",
    "Full Stack Web Development"
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section className="relative min-h-[75vh] flex flex-col items-center justify-center px-6 overflow-hidden w-full">
      <div className="max-w-7xl w-full flex flex-col items-center justify-center text-center relative z-10 m-0 pt-0 px-4 md:px-8 pb-10 md:pb-14">
        <motion.h1
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="big-text text-white uppercase mb-6 md:mb-8 select-none text-center w-full"
        >
          FUAD <br />
          <span className="text-gradient">HASAN</span>
        </motion.h1>
 
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
           className="max-w-5xl mx-auto space-y-8 md:space-y-10 w-full flex flex-col items-center"
         >
           <div className="space-y-5 text-center">
             {loading ? (
               <div className="space-y-4">
                 <div className="h-10 w-3/4 mx-auto bg-white/5 animate-pulse rounded-lg" />
                 <div className="h-6 w-1/2 mx-auto bg-white/5 animate-pulse rounded-lg" />
               </div>
             ) : (
               <>
                 <p className="text-3xl sm:text-5xl md:text-6xl text-slate-200 font-extralight leading-none tracking-tight">
                   {title}
                 </p>
                 
                 {/* Luxury 3D Kinetic Smooth Role Rotator with dynamic height + centering to easily accommodate long roles without breaking lines */}
                 <div className="flex flex-col lg:grid lg:grid-cols-12 items-center justify-center gap-y-1 text-xs sm:text-base lg:text-xl text-slate-400 font-mono uppercase tracking-[0.04em] lg:tracking-[0.06em] select-none [perspective:800px] w-full max-w-xs sm:max-w-xl lg:max-w-5xl mx-auto">
                   <div className="w-full lg:col-span-6 flex justify-center lg:justify-end items-center relative h-[2em] overflow-hidden pr-0 lg:pr-1.5">
                     <AnimatePresence mode="wait">
                       <motion.span
                         key={roleIndex}
                         initial={{ opacity: 0, y: 15, rotateX: -60, transformOrigin: 'top center' }}
                         animate={{ opacity: 1, y: 0, rotateX: 0, transformOrigin: 'center center' }}
                         exit={{ opacity: 0, y: -15, rotateX: 60, transformOrigin: 'bottom center' }}
                         transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                         className="absolute text-orange-400 font-semibold text-center lg:text-right w-full top-1/2 -translate-y-1/2 leading-none whitespace-nowrap font-sans font-medium"
                       >
                         {roles[roleIndex % roles.length]}
                       </motion.span>
                     </AnimatePresence>
                   </div>
                   <div className="w-full lg:col-span-6 flex justify-center lg:justify-start items-center text-center lg:text-left pl-0 lg:pl-1.5 relative h-[2em]">
                     <span className="whitespace-nowrap shrink-0">@ <span className="text-white font-semibold font-sans">{company}</span></span>
                   </div>
                 </div>
               </>
             )}
           </div>
 
           <div className="flex flex-wrap items-center justify-center gap-6 pt-0 pb-6 md:pb-8">
             <motion.a 
               href="mailto:hasanmdfuad@gmail.com"
               whileHover={{ scale: 1.05, y: -4 }}
               whileTap={{ scale: 0.98 }}
               className={`relative group px-10 py-4.5 rounded-full overflow-hidden text-xs uppercase tracking-[0.25em] font-bold ${theme === 'light' ? 'text-slate-800' : 'text-white'} transition-all duration-300 flex items-center justify-center gap-3`}
               style={{
                 background: theme === 'light' ? "linear-gradient(135deg, rgba(15, 23, 42, 0.08) 0%, rgba(15, 23, 42, 0.02) 100%)" : "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)",
                 boxShadow: theme === 'light' ? "0 4px 30px rgba(0, 0, 0, 0.06), inset 0 1px 1px rgba(255, 255, 255, 0.8)" : "0 4px 30px rgba(0, 0, 0, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.15)",
                 border: theme === 'light' ? "1px solid rgba(15, 23, 42, 0.12)" : "1px solid rgba(255, 255, 255, 0.1)"
               }}
             >
              {/* Animated glowing border overlay matching the Orange-White-Blue name gradient */}
              <div className={`absolute inset-0 bg-gradient-to-r ${theme === 'light' ? 'from-orange-500/20 via-white/40 to-blue-500/20' : 'from-orange-400/30 via-white/20 to-blue-400/30'} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full blur-[2px] pointer-events-none`} />
              
              {/* Sliding liquid glass background highlight */}
              <div className={`absolute inset-0 w-[200%] h-full bg-gradient-to-r ${theme === 'light' ? 'from-orange-500/5 via-black/5 to-blue-500/5' : 'from-orange-500/10 via-white/5 to-blue-500/10'} -translate-x-[100%] group-hover:translate-x-0 transition-transform duration-700 ease-out pointer-events-none`} />
              
              {/* Subtle spotlight glow effect that expands on hover */}
              <div className={`absolute w-[80px] h-[80px] ${theme === 'light' ? 'bg-black/5' : 'bg-white/10'} rounded-full filter blur-md -top-10 -left-10 group-hover:top-[15%] group-hover:left-[80%] transition-all duration-700 ease-out pointer-events-none`} />

              <span className={`relative z-10 flex items-center gap-3 tracking-[0.2em] font-semibold ${theme === 'light' ? 'text-slate-800/90 group-hover:text-slate-950' : 'text-white/90 group-hover:text-white'} transition-colors duration-300`}>
                Launch Project 
                <svg 
                  className={`w-4 h-4 ${theme === 'light' ? 'text-orange-600 group-hover:text-blue-600' : 'text-orange-400 group-hover:text-blue-400'} group-hover:translate-x-1 transition-all duration-300`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
