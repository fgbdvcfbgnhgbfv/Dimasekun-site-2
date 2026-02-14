import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Gamepad2, Skull, Swords, Users } from 'lucide-react';

const features = [
  {
    icon: Gamepad2,
    title: 'Бесконечные игры',
    description: 'Мир, где каждый раунд — это новая игра на выживание',
  },
  {
    icon: Swords,
    title: 'Уникальные способности',
    description: 'Каждый персонаж обладает особыми силами',
  },
  {
    icon: Users,
    title: '3 фракции',
    description: 'Киллеры, Выжившие и Нейтралы сражаются друг с другом',
  },
  {
    icon: Skull,
    title: 'Смерть реальна',
    description: 'Один промах — и ты становишься рабом Розовинкого',
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-oswald text-5xl sm:text-6xl md:text-7xl font-bold mb-6">
            <span className="text-white">ЧТО ТАКОЕ </span>
            <span className="text-dim-red">ДИМАСЕКУН?</span>
          </h2>
          <div className="w-32 h-1 bg-dim-red mx-auto" />
        </motion.div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <blockquote className="text-2xl sm:text-3xl font-oswald italic text-gray-300 mb-8 border-l-4 border-dim-red pl-6">
              "Диме стало скучно, и, используя свои силы, он затащил всех в Димасекун — мир бесконечных игр."
            </blockquote>
            
            <p className="text-lg text-gray-400 mb-6 leading-relaxed">
              Димасекун — это измерение, созданное Димой Мобилой, где время остановилось, 
              а смерть стала лишь началом нового круга. Сюда попали как друзья, так и враги — 
              все, кто когда-либо был связан с Абобой.
            </p>
            
            <p className="text-lg text-gray-400 mb-6 leading-relaxed">
              Чтобы никому не было скучно, Дима наделил каждого особыми способностями. 
              Обычные предметы превратились в смертоносное оружие, а аксессуары — в 
              артефакты невероятной силы.
            </p>

            <div className="mt-8 p-6 border border-dim-red/30 bg-dim-red/5">
              <p className="text-dim-red font-mono text-sm">
                ⚠ ПРЕДУПРЕЖДЕНИЕ: Попав в Димасекун, ты не сможешь выбраться. 
                Единственный путь — играть до конца.
              </p>
            </div>
          </motion.div>

          {/* Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="aspect-square bg-gradient-to-br from-dim-red/20 to-dim-red-dark/20 border-2 border-dim-red/50 p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl font-oswald font-bold text-dim-red/20 mb-4">
                  ∞
                </div>
                <p className="font-mono text-dim-red/60">
                  БЕСКОНЕЧНОСТЬ ЖДЁТ
                </p>
              </div>
            </div>
            
            {/* Decorative corners */}
            <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-dim-red" />
            <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-dim-red" />
            <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-dim-red" />
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-dim-red" />
          </motion.div>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="group p-6 border border-gray-800 hover:border-dim-red transition-colors duration-300"
            >
              <feature.icon className="w-10 h-10 text-dim-red mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-oswald text-xl mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
