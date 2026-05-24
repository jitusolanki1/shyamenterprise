import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent-gold/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          <div className="w-full lg:w-1/2 relative" ref={ref}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative z-10 rounded-2xl overflow-hidden glass p-2"
            >
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" 
                alt="Modern Kitchen Setup" 
                className="w-full h-[500px] object-cover rounded-xl mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50, y: 50 }}
              animate={inView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: 50, y: 50 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              className="absolute -bottom-10 -right-10 w-2/3 rounded-2xl overflow-hidden glass p-2 z-20 hidden md:block"
            >
              <img 
                src="https://images.unsplash.com/photo-1595514535316-20902bd3f4e2?q=80&w=2069&auto=format&fit=crop" 
                alt="Hardware Detail" 
                className="w-full h-[300px] object-cover rounded-xl mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
              />
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8 }}
              className="text-accent-gold text-sm font-medium tracking-widest uppercase mb-6 block"
            >
              The Shyam Enterprise Legacy
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold tracking-tight mb-8 leading-tight"
            >
              Crafting Elegance Through <br />
              <span className="text-support-gray font-light">Precision Hardware</span>
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-support-gray text-lg mb-8 leading-relaxed font-light"
            >
              For over two decades, Shyam Enterprise has been at the forefront of redefining interior spaces with premium architectural hardware. We bridge the gap between aesthetic brilliance and functional durability.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-support-gray text-lg mb-12 leading-relaxed font-light"
            >
              Our curated collections are trusted by top architects, interior designers, and homeowners who refuse to compromise on quality and design.
            </motion.p>

            <div className="grid grid-cols-2 gap-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <h3 className="text-4xl font-bold text-accent-gold mb-2">20+</h3>
                <p className="text-sm text-support-gray uppercase tracking-wider">Years of Excellence</p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <h3 className="text-4xl font-bold text-accent-gold mb-2">5k+</h3>
                <p className="text-sm text-support-gray uppercase tracking-wider">Premium Products</p>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
