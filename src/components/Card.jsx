import React from 'react';

/**
 * @param {object} props
 * @param {React.ReactNode} props.children - The content of the card.
 * @param {string} [props.className=''] - Additional Tailwind CSS classes.
 */
function Card({ children, className = '' }) {
  return (
    <div className={`bg-dark/70 p-6 rounded-lg shadow-lg border border-primary/30 ${className}`}>
      {children}
    </div>
  );
}

export default Card;