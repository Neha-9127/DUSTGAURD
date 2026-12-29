import React, { useState } from 'react';
import {
  Check,
  X,
  AlertTriangle,
  Award,
  Zap,
  TrendingUp,
  Layers,
  ArrowRight,
  ShieldCheck,
  Scale,
  IndianRupee,
  Clock,
  Gauge,
  HelpCircle,
  FileText,
  ChevronRight,
  Wrench,
  Info,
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

export interface ComparisonPackage {
  id: 'existing' | 'low-cost' | 'high-end';
  name: string;
  badge?: string;
  isBestValue?: boolean;
  efficiencyPercent: number;
  capexRupees: number;
  annualOpexRupees: number;
  powderRecoveredMonthlyKg: number;
  annualSavingsRupees: number;
  paybackMonths: number;
  monthlySavingsRupees: number;
  whiteBlackContaminationRisk: 'High (Shared Duct)' | 'Zero (Dedicated Dual)' | 'Medium (Central House)';
  maintenanceFrequency: string;
  filterLifeMonths: number;
  powerConsumptionKw: number;
  factoryFootprint: string;
  summary: string;
  includedComponents: string[];
}

const PACKAGES: ComparisonPackage[] = [
  {
    id: 'existing',
    name: 'Existing System',
    efficiencyPercent: 50,
    capexRupees: 0,
    annualOpexRupees: 456000,
    powderRecoveredMonthlyKg: 1872,
    annualSavingsRupees: 0,
    paybackMonths: 0,
    monthlySavingsRupees: 0,
    whiteBlackContaminationRisk: 'High (Shared Duct)',
    maintenanceFrequency: 'Daily manual bag shaking & frequent blinding cleanout',
    filterLifeMonths: 3,
    powerConsumptionKw: 15,
    factoryFootprint: 'Standard existing cyclone space',
    summary: 'Aging non-pulsed cyclone collector with woven cloth bags. 50% particulate slip causes heavy airborne pigment loss and rapid filter blinding.',
    includedComponents: [
      'Single manual cyclone pre-collector',
      'Non-pulsed woven fabric sleeve filters',
      'No segregated collection for TiO2 vs Carbon Black',
      'Manual disposal into scrap drums',
    ],
  },
  {
    id: 'low-cost',
    name: 'Low-Cost Upgrade Package',
    badge: 'Best Value',
    isBestValue: true,
    efficiencyPercent: 88,
    capexRupees: 480000,
    annualOpexRupees: 180000,
    powderRecoveredMonthlyKg: 3295,
    annualSavingsRupees: 3560000,
    paybackMonths: 1.6,
    monthlySavingsRupees: 296667,
    whiteBlackContaminationRisk: 'Zero (Dedicated Dual)',
    maintenanceFrequency: 'Automatic reverse-jet pulse cleaning, quarterly visual inspection',
    filterLifeMonths: 24,
    powerConsumptionKw: 18,
    factoryFootprint: 'Compact modular drop-in retrofit (zero civil floor change)',
    summary: 'The optimal economic solution engineered for GK Polymers. Combines close-coupled flanged hoods, cyclone pre-separators, and PTFE nanofiber cartridges with segregated hoppers to prevent cross-contamination.',
    includedComponents: [
      'Aerodynamic flanged hood with negative-pressure capture (2.2 m/s)',
      'Dual cyclone pre-separators (100% white/black pigment segregation)',
      'PTFE nanofiber reverse-jet cartridge filter unit',
      'Sanitary powder recovery hopper with rotary airlock',
      'Differential pressure sensor (automated on-demand pulse cleaning)',
    ],
  },
  {
    id: 'high-end',
    name: 'High-End Commercial System',
    efficiencyPercent: 99,
    capexRupees: 2650000,
    annualOpexRupees: 780000,
    powderRecoveredMonthlyKg: 3706,
    annualSavingsRupees: 4120000,
    paybackMonths: 8.9,
    monthlySavingsRupees: 343333,
    whiteBlackContaminationRisk: 'Medium (Central House)',
    maintenanceFrequency: 'Monthly certified OEM technician servicing, specialized bag spares',
    filterLifeMonths: 18,
    powerConsumptionKw: 45,
    factoryFootprint: 'Large outdoor civil foundation + extensive duct network',
    summary: 'Heavy industrial centralized European-style pulse-jet baghouse. While delivering 99% capture efficiency, its ₹26.5 Lakh price tag, heavy 45 kW power load, and shared ducting create cross-contamination risks and excessive overhead.',
    includedComponents: [
      'Heavy 120-bag central pulse-jet baghouse with explosion vents',
      'High-capacity 45 kW variable speed exhaust blower',
      'Central overhead stainless steel duct manifold',
      'Secondary HEPA safety post-filter stage',
      'Rotary screw conveyor discharge with central bin',
    ],
  },
];

interface CostComparisonTabProps {
  solutions?: any[];
  onSelectSolutionForROI?: (solution: any) => void;
}

export const CostComparisonTab: React.FC<CostComparisonTabProps> = ({
  onSelectSolutionForROI,
}) => {
  const [activeChartMetric, setActiveChartMetric] = useState<'financial' | 'metrics'>('financial');
  const [inspectingPackage, setInspectingPackage] = useState<ComparisonPackage | null>(null);

  // Financial Chart Data: CapEx vs Annual Savings in Lakhs
  const financialChartData = PACKAGES.map((pkg) => ({
    name: pkg.name.replace(' Package', '').replace(' System', ''),
    capexLakh: Number((pkg.capexRupees / 100000).toFixed(2)),
    annualSavingsLakh: Number((pkg.annualSavingsRupees / 100000).toFixed(2)),
    annualOpexLakh: Number((pkg.annualOpexRupees / 100000).toFixed(2)),
  }));

  // Efficiency & Payback Data
  const metricsChartData = PACKAGES.map((pkg) => ({
    name: pkg.name.replace(' Package', '').replace(' System', ''),
    efficiency: pkg.efficiencyPercent,
    paybackMonths: pkg.paybackMonths,
  }));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white font-['Poppins',sans-serif]">
            Strategic Dust Collection Cost Comparison
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Side-by-side technical and financial evaluation of 3 options for GK Polymers masterbatch bays
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-900 text-emerald-400 border border-slate-800 flex items-center gap-1.5 shadow-xs">
            <Award className="w-4 h-4 text-emerald-500" />
            <span>Low-Cost Upgrade delivers 88% capture at 18% of high-end cost</span>
          </span>
        </div>
      </div>

      {/* 3 Package Cards with "Best Value" Green Badge */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {PACKAGES.map((pkg) => {
          const isBestValue = !!pkg.isBestValue;
          return (
            <div
              key={pkg.id}
              className={`relative bg-[#0B1120]/80 rounded-2xl p-6 border transition-all flex flex-col justify-between ${
                isBestValue
                  ? 'border-emerald-500 ring-2 ring-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.2)]'
                  : 'border-slate-800 shadow-xl hover:border-slate-700'
              }`}
            >
              {/* Green Badge for Best Value Option */}
              {isBestValue && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 btn-primary-gradient text-white text-xs font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  <span>Best Value</span>
                </div>
              )}

              <div>
                {/* Title & Badge */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        pkg.id === 'existing'
                          ? 'bg-slate-900 text-slate-400 border border-slate-800'
                          : pkg.id === 'low-cost'
                          ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800'
                          : 'bg-slate-900 text-cyan-300 border border-slate-800'
                      }`}
                    >
                      {pkg.id === 'existing'
                        ? 'Status Quo'
                        : pkg.id === 'low-cost'
                        ? 'Recommended Upgrade'
                        : 'Heavy Commercial'}
                    </span>
                    <span
                      className={`text-sm font-extrabold font-mono tabular-nums ${
                        pkg.efficiencyPercent >= 90
                          ? 'text-cyan-400'
                          : pkg.efficiencyPercent >= 80
                          ? 'text-emerald-400'
                          : 'text-amber-400'
                      }`}
                    >
                      {pkg.efficiencyPercent}% Efficiency
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white font-['Poppins',sans-serif]">
                    {pkg.name}
                  </h3>
                </div>

                {/* Efficiency Progress bar */}
                <div className="mb-5">
                  <div className="flex justify-between text-[11px] font-medium text-slate-400 mb-1">
                    <span>Dust Extraction</span>
                    <span className="font-bold text-slate-200">{pkg.efficiencyPercent}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        pkg.id === 'existing'
                          ? 'bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.5)]'
                          : pkg.id === 'low-cost'
                          ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
                          : 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]'
                      }`}
                      style={{ width: `${pkg.efficiencyPercent}%` }}
                    />
                  </div>
                </div>

                {/* Financial KPI Numbers */}
                <div className="grid grid-cols-2 gap-3 mb-5 p-3.5 bg-slate-900/90 rounded-xl border border-slate-800 text-xs">
                  <div>
                    <span className="text-slate-400 text-[10px] block uppercase">Capital Cost (CapEx)</span>
                    <span className="font-mono font-extrabold text-sm text-white tabular-nums">
                      {pkg.capexRupees === 0 ? '₹0 Baseline' : `₹${(pkg.capexRupees / 100000).toFixed(1)} Lakh`}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 text-[10px] block uppercase">Annual Savings</span>
                    <span className={`font-mono font-extrabold text-sm tabular-nums ${
                      pkg.annualSavingsRupees > 0 ? 'text-emerald-400' : 'text-slate-500'
                    }`}>
                      {pkg.annualSavingsRupees === 0 ? '₹0 Savings' : `₹${(pkg.annualSavingsRupees / 100000).toFixed(1)} Lakh/yr`}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 text-[10px] block uppercase">Payback Period</span>
                    <span className="font-mono font-bold text-white text-xs tabular-nums">
                      {pkg.paybackMonths === 0 ? 'N/A' : `${pkg.paybackMonths} Months`}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 text-[10px] block uppercase">Power Load</span>
                    <span className="font-mono font-bold text-white text-xs tabular-nums">
                      {pkg.powerConsumptionKw} kW
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 mb-5 leading-relaxed">
                  {pkg.summary}
                </p>

                {/* Component List */}
                <div className="space-y-2 mb-6 text-xs">
                  <span className="font-bold text-emerald-400 text-[11px] block uppercase tracking-wider">
                    Key Specifications:
                  </span>
                  {pkg.includedComponents.map((comp, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-slate-300">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{comp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-800 space-y-2">
                <button
                  type="button"
                  onClick={() => setInspectingPackage(pkg)}
                  className="w-full py-2 px-3 bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-200 font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Info className="w-3.5 h-3.5 text-teal-400" />
                  <span>Inspect Equipment Dossier</span>
                </button>

                {onSelectSolutionForROI && (
                  <button
                    type="button"
                    onClick={() => onSelectSolutionForROI(pkg)}
                    className={`w-full py-2.5 px-4 font-bold rounded-xl transition-all flex items-center justify-center gap-2 text-xs shadow-md ${
                      isBestValue
                        ? 'btn-primary-gradient text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-700'
                    }`}
                  >
                    <span>Run ROI Model with This Option</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytical Comparison Chart */}
      <div className="bg-[#0B1120]/80 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white font-['Poppins',sans-serif]">
              Economic & Performance Comparison Chart
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Cost vs annual virgin polymer savings vs payback period
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl text-xs border border-slate-800">
            <button
              onClick={() => setActiveChartMetric('financial')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                activeChartMetric === 'financial'
                  ? 'bg-slate-800 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              CapEx vs Annual Savings (₹ Lakh)
            </button>
            <button
              onClick={() => setActiveChartMetric('metrics')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                activeChartMetric === 'metrics'
                  ? 'bg-slate-800 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Efficiency (%) & Payback (Months)
            </button>
          </div>
        </div>

        {/* Recharts Bar Chart on Dark Canvas */}
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {activeChartMetric === 'financial' ? (
              <BarChart
                data={financialChartData}
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#cbd5e1', fontWeight: 600 }} stroke="#334155" />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} stroke="#334155" unit=" L" />
                <Tooltip
                  formatter={(val: any) => [`₹${Number(val || 0)} Lakh`, '']}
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
                  dataKey="capexLakh"
                  name="Capital Cost (CapEx ₹ Lakh)"
                  fill="#475569"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="annualSavingsLakh"
                  name="Annual Savings (₹ Lakh/yr)"
                  fill="#10b981"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="annualOpexLakh"
                  name="Annual OpEx (₹ Lakh/yr)"
                  fill="#0d9488"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            ) : (
              <BarChart
                data={metricsChartData}
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#cbd5e1', fontWeight: 600 }} stroke="#334155" />
                <YAxis yAxisId="left" orientation="left" tick={{ fontSize: 11, fill: '#94a3b8' }} stroke="#334155" unit="%" />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#94a3b8' }} stroke="#334155" unit=" mo" />
                <Tooltip
                  formatter={(val: any, name: any) => [
                    name.includes('%') ? `${val}%` : `${val} Months`,
                    name,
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
                  yAxisId="left"
                  dataKey="efficiency"
                  name="Capture Efficiency (%)"
                  fill="#10b981"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  yAxisId="right"
                  dataKey="paybackMonths"
                  name="Payback Period (Months)"
                  fill="#0284c7"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Comparison Matrix Table on Dark Canvas */}
      <div className="bg-[#0B1120]/80 rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white font-['Poppins',sans-serif]">
              Technical & Economic Comparison Matrix
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Comprehensive side-by-side analysis across operational and financial parameters
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-950/80 text-emerald-300 border border-emerald-800">
            Recommended: Low-Cost Upgrade Package
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900/90 border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                <th className="py-3.5 px-4 w-1/4">Metric / Parameter</th>
                <th className="py-3.5 px-4 w-1/4">Existing System</th>
                <th className="py-3.5 px-4 w-1/4 bg-emerald-950/40 text-emerald-300 font-extrabold border-x border-emerald-800/80">
                  <div className="flex items-center gap-1.5">
                    <span>Low-Cost Upgrade</span>
                    <span className="text-[10px] btn-primary-gradient text-white px-1.5 py-0.5 rounded-full font-bold">
                      Best Value
                    </span>
                  </div>
                </th>
                <th className="py-3.5 px-4 w-1/4">High-End Commercial</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              <tr className="hover:bg-slate-800/50">
                <td className="py-3 px-4 font-semibold text-white">Dust Capture Efficiency</td>
                <td className="py-3 px-4 font-mono font-bold text-amber-400">50.0%</td>
                <td className="py-3 px-4 font-mono font-bold text-emerald-300 bg-emerald-950/30 border-x border-emerald-800/80 text-sm">
                  88.0% (85-90% Target)
                </td>
                <td className="py-3 px-4 font-mono font-bold text-cyan-400">99.0%</td>
              </tr>
              <tr className="hover:bg-slate-800/50">
                <td className="py-3 px-4 font-semibold text-white">Capital Investment (CapEx)</td>
                <td className="py-3 px-4 font-mono text-slate-400">₹0 (Installed)</td>
                <td className="py-3 px-4 font-mono font-bold text-white bg-emerald-950/30 border-x border-emerald-800/80 text-sm">
                  ₹4,80,000 (Economical)
                </td>
                <td className="py-3 px-4 font-mono font-bold text-rose-400">₹26,50,000 (Expensive)</td>
              </tr>
              <tr className="hover:bg-slate-800/50">
                <td className="py-3 px-4 font-semibold text-white">Annual Virgin Pigment Savings</td>
                <td className="py-3 px-4 font-mono text-slate-500">₹0</td>
                <td className="py-3 px-4 font-mono font-bold text-emerald-400 bg-emerald-950/30 border-x border-emerald-800/80 text-sm">
                  ₹35,60,000 / yr
                </td>
                <td className="py-3 px-4 font-mono font-bold text-emerald-400">₹41,20,000 / yr</td>
              </tr>
              <tr className="hover:bg-slate-800/50">
                <td className="py-3 px-4 font-semibold text-white">Payback Period</td>
                <td className="py-3 px-4 font-mono text-slate-500">N/A</td>
                <td className="py-3 px-4 font-mono font-bold text-emerald-300 bg-emerald-950/30 border-x border-emerald-800/80 text-sm">
                  1.6 Months (~48 Days)
                </td>
                <td className="py-3 px-4 font-mono font-bold text-amber-400">8.9 Months</td>
              </tr>
              <tr className="hover:bg-slate-800/50">
                <td className="py-3 px-4 font-semibold text-white">White/Black Cross-Contamination Risk</td>
                <td className="py-3 px-4 text-rose-400 font-semibold">High (Shared Ducting)</td>
                <td className="py-3 px-4 font-bold text-emerald-300 bg-emerald-950/30 border-x border-emerald-800/80">
                  Zero (Dedicated Dual Systems)
                </td>
                <td className="py-3 px-4 text-amber-400">Medium (Shared Central Manifold)</td>
              </tr>
              <tr className="hover:bg-slate-800/50">
                <td className="py-3 px-4 font-semibold text-white">Operating Power Load</td>
                <td className="py-3 px-4 font-mono text-slate-300">15 kW</td>
                <td className="py-3 px-4 font-mono font-bold text-white bg-emerald-950/30 border-x border-emerald-800/80">
                  18 kW (Low energy footprint)
                </td>
                <td className="py-3 px-4 font-mono text-rose-400 font-bold">45 kW (Heavy consumption)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Equipment Dossier Modal on Dark Canvas */}
      {inspectingPackage && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B1120] text-slate-200 rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-700 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setInspectingPackage(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-emerald-400 border border-slate-800 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-['Poppins',sans-serif]">
                    Equipment Dossier: {inspectingPackage.name}
                  </h3>
                  <span className="text-xs text-slate-400">GK Polymers Masterbatch Mixing Engineering Specification</span>
                </div>
              </div>

              <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Dust Capture Efficiency:</span>
                  <span className="font-mono font-bold text-emerald-400 text-sm">{inspectingPackage.efficiencyPercent}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Capital Investment:</span>
                  <span className="font-mono font-bold text-white">
                    {inspectingPackage.capexRupees === 0 ? '₹0' : `₹${inspectingPackage.capexRupees.toLocaleString('en-IN')}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Filter Life Expectancy:</span>
                  <span className="font-semibold text-slate-200">{inspectingPackage.filterLifeMonths} Months</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Contamination Protection:</span>
                  <span className="font-semibold text-emerald-400">{inspectingPackage.whiteBlackContaminationRisk}</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-200 mb-1">Architecture Summary:</h4>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-900 p-3 rounded-xl border border-slate-800">
                  {inspectingPackage.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setInspectingPackage(null)}
                  className="px-4 py-2 font-semibold text-slate-400 hover:bg-slate-800 rounded-xl"
                >
                  Close
                </button>
                {onSelectSolutionForROI && (
                  <button
                    type="button"
                    onClick={() => {
                      const pkg = inspectingPackage;
                      setInspectingPackage(null);
                      onSelectSolutionForROI(pkg);
                    }}
                    className="px-4 py-2 font-bold text-white btn-primary-gradient rounded-xl shadow-xs"
                  >
                    Select for ROI Analysis
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
