import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Quote } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Sharma',
    role: 'Interior Designer',
    text: 'Shyam Enterprise provides the most exquisite hardware I have ever used in my projects. The finish on their brass handles is simply unmatched.'
  },
  {
    id: 2,
    name: 'Anita Verma',
    role: 'Homeowner',
    text: 'We renovated our entire kitchen and chose their soft-close hinges and matte black pulls. The quality feels incredibly premium and durable.'
  },
  {
    id: 3,
    name: 'Vikram Singh',
    role: 'Architect',
    text: 'For luxury spaces, details matter. Shyam Enterprise always delivers on precision, aesthetics, and reliability. Highly recommended.'
  }
];

const Testimonials = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-24 relative overflow-hidden bg-primary-dark">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-accent-gold/5 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            className="text-accent-gold text-sm font-medium tracking-widest uppercase mb-4 block"
          >
            Client Stories
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold tracking-tight"
          >
            Trusted By <span className="text-support-gray font-light">Professionals</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="max-w-4xl mx-auto"
        >
          <Swiper
            modules={[Autoplay, EffectFade]}
            effect="fade"
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop={true}
            className="w-full"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="glass p-12 md:p-16 rounded-3xl border border-white/5 relative">
                  <Quote size={60} className="absolute top-8 left-8 text-accent-gold/10" />
                  
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <p className="text-xl md:text-2xl text-support-white font-light leading-relaxed mb-8 italic">
                      "{testimonial.text}"
                    </p>
                    <div className="w-12 h-[1px] bg-accent-gold mb-6"></div>
                    <h4 className="text-lg font-semibold text-support-white mb-1">
                      {testimonial.name}
                    </h4>
                    <span className="text-sm text-support-gray tracking-wider uppercase">
                      {testimonial.role}
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
