import { motion } from 'framer-motion';

const Internships = () => {
  const experiences = [
    {
      hotel: 'Taj Hotels & Resorts',
      role: 'Front Office Trainee',
      duration: 'Jun 2022 – Nov 2022',
      location: 'Taj Mahal Palace, Mumbai',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop',
      badge: 'Best Trainee Award',
      points: [
        'Managed VIP check-in/check-out across 30+ heritage suites',
        'Provided concierge services for domestic & international guests',
        'Coordinated with Housekeeping, F&B, and Security teams',
        'Maintained a 4.9/5 guest satisfaction score throughout tenure',
      ],
    },
    {
      hotel: 'Marriott International',
      role: 'Guest Relations Executive',
      duration: 'Jan 2023 – Jun 2023',
      location: 'JW Marriott, Mumbai Juhu',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop',
      badge: 'Star Performer',
      points: [
        'Personalized welcome amenities for Bonvoy Platinum guests',
        'Resolved 100+ guest escalations with 98% satisfaction rate',
        'Assisted in training a batch of 8 incoming interns',
        'Participated in Marriott Global Cleanliness audit team',
      ],
    },
    {
      hotel: 'Hyatt Regency',
      role: 'Rooms Division Assistant',
      duration: 'Jul 2023 – Dec 2023',
      location: 'Hyatt Regency, Pune',
      image: 'https://images.unsplash.com/photo-1551882547-ff40c0d5b9af?q=80&w=2050&auto=format&fit=crop',
      badge: 'Top Performer Q4',
      points: [
        'Oversaw daily operations for 180-room property',
        'Drove upselling campaigns improving RevPAR by 12%',
        'Managed a 10-member front desk team during peak season',
        'Implemented new SOP reducing check-in time by 30%',
      ],
    },
  ];

  return (
    <section id="experience" className="py-28 bg-luxury-card relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-luxury/50 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-gold/60 text-xs font-semibold uppercase tracking-[0.4em] mb-4">Work Experience</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream mb-4">
            Internship <span className="text-gold-gradient italic">Journey</span>
          </h2>
          <p className="text-cream/40 max-w-xl mx-auto text-sm">Real-world training at India's most iconic luxury brands.</p>
          <div className="gold-line w-24 mx-auto mt-6 opacity-50" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.18 }}
              className="group glass-card overflow-hidden hover:border-gold/40 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gold/10 transition-all duration-400 flex flex-col"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img src={exp.image} alt={exp.hotel}
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury via-luxury/50 to-transparent" />
                <span className="absolute bottom-3 left-4 px-3 py-1 bg-gold text-luxury text-[10px] font-bold uppercase tracking-widest">
                  {exp.badge}
                </span>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-serif font-bold text-xl text-cream group-hover:text-gold transition-colors duration-300 mb-1">{exp.hotel}</h3>
                <p className="text-gold text-sm font-semibold mb-1">{exp.role}</p>
                <p className="text-cream/40 text-xs mb-5 tracking-wide">{exp.duration} · {exp.location}</p>
                <ul className="space-y-2 flex-1">
                  {exp.points.map((p, j) => (
                    <li key={j} className="flex items-start gap-2 text-cream/50 text-xs leading-relaxed">
                      <span className="text-gold mt-0.5 flex-shrink-0 text-[10px]">◆</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Internships;
