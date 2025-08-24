import React from 'react';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

function Services() {
  const detailedServices = [
    {
      iconName: "Globe",
      title: "Pengembangan Website Kustom",
      description: "Membangun website yang unik, responsif, dan dioptimalkan untuk performa, sesuai dengan kebutuhan spesifik bisnis Anda. Dari landing page hingga platform e-commerce kompleks.",
      features: [
        "Desain UI/UX yang intuitif",
        "Pengembangan Frontend & Backend",
        "Integrasi API pihak ketiga",
        "Optimasi SEO dasar",
        "Keamanan tingkat lanjut",
      ]
    },
    {
      iconName: "Smartphone",
      title: "Pengembangan Aplikasi Mobile",
      description: "Menciptakan aplikasi mobile native atau hybrid untuk iOS dan Android yang memberikan pengalaman pengguna yang mulus dan fungsionalitas yang kaya.",
      features: [
        "Aplikasi iOS & Android",
        "Desain Mobile-first",
        "Integrasi Push Notification",
        "Pengujian lintas perangkat",
        "Pemeliharaan & Pembaruan",
      ]
    },
    {
      iconName: "Zap",
      title: "Strategi Pemasaran Digital",
      description: "Merancang dan melaksanakan strategi pemasaran digital yang komprehensif untuk meningkatkan visibilitas merek, menarik pelanggan, dan mendorong pertumbuhan bisnis.",
      features: [
        "Optimasi Mesin Pencari (SEO)",
        "Pemasaran Media Sosial",
        "Iklan Berbayar (PPC)",
        "Pemasaran Konten",
        "Analisis & Pelaporan",
      ]
    },
    {
      iconName: "HardDrive",
      title: "Cloud & Infrastruktur",
      description: "Membantu Anda merancang, mengimplementasikan, dan mengelola solusi cloud yang skalabel dan aman untuk mendukung operasi digital Anda.",
      features: [
        "Migrasi Cloud",
        "Manajemen Server",
        "Keamanan Jaringan",
        "Pencadangan Data",
        "Pemulihan Bencana",
      ]
    },
  ];

  const pricingTiers = [
    {
      name: "Basic",
      price: "Rp 5 Juta",
      features: [
        "Website Landing Page",
        "Desain Responsif",
        "Form Kontak Dasar",
        "1 Bulan Dukungan",
      ],
      cta: "Pilih Basic",
      variant: "outline"
    },
    {
      name: "Standard",
      price: "Rp 15 Juta",
      features: [
        "Website Multi-halaman",
        "Desain Kustom",
        "Integrasi Media Sosial",
        "Optimasi SEO Dasar",
        "3 Bulan Dukungan",
      ],
      cta: "Pilih Standard",
      variant: "secondary"
    },
    {
      name: "Premium",
      price: "Rp 30 Juta+",
      features: [
        "Website E-commerce/Aplikasi Kustom",
        "Desain UI/UX Lanjutan",
        "Integrasi API Penuh",
        "Strategi Pemasaran Digital",
        "6 Bulan Dukungan Prioritas",
      ],
      cta: "Pilih Premium",
      variant: "primary"
    },
  ];

  return (
    <div className="bg-dark py-16">
      <div className="container">
        <h1 className="section-heading">Layanan Kami</h1>

        {/* Detailed Services */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {detailedServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                className="bg-dark/70 p-8 rounded-lg shadow-xl border border-primary/30"
              >
                <ServiceCard
                  iconName={service.iconName}
                  title={service.title}
                  description={service.description}
                />
                <div className="mt-6 space-y-2">
                  <h4 className="text-xl font-semibold text-light mb-3">Fitur Utama:</h4>
                  {service.features.map((feature, fIndex) => (
                    <p key={fIndex} className="flex items-center text-text">
                      <Check size={20} className="text-secondary mr-2 flex-shrink-0" />
                      {feature}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section className="mb-16">
          <h2 className="section-heading">Paket Harga Fleksibel</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                className="bg-dark/70 p-8 rounded-lg shadow-xl border border-primary/30 text-center flex flex-col"
              >
                <h3 className="text-3xl font-bold text-light mb-4">{tier.name}</h3>
                <p className="text-5xl font-extrabold text-secondary mb-6">{tier.price}</p>
                <ul className="text-text space-y-3 flex-grow mb-8">
                  {tier.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center justify-center">
                      <Check size={20} className="text-accent mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant={tier.variant} className="w-full mt-auto">
                  {tier.cta}
                </Button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Custom Solution CTA */}
        <section className="text-center bg-primary/20 p-12 rounded-lg shadow-xl border border-primary/30">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-3xl font-bold text-light mb-4"
          >
            Tidak Menemukan yang Anda Cari?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="text-lg text-text mb-8 max-w-2xl mx-auto"
          >
            Kami menawarkan solusi kustom yang dirancang khusus untuk memenuhi kebutuhan unik bisnis Anda. Mari diskusikan proyek impian Anda.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          >
            <Button variant="secondary" onClick={() => window.location.href = '/contact'}>
              Dapatkan Penawaran Kustom
            </Button>
          </motion.div>
        </section>
      </div>
    </div>
  );
}

export default Services;