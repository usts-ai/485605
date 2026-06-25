import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '../data/mockData';

const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#050510]" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#40E0D0]/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#92FE9D] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Temoignages
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
            Ils adorent Pulse
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <div className="flex justify-center mb-8">
                <img
                  src={testimonials[active].avatar}
                  alt=""
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover ring-4 ring-[#007BFF]/30"
                />
              </div>
              <p className="text-white/70 text-lg sm:text-xl md:text-2xl leading-relaxed mb-8 italic">
                &ldquo;{testimonials[active].quote}&rdquo;
              </p>
              <p className="text-white font-semibold text-lg">{testimonials[active].name}</p>
              <p className="text-white/40 text-sm">{testimonials[active].role}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  active === i ? 'w-10 bg-[#40E0D0]' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Temoignage ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 sm:mt-28 text-center"
        >
          <div className="relative inline-block">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#007BFF]/30 via-[#7B1FA2]/30 to-[#40E0D0]/30 rounded-3xl blur-2xl" />
            <div className="relative bg-gradient-to-r from-[#007BFF]/10 to-[#7B1FA2]/10 border border-white/10 rounded-3xl p-8 sm:p-12 backdrop-blur-sm">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4">
                Pret a rejoindre Pulse ?
              </h3>
              <p className="text-white/50 text-sm sm:text-base mb-8 max-w-md mx-auto">
                Telechargez l application gratuitement et commencez a connecter avec des millions d utilisateurs dans le monde entier.
              </p>
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 0 50px rgba(0,201,255,0.4)',
                }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 text-base font-semibold text-white rounded-2xl bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] shadow-xl"
              >
                Commencer maintenant
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
