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
        <div className="flex flex-wrap gap-4">
          {loading ? (
            [1, 2, 3, 4].map(i => (
              <div key={i} className="h-10 w-24 bg-white/5 animate-pulse rounded-full" />
            ))
          ) : items.length > 0 ? (
            items.map((skill: any, index: number) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-6 py-3 glass-morphism rounded-full flex items-center gap-3 hover:bg-white/10 transition-all border border-white/5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(251,146,60,0.5)]" />
                <span className="text-sm font-bold uppercase tracking-wide">{skill.name}</span>
                <span className="text-[10px] text-gray-500 font-mono">{skill.level}</span>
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

