import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Lightbulb, Code, Settings, TrendingUp } from 'lucide-react';

const processSteps = [
  {
    number: '01',
    icon: Lightbulb,
    title: 'Ideation',
    description: 'Refine your concept, validate assumptions, and build a foundation for success.',
    color: '#00d4aa',
  },
  {
    number: '02',
    icon: Code,
    title: 'Development',
    description: 'Turn ideas into reality with product strategy and team building.',
    color: '#ff6b4a',
  },
  {
    number: '03',
    icon: Settings,
    title: 'Management',
    description: 'Build systems, processes, and culture that support sustainable growth.',
    color: '#8b5cf6',
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Fundraising',
    description: 'Navigate the funding landscape from pitch prep to investor introductions.',
    color: '#00d4aa',
  },
];

export default function Process() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="work"
      ref={sectionRef}
      className="section-padding bg-[#0f0f12] relative overflow-hidden"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: 'url(/images/process-visual.jpg)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f12] via-[#0f0f12]/80 to-[#0f0f12]" />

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
              Process
            </span>
            <span className="w-8 h-[2px] bg-[#00d4aa]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight"
          >
            From idea
            <br />
            <span className="text-white/30">to impact</span>
          </motion.h2>
        </div>

        {/* Process Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative"
            >
              <div className="relative h-full p-8 rounded-2xl border border-white/5 bg-white/[0.03] backdrop-blur-sm transition-all duration-500 hover:border-white/10 hover:bg-white/[0.06]">
                {/* Number */}
                <div 
                  className="text-5xl font-bold absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity"
                  style={{ color: step.color }}
                >
                  {step.number}
                </div>

                {/* Icon */}
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundColor: `${step.color}15`, color: step.color }}
                >
                  <step.icon size={22} strokeWidth={1.5} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-white/50 leading-relaxed text-sm group-hover:text-white/60 transition-colors">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
