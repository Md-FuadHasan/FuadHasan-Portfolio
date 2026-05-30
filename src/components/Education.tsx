import React from 'react';
import { useCollection } from 'react-firebase-hooks/firestore';
import { collection, query, orderBy } from 'firebase/firestore';
import { db } from '@/src/lib/firebase';
import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';

export default function Education() {
  const [snapshot, loading] = useCollection(
    query(collection(db, 'education'), orderBy('year', 'desc'))
  );

  const items = snapshot?.docs.map(doc => ({ id: doc.id, ...doc.data() })) || [];

  return (
    <div className="space-y-8 w-full">
      <div className="flex flex-col gap-2">
        <span className="label-style">Academic Path</span>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 glass-morphism rounded-xl flex items-center justify-center text-green-400">
            <GraduationCap size={24} />
          </div>
          <h2 className="text-4xl font-black uppercase">Education</h2>
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="animate-pulse h-24 bg-white/5 rounded-[24px]" />
        ) : items.length > 0 ? (
          items.map((edu: any, index: number) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                delay: index * 0.1,
                duration: 1.0,
                ease: [0.16, 1, 0.3, 1]
              }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="p-6 glass-effect space-y-2 group cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-green-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <p className="text-[10px] font-mono text-green-400 font-bold uppercase tracking-widest">{edu.year}</p>
              <h3 className="font-black text-lg md:text-xl uppercase tracking-tight text-white group-hover:text-green-400 transition-colors duration-300">{edu.degree}</h3>
              <p className="text-gray-400 text-sm font-light">{edu.institution}</p>
            </motion.div>
          ))
        ) : (
          <div className="py-8 border border-dashed border-white/5 rounded-[32px] text-center">
            <p className="text-gray-500 font-mono text-xs uppercase tracking-[0.2em]">No academic records found</p>
          </div>
        )}
      </div>
    </div>
  );
}
