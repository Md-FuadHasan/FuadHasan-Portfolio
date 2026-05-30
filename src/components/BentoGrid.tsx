import { motion } from 'motion/react';
import { Camera, Code, Server, Cpu, Layers, Zap } from 'lucide-react';

const bentoItems = [
  {
    title: "AI Integration",
    description: "Architecting intelligent systems and 'vibe' coding workflows.",
    icon: <Zap className="text-orange-400" size={32} />,
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Web Design",
    description: "Crafting modern, responsive interfaces with precision.",
    icon: <Code className="text-blue-400" size={32} />,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "IT Infrastructure",
    description: "Critical hardware and network support systems.",
    icon: <Server className="text-blue-400" size={32} />,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Cloud Ops",
    description: "Managing Firebase and cloud-native technical solutions.",
    icon: <Layers className="text-orange-400" size={32} />,
    className: "md:col-span-1 md:row-span-2",
  },
  {
    title: "Digital Strategy",
    description: "Leveraging marketing manager expertise for digital growth.",
    icon: <Globe className="text-blue-400" size={32} />,
    className: "md:col-span-2 md:row-span-1",
  },
];

import { Globe } from 'lucide-react';

export default function BentoGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-6 h-auto md:h-[900px]">
      {bentoItems.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ 
            delay: index * 0.08,
            duration: 1.2,
            ease: [0.16, 1, 0.3, 1]
          }}
          whileHover={{ 
            y: -10, 
            scale: 1.02,
            transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
          }}
          className={`glass-morphism rounded-[32px] p-8 flex flex-col justify-between group overflow-hidden relative ${item.className}`}
        >
          <div className="relative z-10 space-y-4">
            <span className="label-style">Portfolio Module {index + 1}</span>
            <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
              {item.icon}
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2 uppercase tracking-tight">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
            </div>
          </div>
          
          <div className="absolute -bottom-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity">
            {item.icon && <div className="scale-[5]">{item.icon}</div>}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
