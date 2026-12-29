import React, { useState, useMemo } from 'react';
import {
  Sliders,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  Zap,
  Layers,
  IndianRupee,
  Clock,
  Gauge,
  Info,
  Check,
  X,
  FileText,
  ChevronRight,
  Wrench,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';

export interface ImprovementOption {
  id: string;
  name: string;
  category: 'Feed Control' | 'Air Capture' | 'Pre-Separation' | 'Process SOP' | 'Filtration' | 'Reclaim';
  costRupees: number;
  efficiencyGainPercent: number;
  description: string;
  technicalMechanism: string;
  installDowntime: string;
  recommendedFor: string;
}

const LOW_COST_IMPROVEMENTS: ImprovementOption[] = [
  {
    id: 'closed_hopper',
    name: 'Closed feeding hopper',
    category: 'Feed Control',
    costRupees: 45000,
    efficiencyGainPercent: 7,
    description: 'Enclosed charging chute with flexible dust-tight sleeve and manual guillotine valve.',
    technicalMechanism: 'Prevents upward dust puffing during initial dumping of TiO2 bags and carbon black bags into the high-speed mixer mouth.',
    installDowntime: '4 Hours (Shift changeover)',
    recommendedFor: 'White TiO2 & Black Carbon charging bays',
  },
  {
    id: 'neg_pressure_hood',
    name: 'Hood with negative-pressure enclosure',
    category: 'Air Capture',
    costRupees: 65000,
    efficiencyGainPercent: 9,
    description: 'Flanged aerodynamic close-capture hood with side baffles and balanced airflow velocity damper.',
    technicalMechanism: 'Maintains capture face velocity >= 2.2 m/s right at the mixer lip, containing micro-particulates before they disperse into the bay.',
    installDowntime: '6 Hours (Pre-fabricated sheet metal)',
    recommendedFor: 'High-speed blender rim',
  },
  {
    id: 'cyclone_pre_separator',
    name: 'Cyclone pre-separator before the existing filter',
    category: 'Pre-Separation',
    costRupees: 120000,
    efficiencyGainPercent: 12,
    description: 'High-efficiency centrifugal cyclone chamber positioned upstream of the fabric filter baghouse.',
    technicalMechanism: 'Uses centrifugal acceleration to separate 70% of heavy TiO2 pigment agglomerates into a clean hopper, preventing filter bag blinding.',
    installDowntime: '12 Hours (Weekend maintenance)',
    recommendedFor: 'Both lines before fabric filter',
  },
  {
    id: 'pigment_pre_wetting',
    name: 'Pigment pre-wetting or pelletized pigment',
    category: 'Process SOP',
    costRupees: 25000,
    efficiencyGainPercent: 5,
    description: 'Low-dose liquid dispersant wetting atomization or switching to low-dust micro-pelletized feed.',
    technicalMechanism: 'Agglomerates microscopic sub-micron particles prior to high-shear dispersion, dramatically reducing airborne fly-dust.',
    installDowntime: 'Zero downtime (Recipe adjustment)',
    recommendedFor: 'White Rutile masterbatch formulations',
  },
  {
    id: 'optimized_sequence',
    name: 'Optimized loading sequence and slower initial mixing speed',
    category: 'Process SOP',
    costRupees: 15000,
    efficiencyGainPercent: 4,
    description: 'Operator SOP recipe protocol + VFD slow-start ramping control program.',
    technicalMechanism: 'Add polymer resin first, ramp to 300 RPM to create a molten wetting bed, then introduce pigments slowly to prevent violent aerosol puffing.',
    installDowntime: '2 Hours (VFD PLC parameter update)',
    recommendedFor: 'All masterbatch compounding cycles',
  },
  {
    id: 'pulse_jet_filter',
    name: 'Better filter bags with pulse-jet cleaning',
    category: 'Filtration',
    costRupees: 175000,
    efficiencyGainPercent: 15,
    description: 'Replace standard woven shaker bags with PTFE nanofiber membrane cartridges and reverse-air pulse valves.',
    technicalMechanism: 'Nano-membrane captures 99.8% of sub-micron particles at the surface; automatic reverse-jet pulses blow caked dust off without pore blinding.',
    installDowntime: '8 Hours (Direct retrofit inside collector casing)',
    recommendedFor: 'Sub-micron Carbon Black and fine TiO2',
  },
  {
    id: 'powder_recovery',
    name: 'Powder recovery and reuse system',
    category: 'Reclaim',
    costRupees: 85000,
    efficiencyGainPercent: 6,
    description: 'Sanitary stainless steel collection bin with rotary airlock valve and dedicated batch return hopper.',
    technicalMechanism: 'Safely collects clean, uncontaminated separated powder and routes it back into the masterbatch compounding extruder.',
    installDowntime: '6 Hours',
    recommendedFor: 'Clean segregated recovery streams',
  },
];

interface SolutionSimulatorTabProps {
  onNavigateToComparison?: () => void;
  onNavigateToROI?: () => void;
}

export const SolutionSimulatorTab: React.FC<SolutionSimulatorTabProps> = ({
  onNavigateToComparison,
  onNavigateToROI,
}) => {
  // Toggle states for the 7 improvements
  const [activeToggles, setActiveToggles] = useState<Record<string, boolean>>({
    closed_hopper: true,
    neg_pressure_hood: true,
    cyclone_pre_separator: true,
    pigment_pre_wetting: false,
    optimized_sequence: true,
    pulse_jet_filter: false,
    powder_recovery: true,
  });

  const [inspectingOption, setInspectingOption] = useState<ImprovementOption | null>(null);

  const toggleImprovement = (id: string) => {
    setActiveToggles((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSelectAll = () => {
    const allOn: Record<string, boolean> = {};
    LOW_COST_IMPROVEMENTS.forEach((item) => {
      allOn[item.id] = true;
    });
    setActiveToggles(allOn);
  };

  const handleClearAll = () => {
    const allOff: Record<string, boolean> = {};
    LOW_COST_IMPROVEMENTS.forEach((item) => {
      allOff[item.id] = false;
    });
    setActiveToggles(allOff);
  };

  const handleQuickWins = () => {
    setActiveToggles({
      closed_hopper: true,
      neg_pressure_hood: true,
      cyclone_pre_separator: false,
      pigment_pre_wetting: true,
      optimized_sequence: true,
      pulse_jet_filter: false,
      powder_recovery: false,
    });
  };

  const handleRecommendedPackage = () => {
    setActiveToggles({
      closed_hopper: true,
      neg_pressure_hood: true,
      cyclone_pre_separator: true,
      pigment_pre_wetting: false,
      optimized_sequence: true,
      pulse_jet_filter: true,
      powder_recovery: true,
    });
  };

  // Calculations
  const results = useMemo(() => {
    const baselineEfficiency = 50;
    const maxEfficiency = 95;

    let totalCostRupees = 0;
    let totalGainPercent = 0;
    let activeCount = 0;

    LOW_COST_IMPROVEMENTS.forEach((item) => {
      if (activeToggles[item.id]) {
        totalCostRupees += item.costRupees;
        totalGainPercent += item.efficiencyGainPercent;
        activeCount++;
      }
    });

    const simulatedEfficiency = Math.min(
      maxEfficiency,
      Number((baselineEfficiency + totalGainPercent * 0.9).toFixed(1))
    );

    const dustReductionPercent =
      simulatedEfficiency > baselineEfficiency
        ? Number((((simulatedEfficiency - baselineEfficiency) / (100 - baselineEfficiency)) * 100).toFixed(1))
        : 0;

    const monthlyPigmentConsumptionKg = 60000;
    const baselineLossRate = 0.035;
    const monthlyBaselineLostKg = monthlyPigmentConsumptionKg * baselineLossRate;

    const currentEscapeRatio = (100 - simulatedEfficiency) / (100 - baselineEfficiency);
    const monthlyNewLostKg = monthlyBaselineLostKg * currentEscapeRatio;
    const monthlyPowderSavedKg = Math.max(0, Number((monthlyBaselineLostKg - monthlyNewLostKg).toFixed(1)));

    const blendedPigmentCostRupeesPerKg = 237;
    const monthlyMoneySavedRupees = Math.round(monthlyPowderSavedKg * blendedPigmentCostRupeesPerKg);
    const annualMoneySavedRupees = monthlyMoneySavedRupees * 12;

    const paybackPeriodMonths =
      monthlyMoneySavedRupees > 0 && totalCostRupees > 0
        ? Number((totalCostRupees / monthlyMoneySavedRupees).toFixed(1))
        : 0;

    return {
      activeCount,
      totalCostRupees,
      predictedNewEfficiency: simulatedEfficiency,
      dustReductionPercent,
      monthlyPowderSavedKg,
      monthlyMoneySavedRupees,
      annualMoneySavedRupees,
      paybackPeriodMonths,
      monthlyBaselineLostKg,
      monthlyNewLostKg,
      monthlyBaselineLostRupees: monthlyBaselineLostKg * blendedPigmentCostRupeesPerKg,
      monthlyNewLostRupees: monthlyNewLostKg * blendedPigmentCostRupeesPerKg,
    };
  }, [activeToggles]);

  // Recharts Before and After Bar Chart Data
  const beforeAfterChartData = [
    {
      metric: 'Capture Efficiency',
      Before: 50,
      After: results.predictedNewEfficiency,
      unit: '%',
    },
    {
      metric: 'Dust Escaped / mo',
      Before: Math.round(results.monthlyBaselineLostKg),
      After: Math.round(results.monthlyNewLostKg),
      unit: ' kg',
    },
    {
      metric: 'Monthly Loss Value',
      Before: Math.round(results.monthlyBaselineLostRupees / 1000),
      After: Math.round(results.monthlyNewLostRupees / 1000),
      unit: ' k ₹',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header & Strategy Presets */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-white font-['Poppins',sans-serif]">
              Solution Simulator: Low-Cost Engineering Upgrades
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-900 text-emerald-400 border border-slate-800">
              Real-time Predictive Physics Model
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Turn economic retrofit options on or off to simulate collective dust reduction and rapid payback in months
          </p>
        </div>

        {/* Preset Configuration Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleRecommendedPackage}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white btn-primary-gradient rounded-xl shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-200" />
            <span>Recommended Package (95%)</span>
          </button>

          <button
            onClick={handleQuickWins}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-xl shadow-xs"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Low-Capex Quick Wins</span>
          </button>

          <button
            onClick={handleSelectAll}
            className="px-2.5 py-1.5 text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-xl"
          >
            All On
          </button>

          <button
            onClick={handleClearAll}
            className="px-2.5 py-1.5 text-xs font-semibold text-slate-400 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-xl"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Real-time Dynamic Outputs Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {/* Predicted Efficiency (50% to ~95%) */}
        <div className="bg-[#0B1120]/80 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
            Predicted Capture Efficiency
          </span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-emerald-400 font-mono tabular-nums">
              {results.predictedNewEfficiency}%
            </span>
            <span className="text-xs font-bold text-slate-400">
              (from 50%)
            </span>
          </div>
          <span className="text-[11px] font-semibold text-emerald-300 mt-1 block">
            +{Number((results.predictedNewEfficiency - 50).toFixed(1))}% net capture gain
          </span>
        </div>

        {/* Dust Reduction % */}
        <div className="bg-[#0B1120]/80 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
            Dust Reduction
          </span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-teal-400 font-mono tabular-nums">
              {results.dustReductionPercent}%
            </span>
            <span className="text-xs font-semibold text-slate-400">less airborne</span>
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            Versus 50% baseline status quo
          </span>
        </div>

        {/* Powder Saved per Month (kg) */}
        <div className="bg-[#0B1120]/80 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
            Powder Saved / Month
          </span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-emerald-400 font-mono tabular-nums">
              {Math.round(results.monthlyPowderSavedKg).toLocaleString()}
            </span>
            <span className="text-xs font-bold text-slate-400">kg/mo</span>
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            ≈ ₹{Math.round(results.monthlyMoneySavedRupees / 1000)}k virgin savings/mo
          </span>
        </div>

        {/* Total Cost in ₹ */}
        <div className="bg-[#0B1120]/80 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
            Total Modification Cost
          </span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-white font-mono tabular-nums">
              ₹{(results.totalCostRupees / 100000).toFixed(2)}
            </span>
            <span className="text-xs font-semibold text-slate-400">Lakh</span>
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            {results.activeCount} of 7 options selected
          </span>
        </div>

        {/* Payback Period in Months */}
        <div className="bg-emerald-950/40 rounded-2xl p-5 border border-emerald-900 shadow-xl flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-emerald-300 uppercase tracking-wider block">
            Payback Period
          </span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-emerald-400 font-mono tabular-nums">
              {results.paybackPeriodMonths === 0 ? '0.0' : results.paybackPeriodMonths}
            </span>
            <span className="text-xs font-bold text-emerald-300">months</span>
          </div>
          <span className="text-[11px] text-emerald-400 font-medium mt-1 block">
            {results.totalCostRupees === 0
              ? 'No investment selected'
              : `Recovered in ~${Math.round(results.paybackPeriodMonths * 30)} days`}
          </span>
        </div>
      </div>

      {/* Main 2-Column Section: 7 Toggle Switches (Left) & Before/After Bar Chart (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: 7 Improvement Toggles */}
        <div className="lg:col-span-7 bg-[#0B1120]/80 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h3 className="text-base font-bold text-white font-['Poppins',sans-serif]">
                Low-Cost Engineering Improvements
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Toggle options on or off to simulate collective impact. Click details to inspect CAD/SOP specifications.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
              {results.activeCount}/7 Active
            </span>
          </div>

          <div className="space-y-3">
            {LOW_COST_IMPROVEMENTS.map((item, index) => {
              const isOn = !!activeToggles[item.id];
              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-xl border transition-all flex items-start justify-between gap-4 select-none ${
                    isOn
                      ? 'bg-emerald-950/40 border-emerald-500/80 ring-1 ring-emerald-500/20 shadow-md'
                      : 'bg-slate-900/90 border-slate-800 hover:bg-slate-800/80'
                  }`}
                >
                  <div
                    onClick={() => toggleImprovement(item.id)}
                    className="flex items-start gap-3.5 flex-1 cursor-pointer"
                  >
                    <div className="mt-0.5 shrink-0">
                      <span className={`w-6 h-6 rounded-md border flex items-center justify-center text-xs font-mono font-bold shadow-xs ${
                        isOn ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}>
                        {index + 1}
                      </span>
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-white">
                          {item.name}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                          {item.category}
                        </span>
                      </div>

                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 mt-2.5 text-xs">
                        <span className="font-semibold text-slate-400 flex items-center gap-1">
                          <span>Cost:</span>
                          <strong className="text-white font-mono font-bold">
                            ₹{item.costRupees.toLocaleString('en-IN')}
                          </strong>
                        </span>

                        <span className="text-emerald-400 font-semibold flex items-center gap-1">
                          <span>Efficiency Gain:</span>
                          <strong className="font-mono font-bold">
                            +{item.efficiencyGainPercent}%
                          </strong>
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setInspectingOption(item);
                          }}
                          className="text-[11px] font-semibold text-teal-400 hover:text-white hover:underline flex items-center gap-0.5"
                        >
                          <Info className="w-3 h-3" />
                          <span>Technical Spec</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Toggle Switch UI */}
                  <div className="shrink-0 pt-0.5">
                    <button
                      type="button"
                      onClick={() => toggleImprovement(item.id)}
                      className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ease-in-out cursor-pointer ${
                        isOn ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.7)]' : 'bg-slate-700'
                      }`}
                    >
                      <div
                        className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                          isOn ? 'translate-x-6' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Before vs After Bar Chart & Strategic Insights */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
          {/* Before & After Bar Chart */}
          <div className="bg-[#0B1120]/80 rounded-2xl p-6 border border-slate-800 shadow-xl flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-white font-['Poppins',sans-serif]">
                    Before vs After Implementation
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Baseline 50% vs Predicted Simulated Configuration
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-900 text-emerald-400 border border-slate-800">
                  Dynamic Model
                </span>
              </div>

              {/* Recharts Bar Chart on Dark Canvas */}
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={beforeAfterChartData}
                    margin={{ top: 15, right: 10, left: -10, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                    <XAxis
                      dataKey="metric"
                      tick={{ fontSize: 11, fill: '#cbd5e1', fontWeight: 600 }}
                      stroke="#334155"
                    />
                    <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} stroke="#334155" />
                    <Tooltip
                      formatter={(val: any, name: any) => [
                        `${Number(val || 0)}`,
                        name === 'Before' ? 'Current Baseline' : 'Simulated Future',
                      ]}
                      contentStyle={{
                        backgroundColor: '#020617',
                        borderColor: '#334155',
                        borderRadius: '0.75rem',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                    <Bar
                      dataKey="Before"
                      name="Current Baseline (50%)"
                      fill="#475569"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="After"
                      name="Simulated Future"
                      fill="#10b981"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Quick Metrics Comparison Table */}
            <div className="mt-5 pt-4 border-t border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-400">Capture Efficiency:</span>
                <div className="flex items-center gap-2 font-mono">
                  <span className="text-slate-500 line-through">50.0%</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  <span className="font-bold text-emerald-400 text-sm">
                    {results.predictedNewEfficiency}%
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center py-1">
                <span className="text-slate-400">Escaped Scrap / Month:</span>
                <div className="flex items-center gap-2 font-mono">
                  <span className="text-slate-500 line-through">
                    {Math.round(results.monthlyBaselineLostKg)} kg
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  <span className="font-bold text-rose-400 text-sm">
                    {Math.round(results.monthlyNewLostKg)} kg
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center py-1">
                <span className="text-slate-400">Monthly Value Lost:</span>
                <div className="flex items-center gap-2 font-mono">
                  <span className="text-slate-500 line-through">
                    ₹{(results.monthlyBaselineLostRupees / 1000).toFixed(0)}k
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  <span className="font-bold text-white text-sm">
                    ₹{(results.monthlyNewLostRupees / 1000).toFixed(0)}k
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Plant Feasibility Note & Navigation CTAs */}
          <div className="bg-[#0B1120]/80 rounded-2xl p-5 border border-slate-800 shadow-xl text-xs space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>GK Polymers Return on Capital Takeaway</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              By combining pre-separation (#3) with pulse-jet cartridges (#6) and a closed hopper (#1), GK Polymers achieves a 95% capture rate for only <strong className="font-mono font-bold text-white">₹{(results.totalCostRupees / 100000).toFixed(2)} Lakh</strong>, avoiding expensive ₹25+ Lakh central systems.
            </p>

            <div className="pt-2 flex flex-wrap gap-2">
              <button
                onClick={onNavigateToComparison}
                className="px-3 py-1.5 bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-200 font-bold rounded-xl text-xs transition-all flex items-center gap-1.5 shadow-xs"
              >
                <span>Cost Comparison Matrix</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onNavigateToROI}
                className="px-3 py-1.5 btn-primary-gradient text-white font-bold rounded-xl text-xs transition-all flex items-center gap-1.5 shadow-xs"
              >
                <span>Verify 12-Month Net ROI</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Spec & CAD Drawer Modal on Dark Canvas */}
      {inspectingOption && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B1120] text-slate-200 rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-700 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setInspectingOption(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-emerald-400 border border-slate-800 flex items-center justify-center">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-['Poppins',sans-serif]">
                    Technical Spec: {inspectingOption.name}
                  </h3>
                  <span className="text-xs text-slate-400">Category: {inspectingOption.category} · GK Polymers Engineering</span>
                </div>
              </div>

              <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Capital Investment:</span>
                  <span className="font-mono font-bold text-white">₹{inspectingOption.costRupees.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Efficiency Gain:</span>
                  <span className="font-mono font-bold text-emerald-400">+{inspectingOption.efficiencyGainPercent}% Capture</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Installation Downtime:</span>
                  <span className="font-semibold text-slate-300">{inspectingOption.installDowntime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Target Process:</span>
                  <span className="font-semibold text-slate-300">{inspectingOption.recommendedFor}</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-200 mb-1">Aerodynamic & Mechanical Principle:</h4>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-900 p-3 rounded-xl border border-slate-800">
                  {inspectingOption.technicalMechanism}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    toggleImprovement(inspectingOption.id);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeToggles[inspectingOption.id]
                      ? 'bg-rose-950 text-rose-300 border border-rose-800 hover:bg-rose-900'
                      : 'btn-primary-gradient text-white'
                  }`}
                >
                  {activeToggles[inspectingOption.id] ? 'Deactivate This Option' : 'Activate in Simulator'}
                </button>

                <button
                  type="button"
                  onClick={() => setInspectingOption(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:bg-slate-800 rounded-xl"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
