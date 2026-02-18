import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const clients = [
  { name: 'StartupCo', initials: 'SC' },
  { name: 'TechVentures', initials: 'TV' },
  { name: 'GrowthLabs', initials: 'GL' },
  { name: 'Innovate Inc', initials: 'II' },
  { name: 'FutureFund', initials: 'FF' },
  { name: 'ScaleUp Partners', initials: 'SP' },
];

export default function Clients() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 bg-[#f5f0e8] relative"
    >
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="w-8 h-[2px] bg-[#ff5a3c]" />
            <span className="text-sm tracking-[0.2em] text-[#1a1a1a]/40 uppercase">
              Trusted By
            </span>
            <span className="w-8 h-[2px] bg-[#ff5a3c]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-medium text-[#1a1a1a]">
            Companies I&apos;ve helped grow
          </h2>
        </motion.div>

        {/* Client Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
              className="group flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full bg-[#1a1a1a]/5 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-[#ff5a3c]/10">
                <span className="text-xl font-medium text-[#1a1a1a]/30 group-hover:text-[#ff5a3c] transition-colors">
                  {client.initials}
                </span>
              </div>
              <span className="text-sm text-[#1a1a1a]/50 group-hover:text-[#1a1a1a] transition-colors">
                {client.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[#ff5a3c] hover:text-[#ff7a5c] transition-colors link-underline"
          >
            Want to join this list? Let&apos;s talk
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
