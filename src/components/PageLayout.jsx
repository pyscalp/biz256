import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {React.ReactNode} props.children - Page content.
 * @param {string} props.title - The page title.
 */
export default function PageLayout({ children, title }) {
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = `${title} | tentang pria`;
    }
  }, [title]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}