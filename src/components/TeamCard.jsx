import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {string} props.imageSrc - Source URL for the team member's image.
 * @param {string} props.name - Name of the team member.
 * @param {string} props.role - Role/position of the team member.
 */
function TeamCard({ imageSrc, name, role }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="bg-dark/70 p-6 rounded-lg shadow-xl border border-primary/30 text-center"
    >
      <img
        src={imageSrc}
        alt={name}
        className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-secondary"
        loading="lazy"
      />
      <h3 className="text-xl font-semibold text-light mb-1">{name}</h3>
      <p className="text-primary text-sm">{role}</p>
    </motion.div>
  );
}

export default TeamCard;