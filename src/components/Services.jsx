import { motion } from 'framer-motion';

const services = [
  { icon: '🏨', title: 'Front Desk Management',    desc: 'Streamlined check-in/check-out workflows with personalized service for every guest.' },
  { icon: '🤝', title: 'Guest Relations',          desc: 'Building lasting connections through proactive, anticipatory, and empathetic service.' },
  { icon: '⚙️', title: 'Hospitality Operations',  desc: 'Coordinating cross-functional teams to deliver seamless, world-class hotel operations.' },
  { icon: '🎪', title: 'Event Planning',           desc: 'End-to-end curation of corporate events, luxury weddings, and bespoke gatherings.' },
  { icon: '🍽️', title: 'Food Service',            desc: 'Expert knowledge of F&B service standards, menu presentation, and dining experiences.' },
  { icon: '⭐', title: 'Customer Experience',      desc: 'Designing holistic guest journeys that exceed expectations at every touchpoint.' },
];

const Services = () => (
  <section className="py-28 bg-luxury relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.04)_0%,transparent_70%)] pointer-events-none" />

    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="text-center mb-16">
        <p className="text-gold/60 text-xs font-semibold uppercase tracking-[0.4em] mb-4">What I Do</p>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream mb-4">Areas of <span className="text-gold-gradient italic">Expertise</span></h2>
        <div className="gold-line w-24 mx-auto mt-6 opacity-50" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.09 }}
            className="group glass-card p-8 hover:border-gold/40 hover:-translate-y-2 hover:shadow-xl hover:shadow-gold/8 transition-all duration-300 cursor-default relative overflow-hidden"
          >
            {/* Hover corner accent */}
            <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-gold/0 group-hover:border-gold/30 transition-colors duration-300" />

            <div className="text-4xl mb-5 group-hover:scale-110 transition-transform duration-300">{s.icon}</div>
            <h3 className="font-serif font-bold text-lg text-cream mb-3 group-hover:text-gold transition-colors duration-300">{s.title}</h3>
            <p className="text-cream/40 text-sm leading-relaxed">{s.desc}</p>

            <div className="mt-6 h-px w-0 bg-gold group-hover:w-12 transition-all duration-500" />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
