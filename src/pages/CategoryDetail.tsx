import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info, MessageSquare, ChevronDown, Tv } from 'lucide-react';
import { cn } from '../lib/utils';

const TABS = [
  { id: 'streaming', label: 'Streaming Sites' },
  { id: 'download', label: 'Download Videos' },
  { id: 'torrent', label: 'Torrent Videos' },
];

export const CategoryDetail: React.FC = () => {
  const [activeTab, setActiveTab] = useState('streaming');

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="max-w-7xl mx-auto space-y-8 pb-20 px-4 lg:px-0"
    >
      {/* Header & Mobile Tabs */}
      <div className="space-y-6 pt-8 lg:pt-0">
        <h1 className="text-4xl lg:text-5xl font-bold text-text-primary">
          Movies / TV / Sports
        </h1>

        {/* Desktop Tabs */}
        <div className="hidden lg:flex items-center gap-8 border-b border-neutral-800/50">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "pb-4 text-base font-medium transition-all relative",
                activeTab === tab.id
                  ? "text-brand-gold"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold"
                />
              )}
            </button>
          ))}
        </div>

        {/* Mobile Tabs (Horizontal Scroll) */}
        <div className="lg:hidden flex items-center gap-6 overflow-x-auto no-scrollbar border-b border-neutral-800/50 pb-px">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "pb-3 text-sm font-bold whitespace-nowrap transition-all relative flex items-center gap-1",
                activeTab === tab.id
                  ? "text-brand-gold border-b-2 border-brand-gold"
                  : "text-text-secondary"
              )}
            >
              {tab.label}
              {activeTab === tab.id && <ChevronDown className="w-4 h-4" />}
            </button>
          ))}
        </div>
      </div>

      {/* Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
        {[
          {
            title: "Streaming Sites",
            icon: Tv,
            sections: [
              { title: "Movies / TV / Anime / Auto-Next", links: ["Cineby", "Cineplay", "Fmovies+"] },
              { title: "Sports / Live", links: ["Cineby", "Cineplay", "Fmovies+"] }
            ]
          },
          {
            title: "Downloads Sites",
            icon: Tv,
            sections: [
              { title: "Movies / TV / Anime / Auto-Next", links: ["Cineby", "Cineplay", "Fmovies+"] }
            ]
          }
        ].map((container, idx) => (
          <section key={idx} className="bg-background-card rounded-2xl p-6 lg:p-8 border border-neutral-800/60 shadow-xl">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <container.icon className="w-6 h-6 text-brand-gold" />
                <h2 className="text-xl lg:text-2xl font-bold">{container.title}</h2>
                <Info className="w-4 h-4 text-text-secondary cursor-help" />
              </div>
              <div className="flex items-center gap-3">
                <button className="p-2.5 bg-neutral-800/50 hover:bg-neutral-800 rounded-full text-brand-gold transition-colors">
                  <MessageSquare className="w-5 h-5" />
                </button>
                <button className="hidden sm:block px-5 py-2 bg-background-pill hover:bg-background-elevated border border-neutral-800/50 rounded-full text-sm font-medium transition-all">
                  Have a suggestion?
                </button>
              </div>
            </div>

            <div className="space-y-8">
              {container.sections.map((section, sidx) => (
                <div key={sidx} className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-text-secondary">
                    {section.title}
                  </h3>
                  <div className="bg-neutral-900/40 rounded-xl p-6 border border-neutral-800/30">
                    <ul className="space-y-4">
                      <li className="flex flex-wrap items-center gap-2 text-text-primary">
                        <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
                        {section.links.map((link, lidx) => (
                          <React.Fragment key={lidx}>
                            <a href="#" className="text-brand-gold font-semibold hover:underline decoration-brand-gold/30 underline-offset-4">
                              {link}
                            </a>
                            {lidx < section.links.length - 1 && <span className="text-text-secondary">or</span>}
                          </React.Fragment>
                        ))}
                        <span className="text-text-secondary text-sm ml-2">- {section.title}</span>
                      </li>
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </motion.div>
  );
};
