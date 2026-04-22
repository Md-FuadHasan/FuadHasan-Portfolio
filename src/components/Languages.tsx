import React from 'react';
import { useCollection } from 'react-firebase-hooks/firestore';
import { collection, query, orderBy } from 'firebase/firestore';
import { db } from '@/src/lib/firebase';
import { motion } from 'motion/react';
import { Languages as LangIcon } from 'lucide-react';

export default function Languages() {
  const [snapshot, loading] = useCollection(
    query(collection(db, 'languages'), orderBy('order', 'asc'))
  );

  const items = snapshot?.docs.map(doc => ({ id: doc.id, ...doc.data() })) || [];

  return (
    <div className="space-y-8 w-full">
      <div className="flex flex-col gap-2">
        <span className="label-style">Communication</span>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 glass-morphism rounded-xl flex items-center justify-center text-orange-400">
            <LangIcon size={24} />
          </div>
          <h2 className="text-4xl font-black uppercase">Languages</h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {loading ? (
          [1, 2, 3].map(i => <div key={i} className="h-12 bg-white/5 animate-pulse rounded-2xl" />)
        ) : items.length > 0 ? (
          items.map((lang: any, index: number) => (
            <motion.div
              key={lang.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="px-6 py-4 glass-morphism rounded-2xl border border-white/5 flex justify-between items-center"
            >
              <span className="font-bold uppercase tracking-tight text-sm">{lang.name}</span>
              <span className="text-[10px] text-orange-400 font-mono uppercase">{lang.level}</span>
            </motion.div>
          ))
        ) : (
          <div className="col-span-2 py-8 border border-dashed border-white/5 rounded-[32px] text-center">
            <p className="text-gray-500 font-mono text-xs uppercase tracking-[0.2em]">No communication records found</p>
          </div>
        )}
      </div>
    </div>
  );
}
