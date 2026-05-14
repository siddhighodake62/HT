import { motion } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaLinkedinIn } from 'react-icons/fa';

const contactInfo = [
  { icon: <FaPhoneAlt />, label: 'Phone', value: '+91 8180024701', href: 'tel:+918180024701' },
  { icon: <FaEnvelope />, label: 'Email', value: 'aryan.sharma@gmail.com', href: 'mailto:aryan.sharma@gmail.com' },
  { icon: <FaLinkedinIn />, label: 'LinkedIn', value: 'linkedin.com/in/aryan-sharma', href: '#' },
  { icon: <FaMapMarkerAlt />, label: 'Location', value: 'Pune, Maharashtra, India', href: null },
];

const Contact = () => (
  <section id="contact" className="py-28 bg-luxury-card relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.05)_0%,transparent_60%)] pointer-events-none" />

    <div className="max-w-6xl mx-auto px-6 relative z-10">
      <div className="text-center mb-16">
        <p className="text-gold/60 text-xs font-semibold uppercase tracking-[0.4em] mb-4">Get In Touch</p>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream mb-4">Let's <span className="text-gold-gradient italic">Connect</span></h2>
        <p className="text-cream/40 max-w-xl mx-auto text-sm">Open to internship opportunities, collaborations, and conversations about the future of luxury hospitality.</p>
        <div className="gold-line w-24 mx-auto mt-6 opacity-50" />
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:w-2/5 space-y-5"
        >
          {contactInfo.map((c, i) => (
            <div key={i} className="group flex items-center gap-5">
              <div className="w-12 h-12 border border-gold/20 flex items-center justify-center text-gold text-sm group-hover:bg-gold group-hover:text-luxury group-hover:border-gold transition-all duration-300 flex-shrink-0">
                {c.icon}
              </div>
              <div>
                <p className="text-gold/50 text-[10px] font-bold uppercase tracking-widest">{c.label}</p>
                {c.href
                  ? <a href={c.href} className="text-cream/80 text-sm font-medium hover:text-gold transition-colors">{c.value}</a>
                  : <span className="text-cream/80 text-sm font-medium">{c.value}</span>
                }
              </div>
            </div>
          ))}
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={e => e.preventDefault()}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:w-3/5 glass-card p-8 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { id: 'name', label: 'Your Name', placeholder: 'John Smith', type: 'text' },
              { id: 'email', label: 'Email Address', placeholder: 'john@example.com', type: 'email' },
            ].map(f => (
              <div key={f.id}>
                <label htmlFor={f.id} className="block text-gold/60 text-[10px] font-semibold uppercase tracking-widest mb-2">{f.label}</label>
                <input id={f.id} type={f.type} placeholder={f.placeholder}
                  className="w-full bg-luxury/80 border border-luxury-border focus:border-gold/50 rounded-none px-4 py-3 text-cream text-sm placeholder-cream/20 focus:outline-none transition-colors"
                />
              </div>
            ))}
          </div>
          <div>
            <label htmlFor="subject" className="block text-gold/60 text-[10px] font-semibold uppercase tracking-widest mb-2">Subject</label>
            <input id="subject" type="text" placeholder="Internship Opportunity / Collaboration"
              className="w-full bg-luxury/80 border border-luxury-border focus:border-gold/50 px-4 py-3 text-cream text-sm placeholder-cream/20 focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-gold/60 text-[10px] font-semibold uppercase tracking-widest mb-2">Message</label>
            <textarea id="message" rows="5" placeholder="Tell me about your opportunity..."
              className="w-full bg-luxury/80 border border-luxury-border focus:border-gold/50 px-4 py-3 text-cream text-sm placeholder-cream/20 focus:outline-none transition-colors resize-none"
            />
          </div>
          <button type="submit"
            className="w-full py-4 bg-gold text-luxury font-bold text-sm uppercase tracking-[0.15em] hover:bg-gold-light transition-colors duration-300 gold-glow hover:gold-glow"
          >
            Send Message →
          </button>
        </motion.form>
      </div>
    </div>
  </section>
);

export default Contact;
