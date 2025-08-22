// src/pages/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Users, Globe, Heart, Zap } from 'lucide-react';

import PageLayout from '../components/PageLayout';
import Card from '../components/Card';

const teamMembers = [
  { name: 'John Doe', role: 'Founder & CEO', image: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
  { name: 'Jane Smith', role: 'Head of Content', image: 'https://i.pravatar.cc/150?u=a042581f4e29026705d' },
  { name: 'Mike Johnson', role: 'Community Manager', image: 'https://i.pravatar.cc/150?u=a042581f4e29026706d' },
];

const values = [
  { icon: Zap, title: 'Pertumbuhan', description: 'Kami percaya pada pembelajaran dan perbaikan diri yang berkelanjutan.' },
  { icon: Heart, title: 'Integritas', description: 'Kejujuran dan otentisitas adalah inti dari semua yang kami lakukan.' },
  { icon: Users, title: 'Komunitas', description: 'Membangun ruang yang aman dan suportif untuk semua pria.' },
];

export default function About() {
  return (
    <PageLayout title="Tentang Kami">
      <div className="bg-brand-darker">
        <div className="container mx-auto px-6 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-brand-light">Tentang <span className="text-brand-accent">tentang pria</span></h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-300">
              Kami lahir dari keyakinan bahwa setiap pria memiliki potensi luar biasa yang menunggu untuk dibuka.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="py-20 bg-brand-dark">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-brand-light mb-4">Kisah Kami</h2>
              <p className="text-gray-400 mb-4">
                "tentang pria" dimulai sebagai sebuah ide sederhana: menciptakan sebuah platform yang berbicara secara jujur dan memberdayakan tentang tantangan dan peluang yang dihadapi pria di dunia modern. Kami melihat adanya kekosongan sumber daya yang positif, praktis, dan holistik.
              </p>
              <p className="text-gray-400">
                Dari ide tersebut, kami membangun sebuah komunitas dan pusat konten yang didedikasikan untuk membantu pria menavigasi karir, hubungan, kesehatan mental, dan pertumbuhan pribadi dengan percaya diri dan sadar diri.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
              className="p-8 bg-brand-darker rounded-lg"
            >
              <div className="flex items-start gap-4 mb-6">
                <Globe className="text-brand-accent mt-1" size={28} />
                <div>
                  <h3 className="text-2xl font-semibold text-brand-light">Misi Kami</h3>
                  <p className="text-gray-400 mt-2">Memberdayakan pria untuk menjalani kehidupan yang lebih memuaskan, sadar, dan berdampak.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Users className="text-brand-accent mt-1" size={28} />
                <div>
                  <h3 className="text-2xl font-semibold text-brand-light">Visi Kami</h3>
                  <p className="text-gray-400 mt-2">Menjadi sumber daya utama dan komunitas global untuk pengembangan diri pria modern.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="py-20 bg-brand-darker">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-brand-light mb-12">Nilai-Nilai Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => (
              <Card key={value.title} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-brand-dark rounded-full">
                    <value.icon className="text-brand-accent" size={32} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-brand-light mb-2">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <div className="py-20 bg-brand-dark">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-brand-light mb-12">Tim Kami</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <img src={member.image} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-brand-accent/50" loading="lazy" />
                <h3 className="text-xl font-semibold text-brand-light">{member.name}</h3>
                <p className="text-brand-accent">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}