import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { characters, type Character } from '../data/characters';
import { Skull, Heart, Wind, X, ChevronLeft, ChevronRight } from 'lucide-react';

const typeColors = {
  killer: 'border-red-600 bg-red-950/30',
  survivor: 'border-blue-600 bg-blue-950/30',
  neutral: 'border-yellow-600 bg-yellow-950/30',
};

const typeLabels = {
  killer: 'КИЛЛЕР',
  survivor: 'ВЫЖИВШИЙ',
  neutral: 'НЕЙТРАЛ',
};

const rarityColors = {
  Common: 'text-gray-400',
  Rare: 'text-blue-400',
  Epic: 'text-purple-400',
  Mythical: 'text-pink-400',
  Legendary: 'text-yellow-400',
};

export default function Characters() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedChar, setSelectedChar] = useState<Character | null>(null);
  const [filter, setFilter] = useState<'all' | 'killer' | 'survivor' | 'neutral'>('all');

  const filteredCharacters = filter === 'all' 
    ? characters 
    : characters.filter(c => c.type === filter);

  // Навигация по персонажам в модальном окне
  const navigateCharacter = (direction: 'prev' | 'next') => {
    if (!selectedChar) return;
    
    const currentIndex = filteredCharacters.findIndex(c => c.id === selectedChar.id);
    if (currentIndex === -1) return;
    
    let newIndex;
    if (direction === 'prev') {
      newIndex = currentIndex - 1;
      if (newIndex < 0) newIndex = filteredCharacters.length - 1;
    } else {
      newIndex = currentIndex + 1;
      if (newIndex >= filteredCharacters.length) newIndex = 0;
    }
    
    setSelectedChar(filteredCharacters[newIndex]);
  };

  return (
    <section id="characters" className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-oswald text-5xl sm:text-6xl md:text-7xl font-bold mb-6">
            <span className="text-white">ПЕРСОНАЖИ </span>
            <span className="text-dim-red">ДИМАСЕКУНА</span>
          </h2>
          <div className="w-32 h-1 bg-dim-red mx-auto mb-8" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Каждый имеет свою историю. Каждый имеет свою цель. 
            Кто станет твоим главным врагом?
          </p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {(['all', 'killer', 'survivor', 'neutral'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-6 py-2 font-oswald tracking-wider border-2 transition-all duration-300 ${
                filter === type
                  ? 'bg-dim-red border-dim-red text-black'
                  : 'border-gray-700 text-gray-400 hover:border-dim-red hover:text-white'
              }`}
            >
              {type === 'all' ? 'ВСЕ' : typeLabels[type]}
            </button>
          ))}
        </motion.div>

        {/* Characters grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCharacters.map((char, index) => (
              <motion.div
                key={char.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onClick={() => setSelectedChar(char)}
                className={`group cursor-pointer border-2 ${typeColors[char.type]} p-4 hover:scale-105 transition-transform duration-300`}
              >
                {/* Character image placeholder */}
                <div className="aspect-[3/4] bg-black/50 mb-4 flex items-center justify-center overflow-hidden">
                  {char.image ? (
                    <img
                      src={char.image}
                      alt={char.nameRu}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <Skull className="w-20 h-20 text-gray-700" />
                  )}
                </div>

                {/* Character info */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-mono ${rarityColors[char.rarity]}`}>
                      {char.rarity.toUpperCase()}
                    </span>
                    <span className={`text-xs font-oswald px-2 py-0.5 ${
                      char.type === 'killer' ? 'bg-red-900/50 text-red-400' :
                      char.type === 'survivor' ? 'bg-blue-900/50 text-blue-400' :
                      'bg-yellow-900/50 text-yellow-400'
                    }`}>
                      {typeLabels[char.type]}
                    </span>
                  </div>
                  
                  <h3 className="font-oswald text-xl font-bold">{char.nameRu}</h3>
                  <p className="text-xs text-gray-500 font-mono">{char.name}</p>
                  
                  <p className="text-sm text-gray-400 line-clamp-2">{char.description}</p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 pt-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3 text-red-500" />
                      {char.hp}
                    </span>
                    <span className="flex items-center gap-1">
                      <Wind className="w-3 h-3 text-blue-500" />
                      {char.walkSpeed}/{char.runSpeed}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Character modal */}
        <AnimatePresence>
          {selectedChar && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
              onClick={() => setSelectedChar(null)}
            >
              {/* Навигационные кнопки */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigateCharacter('prev');
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-dim-red transition-colors rounded-full z-10"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigateCharacter('next');
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-dim-red transition-colors rounded-full z-10"
              >
                <ChevronRight className="w-8 h-8" />
              </button>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-gray-900 border-2 border-dim-red"
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedChar(null)}
                  className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-dim-red transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="grid md:grid-cols-2">
                  {/* Image */}
                  <div className="aspect-square bg-black flex items-center justify-center">
                    {selectedChar.image ? (
                      <img
                        src={selectedChar.image}
                        alt={selectedChar.nameRu}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Skull className="w-40 h-40 text-gray-700" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <span className={`text-sm font-mono ${rarityColors[selectedChar.rarity]}`}>
                        {selectedChar.rarity.toUpperCase()}
                      </span>
                      <span className={`text-sm font-oswald px-3 py-1 ${
                        selectedChar.type === 'killer' ? 'bg-red-900/50 text-red-400' :
                        selectedChar.type === 'survivor' ? 'bg-blue-900/50 text-blue-400' :
                        'bg-yellow-900/50 text-yellow-400'
                      }`}>
                        {typeLabels[selectedChar.type]}
                      </span>
                    </div>

                    <h2 className="font-oswald text-4xl font-bold mb-2">{selectedChar.nameRu}</h2>
                    <p className="text-gray-500 font-mono mb-6">{selectedChar.name}</p>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-black/50 p-3">
                        <span className="text-gray-500 text-sm">HP</span>
                        <p className="font-oswald text-2xl text-red-500">{selectedChar.hp}</p>
                      </div>
                      <div className="bg-black/50 p-3">
                        <span className="text-gray-500 text-sm">СТАМИНА</span>
                        <p className="font-oswald text-2xl text-blue-500">{selectedChar.stamina}</p>
                      </div>
                      <div className="bg-black/50 p-3">
                        <span className="text-gray-500 text-sm">ХОДЬБА</span>
                        <p className="font-oswald text-2xl">{selectedChar.walkSpeed}</p>
                      </div>
                      <div className="bg-black/50 p-3">
                        <span className="text-gray-500 text-sm">БЕГ</span>
                        <p className="font-oswald text-2xl">{selectedChar.runSpeed}</p>
                      </div>
                    </div>

                    {/* Lore */}
                    <div className="mb-6">
                      <h3 className="font-oswald text-lg mb-2 text-dim-red">ИСТОРИЯ</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{selectedChar.lore}</p>
                    </div>

                    {/* Abilities */}
                    <div>
                      <h3 className="font-oswald text-lg mb-3 text-dim-red">СПОСОБНОСТИ</h3>
                      <div className="space-y-2">
                        {selectedChar.abilities.map((ability, idx) => (
                          <div key={idx} className="bg-black/30 p-3 border-l-2 border-dim-red">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-oswald">{ability.name}</span>
                              <span className="text-xs text-gray-500 font-mono">{ability.cooldown}</span>
                            </div>
                            <p className="text-sm text-gray-400">{ability.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Counter */}
                    <div className="mt-4 text-center text-gray-500 text-sm">
                      {filteredCharacters.findIndex(c => c.id === selectedChar.id) + 1} / {filteredCharacters.length}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
