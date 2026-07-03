import React from 'react';
import { motion } from 'framer-motion';
import {
  Tv,
  Music,
  Gamepad2,
  BookOpen,
  Download,
  Share2,
  GraduationCap,
  LayoutGrid
} from 'lucide-react';

const CATEGORIES = [
  { id: 'streaming', label: 'Streaming', icon: Tv },
  { id: 'listening', label: 'Listening', icon: Music },
  { id: 'downloading', label: 'Downloading', icon: Download },
  { id: 'gaming', label: 'Gaming', icon: Gamepad2 },
  { id: 'books', label: 'Books', icon: BookOpen },
  { id: 'torrenting', label: 'Torrenting', icon: Share2 },
  { id: 'educational', label: 'Educational', icon: GraduationCap },
  { id: 'miscellaneous', label: 'Miscellaneous', icon: LayoutGrid },
];

export const Home: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="max-w-7xl mx-auto space-y-12 pb-20 px-4 lg:px-0"
    >
      {/* Hero Section */}
      <section className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10 pt-8 lg:pt-0">
        <h1 className="font-serif italic text-7xl lg:text-8xl text-brand-gold font-bold tracking-tight">
          bloop
        </h1>
        <div className="hidden lg:block h-16 w-px bg-neutral-700/50" />
        <p className="text-xl lg:text-2xl text-text-secondary max-w-lg leading-relaxed">
          The largest collection of free stuff on the internet!
        </p>
      </section>

      {/* Action Pills */}
      <section className="flex flex-wrap gap-3">
        <button className="px-6 py-2.5 bg-background-pill hover:bg-background-elevated border border-neutral-800/50 rounded-full text-sm font-medium transition-all hover:-translate-y-0.5">
          Contribute
        </button>
        <button className="px-6 py-2.5 bg-background-pill hover:bg-background-elevated border border-neutral-800/50 rounded-full text-sm font-medium transition-all hover:-translate-y-0.5">
          Beginners Guide
        </button>
        <button className="px-6 py-2.5 bg-background-pill hover:bg-background-elevated border border-neutral-800/50 rounded-full text-sm font-medium transition-all hover:-translate-y-0.5">
          Discord
        </button>
      </section>

      {/* Featured / Live Banners */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card 1: Live */}
        <div className="relative aspect-[21/9] lg:aspect-[2.4/1] rounded-2xl overflow-hidden group cursor-pointer border border-neutral-800/50">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a237e] to-[#0d47a1] group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 bg-live-red rounded-full">
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-white">Live</span>
          </div>
          <div className="absolute bottom-6 left-6">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-1">Fifa World Cup 2026</h3>
            <p className="text-white/80 text-sm font-medium">Final: Brazil vs France</p>
          </div>
        </div>

        {/* Card 2: Scheduled */}
        <div className="relative aspect-[21/9] lg:aspect-[2.4/1] rounded-2xl overflow-hidden group cursor-pointer border border-neutral-800/50">
          <div className="absolute inset-0 bg-gradient-to-br from-[#424242] to-[#212121] group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 bg-background-pill/80 backdrop-blur-md rounded-full border border-neutral-700/50">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white">Start 07:30PM</span>
          </div>
          <div className="absolute bottom-6 left-6">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-1">F1 Racing</h3>
            <p className="text-white/80 text-sm font-medium">Monaco Grand Prix - Practice 1</p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          Categories
          <span className="h-px flex-1 bg-neutral-800/50" />
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="p-4 bg-background-card hover:bg-background-elevated border border-neutral-800/50 rounded-xl flex items-center gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-700 cursor-pointer group"
            >
              <div className="p-2.5 bg-neutral-800/50 rounded-lg group-hover:bg-neutral-800 transition-colors">
                <cat.icon className="w-6 h-6 text-text-secondary group-hover:text-brand-gold transition-colors" />
              </div>
              <span className="font-semibold text-text-primary group-hover:text-brand-gold transition-colors">
                {cat.label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};
