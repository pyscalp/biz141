import React, { useState } from 'react';
import GallerySection from '../components/GallerySection';
import Button from '../components/Button';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    { src: '/images/gallery-1.svg', category: 'Web Design', title: 'Project A: E-commerce Revamp' },
    { src: '/images/gallery-2.svg', category: 'Mobile App', title: 'Project B: Fitness Tracker App' },
    { src: '/images/gallery-3.svg', category: 'Branding', title: 'Project C: Corporate Identity' },
    { src: '/images/gallery-4.svg', category: 'Web Design', title: 'Project D: Portfolio Site' },
    { src: '/images/gallery-5.svg', category: 'Mobile App', title: 'Project E: Food Delivery App' },
    { src: '/images/gallery-6.svg', category: 'Branding', title: 'Project F: Startup Logo' },
    { src: '/images/gallery-1.svg', category: 'Web Design', title: 'Project G: SaaS Dashboard' },
    { src: '/images/gallery-2.svg', category: 'Mobile App', title: 'Project H: Event Management App' },
  ];

  const categories = ['All', 'Web Design', 'Mobile App', 'Branding'];
  const [filter, setFilter] = useState('All');

  const filteredImages = filter === 'All' ? images : images.filter(img => img.category === filter);

  const openLightbox = (image) => {
    setSelectedImage(image);
    // Prevent scrolling when lightbox is open
    if (typeof window !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    // Re-enable scrolling
    if (typeof window !== 'undefined') {
      document.body.style.overflow = 'unset';
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const lightboxVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const lightboxContentVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { duration: 0.3, ease: 'easeOut' } },
    exit: { scale: 0.8, opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
  };

  return (
    <div className="bg-dark py-16">
      <div className="container">
        <h1 className="section-heading">Galeri Proyek Kami</h1>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <Button
              key={cat}
              onClick={() => setFilter(cat)}
              variant={filter === cat ? 'secondary' : 'outline'}
              className="px-6 py-2 text-base"
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="wait">
            {filteredImages.map((img, index) => (
              <motion.div
                key={img.src + index} // Use unique key for re-render on filter change
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                layout // For smooth re-positioning on filter
                className="relative group overflow-hidden rounded-lg shadow-xl border border-primary/30 cursor-pointer"
                onClick={() => openLightbox(img)}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-primary/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4">
                  <p className="text-light text-xl font-semibold text-center">{img.title}</p>
                  <p className="text-secondary text-sm mt-1">{img.category}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-dark/90 z-[100] flex items-center justify-center p-4"
            variants={lightboxVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeLightbox}
          >
            <motion.div
              className="relative bg-dark/95 p-6 rounded-lg shadow-2xl max-w-3xl w-full border border-secondary"
              variants={lightboxContentVariants}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
            >
              <button
                onClick={closeLightbox}
                className="absolute top-3 right-3 text-light hover:text-secondary transition-colors duration-300"
                aria-label="Close lightbox"
              >
                <X size={32} />
              </button>
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full h-auto max-h-[70vh] object-contain rounded-md mb-4"
              />
              <h3 className="text-2xl font-bold text-light mb-2">{selectedImage.title}</h3>
              <p className="text-secondary text-lg">{selectedImage.category}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Gallery;