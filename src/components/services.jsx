// src/pages/Services.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Check, User, Package, Cpu, Star } from 'lucide-react';

import PageLayout from '../components/PageLayout';
import Card from '../components/Card';
import Button from '../components/Button';

const services = [
  {
    icon: User,
    title: 'Personal Branding & Karir',
    description: 'Bangun merek pribadi Anda dan percepat kemajuan karir Anda dengan bimbingan ahli.',
    features: ['Analisis SWOT Diri', 'Strategi LinkedIn', 'Teknik Wawancara', 'Pengembangan Jaringan'],
  },
  {
    icon: Package,
    title: 'Gaya & Penampilan',
    description: 'Tingkatkan kepercayaan diri Anda dengan menemukan gaya yang otentik dan sesuai.',
    features: ['Konsultasi Lemari Pakaian', 'Panduan Belanja Pribadi', 'Etiket & Bahasa Tubuh', 'Perawatan Diri'],
  },
  {
    icon: Cpu,
    title: 'Kecerdasan Emosional & Hubungan',
    description: 'Kembangkan pemahaman mendalam tentang emosi untuk membangun hubungan yang lebih kuat.',
    features: ['Manajemen Emosi', 'Komunikasi Efektif', 'Resolusi Konflik', 'Membangun Kepercayaan'],
  },
];

const pricingTiers = [
  { name: 'Dasar', price: '499K', period: '/sesi', features: ['1 Sesi Konsultasi', 'Analisis Kebutuhan', 'Rencana Aksi Awal'], popular: false },
  { name: 'Pro', price: '1.2M', period: '/bulan', features: ['4 Sesi Konsultasi', 'Dukungan Email Prioritas', 'Akses Materi Eksklusif', 'Rencana Aksi Bulanan'], popular: true },
  { name: 'Premium', price: '3.5M', period: '/3 bln', features: ['12 Sesi Konsultasi', 'Dukungan Penuh (WA & Email)', 'Akses Seumur Hidup ke Materi', 'Jaringan Komunitas Premium'], popular: false },
];

export default function Services() {
  return (
    <PageLayout title="Layanan">
      <div className="bg-brand-darker">
        <div className="container mx-auto px-6 py-16 md:py-24 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-brand-light"
          >
            Layanan Kami
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 max-w-2xl mx-auto text-lg text-gray-300"
          >
            Program yang dirancang untuk membuka potensi penuh Anda di setiap aspek kehidupan.
          </motion.p>
        </div>
      </div>

      <div className="py-20 bg-brand-dark">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full flex flex-col">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-brand-darker rounded-lg">
                      <service.icon className="text-brand-accent" size={28} />
                    </div>
                    <h2 className="text-2xl font-bold text-brand-light">{service.title}</h2>
                  </div>
                  <p className="text-gray-400 mb-6 flex-grow">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-gray-300">
                        <Check className="text-brand-accent" size={16} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-20 bg-brand-darker">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-brand-light mb-12">Investasi untuk Diri Anda</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className={`h-full flex flex-col relative ${tier.popular ? 'border-2 border-brand-accent' : ''}`}>
                  {tier.popular && (
                    <div className="absolute top-0 right-0 -mt-4 -mr-4 bg-brand-accent text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      <Star size={14} /> Populer
                    </div>
                  )}
                  <h3 className="text-2xl font-semibold text-brand-light text-center mb-2">{tier.name}</h3>
                  <p className="text-center text-gray-400 mb-6">
                    <span className="text-4xl font-bold text-brand-accent">{tier.price}</span>
                    <span className="text-lg">{tier.period}</span>
                  </p>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="text-brand-accent mt-1 flex-shrink-0" size={16} />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant={tier.popular ? 'primary' : 'secondary'} className="w-full">
                    Pilih Paket
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}