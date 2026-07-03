import React from 'react';

export const Logo: React.FC = () => {
  return (
    <div className="flex items-center gap-3 group">
      <div className="relative w-8 h-8 preserve-3d transition-transform duration-500 group-hover:rotate-y-12 group-hover:rotate-x-12 isometric-view">
        {/* Front Face */}
        <div className="absolute inset-0 bg-brand-gold rounded-[2px] translate-z-4" />
        {/* Back Face */}
        <div className="absolute inset-0 bg-brand-gold/80 rounded-[2px] translate-z--4" />
        {/* Top Face */}
        <div className="absolute inset-x-0 h-2 top-0 bg-brand-gold/90 origin-top rotate-x-90 translate-z-4 rounded-[1px]" />
        {/* Bottom Face */}
        <div className="absolute inset-x-0 h-2 bottom-0 bg-brand-gold/70 origin-bottom -rotate-x-90 translate-z-4 rounded-[1px]" />
        {/* Left Face */}
        <div className="absolute inset-y-0 w-2 left-0 bg-brand-gold/85 origin-left -rotate-y-90 translate-z-4 rounded-[1px]" />
        {/* Right Face */}
        <div className="absolute inset-y-0 w-2 right-0 bg-brand-gold/75 origin-right rotate-y-90 translate-z-4 rounded-[1px]" />
      </div>
      <span className="font-serif italic text-2xl text-brand-gold font-bold tracking-tight">bloop</span>
    </div>
  );
};
