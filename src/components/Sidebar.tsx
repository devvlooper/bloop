import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { NAV_ITEMS } from '../constants/navigation';
import { cn } from '../lib/utils';
import { Logo } from './Logo';

export const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-screen bg-background-sidebar border-r border-neutral-800/50 transition-all duration-300 z-50 flex flex-col",
        isCollapsed ? "w-20" : "w-[240px]"
      )}
    >
      {/* Header */}
      <div className={cn(
        "p-6 flex items-center gap-3",
        isCollapsed && "justify-center px-0"
      )}>
        {isCollapsed ? (
          <div className="w-8 h-8 bg-brand-gold rounded shadow-[2px_2px_0px_#A67C37] flex-shrink-0" />
        ) : (
          <Logo />
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 mt-4 space-y-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 p-3 rounded-lg transition-colors group",
              isActive
                ? "bg-background-elevated text-brand-gold"
                : "text-text-secondary hover:bg-background-elevated hover:text-text-primary",
              isCollapsed && "justify-center"
            )}
            title={isCollapsed ? item.label : undefined}
          >
            <item.icon className={cn(
              "w-5 h-5 flex-shrink-0",
              "group-hover:text-brand-gold transition-colors"
            )} />
            {!isCollapsed && (
              <span className="text-sm font-medium truncate">{item.label}</span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer Toggle */}
      <div className="p-4 mt-auto border-t border-neutral-800/50">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={cn(
            "flex items-center gap-3 w-full p-2 rounded-lg text-text-secondary hover:bg-background-elevated hover:text-text-primary transition-all",
            isCollapsed && "justify-center"
          )}
        >
          {isCollapsed ? (
            <PanelLeftOpen className="w-5 h-5" />
          ) : (
            <>
              <PanelLeftClose className="w-5 h-5" />
              <span className="text-xs font-medium uppercase tracking-wider">Collapse Sidebar</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};
