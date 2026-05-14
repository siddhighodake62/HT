import { motion } from 'framer-motion';
import { FaGraduationCap, FaCertificate } from 'react-icons/fa';

const Education = () => {
  const timeline = [
    {
      year: '2025 – 2029',
      degree: 'B.Sc. in Hotel Management',
      institution: 'Maharashtra State Institute of Hotel Management and Catering Technology, Pune',
      // desc: '3-year flagship program covering all hotel verticals. CGPA: 8.4/10. Department Rank 1.'
    },
    {
      year: '2013 – 2025',
      degree: 'Higher Secondary Certificate',
      institution: 'Maharashtra state board, pune',
      // desc: 'Commerce stream. 87% aggregate. School Cultural Secretary.'
    },
  ];

  const certs = [
    // { title: 'Certified Hospitality Supervisor',   org: 'AHLEI',            icon: '🏅' },
    // { title: 'Revenue Management Professional',    org: 'Cornell University', icon: '📊' },
    // { title: 'Food Safety & Hygiene Manager',      org: 'FSSAI',             icon: '🍽️' },
    // { title: 'Opera PMS Certification',            org: 'Oracle Hospitality', icon: '💻' },
    // { title: 'Luxury Brand Management',            org: 'eCornell',           icon: '⭐' },
    // { title: 'Barista & Coffee Excellence',        org: 'Lavazza Academy',    icon: '☕' },
  ];

  return (
    <section className="py-28 bg-luxury relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-gold/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-gold/60 text-xs font-semibold uppercase tracking-[0.4em] mb-4">Academic Background</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream mb-4">Education & <span className="text-gold-gradient italic">Credentials</span></h2>
          <div className="gold-line w-24 mx-auto mt-6 opacity-50" />
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Timeline */}
          <div className="lg:w-1/2">
            <h3 className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-gold/60 mb-10">
              <FaGraduationCap className="text-gold text-base" /> Education Timeline
            </h3>
            <div className="space-y-6 relative">
              {/* Vertical line */}
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-gold/50 via-gold/20 to-transparent" />
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="flex gap-8 pl-12 relative"
                >
                  {/* Dot */}
                  <div className="absolute left-0 top-3 w-8 h-8 border border-gold/50 bg-luxury flex items-center justify-center text-gold text-sm font-bold gold-glow-sm">
                    {i + 1}
                  </div>
                  <div className="glass-card p-6 flex-1 group hover:border-gold/40 transition-colors duration-300">
                    <span className="text-gold/70 text-xs font-bold uppercase tracking-widest">{item.year}</span>
                    <h4 className="text-cream font-serif font-bold mt-1 mb-1 group-hover:text-gold transition-colors duration-300">{item.degree}</h4>
                    <span className="text-cream/40 text-xs font-medium block mb-3 tracking-wide">{item.institution}</span>
                    <p className="text-cream/50 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certs */}
          <div className="lg:w-1/2">
            <h3 className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-gold/60 mb-10">
              <FaCertificate className="text-gold text-base" /> Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certs.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-card p-4 group hover:border-gold/40 hover:-translate-y-1 transition-all duration-300 cursor-default"
                >
                  <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">{c.icon}</div>
                  <p className="text-cream text-sm font-medium leading-tight">{c.title}</p>
                  <p className="text-gold/60 text-xs mt-1 tracking-wide">{c.org}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
