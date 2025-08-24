import React from 'react';
import ContactForm from '../components/ContactForm';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

function Contact() {
  return (
    <div className="bg-dark py-16">
      <div className="container">
        <h1 className="section-heading">Hubungi Kami</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="bg-dark/70 p-8 rounded-lg shadow-xl border border-primary/30 space-y-6"
          >
            <h2 className="text-3xl font-bold text-light mb-6">Informasi Kontak</h2>
            <div className="flex items-center space-x-4">
              <Mail size={28} className="text-secondary flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-light">Email</h3>
                <p className="text-text">info@jualanlabalaba.com</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Phone size={28} className="text-secondary flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-light">Telepon</h3>
                <p className="text-text">+62 812 3456 789</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <MapPin size={28} className="text-secondary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold text-light">Alamat</h3>
                <p className="text-text">
                  Jl. Inovasi No. 123, <br />
                  Kota Kreatif, 12345 <br />
                  Indonesia
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Clock size={28} className="text-secondary flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-light">Jam Operasional</h3>
                <p className="text-text">Senin - Jumat: 09:00 - 17:00 WIB</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-6 border-t border-primary/30 mt-6">
              <h3 className="text-xl font-semibold text-light mb-4">Ikuti Kami</h3>
              <div className="flex space-x-6">
                <a href="#" className="text-text hover:text-secondary transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.5" y1="6.5" y2="6.5"/></svg>
                </a>
                <a href="#" className="text-text hover:text-secondary transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="#" className="text-text hover:text-secondary transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-twitter"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="bg-dark/70 p-8 rounded-lg shadow-xl border border-primary/30"
          >
            <h2 className="text-3xl font-bold text-light mb-6">Kirim Pesan kepada Kami</h2>
            <ContactForm />
          </motion.div>
        </div>

        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mt-16 bg-dark/70 p-6 rounded-lg shadow-xl border border-primary/30"
        >
          <h2 className="text-3xl font-bold text-light mb-6 text-center">Lokasi Kami</h2>
          <div className="aspect-w-16 aspect-h-9 w-full h-96 rounded-md overflow-hidden border border-secondary">
            {/* Placeholder for Google Maps iframe or image */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.576887504443!2d106.8231988147689!3d-6.17511009552917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2c2d2d2d1%3A0x123456789abcdef0!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Our Location"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Contact;