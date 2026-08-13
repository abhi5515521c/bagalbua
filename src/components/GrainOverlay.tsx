import React from 'react';

export const GrainOverlay: React.FC = () => {
  return (
    <div 
      className="pointer-events-none fixed inset-0 z-50 opacity-[0.035] mix-blend-overlay film-grain" 
      aria-hidden="true" 
    />
  );
};
