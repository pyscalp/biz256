import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {React.ReactNode} props.children - The card content.
 * @param {string} [props.className] - Additional classes.
 */
export default function Card({ children, className = '' }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      variants={cardVariants}
      className={`bg-brand-dark rounded-lg shadow-lg overflow-hidden p-6 border border-gray-700/50 ${className}`}
    >
      {children}
    </motion.div>
  );
}