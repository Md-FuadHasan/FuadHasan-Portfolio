import { useCollection } from 'react-firebase-hooks/firestore';
import { collection, query, orderBy } from 'firebase/firestore';
import { db } from '@/src/lib/firebase';
import { motion } from 'motion/react';
import { Award, ExternalLink } from 'lucide-react';

export default function Certifications() {
  const [snapshot, loading] = useCollection(
    query(collection(db, 'certifications'), orderBy('order', 'desc'))
  );

  const items = snapshot?.docs.map(doc => ({ id: doc.id, ...doc.data() })) || [];

  return (
    <div className="space-y-8 w-full">
      <div className="flex flex-col gap-2">
        <span className="label-style">Professional Credentials</span>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 glass-morphism rounded-xl flex items-center justify-center text-blue-400">
            <Award size={24} />
          </div>
          <h2 className="text-4xl font-black uppercase">Credentials</h2>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        {loading ? (
          [1, 2, 3].map(i => (
            <div key={i} className="h-10 w-32 bg-white/5 animate-pulse rounded-full" />
          ))
        ) : items.length > 0 ? (
          items.map((cert: any, index: number) => (
            <motion.a
              key={cert.id}
              href={cert.url || '#'}
              target="_blank"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="px-6 py-3 glass-morphism rounded-full flex items-center gap-3 hover:bg-white/10 hover:border-blue-400/30 transition-all border border-white/5 group"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
              <div className="flex flex-col">
                <span className="text-[9px] font-mono text-blue-400 uppercase tracking-tighter leading-none">{cert.issuer}</span>
                <span className="text-xs font-bold uppercase tracking-wide group-hover:text-blue-400 transition-colors">{cert.title}</span>
              </div>
              <ExternalLink size={12} className="text-gray-600 group-hover:text-white transition-colors ml-1" />
            </motion.a>
          ))
        ) : (
          <div className="w-full py-8 border border-dashed border-white/5 rounded-[32px] text-center">
            <p className="text-gray-500 font-mono text-xs uppercase tracking-[0.2em]">No credential records found</p>
          </div>
        )}
      </div>
    </div>
  );
}

function CertificationItem({ title, issuer }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group flex items-center justify-between p-6 glass-morphism rounded-[24px] hover:bg-white/10 hover:border-blue-400/30 transition-all border border-white/5"
    >
      <div className="space-y-1">
        <p className="text-[10px] font-mono text-blue-400 uppercase tracking-widest">{issuer}</p>
        <h3 className="font-bold text-lg group-hover:text-blue-400 transition-colors uppercase">{title}</h3>
      </div>
      <ExternalLink size={18} className="text-gray-600 group-hover:text-white transition-colors" />
    </motion.div>
  );
}

