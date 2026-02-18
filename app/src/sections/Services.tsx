import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Compass, Users, Pen } from 'lucide-react';

const services = [
  {
    icon: Compass,
    title: 'Advisor',
    description:
      'Strategic guidance for every stage of your journey. From market validation to scaling strategies.',
    color: '#00d4aa',
  },
  {
    icon: Users,
    title: 'Co-Founder',
    description:
      'Looking for the right partner to build something extraordinary? I bring expertise and commitment.',
    color: '#ff6b4a',
  },
  {
    icon: Pen,
    title: 'Writer',
    description:
      'Thought leadership and content that resonates. Writing about entrepreneurship and innovation.',
    color: '#8b5cf6',
  },
];

export default function Services() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-padding bg-[#0f0f12] relative overflow-hidden"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url(/images/services-visual.jpg)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f12] via-[#0f0f12]/90 to-[#0f0f12]" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <span className="w-8 h-[2px] bg-[#00d4aa]" />
            <span className="text-sm tracking-[0.2em] text-white/40 uppercase">
              Services
            </span>
            <span className="w-8 h-[2px] bg-[#00d4aa]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight"
          >
            What I
            <br />
            <span className="text-white/30">do best</span>
          </motion.h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group"
            >
              <div 
                className="relative h-full p-8 rounded-2xl border border-white/5 bg-white/[0.03] backdrop-blur-sm transition-all duration-500 hover:border-white/10 hover:bg-white/[0.06] hover:-translate-y-2"
              >
                {/* Icon */}
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundColor: `${service.color}15`, color: service.color }}
                >
                  <service.icon size={26} strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>

                {/* Description */}
                <p className="text-white/50 leading-relaxed group-hover:text-white/60 transition-colors">
                  {service.description}
                </p>

                {/* Hover glow */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse at top, ${service.color}10 0%, transparent 70%)`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
