import React from 'react';
import { PlusCircle, Sliders, BarChart3, Calculator, Scale, LayoutDashboard, Activity } from 'lucide-react';
import { DustGuardLogo } from './DustGuardLogo';

export type TabKey = 'live-monitor' | 'waste-tracker' | 'dashboard' | 'solution-simulator' | 'cost-comparison' | 'roi-calculator';

interface NavbarProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
  onOpenLogModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange, onOpenLogModal }) => {
  const navTabs: { id: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'live-monitor', label: 'Live Monitor', icon: Activity },
    { id: 'waste-tracker', label: 'Powder Waste Tracker', icon: Scale },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'solution-simulator', label: 'Solution Simulator', icon: Sliders },
    { id: 'cost-comparison', label: 'Cost Comparison', icon: BarChart3 },
    { id: 'roi-calculator', label: 'ROI Calculator', icon: Calculator },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#030712]/90 backdrop-blur-md border-b border-slate-800/80 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 h-16">
          {/* Zone 1: DustGuard Logo with GK Polymers context */}
          <div
            onClick={() => onTabChange('live-monitor')}
            className="flex items-center gap-3 shrink-0 cursor-pointer group"
          >
            <DustGuardLogo size="sm" showTagline={true} darkMode={true} />
            <span className="hidden md:inline text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-900/90 text-emerald-400 border border-slate-800 shadow-inner">
              GK Polymers
            </span>
          </div>

          {/* Zone 2: Navigation tabs with Emerald glow underline */}
          <nav className="hidden lg:flex items-center gap-1 h-full">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`relative h-full flex items-center gap-2 px-3.5 text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-emerald-400 after:absolute after:bottom-0 after:left-2 after:right-2 after:h-0.75 after:bg-emerald-400 after:rounded-t-full after:shadow-[0_0_12px_rgba(52,211,153,0.8)]'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary action (Green-to-Teal Gradient Button with subtle glow) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={onOpenLogModal}
              className="flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-white btn-primary-gradient rounded-xl active:scale-95 transition-all shadow-md whitespace-nowrap"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Log Batch Run</span>
            </button>
          </div>
        </div>

        {/* Mobile secondary tab bar */}
        <div className="lg:hidden flex items-center gap-1 overflow-x-auto py-2.5 border-t border-slate-800 scrollbar-none">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                  isActive
                    ? 'btn-primary-gradient text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
