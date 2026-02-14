import { motion, useScroll, useSpring } from 'framer-motion';
import Hero from './sections/Hero';
import About from './sections/About';
import Characters from './sections/Characters';
import Ideologies from './sections/Ideologies';
import Gleevik from './sections/Gleevik';
import Footer from './sections/Footer';
import Navigation from './components/Navigation';
import ParticleBackground from './components/ParticleBackground';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-dim-red origin-left z-50"
        style={{ scaleX }}
      />
      
      {/* Particle background */}
      <ParticleBackground />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Characters />
        <Ideologies />
        <Gleevik />
        <Footer />
      </main>
    </div>
  );
}

export default App;
