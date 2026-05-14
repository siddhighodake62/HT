import { motion } from 'framer-motion';

const awards = [
  { icon: '🥇', title: 'Best Intern Award',              year: '2022', org: 'Taj Hotels & Resorts',   desc: 'Ranked #1 among 45 trainees for outstanding guest satisfaction scores and consistent excellence.' },
  { icon: '⭐', title: 'Hospitality Excellence',         year: '2023', org: 'Hyatt Regency Pune',     desc: 'Awarded for achieving 98% positive guest reviews and leading the highest RevPAR growth quarter.' },
  { icon: '🏆', title: 'Leadership Achievement',         year: '2023', org: 'IHM Mumbai',             desc: 'Honored for heading the student hospitality council and organizing inter-college competitions.' },
  { icon: '🎖️', title: 'Event Management Recognition',  year: '2023', org: 'JW Marriott Mumbai',     desc: 'Recognized for flawless coordination of a 500-guest corporate summit with zero service failures.' },
];

const Achievements = () => (
  <section className="py-28 bg-luxury relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.05)_0%,transparent_65%)] pointer-events-none" />

    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:w-1/3"
        >
          <p className="text-gold/60 text-xs font-semibold uppercase tracking-[0.4em] mb-4">Recognition</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream leading-tight mb-6">
            Awards &<br /><span className="text-gold-gradient italic">Achievements</span>
          </h2>
          <div className="gold-line w-16 mb-8 opacity-50" />
          <p className="text-cream/40 text-sm leading-loose">
            Recognition earned through relentless dedication, leadership, and an unwavering
            commitment to hospitality excellence at every stage.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {awards.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.13 }}
              className="group glass-card p-6 hover:border-gold/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/10 transition-all duration-300 relative overflow-hidden cursor-default"
            >
              {/* Ghost icon */}
              <div className="absolute -right-2 -top-2 text-7xl opacity-[0.06] select-none">{a.icon}</div>
              <div className="relative z-10">
                <div className="w-12 h-12 border border-gold/30 flex items-center justify-center text-2xl mb-4 group-hover:border-gold/70 group-hover:bg-gold/5 transition-all duration-300">
                  {a.icon}
                </div>
                <p className="text-gold/60 text-[10px] font-bold uppercase tracking-widest mb-1">{a.year} · {a.org}</p>
                <h3 className="font-serif font-bold text-cream text-lg mb-2 group-hover:text-gold transition-colors duration-300">{a.title}</h3>
                <p className="text-cream/40 text-xs leading-relaxed">{a.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Achievements;
