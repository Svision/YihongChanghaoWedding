import React from 'react';

export const CastleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 20v-9H2v9" />
    <path d="M18 11V4H6v7" />
    <path d="M15 22v-5" />
    <path d="M9 22v-5" />
    <path d="M4 11V4" />
    <path d="M20 11V4" />
    <path d="M12 4V2" />
    <path d="M12 2L10 4" />
    <path d="M12 2l2 2" />
    <path d="M12 17a3 3 0 0 1 3 3" />
    <path d="M9 20a3 3 0 0 1 3-3" />
  </svg>
);

export const CarriageIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="5.5" cy="17.5" r="2.5" />
    <circle cx="18.5" cy="17.5" r="2.5" />
    <path d="M15 15h-6a2 2 0 0 1-2-2V9a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v4a2 2 0 0 1-2 2Z" />
    <path d="M2 17h1" />
    <path d="M21 17h1" />
    <path d="M12 5V3" />
  </svg>
);

export const RingIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z" />
    <path d="M12 11l-3-6a2 2 0 0 1 3.5-1.5L12 11Z" />
    <path d="M12 11l3-6a2 2 0 0 0-3.5-1.5" />
  </svg>
);

export const SparkleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className}>
    <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
  </svg>
);

export const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
);