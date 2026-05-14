import { motion } from 'framer-motion';

const Skills = () => {
  const skills = [
    { name: 'Front Office Operations',   level: 92 },
    { name: 'Reservation Management',    level: 88 },
    { name: 'Food & Beverage Service',   level: 85 },
    { name: 'Housekeeping Management',   level: 80 },
    { name: 'Event Coordination',        level: 87 },
    { name: 'Guest Relations',           level: 95 },
    { name: 'Communication Skills',      level: 90 },
    { name: 'Team Leadership',           level: 83 },
  ];

  return (
    <section id="skills" className="py-28 bg-luxury-card relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 bg-gold/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-gold/60 text-xs font-semibold uppercase tracking-[0.4em] mb-4">Expertise</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream mb-4">Professional <span className="text-gold-gradient italic">Skills</span></h2>
          <p className="text-cream/40 max-w-xl mx-auto text-sm">Refined through rigorous training and real-world experience at India's finest luxury hotels.</p>
          <div className="gold-line w-24 mx-auto mt-6 opacity-50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8 max-w-5xl mx-auto">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.6 }}
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-cream/80 text-sm font-medium tracking-wide">{skill.name}</span>
                <span className="text-gold text-xs font-bold font-mono">{skill.level}%</span>
              </div>
              <div className="h-px w-full bg-luxury-border relative overflow-visible">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, delay: i * 0.1, ease: 'easeOut' }}
                  className="absolute top-0 left-0 h-px"
                  style={{ background: 'linear-gradient(90deg, #CBA135, #D4AF37, #e8c84a)' }}
                >
                  {/* Tip dot */}
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-gold rounded-full gold-glow-sm" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
