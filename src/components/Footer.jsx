import { MapPin, Phone, Mail, Camera, Globe, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="relative bg-primary-dark pt-20 pb-10 overflow-hidden border-t border-white/5">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-accent-gold/50 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="space-y-6">
            <div className="inline-flex bg-white/90 p-2 rounded-xl backdrop-blur-md">
              <img src="/logo.png" alt="Shyam Enterprise Logo" className="h-14 w-auto object-contain" />
            </div>
            <p className="text-support-gray leading-relaxed text-sm">
              Premium hardware solutions crafted for elegant spaces. Elevating interiors with world-class kitchen and furniture accessories.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent-gold hover:text-primary-dark transition-all duration-300" aria-label="Instagram">
                <Camera size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent-gold hover:text-primary-dark transition-all duration-300" aria-label="Facebook">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent-gold hover:text-primary-dark transition-all duration-300" aria-label="LinkedIn">
                <Briefcase size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-medium text-support-white">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'Products', path: '/products' },
                { name: 'Categories', path: '/categories' },
                { name: 'About Us', path: '/about' },
                { name: 'Contact', path: '/contact' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-support-gray hover:text-accent-gold transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-accent-gold transition-all duration-300 group-hover:w-3"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-6">
            <h4 className="text-lg font-medium text-support-white">Categories</h4>
            <ul className="space-y-3">
              {['Kitchen Hardware', 'Wardrobe Fittings', 'Cabinet Accessories', 'Premium Handles', 'Sliding Systems'].map((category) => (
                <li key={category}>
                  <Link to="/products" className="text-support-gray hover:text-accent-gold transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-accent-gold transition-all duration-300 group-hover:w-3"></span>
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-lg font-medium text-support-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-support-gray text-sm">
                <MapPin size={18} className="text-accent-gold shrink-0 mt-0.5" />
                <span>Odhav, Ahmedabad - 382415</span>
              </li>
              <li className="flex items-center gap-3 text-support-gray text-sm">
                <Phone size={18} className="text-accent-gold shrink-0" />
                <span>+91 88490 34877</span>
              </li>
              <li className="flex items-center gap-3 text-support-gray text-sm">
                <Mail size={18} className="text-accent-gold shrink-0" />
                <span>yadavjitendrasingh654@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-support-gray">
          <p>&copy; {new Date().getFullYear()} Shyam Enterprise. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-support-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-support-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
