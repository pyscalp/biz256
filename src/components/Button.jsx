import React from 'react';

/**
 * @param {object} props
 * @param {React.ElementType} [props.as='button'] - The component to render.
 * @param {'primary' | 'secondary'} [props.variant='primary'] - The button variant.
 * @param {string} [props.className] - Additional classes.
 * @param {React.ReactNode} props.children - The button content.
 */
export default function Button({ as: Component = 'button', variant = 'primary', className = '', children, ...props }) {
  const baseClasses = 'inline-block px-6 py-3 text-sm font-semibold rounded-md shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark';

  const variantClasses = {
    primary: 'bg-brand-accent text-white hover:bg-brand-accent-hover transform hover:-translate-y-1',
    secondary: 'bg-brand-dark text-brand-light border border-brand-accent hover:bg-brand-accent hover:text-white',
  };

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  return (
    <Component className={combinedClasses} {...props}>
      {children}
    </Component>
  );
}