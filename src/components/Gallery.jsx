import { motion } from 'framer-motion';

const images = [
  { src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098&auto=format&fit=crop', title: 'Grand Gala Evening',     col: 'md:col-span-2' },
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop', title: 'Fine Dining Service',    col: '' },
  { src: 'https://images.unsplash.com/photo-1551882547-ff40c0d5b9af?q=80&w=2050&auto=format&fit=crop', title: 'Luxury Suite Setup',      col: '' },
  { src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop', title: 'Resort Experience',      col: 'md:col-span-2' },
  { src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop', title: 'Spa & Wellness',         col: '' },
  { src: 'https://images.unsplash.com/photo-1542314831-c6a4d14d8376?q=80&w=2070&auto=format&fit=crop', title: 'Hotel Lobby',              col: '' },
];

const Gallery = () => (
  <section id="gallery" className="py-28 bg-luxury-card">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <p className="text-gold/60 text-xs font-semibold uppercase tracking-[0.4em] mb-4">Portfolio</p>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream mb-4">Curated <span className="text-gold-gradient italic">Moments</span></h2>
        <div className="gold-line w-24 mx-auto mt-6 opacity-50" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.09 }}
            className={`group relative aspect-square overflow-hidden cursor-pointer ${img.col}`}
          >
            <img src={img.src} alt={img.title}
              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-luxury/70 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col items-center justify-center backdrop-blur-sm">
              <h3 className="text-cream text-lg font-serif font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
                {img.title}
              </h3>
              <div className="w-10 h-px bg-gold mt-3 scale-x-0 group-hover:scale-x-100 transition-transform duration-400 delay-100" />
            </div>
            {/* Gold corner decorations */}
            <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-gold/0 group-hover:border-gold/80 transition-colors duration-400" />
            <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-gold/0 group-hover:border-gold/80 transition-colors duration-400" />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Gallery;
