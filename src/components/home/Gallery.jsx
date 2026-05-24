import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const galleryItems = [
  { id: 1, img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2070&auto=format&fit=crop', colSpan: 'col-span-1 md:col-span-2', rowSpan: 'row-span-2' },
  { id: 2, img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
  { id: 3, img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
  { id: 4, img: 'https://images.unsplash.com/photo-1518778398466-9d3e8e1215b0?q=80&w=2070&auto=format&fit=crop', colSpan: 'col-span-1 md:col-span-2', rowSpan: 'row-span-1' },
  { id: 5, img: 'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?q=80&w=2064&auto=format&fit=crop', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
];

const Gallery = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="gallery" className="py-24 relative bg-primary-dark">
      <div className="container mx-auto px-6">
        <div ref={ref} className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-accent-gold text-sm font-medium tracking-widest uppercase mb-4 block">Our Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Showroom <span className="text-support-gray font-light">Gallery</span></h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-none md:grid-rows-3 gap-4 h-auto md:h-[800px]">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`group relative rounded-xl overflow-hidden glass ${item.colSpan} ${item.rowSpan} min-h-[250px] md:min-h-0`}
            >
              <div className="absolute inset-0 bg-primary-dark/30 group-hover:bg-transparent transition-all duration-700 z-10"></div>
              <img 
                src={item.img} 
                alt={`Gallery ${item.id}`} 
                className="w-full h-full object-cover mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                <div className="w-16 h-16 rounded-full glass border border-white/20 flex items-center justify-center text-white backdrop-blur-md">
                  <span className="text-xs font-medium tracking-widest uppercase">View</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
