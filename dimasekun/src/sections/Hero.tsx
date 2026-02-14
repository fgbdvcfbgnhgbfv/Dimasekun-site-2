import { motion } from 'framer-motion';
import { Eye, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/hero-rozovinkoye.jpg)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        {/* Eye symbol */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8"
        >
          <Eye className="w-24 h-24 mx-auto text-dim-red animate-pulse-slow" />
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-oswald text-6xl sm:text-8xl md:text-9xl font-bold tracking-wider mb-4"
          style={{
            textShadow: '0 0 20px rgba(255, 0, 0, 0.8), 0 0 40px rgba(255, 0, 0, 0.4)',
          }}
        >
          <span className="text-white">ДИМА</span>
          <span className="text-dim-red">СЕКУН</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-oswald text-xl sm:text-2xl md:text-3xl tracking-[0.3em] text-gray-300 mb-8"
        >
          МИР БЕСКОНЕЧНЫХ ИГР
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-lg text-gray-400 max-w-2xl mx-auto mb-12"
        >
          Розовинкое всё видит. Розовинкое всё знает. 
          <br />
          Ты не сможешь спрятаться.
        </motion.p>

        {/* CTA Button */}
        <motion.a
          href="#about"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="inline-block px-12 py-4 border-2 border-dim-red text-white font-oswald text-lg tracking-wider uppercase hover:bg-dim-red hover:text-black transition-all duration-300"
          style={{
            boxShadow: '0 0 20px rgba(255, 0, 0, 0.3)',
          }}
        >
          Вступить в ряды
        </motion.a>

        {/* Warning text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-8 text-sm text-dim-red/60 font-mono"
        >
          ⚠ Входя в Димасекун, ты отказываешься от своей свободы ⚠
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-dim-red" />
        </motion.div>
      </motion.div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-px h-32 bg-gradient-to-b from-transparent via-dim-red to-transparent opacity-50" />
      <div className="absolute top-40 right-20 w-px h-48 bg-gradient-to-b from-transparent via-dim-red to-transparent opacity-30" />
      <div className="absolute bottom-40 left-20 w-px h-24 bg-gradient-to-b from-transparent via-dim-red to-transparent opacity-40" />
    </section>
  );
}
