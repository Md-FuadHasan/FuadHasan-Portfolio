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
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                delay: index * 0.04,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1]
              }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="px-5 py-3.5 glass-effect !rounded-full flex items-center gap-3.5 group pointer-events-auto shadow-lg hover:shadow-[0_10px_30px_rgba(59,130,246,0.04)] hover:border-blue-500/15"
            >
              <span className="w-2 h-2 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 shadow-[0_0_8px_rgba(59,130,246,0.5)] group-hover:scale-125 transition-transform" />
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-mono text-blue-400 uppercase tracking-wide leading-none font-bold mb-0.5">{cert.issuer}</span>
                <span className="text-[11px] md:text-xs font-black uppercase tracking-wide text-gray-200 group-hover:text-blue-400 transition-colors duration-300">{cert.title}</span>
              </div>
              <ExternalLink size={11} className="text-gray-500 group-hover:text-white group-hover:translate-x-0.5 transition-all ml-1.5" />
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
      className="group flex items-center justify-between p-6 glass-effect"
    >
      <div className="space-y-1">
        <p className="text-[10px] font-mono text-blue-400 uppercase tracking-widest">{issuer}</p>
        <h3 className="font-bold text-lg group-hover:text-blue-400 transition-colors uppercase">{title}</h3>
      </div>
      <ExternalLink size={18} className="text-gray-600 group-hover:text-white transition-colors" />
    </motion.div>
  );
}

