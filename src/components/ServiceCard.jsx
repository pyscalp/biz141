import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react'; // Import all icons

/**
 * @param {object} props
 * @param {string} props.iconName - Name of the Lucide icon (e.g., 'ShoppingCart', 'Globe').
 * @param {string} props.title - Title of the service.
 * @param {string} props.description - Description of the service.
 */
function ServiceCard({ iconName, title, description }) {
  const IconComponent = LucideIcons[iconName];

  if (!IconComponent) {
    console.warn(`Icon "${iconName}" not found in LucideIcons.`);
    return null; // Or render a fallback icon
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="bg-dark/70 p-8 rounded-lg shadow-xl border border-primary/30 text-center hover:shadow-2xl transition-shadow duration-300"
    >
      <div className="text-secondary mb-4 flex justify-center">
        <IconComponent size={48} strokeWidth={1.5} />
      </div>
      <h3 className="text-2xl font-semibold text-light mb-3">{title}</h3>
      <p className="text-text leading-relaxed">{description}</p>
    </motion.div>
  );
}

export default ServiceCard;