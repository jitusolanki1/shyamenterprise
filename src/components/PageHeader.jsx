import { motion } from 'framer-motion';

const PageHeader = ({ title, subtitle }) => {
  return (
    <section className="relative pt-40 pb-20 bg-primary-dark overflow-hidden border-b border-white/5">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent-gold/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-accent-gold text-sm font-medium tracking-widest uppercase mb-4 block"
        >
          {subtitle}
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-support-white"
        >
          {title}
        </motion.h1>
      </div>
    </section>
  );
};

export default PageHeader;
