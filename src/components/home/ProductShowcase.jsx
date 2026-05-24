import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MessageCircle, ArrowRight } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Premium Brass Handle',
    category: 'Cabinet Hardware',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop',
    description: 'Solid brass construction with brushed finish. Minimalist design for modern cabinets.'
  },
  {
    id: 2,
    name: 'Soft-Close Hinge System',
    category: 'Wardrobe Fittings',
    image: 'https://images.unsplash.com/photo-1518778398466-9d3e8e1215b0?q=80&w=2070&auto=format&fit=crop',
    description: 'Advanced hydraulic dampening for silent and smooth closing action.'
  },
  {
    id: 3,
    name: 'Matte Black Pull',
    category: 'Kitchen Hardware',
    image: 'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?q=80&w=2064&auto=format&fit=crop',
    description: 'Sleek matte black finish. Ergonomic design for heavy kitchen drawers.'
  },
  {
    id: 4,
    name: 'Sliding Channel Setup',
    category: 'Modular Systems',
    image: 'https://images.unsplash.com/photo-1595514535316-20902bd3f4e2?q=80&w=2069&auto=format&fit=crop',
    description: 'Heavy-duty telescopic channels for maximum drawer extension.'
  }
];

const ProductCard = ({ product, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
      className="group relative rounded-2xl glass overflow-hidden border border-white/5 hover:border-accent-gold/30 transition-all duration-500"
    >
      <div className="relative h-80 overflow-hidden bg-primary-light">
        <div className="absolute inset-0 bg-primary-dark/20 group-hover:bg-transparent transition-all z-10"></div>
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-110 transition-all duration-700 ease-in-out"
        />
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer z-20"></div>
      </div>
      
      <div className="p-8 relative z-20 bg-gradient-to-t from-primary-dark via-primary-dark/95 to-transparent">
        <span className="text-xs text-accent-gold uppercase tracking-widest font-medium mb-2 block">
          {product.category}
        </span>
        <h3 className="text-2xl font-semibold mb-3 text-support-white group-hover:text-glow transition-all">
          {product.name}
        </h3>
        <p className="text-support-gray text-sm mb-6 leading-relaxed line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 text-sm font-medium text-support-white hover:text-accent-gold transition-colors">
            View Details <ArrowRight size={16} />
          </a>
          <a href={`https://wa.me/919876543210?text=I'm interested in ${product.name}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent-gold hover:text-primary-dark transition-all duration-300">
            <MessageCircle size={18} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const ProductShowcase = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="products" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div ref={ref} className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-accent-gold text-sm font-medium tracking-widest uppercase mb-4 block">Exclusive Collection</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Our Premium <span className="text-support-gray font-light">Hardware</span></h2>
          </motion.div>
          <motion.a 
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8 }}
            href="#" 
            className="group flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-support-gray hover:text-support-white transition-colors"
          >
            View Full Catalog 
            <span className="w-8 h-[1px] bg-support-gray group-hover:bg-accent-gold group-hover:w-12 transition-all duration-300"></span>
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
