import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

import PageLayout from '../components/PageLayout';
import Button from '../components/Button';

export default function Contact() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const onSubmit = (data) => {
    // In a real app, you would send this data to a server
    console.log(data);
    alert('Pesan Anda telah terkirim! (Lihat console untuk data)');
  };

  const contactInfo = [
    { icon: Mail, title: 'Email', value: 'info@tentangpria.com', href: 'mailto:info@tentangpria.com' },
    { icon: Phone, title: 'Telepon', value: '+62 123 4567 890', href: 'tel:+621234567890' },
    { icon: MapPin, title: 'Lokasi', value: 'Jakarta, Indonesia', href: '#' },
  ];

  return (
    <PageLayout title="Hubungi Kami">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-brand-light">Hubungi Kami</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
            Kami siap mendengar dari Anda. Baik itu pertanyaan, masukan, atau sekadar ingin menyapa.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="bg-brand-dark p-8 rounded-lg"
          >
            <h2 className="text-2xl font-bold text-brand-light mb-6">Kirim Pesan</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Nama Lengkap</label>
                <input
                  id="name"
                  type="text"
                  {...register('name', { required: 'Nama wajib diisi' })}
                  className="w-full bg-brand-darker border border-gray-600 rounded-md p-3 text-brand-light focus:ring-brand-accent focus:border-brand-accent"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input
                  id="email"
                  type="email"
                  {...register('email', { required: 'Email wajib diisi', pattern: { value: /^\S+@\S+$/i, message: 'Format email tidak valid' } })}
                  className="w-full bg-brand-darker border border-gray-600 rounded-md p-3 text-brand-light focus:ring-brand-accent focus:border-brand-accent"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Pesan</label>
                <textarea
                  id="message"
                  rows="4"
                  {...register('message', { required: 'Pesan wajib diisi' })}
                  className="w-full bg-brand-darker border border-gray-600 rounded-md p-3 text-brand-light focus:ring-brand-accent focus:border-brand-accent"
                ></textarea>
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
              </div>
              <Button type="submit" variant="primary" className="w-full flex items-center justify-center gap-2">
                Kirim Pesan <Send size={16} />
              </Button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-2xl font-bold text-brand-light mb-4">Informasi Kontak</h2>
              <div className="space-y-4">
                {contactInfo.map(info => (
                  <a key={info.title} href={info.href} className="flex items-center gap-4 group">
                    <div className="p-3 bg-brand-dark rounded-lg group-hover:bg-brand-accent transition-colors">
                      <info.icon className="text-brand-accent group-hover:text-white transition-colors" size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-brand-light">{info.title}</h3>
                      <p className="text-gray-400 group-hover:text-brand-accent transition-colors">{info.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-brand-light mb-4">Lokasi Kami</h2>
              <div className="aspect-w-16 aspect-h-9 bg-brand-dark rounded-lg overflow-hidden">
                {/* This is a placeholder for a map. To avoid external API calls, we use a styled div. */}
                <div className="w-full h-full flex items-center justify-center text-gray-500">
                  <p>Peta akan ditampilkan di sini</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
}