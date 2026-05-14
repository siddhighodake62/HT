import { motion } from 'framer-motion';

const SectionHeader = ({ label, title, subtitle }) => (
  <div className="text-center mb-16">
    <p className="text-gold/60 text-xs font-semibold uppercase tracking-[0.4em] mb-4">{label}</p>
    <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream mb-4">{title}</h2>
    {subtitle && <p className="text-cream/40 max-w-xl mx-auto text-sm">{subtitle}</p>}
    <div className="gold-line w-24 mx-auto mt-6 opacity-50" />
  </div>
);

const AboutMe = () => {
  const info = [
    { label: 'Degree', value: 'B.Sc. Hotel Management', icon: '🎓' },
    { label: 'Institute', value: 'Maharashtra State Institute of Hotel Management and Catering Technology', icon: '🏫' },
    { label: 'Specialization', value: 'Front Office & Guest Relations', icon: '🌟' },
    { label: 'Location', value: 'Pune, Maharashtra', icon: '📍' },
  ];

  return (
    <section id="about" className="py-28 bg-luxury relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute -right-40 top-0 w-96 h-96 bg-gold/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">

          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="lg:w-5/12 relative flex-shrink-0"
          >
            {/* Decorative frame */}
            <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-gold/40" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b-2 border-r-2 border-gold/40" />
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop"
                alt="Aditya Ghodke"
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury/80 via-luxury/10 to-transparent" />
              {/* Name tag */}
              <div className="absolute bottom-6 left-6 right-6 glass py-3 px-4">
                <p className="text-gold font-serif font-bold">Aditya Ghodke</p>
                <p className="text-cream/60 text-xs tracking-widest uppercase">Hotel Management Student</p>
              </div>
            </div>
            {/* Gold dot accent */}
            <div className="absolute -top-3 -right-3 w-6 h-6 bg-gold gold-glow" />
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="lg:w-7/12"
          >
            <p className="text-gold/60 text-xs font-semibold uppercase tracking-[0.4em] mb-4">About Me</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream leading-tight mb-6">
              Crafting <span className="text-gold-gradient italic">Unforgettable</span>
              <br />Guest Experiences
            </h2>
            <div className="gold-line w-16 mb-8 opacity-50" />

            <p className="text-cream/60 leading-loose mb-5 text-sm">
              I am a passionate Hotel Management student at MSIHMCT Pune, trained across India's premier
              luxury hotel brands including Taj, Marriott, and Hyatt. I bring a perfect blend of
              academic excellence and practical hospitality expertise.
            </p>
            <p className="text-cream/60 leading-loose mb-10 text-sm">
              My vision is to become a hospitality leader who redefines luxury guest experiences through
              empathy, operational precision, and an unwavering commitment to excellence. Every guest
              interaction is an opportunity to create a lifelong impression.
            </p>

            {/* Info grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {info.map((d, i) => (
                <div key={i} className="glass-card px-4 py-3 flex items-center gap-3 group hover:border-gold/40 transition-colors duration-300">
                  <span className="text-xl group-hover:scale-110 transition-transform">{d.icon}</span>
                  <div>
                    <p className="text-gold/60 text-[10px] uppercase tracking-widest font-semibold">{d.label}</p>
                    <p className="text-cream text-sm font-medium">{d.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <a href="#" className="inline-flex items-center gap-3 px-8 py-3.5 border border-gold/50 text-gold text-sm font-semibold uppercase tracking-[0.12em] hover:bg-gold hover:text-luxury hover:border-gold transition-all duration-300 gold-glow-hover">
              Download Resume
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutMe;
