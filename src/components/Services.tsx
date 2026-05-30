import { useCollection } from 'react-firebase-hooks/firestore';
import { collection, query, orderBy } from 'firebase/firestore';
import { db } from '@/src/lib/firebase';
import { motion } from 'motion/react';
import { Palette, Code2, Megaphone, Wrench, Globe, Sparkles } from 'lucide-react';

// Help map stored icon strings to beautiful Lucide components
const getServiceIcon = (iconName: string) => {
  switch (iconName?.toLowerCase()) {
    case 'palette':
    case 'design':
      return <Palette size={26} className="text-orange-400" />;
    case 'code':
    case 'code2':
    case 'development':
      return <Code2 size={26} className="text-blue-400" />;
    case 'megaphone':
    case 'marketing':
      return <Megaphone size={26} className="text-purple-400" />;
    case 'wrench':
    case 'servicing':
    case 'repair':
      return <Wrench size={26} className="text-green-400" />;
    case 'globe':
      return <Globe size={26} className="text-sky-400" />;
    default:
      return <Sparkles size={26} className="text-orange-400" />;
  }
};

export default function Services() {
  const [snapshot, loading] = useCollection(
    query(collection(db, 'services'), orderBy('order', 'asc'))
  );

  const items = snapshot?.docs.map(doc => ({ id: doc.id, ...doc.data() })) || [];

  return (
    <div className="space-y-12 w-full p-0 -mt-24 md:-mt-40 ml-4 mr-4 mb-10 md:ml-8 md:mr-8 md:mb-16">
      <div className="flex flex-col gap-2 text-center max-w-2xl mx-auto">
        <span className="label-style justify-center">Expert Solutions</span>
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
          My <span className="text-gradient">Services</span>
        </h2>
        <p className="text-gray-400 text-sm font-light font-mono max-w-lg mx-auto">
          High-performance engineering, responsive systems, and reliable technical solutions crafted with absolute precision.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          [1, 2, 3, 4].map(i => (
            <div key={i} className="h-48 rounded-[24px] bg-white/5 animate-pulse border border-white/5" />
          ))
        ) : items.length > 0 ? (
          items.map((service: any, index: number) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.1,
                duration: 1.0,
                ease: [0.16, 1, 0.3, 1]
              }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="p-8 glass-effect flex flex-col justify-between h-full group cursor-pointer relative overflow-hidden"
            >
              {/* Top border ambient highlight glow */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-orange-400/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="space-y-6">
                {/* Icon Wrapper */}
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center transition-all group-hover:border-white/20 group-hover:scale-110 duration-300 shadow-sm">
                  {getServiceIcon(service.icon || 'sparkles')}
                </div>

                <div className="space-y-2">
                  <h3 className="font-black text-xl uppercase tracking-tight text-white group-hover:text-gradient transition-colors duration-300">
                    {service.title || service.name}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Action Transmission Tag */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-gray-500 group-hover:text-white transition-colors">
                  {service.tag || 'Available Now'}
                </span>
                <span className="text-orange-500 group-hover:translate-x-1.5 transition-transform duration-300 text-sm">→</span>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-16 border border-dashed border-white/5 rounded-[40px] text-center">
            <p className="text-gray-500 font-mono text-sm uppercase tracking-[0.25em]">No services records configured</p>
          </div>
        )}
      </div>
    </div>
  );
}
