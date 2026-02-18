import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, MapPin, Linkedin, Twitter, Send, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormState({ name: '', email: '', company: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding bg-[#f8f7f4] relative"
    >
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column - Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="w-8 h-[2px] bg-[#00d4aa]" />
              <span className="text-sm tracking-[0.2em] text-[#1a1a1a]/40 uppercase">
                Contact
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-[#1a1a1a] leading-[1.1] tracking-tight mb-8">
              Let&apos;s build
              <br />
              <span className="text-[#1a1a1a]/40">something great</span>
            </h2>
            
            <p className="text-lg text-[#1a1a1a]/60 leading-relaxed mb-12 max-w-md">
              Whether you&apos;re a startup looking for guidance, a company seeking 
              strategic partnership, or just want to connect — I&apos;d love to hear from you.
            </p>

            {/* Contact Info */}
            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#00d4aa]/10 flex items-center justify-center text-[#00d4aa]">
                  <Mail size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs text-[#1a1a1a]/40 uppercase tracking-wider mb-1">Email</p>
                  <a 
                    href="mailto:hello@nuwanka.com" 
                    className="text-[#1a1a1a] hover:text-[#00d4aa] transition-colors"
                  >
                    hello@nuwanka.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#ff6b4a]/10 flex items-center justify-center text-[#ff6b4a]">
                  <MapPin size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs text-[#1a1a1a]/40 uppercase tracking-wider mb-1">Location</p>
                  <p className="text-[#1a1a1a]">Global (Remote)</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-xs text-[#1a1a1a]/40 uppercase tracking-wider mb-4">Connect</p>
              <div className="flex gap-3">
                <a
                  href="https://linkedin.com/in/nuwanka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl border border-[#1a1a1a]/10 flex items-center justify-center text-[#1a1a1a]/60 hover:text-[#00d4aa] hover:border-[#00d4aa]/30 transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} strokeWidth={1.5} />
                </a>
                <a
                  href="https://twitter.com/nuwanka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl border border-[#1a1a1a]/10 flex items-center justify-center text-[#1a1a1a]/60 hover:text-[#00d4aa] hover:border-[#00d4aa]/30 transition-all"
                  aria-label="Twitter"
                >
                  <Twitter size={18} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="p-8 md:p-10 rounded-2xl border border-[#1a1a1a]/10 bg-white shadow-xl shadow-black/5">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <div className="w-16 h-16 rounded-full bg-[#00d4aa]/10 flex items-center justify-center text-[#00d4aa] mx-auto mb-6">
                    <Send size={28} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-semibold text-[#1a1a1a] mb-2">Message Sent!</h3>
                  <p className="text-[#1a1a1a]/60">
                    Thank you for reaching out. I&apos;ll get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-xs text-[#1a1a1a]/50 uppercase tracking-wider mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-[#f8f7f4] border border-[#1a1a1a]/10 text-[#1a1a1a] placeholder:text-[#1a1a1a]/30 focus:border-[#00d4aa] transition-colors text-sm"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs text-[#1a1a1a]/50 uppercase tracking-wider mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-[#f8f7f4] border border-[#1a1a1a]/10 text-[#1a1a1a] placeholder:text-[#1a1a1a]/30 focus:border-[#00d4aa] transition-colors text-sm"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-xs text-[#1a1a1a]/50 uppercase tracking-wider mb-2">
                      Company <span className="text-[#1a1a1a]/30">(optional)</span>
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formState.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#f8f7f4] border border-[#1a1a1a]/10 text-[#1a1a1a] placeholder:text-[#1a1a1a]/30 focus:border-[#00d4aa] transition-colors text-sm"
                      placeholder="Your company"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs text-[#1a1a1a]/50 uppercase tracking-wider mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl bg-[#f8f7f4] border border-[#1a1a1a]/10 text-[#1a1a1a] placeholder:text-[#1a1a1a]/30 focus:border-[#00d4aa] transition-colors resize-none text-sm"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 bg-[#00d4aa] text-[#0f0f12] font-semibold rounded-xl transition-all hover:bg-[#00e6b8] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-[#0f0f12]/30 border-t-[#0f0f12] rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
