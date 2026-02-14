import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { gleevikAlphabet, gleevikWords, translateToGleevik } from '../data/gleevik';
import { Book, Search, Languages, ArrowRight } from 'lucide-react';

export default function Gleevik() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [searchTerm, setSearchTerm] = useState('');
  const [translateInput, setTranslateInput] = useState('');
  const [activeTab, setActiveTab] = useState<'alphabet' | 'dictionary' | 'translator'>('alphabet');

  const filteredWords = gleevikWords.filter(
    word => 
      word.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
      word.meaning.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="gleevik" className="relative py-32 px-4">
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
            <span className="text-white">ЯЗЫК </span>
            <span className="text-dim-red">ГЛЕВІК</span>
          </h2>
          <div className="w-32 h-1 bg-dim-red mx-auto mb-8" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Официальный язык Абобы. Создан для объединения всех подданных 
            под одним знаменем слова.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center gap-4 mb-12"
        >
          {[
            { id: 'alphabet', label: 'АЛФАВИТ', icon: Book },
            { id: 'dictionary', label: 'СЛОВАРЬ', icon: Search },
            { id: 'translator', label: 'ПЕРЕВОДЧИК', icon: Languages },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-2 px-6 py-3 font-oswald tracking-wider border-2 transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-dim-red border-dim-red text-black'
                  : 'border-gray-700 text-gray-400 hover:border-dim-red hover:text-white'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="min-h-[500px]"
        >
          {/* Alphabet */}
          {activeTab === 'alphabet' && (
            <div>
              <h3 className="font-oswald text-2xl mb-6 text-center">АЛФАВИТ ГЛЕВІКА</h3>
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3">
                {gleevikAlphabet.map((letter, index) => (
                  <motion.div
                    key={letter.letter}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.02 }}
                    className="p-4 border border-gray-800 hover:border-dim-red transition-colors text-center group"
                  >
                    <div className="font-oswald text-2xl mb-1 group-hover:text-dim-red transition-colors">
                      {letter.letter}
                    </div>
                    <div className="text-xs text-gray-500">{letter.pronunciation}</div>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8 p-6 border border-dim-red/30 bg-dim-red/5">
                <h4 className="font-oswald text-lg mb-3 text-dim-red">ПРАВИЛА</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>• Если в тексте две «сс» — обязательно пишите вместо «сс» — «ß»</li>
                  <li>• Структура: [Я] [глагол] [объект]</li>
                  <li>• Можно брать структуру русского языка</li>
                </ul>
              </div>
            </div>
          )}

          {/* Dictionary */}
          {activeTab === 'dictionary' && (
            <div>
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Поиск слов..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-gray-900 border border-gray-700 focus:border-dim-red outline-none text-white"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredWords.map((word, index) => (
                  <motion.div
                    key={word.word}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.01 }}
                    className="p-4 border border-gray-800 hover:border-dim-red/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-oswald text-xl text-dim-red">{word.word}</span>
                      <span className="text-xs text-gray-500 font-mono">[{word.pronunciation}]</span>
                    </div>
                    <p className="text-gray-400">{word.meaning}</p>
                  </motion.div>
                ))}
              </div>

              {filteredWords.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  Слово не найдено
                </div>
              )}
            </div>
          )}

          {/* Translator */}
          {activeTab === 'translator' && (
            <div className="max-w-2xl mx-auto">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-500 mb-2">Русский</label>
                  <input
                    type="text"
                    placeholder="Введите слово..."
                    value={translateInput}
                    onChange={(e) => setTranslateInput(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 focus:border-dim-red outline-none text-white"
                  />
                </div>

                <div className="flex justify-center">
                  <ArrowRight className="w-6 h-6 text-dim-red" />
                </div>

                <div>
                  <label className="block text-sm text-gray-500 mb-2">Глевік</label>
                  <div className="w-full px-4 py-3 bg-dim-red/10 border border-dim-red/50 text-white font-oswald text-xl">
                    {translateToGleevik(translateInput) || '...'}
                  </div>
                </div>

                <div className="p-6 border border-gray-800">
                  <h4 className="font-oswald text-lg mb-4">ПОПУЛЯРНЫЕ ФРАЗЫ</h4>
                  <div className="space-y-3">
                    {[
                      { ru: 'Слава Абобе!', gl: 'Hail Barga!' },
                      { ru: 'Смерть врагам!', gl: 'Forn Vira!' },
                      { ru: 'Да здравствует победа!', gl: 'Varo Velas!' },
                      { ru: 'Вперед, к свободе!', gl: 'Kramvi, Frido!' },
                    ].map((phrase, i) => (
                      <div key={i} className="flex items-center justify-between py-2 border-b border-gray-800">
                        <span className="text-gray-400">{phrase.ru}</span>
                        <span className="font-oswald text-dim-red">{phrase.gl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
