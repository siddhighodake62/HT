import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiChevronDown, FiDownload, FiMail } from 'react-icons/fi';

const Hero = () => (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    {/* BG Image */}
    <div
      className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542314831-c6a4d14d8376?q=80&w=2070&auto=format&fit=crop')" }}
    />
    {/* Multi-layer overlay */}
    <div className="absolute inset-0 bg-luxury/80" />
    <div className="absolute inset-0 bg-gradient-to-b from-luxury/40 via-transparent to-luxury" />
    <div className="absolute inset-0 bg-gradient-to-r from-luxury/60 via-transparent to-luxury/60" />

    {/* Decorative gold corner lines */}
    <div className="absolute top-24 left-8 w-20 h-20 border-t border-l border-gold/30" />
    <div className="absolute top-24 right-8 w-20 h-20 border-t border-r border-gold/30" />
    <div className="absolute bottom-16 left-8 w-20 h-20 border-b border-l border-gold/30" />
    <div className="absolute bottom-16 right-8 w-20 h-20 border-b border-r border-gold/30" />

    {/* Ambient glow */}
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

    {/* Content */}
    <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>

        {/* Pre-title */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.3em' }}
          animate={{ opacity: 1, letterSpacing: '0.5em' }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-gold/70 text-xs font-semibold uppercase tracking-[0.5em] mb-6"
        >
          Luxury Hospitality Portfolio
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-cream mb-4 leading-none tracking-tight"
        >
          Aditya <span className="text-gold-gradient">Ghodke</span>
        </motion.h1>

        {/* Divider */}
        <div className="gold-line w-48 mx-auto my-6 opacity-60" />

        {/* Typing */}
        <div className="text-lg md:text-2xl font-light text-cream/70 mb-8 h-10 flex items-center justify-center">
          <TypeAnimation
            sequence={[
              'Hotel Management Student', 2500,
              'Hospitality Enthusiast', 2500,
              'Front Office Specialist', 2500,
              'Guest Relations Professional', 2500,
            ]}
            wrapper="span"
            speed={55}
            repeat={Infinity}
            className="text-gold font-medium"
          />
        </div>

        {/* Intro */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-cream/50 max-w-xl mx-auto text-sm leading-loose mb-12"
        >
          Trained across India's most iconic luxury hotel brands — delivering exceptional
          guest experiences with precision, warmth, and hospitality excellence.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#"
            className="flex items-center gap-2 px-8 py-3.5 bg-gold text-luxury text-sm font-bold uppercase tracking-[0.12em] hover:bg-gold-light transition-all duration-300 hover:-translate-y-1 gold-glow"
          >
            <FiDownload /> Download Resume
          </a>
          <a href="#contact"
            className="flex items-center gap-2 px-8 py-3.5 border border-gold/50 text-cream text-sm font-semibold uppercase tracking-[0.12em] hover:border-gold hover:text-gold hover:bg-gold/5 transition-all duration-300 hover:-translate-y-1"
          >
            <FiMail /> Contact Me
          </a>
        </motion.div>

      </motion.div>
    </div>

    {/* Scroll indicator */}
    <motion.a href="#about"
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold/40 hover:text-gold transition-colors"
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
    >
      <span className="text-[10px] tracking-[0.3em] uppercase font-semibold">Scroll</span>
      <FiChevronDown className="text-2xl" />
    </motion.a>
  </section>
);

export default Hero;
