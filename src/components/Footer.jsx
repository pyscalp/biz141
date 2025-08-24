import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Globe } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-primary text-light py-12">
      <div className="container grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-secondary">JUALAN LABA LABA</h3>
          <p className="text-sm">
            Solusi inovatif untuk kebutuhan bisnis Anda. Kami membangun jembatan antara ide dan realitas.
          </p>
          <div className="flex space-x-4 mt-4">
            <a href="mailto:info@jualanlabalaba.com" className="text-light hover:text-secondary transition-colors duration-300">
              <Mail size={24} />
            </a>
            <a href="tel:+628123456789" className="text-light hover:text-secondary transition-colors duration-300">
              <Phone size={24} />
            </a>
            <a href="#" className="text-light hover:text-secondary transition-colors duration-300">
              <Globe size={24} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xl font-semibold mb-4 text-secondary">Navigasi Cepat</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="text-light hover:text-secondary transition-colors duration-300">Home</Link></li>
            <li><Link to="/about" className="text-light hover:text-secondary transition-colors duration-300">About Us</Link></li>
            <li><Link to="/services" className="text-light hover:text-secondary transition-colors duration-300">Services</Link></li>
            <li><Link to="/gallery" className="text-light hover:text-secondary transition-colors duration-300">Gallery</Link></li>
            <li><Link to="/contact" className="text-light hover:text-secondary transition-colors duration-300">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-semibold mb-4 text-secondary">Alamat Kami</h4>
          <p className="text-sm">
            Jl. Inovasi No. 123, <br />
            Kota Kreatif, 12345 <br />
            Indonesia
          </p>
          <p className="mt-4 text-sm">
            Email: info@jualanlabalaba.com <br />
            Telepon: +62 812 3456 789
          </p>
        </div>
      </div>
      <div className="container text-center text-sm mt-12 pt-8 border-t border-primary/50">
        &copy; {new Date().getFullYear()} JUALAN LABA LABA. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;