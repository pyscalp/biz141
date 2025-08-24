import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

/**
 * @param {object} props
 * @param {string} props.headline - The main headline text.
 * @param {string} props.valueProposition - The clear value proposition.
 * @param {string} props.ctaText - Text for the Call to Action button.
 * @param {string} props.ctaLink - Link for the Call to Action button.
 */
function HeroSection({ headline, valueProposition, ctaText, ctaLink }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section className="relative h-screen flex items-center justify-center text-center text-light overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark to-primary opacity-90"></div>
      {/* Background Pattern/Image (Optional, for visual flair) */}
      <div className="absolute inset-0 bg-[url('/images/spiderweb-pattern.svg')] bg-cover bg-center opacity-10"></div>

      <div className="relative z-10 container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold leading-tight">
            {headline}
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl md:text-2xl max-w-3xl mx-auto">
            {valueProposition}
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link to={ctaLink}>
              <Button variant="secondary" className="mt-8">
                {ctaText}
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;