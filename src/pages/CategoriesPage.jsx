import PageHeader from '../components/PageHeader';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';

const allCategories = [
  {
    id: 1,
    name: 'Kitchen Hardware',
    image: 'https://images.unsplash.com/photo-1556909211-36987ddaa1ce?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Wardrobe Fittings',
    image: 'https://images.unsplash.com/photo-1595514535415-8c08eb01030e?q=80&w=2069&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Cabinet Handles',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Architectural Hardware',
    image: 'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?q=80&w=2064&auto=format&fit=crop',
  },
  {
    id: 5,
    name: 'Sliding Systems',
    image: 'https://images.unsplash.com/photo-1595514535316-20902bd3f4e2?q=80&w=2069&auto=format&fit=crop',
  },
  {
    id: 6,
    name: 'Bathroom Accessories',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2070&auto=format&fit=crop',
  }
];

const CategoriesPage = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div className="w-full min-h-screen bg-primary-dark">
      <PageHeader title="All Categories" subtitle="Shop By Collection" />
      
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allCategories.map((cat, index) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative rounded-2xl overflow-hidden cursor-pointer h-[300px]"
              >
                <div className="absolute inset-0 bg-primary-dark/40 group-hover:bg-primary-dark/10 transition-all duration-700 z-10"></div>
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end bg-gradient-to-t from-primary-dark via-primary-dark/50 to-transparent opacity-90 group-hover:opacity-100 transition-opacity">
                  <h3 className="text-2xl font-semibold text-support-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {cat.name}
                  </h3>
                  <div className="flex items-center gap-2 text-accent-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <span className="text-sm font-medium uppercase tracking-wider">Explore Category</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CategoriesPage;
