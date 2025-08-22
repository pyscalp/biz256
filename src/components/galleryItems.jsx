// src/pages/Gallery.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Image } from 'lucide-react';

import PageLayout from '../components/PageLayout';

const galleryItems = [
  { id: 1, src: '/images/gallery-1.svg', category: 'abstrak', title: 'Lingkaran Energi' },
  { id: 2, src: '/images/gallery-2.svg', category: 'geometris', title: 'Puncak Piramida' },
  { id: 3, src: '/images/gallery-3.svg', category: 'struktur', title: 'Jendela Kesempatan' },
  { id: 4, src: '/images/gallery-4.svg', category: 'abstrak', title: 'Persimpangan Jalan' },
  { id: 5, src: '/images/gallery-5.svg', category: 'geometris', title: 'Dualitas' },
  { id: 6, src: '/images/gallery-6.svg', category: 'abstrak', title: 'Progresi' },
];

const categories = ['semua', 'abstrak', 'geometris', 'struktur'];

export default function Gallery() {
  const [filter, setFilter] = useState('semua');
  const [selectedId, setSelectedId] = useState(null);

  const filteredItems = filter === 'semua' ? galleryItems : galleryItems.filter(item => item.category === filter);
  const selectedImage = selectedId ? galleryItems.find(item => item.id === selectedId) : null;

  return (
    <PageLayout title="Galeri">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-brand-light">Galeri Visual</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
            Sebuah koleksi visual yang merepresentasikan konsep pertumbuhan, struktur, dan evolusi.
          </p>
        </motion.div>

        <div className="flex justify-center gap-2 md:gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                filter === cat ? 'bg-brand-accent text-white' : 'bg-brand-dark text-gray-300 hover:bg-brand-darker'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-lg cursor-pointer"
                onClick={() => setSelectedId(item.id)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white p-4">
                    <Image size={32} />
                    <h3 className="mt-2 font-semibold">{item.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedId(null)}
          >
            <motion.div layoutId={selectedImage.id} className="relative">
              <img src={selectedImage.src} alt={selectedImage.title} className="max-w-full max-h-[80vh] rounded-lg" />
              <motion.button
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="absolute -top-4 -right-4 bg-white text-black rounded-full p-2"
                onClick={() => setSelectedId(null)}
                aria-label="Close"
              >
                <X size={24} />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
}