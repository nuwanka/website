import { motion } from 'framer-motion';
import { Linkedin, Twitter, ArrowUp } from 'lucide-react';

const quickLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0f0f12] border-t border-white/5">
      <div className="container-custom py-20">
        <div className="grid md:grid-cols-12 gap-12 items-start">
          {/* Logo & Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4"
          >
            <a href="#home" className="text-3xl font-semibold text-white mb-4 block tracking-tight">
              Nuwanka
            </a>
            <p className="text-white/40 leading-relaxed text-sm">
              Building ecosystems that matter.
              <br />
              Advisor &middot; Co-Founder &middot; Writer
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-3 md:col-start-6"
          >
            <p className="text-xs text-white/30 uppercase tracking-wider mb-4">
              Navigation
            </p>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors link-underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social & Back to Top */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-3 md:col-start-10"
          >
            <p className="text-xs text-white/30 uppercase tracking-wider mb-4">
              Connect
            </p>
            <div className="flex gap-3 mb-8">
              <a
                href="https://linkedin.com/in/nuwanka"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center text-white/50 hover:text-[#00d4aa] hover:border-[#00d4aa]/30 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} strokeWidth={1.5} />
              </a>
              <a
                href="https://twitter.com/nuwanka"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center text-white/50 hover:text-[#00d4aa] hover:border-[#00d4aa]/30 transition-all"
                aria-label="Twitter"
              >
                <Twitter size={16} strokeWidth={1.5} />
              </a>
            </div>

            {/* Back to top */}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-white/40 hover:text-[#00d4aa] transition-colors group text-sm"
            >
              <span>Back to top</span>
              <div className="w-8 h-8 rounded-xl border border-white/10 flex items-center justify-center group-hover:border-[#00d4aa]/30 transition-colors">
                <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
              </div>
            </button>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Nuwanka. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Designed with intention.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
