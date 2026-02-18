import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      "Nuwanka's strategic insights were transformative for our company. He helped us navigate a critical pivot and secure our Series A. His ability to see the big picture while managing details is rare.",
    author: 'Sarah Chen',
    role: 'CEO, TechStart',
    initials: 'SC',
  },
  {
    quote:
      'Working with Nuwanka felt like having a co-founder who truly cared about our success. His ecosystem approach helped us build sustainable competitive advantages.',
    author: 'Marcus Johnson',
    role: 'Founder, GrowthLabs',
    initials: 'MJ',
  },
  {
    quote:
      'Nuwanka has an exceptional ability to identify promising ventures and help them reach their full potential. His advisory work has been instrumental in several of our portfolio companies.',
    author: 'Elena Rodriguez',
    role: 'Managing Partner, FutureFund',
    initials: 'ER',
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-[#0a0a0b] relative"
    >
      {/* Top border */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <span className="w-8 h-[2px] bg-[#ff5a3c]" />
            <span className="text-sm tracking-[0.2em] text-white/40 uppercase">
              Testimonials
            </span>
            <span className="w-8 h-[2px] bg-[#ff5a3c]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl font-medium leading-[1.1] tracking-tight"
          >
            What people
            <br />
            <span className="text-white/30">say about me</span>
          </motion.h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group"
            >
              <div className="relative h-full p-8 rounded-lg border border-white/5 bg-white/[0.02] transition-all duration-500 hover:border-white/10">
                {/* Quote icon */}
                <div className="mb-6 text-[#ff5a3c]/30">
                  <Quote size={32} strokeWidth={1.5} />
                </div>

                {/* Quote text */}
                <blockquote className="text-white/70 leading-relaxed mb-8 text-sm">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#ff5a3c]/10 flex items-center justify-center text-[#ff5a3c] text-xs font-medium">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="font-medium text-white text-sm">{testimonial.author}</p>
                    <p className="text-xs text-white/40">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
