import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MessageCircle, MapPin, Phone, Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    const form = e.target;
    const data = new FormData(form);
    
    try {
      const response = await fetch("https://formspree.io/f/mjgzegng", {
        method: "POST",
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setStatus('success');
        form.reset();
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus(''), 5000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus(''), 5000);
    }
  };

  return (
    <section id="contact" className="py-32 relative bg-primary-dark overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 right-0 w-[800px] h-[800px] bg-accent-gold/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">

          {/* Left Column: Info */}
          <div className="w-full lg:w-5/12">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8 }}
              className="text-accent-gold text-sm font-medium tracking-widest uppercase mb-4 block"
            >
              Get In Touch
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold tracking-tight mb-8"
            >
              Let's Discuss Your <br />
              <span className="text-support-gray font-light">Next Project</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-support-gray text-lg mb-12 font-light leading-relaxed"
            >
              Whether you are an architect, designer, or homeowner, our team is ready to assist you in finding the perfect hardware solutions for your space.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center text-accent-gold shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-support-white font-medium mb-1">Showroom Location</h4>
                  <p className="text-support-gray text-sm leading-relaxed">
                    Odhav, Ahmedabad - 382415
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center text-accent-gold shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-support-white font-medium mb-1">Phone</h4>
                  <p className="text-support-gray text-sm leading-relaxed">
                    +91 88490 34877
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center text-accent-gold shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-support-white font-medium mb-1">Email</h4>
                  <p className="text-support-gray text-sm leading-relaxed">
                    yadavjitendrasingh654@gmail.com
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-12"
            >
              <a href="https://wa.me/918849034877" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white rounded-full font-medium hover:bg-[#128C7E] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-300">
                <MessageCircle size={20} />
                Chat on WhatsApp
              </a>
            </motion.div>
          </div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="w-full lg:w-7/12"
          >
            <form onSubmit={handleSubmit} className="glass p-10 md:p-14 rounded-3xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-gold/10 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

              <h3 className="text-2xl font-semibold text-support-white mb-8">Send an Inquiry</h3>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <input type="text" id="name" name="name" required className="w-full bg-transparent border-b border-white/20 py-3 text-support-white focus:outline-none focus:border-accent-gold transition-colors peer placeholder-transparent" placeholder="Name" />
                    <label htmlFor="name" className="absolute left-0 top-3 text-support-gray text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent-gold peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-accent-gold">Your Name</label>
                  </div>
                  <div className="relative">
                    <input type="email" id="email" name="email" required className="w-full bg-transparent border-b border-white/20 py-3 text-support-white focus:outline-none focus:border-accent-gold transition-colors peer placeholder-transparent" placeholder="Email" />
                    <label htmlFor="email" className="absolute left-0 top-3 text-support-gray text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent-gold peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-accent-gold">Email Address</label>
                  </div>
                </div>

                <div className="relative">
                  <input type="tel" id="phone" name="phone" className="w-full bg-transparent border-b border-white/20 py-3 text-support-white focus:outline-none focus:border-accent-gold transition-colors peer placeholder-transparent" placeholder="Phone" />
                  <label htmlFor="phone" className="absolute left-0 top-3 text-support-gray text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent-gold peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-accent-gold">Phone Number</label>
                </div>

                <div className="relative">
                  <textarea id="message" name="message" rows="4" required className="w-full bg-transparent border-b border-white/20 py-3 text-support-white focus:outline-none focus:border-accent-gold transition-colors peer placeholder-transparent resize-none" placeholder="Message"></textarea>
                  <label htmlFor="message" className="absolute left-0 top-3 text-support-gray text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent-gold peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-accent-gold">Project Details / Message</label>
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'submitting'}
                  className="group relative w-full flex items-center justify-center gap-2 py-4 bg-accent-gold text-primary-dark font-medium rounded-xl overflow-hidden transition-all hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {status === 'submitting' ? 'Sending...' : 'Send Inquiry'} 
                    {status !== 'submitting' && <Send size={18} />}
                  </span>
                  {status !== 'submitting' && (
                    <div className="absolute inset-0 bg-white/20 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"></div>
                  )}
                </button>

                {status === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 p-4 rounded-xl border border-green-400/20"
                  >
                    <CheckCircle2 size={18} />
                    Thank you! Your inquiry has been sent successfully.
                  </motion.div>
                )}
                
                {status === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 p-4 rounded-xl border border-red-400/20"
                  >
                    <AlertCircle size={18} />
                    Oops! Something went wrong. Please try again.
                  </motion.div>
                )}
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
