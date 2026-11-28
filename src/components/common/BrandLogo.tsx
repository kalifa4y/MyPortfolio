import React from 'react';

interface BrandLogoProps {
  variant?: 'nav' | 'giant';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'nav' }) => {
  return (
    <span className={variant === 'giant' ? 'brand-wordmark brand-wordmark-giant' : 'brand-wordmark'}>
      kalifa
      <span className="brand-wordmark-sep">_</span>
      <span className="brand-wordmark-accent">dev</span>
    </span>
  );
};
