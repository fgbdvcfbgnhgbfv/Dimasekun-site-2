import { motion } from 'framer-motion';
import { Eye, Github, Youtube, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative py-20 px-4 border-t border-dim-red/30">
      <div className="max-w-7xl mx-auto">
        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-oswald text-5xl sm:text-6xl md:text-7xl font-bold mb-6">
            <span className="text-white">ПРИСОЕДИНЯЙСЯ К </span>
            <span className="text-dim-red">ДИМАСЕКУНУ</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            Розовинкое ждёт тебя. Сделай свой выбор — стань Киллером, 
            Выжившим или Нейтралом. Твоя судьба в твоих руках.
          </p>
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-12 py-4 bg-dim-red text-black font-oswald text-lg tracking-wider uppercase hover:bg-white transition-colors"
            style={{
              boxShadow: '0 0 30px rgba(255, 0, 0, 0.5)',
            }}
          >
            ИГРАТЬ СЕЙЧАС
          </motion.a>
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-dim-red/50 to-transparent mb-12" />

        {/* Footer content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Logo & description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Eye className="w-8 h-8 text-dim-red" />
              <span className="font-oswald text-2xl tracking-wider">ДИМАСЕКУН</span>
            </div>
            <p className="text-gray-500 mb-6 max-w-md">
              Мир бесконечных игр, созданный Димой Мобилой. 
              Здесь нет выхода — только игра. Розовинкое всё видит.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 border border-gray-700 hover:border-dim-red hover:text-dim-red transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 border border-gray-700 hover:border-dim-red hover:text-dim-red transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 border border-gray-700 hover:border-dim-red hover:text-dim-red transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-oswald text-lg mb-4">НАВИГАЦИЯ</h3>
            <ul className="space-y-2">
              {[
                { label: 'Главная', href: '#hero' },
                { label: 'О Димасыкуне', href: '#about' },
                { label: 'Персонажи', href: '#characters' },
                { label: 'Идеологии', href: '#ideologies' },
                { label: 'Язык Глевік', href: '#gleevik' },
              ].map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href}
                    className="text-gray-500 hover:text-dim-red transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-oswald text-lg mb-4">ИНФОРМАЦИЯ</h3>
            <ul className="space-y-2 text-gray-500">
              <li>Версия: 2.3</li>
              <li>Создатель: Дима Мобила</li>
              <li>Вселенная: Абоба</li>
              <li>Язык: Глевік v2.3</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            © 2024 Димасекун. Все права принадлежат Розовинкому.
          </p>
          <p className="text-dim-red/60 text-xs font-mono">
            ⚠ Ты не сможешь спрятаться от Розовинкого ⚠
          </p>
        </div>
      </div>
    </footer>
  );
}
