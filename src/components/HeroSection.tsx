import React from 'react';
import { AlertTriangle, TrendingUp, ArrowRight, Gauge, Layers, IndianRupee, Sparkles, ChevronRight } from 'lucide-react';
import { DustGuardLogo } from './DustGuardLogo';

interface HeroSectionProps {
  currentEfficiency: number;
  powderWastedKgPerDay: number;
  monthlySavingsRupees: number;
  onNavigateToSimulator: () => void;
  onNavigateToROI: () => void;
  onNavigateToTracker?: () => void;
  onNavigateToComparison?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  currentEfficiency = 50,
  powderWastedKgPerDay = 68.4,
  monthlySavingsRupees = 248000,
  onNavigateToSimulator,
  onNavigateToROI,
  onNavigateToTracker,
  onNavigateToComparison,
}) => {
  return (
    <div className="border-b border-slate-800/80 bg-gradient-to-b from-[#030712]/90 via-[#070D18]/60 to-transparent backdrop-blur-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Hero Title, DustGuard Brand Lockup & Context */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            {/* GK Polymers Facility Pill */}
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-slate-900/90 w-fit px-3 py-1 rounded-md border border-slate-800 mb-4 shadow-inner">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
              <span>GK Polymers · Plant 02 Masterbatch Facility</span>
              <span className="text-slate-700">|</span>
              <span className="text-slate-300">White (TiO2) & Black (Carbon Black) Compounding Bays</span>
            </div>

            {/* Headline with Brand Integration */}
            <div className="flex items-center gap-4 mb-2">
              <DustGuardLogo size="lg" showTagline={false} showText={false} darkMode={true} />
              <h1 className="text-3xl sm:text-4xl lg:text-4.5xl font-extrabold text-white font-['Poppins',sans-serif] tracking-tight leading-tight">
                Smart Dust Control for Masterbatch Mixing
              </h1>
            </div>

            <p className="mt-2 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
              High-speed dispersion of <strong className="text-white font-semibold">Titanium Dioxide (TiO2)</strong> and <strong className="text-white font-semibold">Carbon Black</strong> generates heavy airborne particulate loss. Eliminate raw powder waste, prevent cross-contamination, and choose an economical engineered solution.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            <button
              onClick={onNavigateToSimulator}
              className="flex items-center gap-2 px-5 py-2.5 btn-primary-gradient text-white font-bold rounded-xl text-sm transition-all shadow-md active:scale-95 whitespace-nowrap"
            >
              <span>Simulate Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onNavigateToROI}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-900/90 hover:bg-slate-800 text-slate-100 font-bold rounded-xl text-sm border border-slate-700 transition-all shadow-xs active:scale-95 whitespace-nowrap"
            >
              <IndianRupee className="w-4 h-4 text-emerald-400" />
              <span>Calculate ROI</span>
            </button>
          </div>
        </div>

        {/* 3 Interactive KPI Cards with Click-to-Drilldown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* KPI 1: Dust Capture Efficiency (Click opens Solution Simulator) */}
          <div
            onClick={onNavigateToSimulator}
            className="group relative bg-[#0B1120]/80 hover:bg-[#0F172A] rounded-2xl p-6 border border-slate-800 hover:border-emerald-500/50 shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
            title="Click to simulate low-cost upgrades to reach 92%+ efficiency"
          >
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Baseline Performance
                  </span>
                  <h3 className="text-base font-bold text-white mt-1 group-hover:text-emerald-400 transition-colors">
                    Dust Capture Efficiency
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-amber-950/60 text-amber-400 border border-amber-800/60 flex items-center justify-center shrink-0">
                  <Gauge className="w-5 h-5" />
                </div>
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-amber-400 tabular-nums font-mono">
                  {currentEfficiency}%
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  (Existing Baghouse)
                </span>
              </div>

              {/* Progress bar */}
              <div className="mt-3 w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700/60">
                <div
                  className="bg-amber-400 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${currentEfficiency}%` }}
                />
              </div>

              <p className="mt-3 text-xs text-slate-400 leading-relaxed">
                Existing collector slips 50% fine dust. Upgrading achieves <strong className="text-emerald-400 font-bold">88% to 95%</strong> capture.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-emerald-400 font-semibold group-hover:underline">
              <span>Simulate Low-Cost Upgrades</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* KPI 2: Powder Wasted (kg/day) (Click opens Waste Tracker) */}
          <div
            onClick={onNavigateToTracker}
            className="group relative bg-[#0B1120]/80 hover:bg-[#0F172A] rounded-2xl p-6 border border-slate-800 hover:border-emerald-500/50 shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
            title="Click to view daily powder loss breakdown in the Waste Tracker"
          >
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Raw Material Loss
                  </span>
                  <h3 className="text-base font-bold text-white mt-1 group-hover:text-rose-400 transition-colors">
                    Powder Wasted (kg/day)
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-rose-950/60 text-rose-400 border border-rose-800/60 flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-rose-400 tabular-nums font-mono">
                  {powderWastedKgPerDay}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  kg / 2-shifts
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase">White (TiO2)</span>
                  <span className="font-mono font-bold text-slate-200">~42 kg/day</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase">Black (Carbon)</span>
                  <span className="font-mono font-bold text-slate-200">~26 kg/day</span>
                </div>
              </div>

              <p className="mt-3 text-xs text-slate-400 leading-relaxed">
                Escaped pigment settles on compounding floors or blinds existing filter sleeves.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-rose-400 font-semibold group-hover:underline">
              <span>View Batch Loss Ledger</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* KPI 3: Estimated Monthly Savings (₹) (Click opens ROI Calculator) */}
          <div
            onClick={onNavigateToROI}
            className="group relative bg-[#0B1120]/80 hover:bg-[#0F172A] rounded-2xl p-6 border border-slate-800 hover:border-emerald-500/50 shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
            title="Click to calculate your custom payback period in the ROI Calculator"
          >
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Recovery Potential
                  </span>
                  <h3 className="text-base font-bold text-white mt-1 group-hover:text-emerald-400 transition-colors">
                    Estimated Monthly Savings
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-950/60 text-emerald-400 border border-emerald-800/60 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-emerald-400 tabular-nums font-mono">
                  ₹{(monthlySavingsRupees / 100000).toFixed(2)}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  Lakh / month
                </span>
              </div>

              <div className="mt-3 p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-800/50 text-xs">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">Annual Run-Rate:</span>
                  <span className="font-mono font-bold text-emerald-300">
                    ₹{((monthlySavingsRupees * 12) / 100000).toFixed(1)} Lakh/yr
                  </span>
                </div>
                <div className="flex justify-between items-center text-[11px] mt-1">
                  <span className="text-slate-400">Est. Payback:</span>
                  <span className="font-mono font-bold text-emerald-300">
                    ~1.6 Months
                  </span>
                </div>
              </div>

              <p className="mt-3 text-xs text-slate-400 leading-relaxed">
                Direct savings from reclaimed virgin TiO2 (₹285/kg) and Carbon Black (₹165/kg).
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-emerald-400 font-semibold group-hover:underline">
              <span>Open 12-Month Cashflow Model</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
