import { useEffect, useState, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { FaQuoteLeft } from 'react-icons/fa';
import { motion } from 'framer-motion';

const testimonials = [
  // {
  //   name: 'Mr. Rajan Mehta',
  //   role: 'Front Office Manager, Taj Hotels',
  //   avatar: '👨‍💼',
  //   quote: "Aryan's dedication to guest service is truly exceptional. He handled high-pressure situations with remarkable grace — always anticipating needs before they were spoken. A rare talent in hospitality."
  // },
  // {
  //   name: 'Ms. Priya Nair',
  //   role: 'Guest Relations Director, JW Marriott',
  //   avatar: '👩‍💼',
  //   quote: "One of the most promising hospitality professionals I've mentored. His warmth, precision, and genuine passion for people set him apart from every other trainee I've worked with."
  // },
  // {
  //   name: 'Mr. Amit Sharma',
  //   role: 'Training Manager, Hyatt Regency Pune',
  //   avatar: '🧑‍💼',
  //   quote: "Aryan's ability to lead by example and inspire his teammates is extraordinary for someone so early in their career. I have no doubt he will rise to be a hospitality leader."
  // },
];

const Testimonials = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (emblaApi) setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    const timer = setInterval(() => {
      emblaApi.canScrollNext() ? emblaApi.scrollNext() : emblaApi.scrollTo(0);
    }, 5500);
    return () => clearInterval(timer);
  }, [emblaApi, onSelect]);

  return (
    <section className="py-28 bg-luxury-card relative overflow-hidden">
      {/* Massive faded quote mark */}
      <div className="absolute inset-0 flex items-center justify-center text-[350px] text-gold/[0.025] select-none pointer-events-none font-serif leading-none">
        "
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-gold/60 text-xs font-semibold uppercase tracking-[0.4em] mb-4">Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream mb-4">
            What <span className="text-gold-gradient italic">Mentors</span> Say
          </h2>
          <div className="gold-line w-24 mx-auto mt-6 opacity-50" />
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((t, i) => (
              <div key={i} className="flex-[0_0_100%] min-w-0 px-4">
                <div className="glass-card p-10 md:p-14 text-center">
                  <FaQuoteLeft className="text-gold/40 text-3xl mx-auto mb-8" />
                  <p className="text-cream/70 text-lg md:text-xl font-serif italic leading-loose mb-10">
                    {t.quote}
                  </p>
                  <div className="gold-line w-16 mx-auto mb-8 opacity-40" />
                  <div className="flex flex-col items-center gap-2">
                    <div className="text-4xl">{t.avatar}</div>
                    <h4 className="font-serif font-bold text-cream">{t.name}</h4>
                    <span className="text-gold/60 text-xs uppercase tracking-widest font-semibold">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              className={`rounded-full transition-all duration-400 ${
                i === selectedIndex ? 'w-8 h-2 bg-gold gold-glow-sm' : 'w-2 h-2 bg-cream/20 hover:bg-cream/40'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
