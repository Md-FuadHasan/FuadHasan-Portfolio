import { useCollection } from 'react-firebase-hooks/firestore';
import { collection, query, orderBy } from 'firebase/firestore';
import { db } from '@/src/lib/firebase';
import { motion } from 'motion/react';
import { Cpu } from 'lucide-react';

export default function Skills() {
  const [snapshot, loading] = useCollection(
    query(collection(db, 'skills'), orderBy('order', 'asc'))
  );

  const items = snapshot?.docs.map(doc => ({ id: doc.id, ...doc.data() })) || [];

  return (
    <div className="space-y-8 w-full">
      <div className="flex flex-col gap-2">
        <span className="label-style">Technical Stack</span>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 glass-morphism rounded-xl flex items-center justify-center text-orange-400">
            <Cpu size={24} />
          </div>
          <h2 className="text-4xl font-black uppercase">Core Tech</h2>
        </div>
      </div>

      <div className="max-h-[500px] overflow-y-auto pr-6 tech-scrollbar">
        <div className="flex flex-wrap gap-4 bg-transparent">
          {loading ? (
            [1, 2, 3, 4].map(i => (
              <div key={i} className="h-10 w-24 bg-white/5 animate-pulse rounded-full" />
            ))
          ) : items.length > 0 ? (
            items.map((skill: any, index: number) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, scale: 0.92, y: 15 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: index * 0.04,
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="px-5 py-3 bg-slate-900/40 hover:bg-white/[0.06] border border-white/5 hover:border-white/15 rounded-full flex items-center gap-3.5 transition-all duration-300 pointer-events-auto group shadow-lg hover:shadow-[0_0_20px_rgba(249,115,22,0.04)]"
              >
                <span className="w-2 h-2 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 shadow-[0_0_8px_rgba(249,115,22,0.4)] group-hover:scale-125 transition-transform duration-300" />
                <span className="text-xs md:text-sm font-bold uppercase tracking-wide text-gray-200 group-hover:text-white transition-colors">
                  {skill.name}
                </span>
                {skill.level && (
                  <span className="text-[9px] text-gray-400 group-hover:text-orange-400 transition-colors bg-white/5 px-2 py-0.5 rounded-full font-mono font-medium">
                    {skill.level}
                  </span>
                )}
              </motion.div>
            ))
          ) : (
            <div className="w-full py-8 border border-dashed border-white/5 rounded-[32px] text-center">
              <p className="text-gray-500 font-mono text-xs uppercase tracking-[0.2em]">No technical stack records found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

