import React from 'react';
import { motion } from 'framer-motion';
import { feedPosts } from '../data/mockData';

const FeedPreview: React.FC = () => {
  return (
    <section id="communaute" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#050510]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7B1FA2]/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#007BFF] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Communaute
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6">
            Le fil d actualite en action
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto">
            Decouvrez comment les utilisateurs partagent leurs moments et interagissent au sein de la communaute Pulse.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {feedPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="group bg-white/[0.03] border border-white/[0.06] rounded-3xl overflow-hidden hover:border-white/15 transition-colors"
            >
              <div className="relative overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  src={post.image}
                  alt=""
                  className="w-full h-48 sm:h-56 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050510]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-3 mb-4">
                  <img src={post.avatar} alt="" className="w-10 h-10 rounded-full object-cover ring-2 ring-[#007BFF]/30" />
                  <div>
                    <p className="text-white font-semibold text-sm">{post.author}</p>
                    <p className="text-white/40 text-xs">{post.time}</p>
                  </div>
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-5">{post.content}</p>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-4">
                    <motion.span
                      whileHover={{ scale: 1.1 }}
                      className="flex items-center gap-1.5 text-[#FF5252] text-sm cursor-pointer"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001z" />
                      </svg>
                      {post.likes.toLocaleString('fr-FR')}
                    </motion.span>
                    <motion.span
                      whileHover={{ scale: 1.1 }}
                      className="flex items-center gap-1.5 text-white/40 text-sm cursor-pointer hover:text-white/70 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.488.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087a9.04 9.04 0 003.11.087z" />
                      </svg>
                      {post.comments}
                    </motion.span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 15 }}
                    className="text-white/40 hover:text-[#40E0D0] transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
                    </svg>
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeedPreview;
