import { motion } from 'framer-motion';

const langs = [
  { name: 'English', level: 'Fluent · Professional', flag: '🇬🇧', pct: 95 },
  { name: 'Hindi',   level: 'Native Speaker',         flag: '🇮🇳', pct: 100 },
  { name: 'Marathi', level: 'Native Speaker',         flag: '🟠',  pct: 100 },
];

const Languages = () => (
  <section className="py-20 bg-luxury border-t border-gold/10">
    <div className="max-w-6xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row items-center gap-12"
      >
        <div className="md:w-1/3 text-center md:text-left">
          <p className="text-gold/60 text-xs font-semibold uppercase tracking-[0.4em] mb-4">Communication</p>
          <h2 className="text-3xl font-serif font-bold text-cream mb-3">Languages</h2>
          <p className="text-cream/40 text-xs leading-loose">
            Fluency across multiple languages allows seamless, culturally aware guest communication.
          </p>
        </div>

        <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
          {langs.map((l, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group glass-card p-6 text-center hover:border-gold/40 hover:-translate-y-1 transition-all duration-300 cursor-default"
            >
              <div className="text-3xl mb-3">{l.flag}</div>
              <h3 className="font-serif font-bold text-cream text-lg group-hover:text-gold transition-colors">{l.name}</h3>
              <p className="text-gold/60 text-[10px] font-semibold uppercase tracking-widest mt-1 mb-4">{l.level}</p>
              <div className="h-px w-full bg-luxury-border relative overflow-visible">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${l.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: i * 0.1 }}
                  className="absolute top-0 left-0 h-px bg-gold"
                />
              </div>
              <p className="text-gold text-xs font-mono font-bold mt-2">{l.pct}%</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default Languages;
