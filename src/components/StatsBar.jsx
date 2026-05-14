import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useCountUp } from 'react-countup';

const StatItem = ({ label, value, suffix, icon, delay }) => {
  const ref = useRef(null);
  useCountUp({ ref, end: value, duration: 2.5, enableScrollSpy: true, scrollSpyOnce: true });
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="group flex flex-col items-center gap-2 py-8 px-4 relative border-r border-gold/10 last:border-0"
    >
      <div className="text-2xl mb-1 group-hover:scale-110 transition-transform duration-300">{icon}</div>
      <div className="text-4xl md:text-5xl font-serif font-bold text-gold">
        <span ref={ref} /><span>{suffix}</span>
      </div>
      <p className="text-cream/40 text-xs font-semibold uppercase tracking-[0.15em]">{label}</p>
    </motion.div>
  );
};

const StatsBar = () => (
  <section className="bg-luxury-card border-y border-gold/10 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-r from-gold/3 via-transparent to-gold/3 pointer-events-none" />
    <div className="max-w-6xl mx-auto px-6">
      <div className="grid grid-cols-2 md:grid-cols-4">
        {[
          { label: 'Internships Completed', value: 3,    suffix: '',   icon: '🏨', delay: 0    },
          { label: 'Certifications Earned',  value: 6,    suffix: '',   icon: '🎓', delay: 0.1  },
          { label: 'Guests Served',          value: 5000, suffix: '+',  icon: '🤝', delay: 0.2  },
          { label: 'Events Managed',         value: 50,   suffix: '+',  icon: '🎪', delay: 0.3  },
        ].map((s, i) => <StatItem key={i} {...s} />)}
      </div>
    </div>
  </section>
);

export default StatsBar;
