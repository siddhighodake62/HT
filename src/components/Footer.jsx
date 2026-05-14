import { useState, useEffect } from 'react';
import { FaLinkedinIn, FaInstagram, FaTwitter } from 'react-icons/fa';
import { FiArrowUp } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Footer = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 400);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const links = [
    { name: 'Home', href: '#home' }, { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' }, { name: 'Experience', href: '#experience' },
    { name: 'Gallery', href: '#gallery' }, { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-luxury border-t border-gold/10 pt-14 pb-8 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 border border-gold/40 flex items-center justify-center text-gold font-serif font-bold text-sm">AG</div>
              <span className="font-serif text-xl font-bold text-cream">Aditya Ghodke</span>
            </div>
            <p className="text-cream/40 text-xs leading-loose max-w-xs">
              Hotel Management Student passionate about creating exceptional luxury guest experiences.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-gold/60 text-[10px] font-bold uppercase tracking-[0.3em] mb-5">Quick Navigation</h4>
            <div className="grid grid-cols-2 gap-2">
              {links.map(l => (
                <a key={l.name} href={l.href}
                  className="text-cream/40 text-xs hover:text-gold transition-colors tracking-wider"
                >{l.name}</a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-gold/60 text-[10px] font-bold uppercase tracking-[0.3em] mb-5">Connect</h4>
            <div className="flex gap-3 mb-5">
              {[
                { icon: <FaLinkedinIn />, href: '#' },
                { icon: <FaInstagram />, href: '#' },
                { icon: <FaTwitter />, href: '#' },
              ].map((s, i) => (
                <a key={i} href={s.href}
                  className="w-9 h-9 border border-gold/20 flex items-center justify-center text-cream/40 text-sm hover:bg-gold hover:text-luxury hover:border-gold transition-all duration-300"
                >{s.icon}</a>
              ))}
            </div>
            <p className="text-cream/30 text-xs">adityaghodeke@gmail.com</p>
          </div>
        </div>

        {/* Bottom */}
        <div className="gold-line opacity-20 mb-8" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-center">
          <p className="text-cream/30 text-xs tracking-wider">
            &copy; {new Date().getFullYear()} Aditya Ghodke. All Rights Reserved.
          </p>
          <p className="text-cream/20 text-xs tracking-widest italic">
            Designed with passion for hospitality ✦
          </p>
        </div>
      </div> 

      {/* Scroll to top */}
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-gold text-luxury flex items-center justify-center shadow-2xl gold-glow hover:bg-gold-light hover:-translate-y-1 transition-all duration-300"
            aria-label="Scroll to top"
          >
            <FiArrowUp className="text-xl" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
