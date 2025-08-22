// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin } from 'lucide-react';

const socialLinks = [
  { icon: Mail, href: 'mailto:info@tentangpria.com', label: 'Email' },
  { icon: Phone, href: 'tel:+621234567890', label: 'Phone' },
  { icon: MapPin, href: '#', label: 'Location' },
];

const footerLinks = [
  { title: 'Perusahaan', links: [{ name: 'Tentang Kami', path: '/about' }, { name: 'Layanan', path: '/services' }, { name: 'Galeri', path: '/gallery' }] },
  { title: 'Dukungan', links: [{ name: 'Hubungi Kami', path: '/contact' }, { name: 'FAQ', path: '#' }, { name: 'Syarat & Ketentuan', path: '#' }] },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-gray-800">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold text-brand-light">
              <Zap className="text-brand-accent" />
              <span>tentang pria</span>
            </Link>
            <p className="mt-4 text-gray-400 text-sm">
              Membantu pria modern mencapai potensi penuh mereka.
            </p>
            <div className="flex mt-6 space-x-4">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} className="text-gray-400 hover:text-brand-accent transition-colors" aria-label={social.label}>
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>
          
          <div className="col-span-1 md:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div></div> {/* Spacer */}
            {footerLinks.map((section) => (
              <div key={section.title}>
                <h3 className="font-semibold text-brand-light tracking-wider uppercase">{section.title}</h3>
                <ul className="mt-4 space-y-2">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link to={link.path} className="text-gray-400 hover:text-brand-accent transition-colors text-sm">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} tentang pria. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}