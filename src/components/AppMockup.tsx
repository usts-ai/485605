import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { feedPosts } from '../data/mockData';

const AppMockup: React.FC = () => {
  const [activePost, setActivePost] = useState(0);

  return (
    <section id="application" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-[#0a0a2e] to-[#050510]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#007BFF]/10 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#7B1FA2] text-sm font-semibold tracking-widest uppercase mb-4 block">
              Application mobile
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              Votre reseau social
              <br />
              <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
                dans votre poche
              </span>
            </h2>
            <p className="text-white/50 text-base sm:text-lg mb-8 leading-relaxed">
              Une interface intuitive concue pour le mobile. Publiez, likez, commentez et partagez en quelques gestes. Notifications en temps reel et experience fluide garantie.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {['iOS', 'Android'].map((platform) => (
                <motion.div
                  key={platform}
                  whileHover={{ scale: 1.05, borderColor: 'rgba(0,201,255,0.5)' }}
                  className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#007BFF] to-[#40E0D0] flex items-center justify-center text-white text-xs font-bold">
                    {platform.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white/40 text-xs">Disponible sur</p>
                    <p className="text-white font-semibold text-sm">{platform}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-4">
              {feedPosts.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActivePost(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    activePost === i
                      ? 'bg-[#40E0D0] w-8'
                      : 'bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Publication ${i + 1}`}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="relative w-[280px] sm:w-[320px]"
              >
                <div className="absolute -inset-4 bg-gradient-to-r from-[#007BFF]/30 via-[#7B1FA2]/30 to-[#40E0D0]/30 rounded-[3rem] blur-2xl" />

                <div className="relative bg-[#1a1a2e] rounded-[2.5rem] p-3 shadow-2xl border border-white/10">
                  <div className="bg-[#0a0a1a] rounded-[2rem] overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-3">
                      <span className="text-white/60 text-xs">9:41</span>
                      <div className="w-24 h-6 bg-black rounded-full" />
                      <div className="flex gap-1">
                        <div className="w-4 h-2 bg-white/60 rounded-sm" />
                      </div>
                    </div>

                    <div className="px-4 py-3 flex items-center justify-between border-b border-white/5">
                      <span className="text-white font-bold text-lg">Pulse</span>
                      <div className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-white/10" />
                        <div className="w-6 h-6 rounded-full bg-white/10 relative">
                          <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-[#FF5252] rounded-full" />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 px-4 py-4 overflow-x-auto">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <div key={n} className="flex-shrink-0 flex flex-col items-center gap-1">
                          <div className={`w-14 h-14 rounded-full p-0.5 ${n === 1 ? 'bg-gradient-to-br from-[#007BFF] to-[#7B1FA2]' : 'bg-white/10'}`}>
                            <img
                              src={`https://images.unsplash.com/photo-${n === 1 ? '1494790108377-be9c29b29330' : n === 2 ? '1507003211169-0a1dd7228f2d' : n === 3 ? '1438761681033-6461ffad8d80' : n === 4 ? '1472099645785-5658abf4ff4e' : '1534528741775-53994a69daeb'}?w=80&h=80&fit=crop`}
                              alt=""
                              className="w-full h-full rounded-full object-cover"
                            />
                          </div>
                          <span className="text-white/40 text-[10px]">Story</span>
                        </div>
                      ))}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePost}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ duration: 0.3 }}
                        className="px-4 pb-4"
                      >
                        <div className="bg-white/[0.03] rounded-2xl border border-white/5 overflow-hidden">
                          <div className="flex items-center gap-3 p-3">
                            <img
                              src={feedPosts[activePost].avatar}
                              alt=""
                              className="w-9 h-9 rounded-full object-cover"
                            />
                            <div>
                              <p className="text-white text-sm font-semibold">{feedPosts[activePost].author}</p>
                              <p className="text-white/40 text-xs">{feedPosts[activePost].time}</p>
                            </div>
                          </div>
                          <img
                            src={feedPosts[activePost].image}
                            alt=""
                            className="w-full h-40 object-cover"
                          />
                          <div className="p-3">
                            <p className="text-white/70 text-xs leading-relaxed mb-3">
                              {feedPosts[activePost].content}
                            </p>
                            <div className="flex items-center gap-4">
                              <span className="text-[#FF5252] text-xs font-medium">{feedPosts[activePost].likes} likes</span>
                              <span className="text-white/40 text-xs">{feedPosts[activePost].comments} commentaires</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    <div className="flex items-center justify-around py-3 border-t border-white/5">
                      {['Accueil', 'Recherche', 'Publier', 'Notifs', 'Profil'].map((tab, i) => (
                        <div key={tab} className="flex flex-col items-center gap-0.5">
                          <div className={`w-5 h-5 rounded ${i === 0 ? 'bg-[#40E0D0]' : 'bg-white/15'}`} />
                          <span className={`text-[8px] ${i === 0 ? 'text-[#40E0D0]' : 'text-white/30'}`}>{tab}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppMockup;
