import React from 'react';

const Tag = ({ children, variant = 'niche', className = '' }) => {
  const variants = {
    niche: 'bg-primary/10 text-primary border-primary/20',
    trend: 'bg-accent/10 text-accent border-accent/20',
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default Tag;