import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiZoomIn, FiX } from 'react-icons/fi';

const galleryItems = [
  { id: 1, src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80', alt: 'Brew & Bloom cafe interior', category: 'Interior', span: 'col-span-2 row-span-2' },
  { id: 2, src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80', alt: 'Artisan coffee being brewed', category: 'Coffee', span: '' },
  { id: 3, src: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80', alt: 'Cappuccino art', category: 'Coffee', span: '' },
  { id: 4, src: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80', alt: 'Fresh baked croissants', category: 'Food', span: '' },
  { id: 5, src: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600&q=80', alt: 'Belgian waffle dessert', category: 'Food', span: '' },
  { id: 6, src: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=600&q=80', alt: 'Cozy cafe ambience', category: 'Ambience', span: 'col-span-2' },
  { id: 7, src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=600&q=80', alt: 'Customers enjoying cafe', category: 'Customers', span: '' },
  { id: 8, src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80', alt: 'Premium coffee experience', category: 'Coffee', span: '' },
  { id: 9, src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80', alt: 'Morning coffee warmth', category: 'Ambience', span: '' },
];

export default function Gallery() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="gallery" className="py-24 px-4 md:px-8 lg:px-16 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-tag mb-3">Visual Stories</p>
          <h2 className="section-title heading-underline">Our Gallery</h2>
          <p className="text-brown/60 mt-8 max-w-lg mx-auto">
            Step inside Brew &amp; Bloom — where every corner is worth a photograph.
          </p>
        </motion.div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[220px] gap-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.07, duration: 0.6 }}
              className={`gallery-item relative cursor-pointer group ${item.span}`}
              onClick={() => setLightbox(item)}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/50 transition-all duration-400 flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <FiZoomIn className="text-cream text-4xl" />
                </motion.div>
              </div>
              {/* Category tag */}
              <span className="absolute top-3 left-3 text-xs bg-espresso/70 backdrop-blur-sm text-cream px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {item.category}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 bg-espresso/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden shadow-warm-lg"
            >
              <img src={lightbox.src} alt={lightbox.alt} className="w-full max-h-[80vh] object-contain bg-espresso" />
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 bg-espresso/80 text-cream rounded-full p-2 hover:bg-gold hover:text-espresso transition-colors"
                aria-label="Close lightbox"
              >
                <FiX className="text-xl" />
              </button>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-espresso to-transparent p-4">
                <p className="text-cream font-medium">{lightbox.alt}</p>
                <p className="text-gold text-sm">{lightbox.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
