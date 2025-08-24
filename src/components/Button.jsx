import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {() => void} [props.onClick] - Optional click handler.
 * @param {'primary' | 'secondary' | 'outline'} [props.variant='primary'] - Button style variant.
 * @param {string} [props.className=''] - Additional Tailwind CSS classes.
 * @param {boolean} [props.disabled=false] - Whether the button is disabled.
 * @param {'button' | 'submit' | 'reset'} [props.type='button'] - The type of the button.
 */
function Button({ children, onClick, variant = 'primary', className = '', disabled = false, type = 'button' }) {
  let baseClasses = 'px-6 py-3 rounded-full font-semibold text-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';
  let variantClasses = '';

  switch (variant) {
    case 'primary':
      variantClasses = 'bg-primary text-light hover:bg-primary/80 focus:ring-primary';
      break;
    case 'secondary':
      variantClasses = 'bg-secondary text-dark hover:bg-secondary/80 focus:ring-secondary';
      break;
    case 'outline':
      variantClasses = 'border-2 border-secondary text-secondary hover:bg-secondary hover:text-dark focus:ring-secondary';
      break;
    default:
      variantClasses = 'bg-primary text-light hover:bg-primary/80 focus:ring-primary';
  }

  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${disabledClasses} ${className}`}
      disabled={disabled}
      type={type}
    >
      {children}
    </motion.button>
  );
}

export default Button;