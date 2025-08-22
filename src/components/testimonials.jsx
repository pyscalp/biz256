// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Check, Package, User, Cpu } from 'lucide-react';

import PageLayout from '../components/PageLayout';
import Button from '../components/Button';
import Card from '../components/Card';

const testimonials = [
  { name: 'Andi P.', role: 'Software Engineer', text: '"Platform ini benar-benar mengubah cara pandang saya terhadap pengembangan diri. Sangat direkomendasikan!"', rating: 5 },
  { name: 'Budi S.', role: 'Desainer Grafis', text: '"Kontennya berkualitas tinggi dan sangat relevan dengan tantangan pria modern. Dua jempol!"', rating: 5 },
  { name: 'Citra D.', role: 'Pengusaha', text: '"Sebagai seorang wanita, saya melihat dampak positif platform ini pada partner saya. Luar biasa!"', rating: 5 },
];

const servicesPreview = [
  { icon: User, title: 'Personal Branding', description: 'Bangun citra diri yang kuat dan otentik.' },
  { icon: Package, title: 'Gaya & Penampilan', description: 'Temukan gaya yang mencerminkan kepribadian Anda.' },
  { icon: Cpu, title: 'Kecerdasan Emosional', description: 'Kuasai emosi untuk hubungan yang lebih baik.' },
];

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <PageLayout title="Home">
      {/* Hero Section */}
      <section className="relative flex items-center justify-center h-screen min-h-[600px] bg-brand-darker overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-brand-darker to-black opacity-80"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,188,212,0.1)_0%,_transparent_50%)]"></div>
        
        <motion.div 
          className="relative z-10 text-center px-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl lg:text-7xl font-bold text-brand-light tracking-tighter">
            Evolusi <span className="text-brand-accent">Pria Modern</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
            Platform untuk Pria yang Ingin Tumbuh, Belajar, dan Menjadi Versi Terbaik Diri Sendiri.
          </motion.p>
          <motion.div variants={itemVariants} className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button as={Link} to="/services" variant="primary" size="lg">
              Mulai Perjalanan Anda
            </Button>
            <Button as={Link} to="/about" variant="secondary" size="lg">
              Pelajari Lebih Lanjut <ArrowRight className="inline ml-2" size={16} />
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-brand-dark">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-brand-light">Area Fokus Kami</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-400">Kami menyediakan sumber daya di berbagai aspek penting kehidupan pria.</p>
          </motion.div>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {servicesPreview.map((service) => (
              <Card key={service.title} className="text-center hover:border-brand-accent transition-colors duration-300 transform hover:-translate-y-2">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-brand-darker rounded-full">
                    <service.icon className="text-brand-accent" size={32} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-brand-light mb-2">{service.title}</h3>
                <p className="text-gray-400">{service.description}</p>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-brand-darker">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-brand-light">Apa Kata Mereka</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-400">Kisah sukses dari komunitas kami yang terus berkembang.</p>
          </motion.div>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name}>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400" fill="currentColor" size={20} />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-brand-light">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-brand-dark">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-brand-light">Siap Menjadi Versi Terbaik Anda?</h2>
            <p className="mt-4 max-w-xl mx-auto text-gray-400">
              Bergabunglah dengan komunitas pria yang berkomitmen untuk pertumbuhan dan keunggulan.
            </p>
            <div className="mt-8">
              <Button as={Link} to="/contact" variant="primary" size="lg">
                Hubungi Kami Sekarang
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}