import React from 'react';
import { motion } from 'framer-motion';
import { socialLinks } from '../data/mockData';

const footerLinks = [
  {
    title: 'Produit',
    links: ['Fonctionnalites', 'Securite', 'Tarifs', 'Mises a jour'],
  },
  {
    title: 'Entreprise',
    links: ['A propos', 'Carriere', 'Presse', 'Contact'],
  },
  {
    title: 'Legal',
    links: ['Mentions legales', 'Confidentialite', 'CGU', 'Cookies'],
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#050510] border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#007BFF]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#7B1FA2]/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] flex items-center justify-center">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <span className="text-white font-bold text-2xl">Pulse</span>
            </motion.div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-6">
              Le reseau social nouvelle generation. Connectez, partagez et vivez des experiences authentiques avec votre communaute.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{
                    scale: 1.15,
                    backgroundColor: 'rgba(0,123,255,0.2)',
                    boxShadow: '0 0 20px rgba(0,201,255,0.3)',
                  }}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors text-xs font-semibold"
                >
                  {social.label.charAt(0)}
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((section, si) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: si * 0.1 }}
            >
              <h4 className="text-white font-semibold mb-4 text-sm">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 4, color: 'rgba(255,255,255,1)' }}
                      className="text-white/40 text-sm hover:text-white/80 transition-colors inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-white/30 text-xs sm:text-sm">
            2026 Pulse. Tous droits reserves.
          </p>
          <div className="flex items-center gap-2">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-2 h-2 rounded-full bg-[#92FE9D]"
            />
            <span className="text-white/40 text-xs sm:text-sm">
              Tous les systemes operationnels
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
