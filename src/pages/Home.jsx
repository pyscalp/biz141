import React from 'react';
import HeroSection from '../components/HeroSection';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function Home() {
  return (
    <div className="bg-dark">
      <HeroSection
        headline="JUALAN LABA LABA: Solusi Digital Inovatif Anda"
        valueProposition="Kami merajut ide-ide brilian menjadi kenyataan digital yang kokoh dan menguntungkan. Tingkatkan kehadiran online Anda bersama kami."
        ctaText="Mulai Proyek Anda"
        ctaLink="/contact"
      />

      {/* Services Preview Section */}
      <section className="py-16 bg-dark">
        <div className="container">
          <h2 className="section-heading">Layanan Unggulan Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard
              iconName="Globe"
              title="Pengembangan Web"
              description="Membangun website responsif dan performa tinggi yang menarik perhatian dan mengkonversi pengunjung menjadi pelanggan."
            />
            <ServiceCard
              iconName="Smartphone"
              title="Aplikasi Mobile"
              description="Menciptakan aplikasi mobile intuitif untuk iOS dan Android yang memperluas jangkauan bisnis Anda."
            />
            <ServiceCard
              iconName="Zap"
              title="Strategi Digital"
              description="Merancang strategi pemasaran digital yang efektif untuk meningkatkan visibilitas dan pertumbuhan bisnis Anda."
            />
          </div>
          <div className="text-center mt-12">
            <Link to="/services">
              <Button variant="outline">Lihat Semua Layanan</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-primary/20">
        <div className="container">
          <h2 className="section-heading">Apa Kata Klien Kami?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <TestimonialCard
              quote="JUALAN LABA LABA memberikan hasil yang luar biasa! Website kami terlihat profesional dan berfungsi dengan sempurna. Sangat direkomendasikan!"
              author="Budi Santoso"
              role="CEO, PT. Maju Jaya"
            />
            <TestimonialCard
              quote="Kerja sama dengan tim JUALAN LABA LABA sangat menyenangkan. Mereka responsif, kreatif, dan selalu memberikan solusi terbaik."
              author="Siti Aminah"
              role="Founder, Kreatif Digital"
            />
          </div>
          <div className="text-center mt-12">
            <Link to="/contact">
              <Button variant="secondary">Hubungi Kami Sekarang</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-dark text-center">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-4xl font-bold text-light mb-6"
          >
            Siap Merajut Kesuksesan Bersama?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="text-xl text-text max-w-2xl mx-auto mb-8"
          >
            Jangan biarkan ide-ide brilian Anda hanya menjadi angan-angan. Mari wujudkan potensi digital Anda.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          >
            <Link to="/contact">
              <Button variant="primary">Diskusikan Proyek Anda</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;