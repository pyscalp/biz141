import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

/**
 * @param {object} props
 * @param {string} props.quote - The testimonial quote.
 * @param {string} props.author - The author of the testimonial.
 * @param {string} [props.role=''] - Optional role/company of the author.
 */
function TestimonialCard({ quote, author, role = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="bg-dark/70 p-8 rounded-lg shadow-xl border border-primary/30 text-center flex flex-col items-center"
    >
      <div className="flex text-secondary mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={20} fill="currentColor" strokeWidth={0} />
        ))}
      </div>
      <p className="text-text italic text-lg mb-4">"{quote}"</p>
      <p className="font-semibold text-light">- {author}</p>
      {role && <p className="text-primary text-sm">{role}</p>}
    </motion.div>
  );
}

export default TestimonialCard;