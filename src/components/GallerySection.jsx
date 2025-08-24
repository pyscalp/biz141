import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {string} [props.title='Our Creative Gallery'] - Title for the gallery section.
 * @param {boolean} [props.showTitle=true] - Whether to display the title.
 */
function GallerySection({ title = 'Our Creative Gallery', showTitle = true }) {
  const images = [
    '/images/gallery-1.svg',
    '/images/gallery-2.svg',
    '/images/gallery-3.svg',
    '/images/gallery-4.svg',
    '/images/gallery-5.svg',
    '/images/gallery-6.svg',
    '/images/gallery-1.svg', // More images for a richer gallery
    '/images/gallery-2.svg',
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section className="py-16 bg-dark">
      <div className="container">
        {showTitle && <h2 className="section-heading">{title}</h2>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {images.map((src, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="relative group overflow-hidden rounded-lg shadow-xl border border-primary/30"
            >
              <img
                src={src}
                alt={`Gallery Image ${index + 1}`}
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy" // Native lazy loading
              />
              <div className="absolute inset-0 bg-primary/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-light text-xl font-semibold">View Project</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GallerySection;