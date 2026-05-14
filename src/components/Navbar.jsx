import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiMoon, FiSun } from 'react-icons/fi';

const navLinks = [
  { name: 'Home',       href: '#home',       id: 'home' },
  { name: 'About',      href: '#about',      id: 'about' },
  { name: 'Skills',     href: '#skills',     id: 'skills' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Gallery',    href: '#gallery',    id: 'gallery' },
  { name: 'Contact',    href: '#contact',    id: 'contact' },
];

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [isOpen,  setIsOpen]  = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]   = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const ids = navLinks.map(l => l.id).reverse();
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(id); break; }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled ? 'bg-luxury/95 backdrop-blur-md border-b border-gold/10 py-3 shadow-2xl' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <div className="w-9 h-9 border border-gold/60 flex items-center justify-center text-gold font-serif font-bold text-sm gold-glow-sm">
            AS
          </div>
          <span className="font-serif text-lg font-bold text-cream tracking-widest hidden sm:block">
            ARYAN SHARMA
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(l => (
            <a key={l.name} href={l.href}
              className={`text-xs font-semibold tracking-[0.15em] uppercase transition-colors duration-200 relative group ${
                active === l.id ? 'text-gold' : 'text-cream/60 hover:text-gold'
              }`}
            >
              {l.name}
              <span className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                active === l.id ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </a>
          ))}
          <button onClick={toggleDarkMode}
            className="w-9 h-9 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-luxury transition-all duration-300"
          >
            {darkMode ? <FiSun className="text-sm" /> : <FiMoon className="text-sm" />}
          </button>
        </div>

        {/* Mobile */}
        <div className="md:hidden flex items-center gap-3">
          <button onClick={toggleDarkMode} className="text-gold">
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="text-2xl text-gold">
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-luxury/98 border-t border-gold/10"
          >
            <div className="flex flex-col items-center py-6 gap-5">
              {navLinks.map(l => (
                <a key={l.name} href={l.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-sm font-semibold tracking-widest uppercase ${
                    active === l.id ? 'text-gold' : 'text-cream/60 hover:text-gold'
                  }`}
                >{l.name}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
