/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar, TabKey } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LiveMonitorTab } from './components/LiveMonitorTab';
import { DashboardTab } from './components/DashboardTab';
import { PowderWasteTrackerTab } from './components/PowderWasteTrackerTab';
import { SolutionSimulatorTab } from './components/SolutionSimulatorTab';
import { CostComparisonTab } from './components/CostComparisonTab';
import { RoiCalculatorTab } from './components/RoiCalculatorTab';
import { HseSection } from './components/HseSection';
import { BatchLogModal } from './components/BatchLogModal';
import {
  INITIAL_PLANT_LINES,
  MOCK_DAILY_TRENDS,
  INITIAL_BATCH_LOGS,
  MOCK_SOLUTION_OPTIONS,
} from './data/mockData';
import { BatchRecord, SolutionOption } from './types';
import { ShieldCheck, Factory, Layers, Wind, FileText } from 'lucide-react';

import { DustGuardLogo } from './components/DustGuardLogo';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('live-monitor');
  const [batches, setBatches] = useState<BatchRecord[]>(INITIAL_BATCH_LOGS);
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const [selectedSolutionForROI, setSelectedSolutionForROI] = useState<SolutionOption>(
    MOCK_SOLUTION_OPTIONS[2] // Recommended modular system
  );

  // Dynamic calculated KPI metrics based on current batches
  const recentBatches = batches.slice(0, 10);
  const avgEfficiency = Math.round(
    recentBatches.reduce((acc, b) => acc + b.captureEfficiencyPercent, 0) /
      (recentBatches.length || 1)
  );

  // Powder wasted in kg/day (average of recent runs scaled to 2 shifts)
  const avgDailyPowderWastedKg = Number(
    (
      (recentBatches.reduce((acc, b) => acc + b.dustEscapedKg, 0) /
        (recentBatches.length || 1)) *
      2.8
    ).toFixed(1)
  );

  // Estimated monthly savings with recommended Modular solution (₹2,48,000 baseline)
  const estimatedMonthlySavingsRupees = 248000;

  const handleAddBatch = (newBatch: BatchRecord) => {
    setBatches((prev) => [newBatch, ...prev]);
  };

  const handleSelectSolutionForROI = (solution: SolutionOption) => {
    setSelectedSolutionForROI(solution);
    setActiveTab('roi-calculator');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#050B14] to-[#02040A] text-slate-200 flex flex-col font-sans antialiased relative selection:bg-emerald-900 selection:text-emerald-100">
      {/* Faint Dust Particle Dot Pattern Overlay (5-8% opacity) */}
      <div className="absolute inset-0 bg-dust-pattern pointer-events-none opacity-60 z-0" />

      {/* Main Container positioned above background pattern */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Top Navigation Bar */}
        <Navbar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onOpenLogModal={() => setIsLogModalOpen(true)}
        />

        {/* Hero Section with 3 KPI Cards */}
        <HeroSection
          currentEfficiency={avgEfficiency}
          powderWastedKgPerDay={avgDailyPowderWastedKg}
          monthlySavingsRupees={estimatedMonthlySavingsRupees}
          onNavigateToSimulator={() => setActiveTab('solution-simulator')}
          onNavigateToROI={() => setActiveTab('roi-calculator')}
          onNavigateToTracker={() => setActiveTab('waste-tracker')}
          onNavigateToComparison={() => setActiveTab('cost-comparison')}
        />

        {/* Main Tabbed Content Area */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'live-monitor' && (
            <LiveMonitorTab
              onNavigateToSimulator={() => setActiveTab('solution-simulator')}
              onNavigateToTracker={() => setActiveTab('waste-tracker')}
              onNavigateToComparison={() => setActiveTab('cost-comparison')}
            />
          )}

          {activeTab === 'dashboard' && (
            <DashboardTab
              lines={INITIAL_PLANT_LINES}
              trends={MOCK_DAILY_TRENDS}
              onNavigateToSimulator={() => setActiveTab('solution-simulator')}
              onNavigateToComparison={() => setActiveTab('cost-comparison')}
              onOpenLogModal={() => setIsLogModalOpen(true)}
            />
          )}

          {activeTab === 'waste-tracker' && (
            <PowderWasteTrackerTab
              onNavigateToSimulator={() => setActiveTab('solution-simulator')}
              onNavigateToROI={() => setActiveTab('roi-calculator')}
            />
          )}

          {activeTab === 'solution-simulator' && (
            <SolutionSimulatorTab
              onNavigateToComparison={() => setActiveTab('cost-comparison')}
              onNavigateToROI={() => setActiveTab('roi-calculator')}
            />
          )}

          {activeTab === 'cost-comparison' && (
            <CostComparisonTab
              solutions={MOCK_SOLUTION_OPTIONS}
              onSelectSolutionForROI={handleSelectSolutionForROI}
            />
          )}

          {activeTab === 'roi-calculator' && (
            <RoiCalculatorTab initialSolution={selectedSolutionForROI} />
          )}

          {/* Health, Safety and Environment Section */}
          <HseSection />
        </main>

        {/* Industrial Plant Footer with DustGuardLogo */}
        <footer className="bg-[#030712]/95 backdrop-blur-md border-t border-slate-800/80 mt-12 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <DustGuardLogo size="sm" showTagline={false} darkMode={true} />
                <span className="hidden sm:inline text-slate-700">|</span>
                <span className="font-semibold text-slate-300">
                  Built for the GK Polymers Problem Statement 03 – Team DustGuard
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  CPCB & OSHA Air Quality Guidance
                </span>
                <span className="text-slate-700">·</span>
                <span className="text-slate-400">Unit 02 Masterbatch Compounding</span>
              </div>
            </div>
          </div>
        </footer>

        {/* Log Batch Modal */}
        <BatchLogModal
          isOpen={isLogModalOpen}
          onClose={() => setIsLogModalOpen(false)}
          onAddBatch={handleAddBatch}
        />
      </div>
    </div>
  );
}
