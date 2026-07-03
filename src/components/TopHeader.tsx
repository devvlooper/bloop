import React from 'react';
import { Search, Moon, Menu } from 'lucide-react';
import { Logo } from './Logo';

interface TopHeaderProps {
  onOpenMobileMenu: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ onOpenMobileMenu }) => {
  return (
    <header className="h-16 flex items-center justify-between px-4 lg:px-8 border-b border-neutral-800/50 bg-background-main sticky top-0 z-40">
      {/* Mobile Brand (Left) */}
      <div className="flex items-center gap-3 lg:hidden">
        <Logo />
      </div>

      {/* Spacer for Desktop */}
      <div className="hidden lg:block flex-1" />

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        {/* Search Input (Desktop) */}
        <div className="hidden md:flex items-center relative group">
          <Search className="w-4 h-4 absolute left-3 text-text-secondary group-focus-within:text-brand-gold transition-colors" />
          <input
            type="text"
            placeholder="Search"
            className="bg-background-card border border-neutral-800/80 rounded-lg py-2 pl-10 pr-16 text-sm w-64 focus:outline-none focus:ring-1 focus:ring-brand-gold/50 transition-all"
          />
          <div className="absolute right-3 flex items-center gap-1">
             <kbd className="px-1.5 py-0.5 text-[10px] font-sans font-medium text-text-secondary bg-neutral-800 rounded border border-neutral-700">ctrl K</kbd>
          </div>
        </div>

        {/* Mobile Search Button */}
        <button className="md:hidden p-2 text-text-secondary hover:text-text-primary bg-background-card rounded-lg border border-neutral-800/80">
          <Search className="w-5 h-5" />
        </button>

        {/* Theme Toggle */}
        <button className="p-2 text-text-secondary hover:text-text-primary bg-background-card rounded-lg border border-neutral-800/80">
          <Moon className="w-5 h-5" />
        </button>

        {/* Mobile Menu Toggle */}
        <button
          onClick={onOpenMobileMenu}
          aria-label="Menu"
          className="lg:hidden p-2 text-text-secondary hover:text-text-primary bg-background-card rounded-lg border border-neutral-800/80"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
