import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ShieldCheck, Gem, Layers, Wrench, Clock, Lightbulb } from 'lucide-react';

const features = [
  {
    icon: <Gem size={32} className="text-accent-gold" />,
    title: 'Premium Quality',
    description: 'Sourced from the finest materials, ensuring longevity and a flawless finish.'
  },
  {
    icon: <ShieldCheck size={32} className="text-accent-gold" />,
    title: 'Trusted Service',
    description: 'Decades of reliability and unparalleled customer support.'
  },
  {
    icon: <Layers size={32} className="text-accent-gold" />,
    title: 'Wide Range',
    description: 'An exhaustive catalog covering every aspect of interior hardware needs.'
  },
  {
    icon: <Wrench size={32} className="text-accent-gold" />,
    title: 'Durable Hardware',
    description: 'Engineered to withstand heavy daily usage without losing its charm.'
  },
  {
    icon: <Clock size={32} className="text-accent-gold" />,
    title: 'Fast Support',
    description: 'Quick response times and dedicated assistance for all your inquiries.'
  },
  {
    icon: <Lightbulb size={32} className="text-accent-gold" />,
    title: 'Modern Designs',
    description: 'Staying ahead of trends with sleek, contemporary architectural styles.'
  }
];

const WhyChooseUs = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-24 relative bg-primary-dark">
      <div className="absolute inset-0 bg-glass-gradient opacity-10 pointer-events-none"></div>
      
      <div className="container mx-auto px-6">
        <div ref={ref} className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            className="text-accent-gold text-sm font-medium tracking-widest uppercase mb-4 block"
          >
            Why Shyam Enterprise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold tracking-tight"
          >
            The Gold Standard in <span className="text-support-gray font-light">Hardware</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group glass p-8 rounded-2xl border border-white/5 hover:border-accent-gold/30 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-gold/5 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2 group-hover:bg-accent-gold/10 transition-all duration-500"></div>
              
              <div className="mb-6 w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-500">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-support-white mb-4 group-hover:text-accent-gold transition-colors">
                {feature.title}
              </h3>
              <p className="text-support-gray text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
