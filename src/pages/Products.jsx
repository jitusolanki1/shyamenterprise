import PageHeader from '../components/PageHeader';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MessageCircle, ArrowRight } from 'lucide-react';

const allProducts = [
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
  },
  {
    id: 5,
    name: 'Gold Profile Handle',
    category: 'Cabinet Hardware',
    image: 'https://images.unsplash.com/photo-1556909211-36987ddaa1ce?q=80&w=2070&auto=format&fit=crop',
    description: 'Extruded aluminum profile handle with a luxury gold anodized finish.'
  },
  {
    id: 6,
    name: 'Concealed Drawer Runners',
    category: 'Kitchen Hardware',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop',
    description: 'Under-mount synchronised runners for seamless wooden drawers.'
  },
  {
    id: 7,
    name: 'Glass Door Hinges',
    category: 'Wardrobe Fittings',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2070&auto=format&fit=crop',
    description: 'Minimalist patch hinges designed specifically for aluminum profile glass doors.'
  },
  {
    id: 8,
    name: 'Architectural Lock Body',
    category: 'Door Hardware',
    image: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?q=80&w=2070&auto=format&fit=crop',
    description: 'Heavy-duty mortise lock body with silent latch mechanism and premium striking plate.'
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
      transition={{ duration: 0.8, delay: (index % 4) * 0.2, ease: "easeOut" }}
      className="group relative rounded-2xl glass overflow-hidden border border-white/5 hover:border-accent-gold/30 transition-all duration-500"
    >
      <div className="relative h-80 overflow-hidden bg-primary-light">
        <div className="absolute inset-0 bg-primary-dark/20 group-hover:bg-transparent transition-all z-10"></div>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-110 transition-all duration-700 ease-in-out"
        />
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
          <button className="flex items-center gap-2 text-sm font-medium text-support-white hover:text-accent-gold transition-colors">
            View Details <ArrowRight size={16} />
          </button>
          <a href={`https://wa.me/918849034877?text=I'm interested in ${product.name}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent-gold hover:text-primary-dark transition-all duration-300">
            <MessageCircle size={18} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Products = () => {
  return (
    <div className="w-full min-h-screen bg-primary-dark">
      <PageHeader title="Full Catalog" subtitle="Explore Our Products" />

      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          {/* Filters Mockup */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            {['All', 'Kitchen Hardware', 'Wardrobe Fittings', 'Cabinet Hardware', 'Modular Systems'].map((filter, i) => (
              <button
                key={i}
                className={`px-6 py-2 rounded-full border text-sm font-medium transition-all duration-300 ${i === 0 ? 'bg-accent-gold text-primary-dark border-accent-gold' : 'glass border-white/10 text-support-gray hover:text-support-white hover:border-accent-gold/50'}`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {allProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
