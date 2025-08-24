import React from 'react';
import TeamCard from '../components/TeamCard';
import { Users, Building, Heart, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

function About() {
  const teamMembers = [
    { id: 1, name: 'Alex Wijaya', role: 'Chief Executive Officer', imageSrc: 'https://via.placeholder.com/150/FFD700/4A004A?text=AW' },
    { id: 2, name: 'Maya Sari', role: 'Lead Developer', imageSrc: 'https://via.placeholder.com/150/008080/F5F5F5?text=MS' },
    { id: 3, name: 'Rizky Pratama', role: 'Creative Director', imageSrc: 'https://via.placeholder.com/150/4A004A/FFD700?text=RP' },
  ];

  const valueItems = [
    { icon: Users, title: 'Kolaborasi', description: 'Kami percaya pada kekuatan kerja sama tim dan kemitraan yang erat dengan klien.' },
    { icon: Building, title: 'Inovasi', description: 'Selalu mencari cara baru dan lebih baik untuk memecahkan masalah dan menciptakan nilai.' },
    { icon: Heart, title: 'Integritas', description: 'Berkomitmen pada transparansi, kejujuran, dan etika dalam setiap aspek pekerjaan kami.' },
    { icon: Globe, title: 'Dampak Global', description: 'Menciptakan solusi yang tidak hanya bermanfaat lokal, tetapi juga memiliki potensi dampak global.' },
  ];

  return (
    <div className="bg-dark py-16">
      <div className="container">
        <h1 className="section-heading">Tentang JUALAN LABA LABA</h1>

        {/* Company Story */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="bg-dark/70 p-8 rounded-lg shadow-xl border border-primary/30"
          >
            <h2 className="text-3xl font-bold text-light mb-6">Kisah Kami</h2>
            <p className="text-text leading-relaxed mb-4">
              Didirikan dengan visi untuk merajut solusi digital yang kompleks menjadi pengalaman yang sederhana dan efektif, JUALAN LABA LABA telah tumbuh menjadi mitra terpercaya bagi bisnis yang ingin berkembang di era digital. Kami memulai perjalanan kami dengan keyakinan bahwa setiap ide, sekecil apapun, memiliki potensi untuk menjadi besar dengan strategi dan eksekusi yang tepat.
            </p>
            <p className="text-text leading-relaxed">
              Nama "Laba Laba" mencerminkan filosofi kami: membangun jaringan yang kuat, detail yang presisi, dan hasil yang menguntungkan. Seperti laba-laba yang merajut jaringnya dengan cermat, kami merancang setiap proyek dengan perhatian penuh pada detail, memastikan setiap elemen bekerja harmonis untuk mencapai tujuan Anda.
            </p>
          </motion.div>
        </section>

        {/* Mission & Vision */}
        <section className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="bg-dark/70 p-8 rounded-lg shadow-xl border border-primary/30"
          >
            <h2 className="text-3xl font-bold text-light mb-6">Misi Kami</h2>
            <p className="text-text leading-relaxed">
              Menyediakan solusi digital inovatif dan berkualitas tinggi yang memberdayakan bisnis untuk mencapai potensi penuh mereka, melalui teknologi mutakhir dan pendekatan yang berpusat pada klien.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="bg-dark/70 p-8 rounded-lg shadow-xl border border-primary/30"
          >
            <h2 className="text-3xl font-bold text-light mb-6">Visi Kami</h2>
            <p className="text-text leading-relaxed">
              Menjadi pemimpin dalam inovasi digital, dikenal karena keunggulan, integritas, dan kemampuan kami untuk mengubah tantangan menjadi peluang bagi klien di seluruh dunia.
            </p>
          </motion.div>
        </section>

        {/* Our Values */}
        <section className="mb-16">
          <h2 className="section-heading">Nilai-Nilai Kami</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {valueItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                className="bg-dark/70 p-6 rounded-lg shadow-xl border border-primary/30 text-center"
              >
                <item.icon size={48} className="text-secondary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-light mb-2">{item.title}</h3>
                <p className="text-text text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Our Team */}
        <section>
          <h2 className="section-heading">Tim Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map(member => (
              <TeamCard
                key={member.id}
                imageSrc={member.imageSrc}
                name={member.name}
                role={member.role}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;