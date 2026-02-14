import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ideologies, states } from '../data/ideologies';
import { ChevronDown, Flag, Crown, Sword, Shield } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  'Абобство': Flag,
  'Сереженизм': Crown,
  'Данизм': Sword,
  'АнтиПолинизм': Sword,
  'Полинизм': Crown,
  'Карлизм': Shield,
  'Святкизм-Полинизм': Crown,
  'Мобилизм': Flag,
  'Травоедство': Flag,
};

export default function Ideologies() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="ideologies" className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-oswald text-5xl sm:text-6xl md:text-7xl font-bold mb-6">
            <span className="text-white">ИДЕОЛОГИИ </span>
            <span className="text-dim-red">АБОБЫ</span>
          </h2>
          <div className="w-32 h-1 bg-dim-red mx-auto mb-8" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            В мире Абобы и Полины Рейх каждый выбирает свою сторону. 
            Какая идеология призывает тебя?
          </p>
        </motion.div>

        {/* Ideologies accordion */}
        <div className="space-y-4 mb-20">
          {ideologies.map((ideology, index) => {
            const Icon = iconMap[ideology.nameRu] || Flag;
            const isExpanded = expandedId === ideology.id;
            
            return (
              <motion.div
                key={ideology.id}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="border border-gray-800 hover:border-dim-red/50 transition-colors"
              >
                <button
                  onClick={() => setExpandedId(isExpanded ? null : ideology.id)}
                  className="w-full p-6 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-4">
                    <div 
                      className="w-12 h-12 flex items-center justify-center"
                      style={{ backgroundColor: `${ideology.color}20`, border: `2px solid ${ideology.color}` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: ideology.color }} />
                    </div>
                    <div>
                      <h3 className="font-oswald text-2xl">{ideology.nameRu}</h3>
                      <p className="text-sm text-gray-500 font-mono">{ideology.name}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="hidden sm:flex gap-2">
                      {ideology.mainIdeas.slice(0, 3).map((idea, i) => (
                        <span 
                          key={i} 
                          className="text-xs px-2 py-1 bg-gray-900 text-gray-400"
                        >
                          {idea}
                        </span>
                      ))}
                    </div>
                    <ChevronDown 
                      className={`w-6 h-6 transition-transform ${isExpanded ? 'rotate-180' : ''}`} 
                    />
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 border-t border-gray-800">
                        <div className="grid md:grid-cols-2 gap-6 pt-6">
                          <div>
                            <h4 className="font-oswald text-lg mb-3 text-dim-red">ОПИСАНИЕ</h4>
                            <p className="text-gray-400 leading-relaxed">{ideology.description}</p>
                          </div>
                          <div>
                            <h4 className="font-oswald text-lg mb-3 text-dim-red">ОСНОВНЫЕ ИДЕИ</h4>
                            <div className="flex flex-wrap gap-2">
                              {ideology.mainIdeas.map((idea, i) => (
                                <span 
                                  key={i}
                                  className="px-3 py-1 text-sm border"
                                  style={{ borderColor: ideology.color, color: ideology.color }}
                                >
                                  {idea}
                                </span>
                              ))}
                            </div>
                            {ideology.leader && (
                              <div className="mt-4">
                                <span className="text-gray-500 text-sm">Лидер: </span>
                                <span className="text-white">{ideology.leader}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* States section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h3 className="font-oswald text-4xl text-center mb-12">
            <span className="text-white">ГОСУДАРСТВА </span>
            <span className="text-dim-red">МИРА</span>
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {states.map((state, index) => (
              <motion.div
                key={state.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                className="p-6 border border-gray-800 hover:border-dim-red/50 transition-colors bg-gray-900/30"
              >
                <h4 className="font-oswald text-xl mb-2">{state.name}</h4>
                <div className="space-y-2 text-sm">
                  <p><span className="text-gray-500">Столица:</span> {state.capital}</p>
                  <p><span className="text-gray-500">Лидер:</span> {state.leader}</p>
                  <p><span className="text-gray-500">Идеология:</span> {state.ideology}</p>
                </div>
                <p className="mt-4 text-sm text-gray-400">{state.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
