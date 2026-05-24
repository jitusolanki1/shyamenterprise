import { motion } from 'framer-motion';
import { ArrowDown, MessageCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image/Video representation with overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1556910103-1c02745a872f?q=80&w=2070&auto=format&fit=crop")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/80 via-primary-dark/50 to-primary-dark"></div>
      </div>

      {/* Animated gradient blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-gold/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="inline-block mb-4 px-4 py-1.5 rounded-full border border-white/10 glass text-xs font-medium tracking-widest text-support-gray uppercase"
        >
          Welcome to Shyam Enterprise
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-tight"
        >
          Premium Kitchen & <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold via-accent-brass to-accent-silver text-glow">
            Furniture Hardware
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-lg md:text-xl text-support-gray max-w-2xl mx-auto mb-12 font-light"
        >
          Modern hardware solutions crafted for elegant spaces. Discover our exclusive collection of luxury architectural fittings.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <a href="#products" className="group relative px-8 py-4 bg-support-white text-primary-dark font-medium rounded-full overflow-hidden transition-all hover:scale-105">
            <span className="relative z-10 flex items-center gap-2">
              Explore Products
            </span>
            <div className="absolute inset-0 bg-accent-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"></div>
          </a>
          
          <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="group flex items-center gap-3 px-8 py-4 glass border border-white/10 rounded-full hover:border-accent-gold/50 transition-all hover:scale-105">
            <MessageCircle size={20} className="text-accent-gold" />
            <span className="font-medium">WhatsApp Inquiry</span>
          </a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-support-gray uppercase tracking-widest font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-8 h-12 border border-white/20 rounded-full flex justify-center p-2 glass"
        >
          <motion.div className="w-1 h-3 bg-accent-gold rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
