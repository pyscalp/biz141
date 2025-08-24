import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinkClass = ({ isActive }) =>
    `nav-link-base ${isActive ? 'nav-link-active' : ''}`;

  const mobileNavLinkClass = ({ isActive }) =>
    `block px-4 py-2 text-xl font-medium ${isActive ? 'text-secondary bg-primary/50' : 'text-light hover:bg-primary/30'} transition-colors duration-300`;

  const menuVariants = {
    hidden: { opacity: 0, x: '100%' },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' } },
    exit: { opacity: 0, x: '100%', transition: { duration: 0.3, ease: 'easeIn' } },
  };

  return (
    <nav className="bg-dark/90 backdrop-blur-sm sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex-shrink-0 text-secondary text-3xl font-bold">
            JUALAN LABA LABA
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={navLinkClass}>Home</NavLink>
              <NavLink to="/about" className={navLinkClass}>About</NavLink>
              <NavLink to="/services" className={navLinkClass}>Services</NavLink>
              <NavLink to="/gallery" className={navLinkClass}>Gallery</NavLink>
              <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={toggleMenu}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-text hover:text-secondary hover:bg-primary/50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-secondary"
              aria-controls="mobile-menu"
              aria-expanded={isOpen ? 'true' : 'false'}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden bg-dark/95 absolute w-full pb-3 border-t border-primary/50"
          >
            <div className="px-2 pt-2 space-y-1 sm:px-3">
              <NavLink to="/" className={mobileNavLinkClass} onClick={toggleMenu}>Home</NavLink>
              <NavLink to="/about" className={mobileNavLinkClass} onClick={toggleMenu}>About</NavLink>
              <NavLink to="/services" className={mobileNavLinkClass} onClick={toggleMenu}>Services</NavLink>
              <NavLink to="/gallery" className={mobileNavLinkClass} onClick={toggleMenu}>Gallery</NavLink>
              <NavLink to="/contact" className={mobileNavLinkClass} onClick={toggleMenu}>Contact</NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;