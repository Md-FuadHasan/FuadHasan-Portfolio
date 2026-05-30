import { useCollection } from 'react-firebase-hooks/firestore';
import { collection, query, orderBy } from 'firebase/firestore';
import { db } from '@/src/lib/firebase';
import { motion } from 'motion/react';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  const [snapshot, loading] = useCollection(
    query(collection(db, 'experience'), orderBy('startDate', 'desc'))
  );

  const items = snapshot?.docs.map(doc => ({ id: doc.id, ...doc.data() })) || [];

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    if (dateStr.toLowerCase() === 'present') return 'Present';
    
    // Handle YYYY-MM format from HTML month input
    const match = dateStr.match(/^(\d{4})-(\d{2})$/);
    if (match) {
      const [_, year, month] = match;
      const date = new Date(parseInt(year), parseInt(month) - 1);
      return date.toLocaleString('default', { month: 'long', year: 'numeric' }).toUpperCase();
    }
    
    return dateStr.toUpperCase();
  };

  return (
    <div className="space-y-12 w-full">
      <div className="flex flex-col gap-2">
        <span className="label-style">Work History</span>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 glass-morphism rounded-xl flex items-center justify-center text-blue-400">
            <Briefcase size={24} />
          </div>
          <h2 className="text-4xl font-black uppercase">Timeline</h2>
        </div>
      </div>

      <div className="max-h-[500px] overflow-y-auto pr-6 tech-scrollbar">
        <div className="space-y-8 relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-white/10" />
          
          {loading ? (
            <div className="pl-16 space-y-8">
              {[1, 2].map(i => (
                <div key={i} className="animate-pulse flex flex-col gap-4">
                  <div className="h-6 w-32 bg-white/5 rounded" />
                  <div className="h-8 w-64 bg-white/5 rounded" />
                </div>
              ))}
            </div>
          ) : (
            items.map((item: any, index: number) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: index * 0.12,
                  duration: 1.2,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="pl-16 relative group"
              >
                <div className="absolute left-[18px] top-[10px] w-3 h-3 flex items-center justify-center">
                  {!item.endDate || item.endDate.toLowerCase() === 'present' ? (
                    <span className="absolute inset-0 rounded-full bg-green-400/30 animate-ping scale-150" />
                  ) : null}
                  <div className={`relative w-3 h-3 rounded-full ${!item.endDate || item.endDate.toLowerCase() === 'present' ? 'bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]' : 'bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.4)]'} border-2 border-[#090d16] z-10 group-hover:scale-125 transition-transform duration-300`} />
                </div>
                
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block font-bold">
                    {formatDate(item.startDate)} — {formatDate(item.endDate || 'Present')}
                  </span>
                  <h3 className="text-xl md:text-2xl font-black text-white group-hover:text-purple-400 transition-colors duration-300">
                    {item.position}
                  </h3>
                  <p className="text-gray-400 font-medium text-sm">{item.company} • {item.location}</p>
                  <p className="text-gray-500 text-sm max-w-lg leading-relaxed pt-2 font-light">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))
          )}

          {/* Empty State */}
          {!loading && items.length === 0 && (
            <div className="pl-16 py-12 border border-dashed border-white/5 rounded-[32px] text-center">
              <p className="text-gray-500 font-mono text-sm uppercase tracking-[0.2em]">No work history records found in database</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ExperienceItem({ date, position, company, location, description, active }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="pl-16 relative group"
    >
      <div className={`absolute left-[18px] top-2 w-3 h-3 rounded-full ${active ? 'bg-orange-500 shadow-[0_0_12px_rgba(251,146,60,0.5)]' : 'bg-blue-500'} border-4 border-[#070b12] z-10 group-hover:scale-125 transition-transform duration-300`} />
      
      <div className="space-y-2">
        <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
          {date}
        </span>
        <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
          {position}
        </h3>
        <p className="text-gray-400 font-medium">{company} • {location}</p>
        <p className="text-gray-500 text-sm max-w-lg leading-relaxed pt-2">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

