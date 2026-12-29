import React, { useState, useMemo } from 'react';
import {
  Calculator,
  TrendingUp,
  Layers,
  IndianRupee,
  Clock,
  Sparkles,
  Award,
  RotateCcw,
  ShieldCheck,
  CheckCircle2,
  Scale,
  X,
  FileText,
  ChevronRight,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
  Legend,
} from 'recharts';

export interface UpgradePackageOption {
  id: string;
  name: string;
  badge?: string;
  efficiencyPercent: number;
  packageCostRupees: number;
  description: string;
}

const UPGRADE_PACKAGES: UpgradePackageOption[] = [
  {
    id: 'low-cost',
    name: 'Low-Cost Upgrade Package',
    badge: 'Best Value',
    efficiencyPercent: 88,
    packageCostRupees: 480000,
    description: 'Dual cyclone pre-separators + PTFE pulse-jet cartridges + direct reclaim hopper (zero cross-contamination).',
  },
  {
    id: 'high-end',
    name: 'High-End Commercial System',
    badge: '99% Efficiency',
    efficiencyPercent: 99,
    packageCostRupees: 2650000,
    description: 'Centralized heavy European 120-baghouse with 45 kW blower & secondary HEPA chamber.',
  },
  {
    id: 'tactical-retrofit',
    name: 'Tactical Hood & Drop-Box Retrofit',
    badge: 'Entry Tier',
    efficiencyPercent: 74,
    packageCostRupees: 185000,
    description: 'Aerodynamic slot hood with negative-pressure enclosure and gravity drop box.',
  },
];

interface RoiCalculatorTabProps {
  initialSolution?: any;
}

export const RoiCalculatorTab: React.FC<RoiCalculatorTabProps> = ({ initialSolution }) => {
  // Required Inputs:
  const [monthlyPigmentConsumptionKg, setMonthlyPigmentConsumptionKg] = useState<number>(60000);
  const [pigmentCostPerKg, setPigmentCostPerKg] = useState<number>(285);
  const [currentPowderLossPercent, setCurrentPowderLossPercent] = useState<number>(3.5);
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    initialSolution?.id === 'existing' ? 'low-cost' : initialSolution?.id || 'low-cost'
  );

  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);

  const selectedPackage =
    UPGRADE_PACKAGES.find((p) => p.id === selectedPackageId) || UPGRADE_PACKAGES[0];

  // Quick preset shortcuts
  const setWhitePreset = () => {
    setPigmentCostPerKg(285);
  };
  const setBlackPreset = () => {
    setPigmentCostPerKg(165);
  };
  const setBlendedPreset = () => {
    setPigmentCostPerKg(237);
  };

  const handleResetDefaults = () => {
    setMonthlyPigmentConsumptionKg(60000);
    setPigmentCostPerKg(285);
    setCurrentPowderLossPercent(3.5);
    setSelectedPackageId('low-cost');
  };

  // Dynamic calculations updating instantly as inputs change
  const calculation = useMemo(() => {
    const baselineEfficiency = 50;
    const upgradeEfficiency = selectedPackage.efficiencyPercent;
    const packageCost = selectedPackage.packageCostRupees;

    // Total raw powder loss generated per month
    const totalLostPowderGeneratedKg =
      monthlyPigmentConsumptionKg * (currentPowderLossPercent / 100);

    // Current collector captures 50%, escapes 50%
    const currentEscapedDustKg = totalLostPowderGeneratedKg * (1 - baselineEfficiency / 100);

    // Upgrade collector escapes (100 - upgradeEfficiency)%
    const newEscapedDustKg = totalLostPowderGeneratedKg * (1 - upgradeEfficiency / 100);

    // Monthly powder saved
    const powderSavedPerMonthKg = Math.max(0, currentEscapedDustKg - newEscapedDustKg);

    // Monthly money saved
    const moneySavedPerMonthRupees = Math.round(powderSavedPerMonthKg * pigmentCostPerKg);

    // Annual money saved
    const moneySavedPerYearRupees = moneySavedPerMonthRupees * 12;

    // Payback period in months
    const paybackPeriodMonths =
      moneySavedPerMonthRupees > 0
        ? Number((packageCost / moneySavedPerMonthRupees).toFixed(1))
        : 0;

    // 12-Month Cumulative Savings Line Chart Data
    const monthly12ChartData = [];
    let runningCumulativeSaved = 0;

    for (let month = 1; month <= 12; month++) {
      runningCumulativeSaved += moneySavedPerMonthRupees;
      const netProfitOrLoss = runningCumulativeSaved - packageCost;

      monthly12ChartData.push({
        month: `M${month}`,
        monthLabel: `Month ${month}`,
        cumulativeSavedRupees: runningCumulativeSaved,
        cumulativeSavedLakh: Number((runningCumulativeSaved / 100000).toFixed(2)),
        netCashflowRupees: netProfitOrLoss,
        netCashflowLakh: Number((netProfitOrLoss / 100000).toFixed(2)),
        capexBaselineLakh: Number((packageCost / 100000).toFixed(2)),
      });
    }

    return {
      totalLostPowderGeneratedKg,
      currentEscapedDustKg,
      newEscapedDustKg,
      powderSavedPerMonthKg: Number(powderSavedPerMonthKg.toFixed(1)),
      moneySavedPerMonthRupees,
      moneySavedPerYearRupees,
      paybackPeriodMonths,
      paybackPeriodDays: Math.round(paybackPeriodMonths * 30),
      monthly12ChartData,
      breakEvenMonth: Math.ceil(paybackPeriodMonths),
      netFirstYearProfitRupees: moneySavedPerYearRupees - packageCost,
    };
  }, [
    monthlyPigmentConsumptionKg,
    pigmentCostPerKg,
    currentPowderLossPercent,
    selectedPackage,
  ]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white font-['Poppins',sans-serif]">
            Dust Control Return on Investment (ROI) Calculator
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Model exact monthly raw material savings, capital payback, and 12-month cashflow curves for GK Polymers
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleResetDefaults}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-xl transition-colors shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            <span>Reset Inputs</span>
          </button>
        </div>
      </div>

      {/* Mandatory 4 Key Output Cards on Dark Canvas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Output 1: Powder Saved Per Month */}
        <div
          onClick={() => setIsScheduleModalOpen(true)}
          className="bg-[#0B1120]/80 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between hover:border-emerald-500/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Monthly Material Reclaimed
            </span>
            <div className="w-8 h-8 rounded-lg bg-teal-950/60 text-teal-400 border border-teal-800/60 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-white font-mono tabular-nums">
              {calculation.powderSavedPerMonthKg.toLocaleString()}
            </span>
            <span className="text-sm font-bold text-slate-400">kg/month</span>
          </div>
          <span className="text-[11px] text-teal-400 font-semibold mt-1 block">
            ~{((calculation.powderSavedPerMonthKg * 12) / 1000).toFixed(1)} metric tons/year reclaimed
          </span>
        </div>

        {/* Output 2: Money Saved Per Month */}
        <div
          onClick={() => setIsScheduleModalOpen(true)}
          className="bg-[#0B1120]/80 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between hover:border-emerald-500/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Money Saved / Month
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-950/60 text-emerald-400 border border-emerald-800/60 flex items-center justify-center">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-emerald-400 font-mono tabular-nums">
              ₹{calculation.moneySavedPerMonthRupees.toLocaleString('en-IN')}
            </span>
          </div>
          <span className="text-[11px] text-emerald-300 font-semibold mt-1 block">
            Direct monthly raw material reclaim
          </span>
        </div>

        {/* Output 3: Money Saved Per Year */}
        <div
          onClick={() => setIsScheduleModalOpen(true)}
          className="bg-[#0B1120]/80 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between hover:border-emerald-500/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Money Saved / Year
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-950/60 text-emerald-400 border border-emerald-800/60 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-emerald-400 font-mono tabular-nums">
              ₹{(calculation.moneySavedPerYearRupees / 100000).toFixed(2)}
            </span>
            <span className="text-xs font-semibold text-slate-400">Lakh / yr</span>
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            Net Yr 1 Profit: ₹{(calculation.netFirstYearProfitRupees / 100000).toFixed(2)} Lakh
          </span>
        </div>

        {/* Output 4: Payback Period */}
        <div
          onClick={() => setIsScheduleModalOpen(true)}
          className="bg-emerald-950/40 rounded-2xl p-5 border border-emerald-900 shadow-xl flex flex-col justify-between hover:border-emerald-500/60 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-emerald-300 uppercase tracking-wider block">
              Payback Period
            </span>
            <div className="w-8 h-8 rounded-lg bg-slate-900 text-emerald-400 border border-slate-800 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-emerald-400 font-mono tabular-nums">
              {calculation.paybackPeriodMonths}
            </span>
            <span className="text-sm font-bold text-emerald-300">Months</span>
          </div>
          <span className="text-[11px] text-emerald-300 font-bold mt-1 block">
            Full CapEx returned in ~{calculation.paybackPeriodDays} days
          </span>
        </div>
      </div>

      {/* Main 2-Column Split: Inputs Form (Left) & 12-Month Cumulative Chart (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Form Inputs on Dark Canvas */}
        <div className="lg:col-span-5 bg-[#0B1120]/80 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <div>
                <h3 className="text-base font-bold text-white font-['Poppins',sans-serif]">
                  Production & Economic Inputs
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Adjust inputs to recalculate plant payback instantly
                </p>
              </div>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-900 text-emerald-400 border border-slate-800">
                Real-Time
              </span>
            </div>

            <div className="space-y-4 text-xs">
              {/* Input 1: Monthly Pigment Consumption (kg) */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="font-semibold text-slate-300">
                    Monthly Pigment Consumption:
                  </label>
                  <span className="font-mono font-bold text-white text-sm">
                    {monthlyPigmentConsumptionKg.toLocaleString()} kg
                  </span>
                </div>
                <input
                  type="range"
                  min="10000"
                  max="150000"
                  step="5000"
                  value={monthlyPigmentConsumptionKg}
                  onChange={(e) => setMonthlyPigmentConsumptionKg(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#10b981]"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>10,000 kg</span>
                  <span>60,000 kg (Baseline)</span>
                  <span>150,000 kg</span>
                </div>
              </div>

              {/* Input 2: Pigment Cost Per Kg (₹) */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="font-semibold text-slate-300">
                    Pigment Cost Per Kg (₹):
                  </label>
                  <span className="font-mono font-bold text-emerald-400 text-sm">
                    ₹{pigmentCostPerKg} / kg
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-2">
                  <button
                    type="button"
                    onClick={setWhitePreset}
                    className={`py-1.5 px-2 rounded-lg border text-[11px] font-semibold transition-all ${
                      pigmentCostPerKg === 285
                        ? 'border-emerald-500 bg-emerald-950/40 text-emerald-200'
                        : 'border-slate-800 hover:bg-slate-900 text-slate-400'
                    }`}
                  >
                    White TiO2 (₹285)
                  </button>
                  <button
                    type="button"
                    onClick={setBlackPreset}
                    className={`py-1.5 px-2 rounded-lg border text-[11px] font-semibold transition-all ${
                      pigmentCostPerKg === 165
                        ? 'border-cyan-500 bg-slate-900 text-cyan-200'
                        : 'border-slate-800 hover:bg-slate-900 text-slate-400'
                    }`}
                  >
                    Black Carbon (₹165)
                  </button>
                  <button
                    type="button"
                    onClick={setBlendedPreset}
                    className={`py-1.5 px-2 rounded-lg border text-[11px] font-semibold transition-all ${
                      pigmentCostPerKg === 237
                        ? 'border-teal-500 bg-teal-950/40 text-teal-200'
                        : 'border-slate-800 hover:bg-slate-900 text-slate-400'
                    }`}
                  >
                    Blended (₹237)
                  </button>
                </div>

                <input
                  type="number"
                  min="50"
                  max="1000"
                  value={pigmentCostPerKg}
                  onChange={(e) => setPigmentCostPerKg(Math.max(1, Number(e.target.value)))}
                  className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-white font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                />
              </div>

              {/* Input 3: Current Powder Loss (%) */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="font-semibold text-slate-300">
                    Current Powder Loss (%):
                  </label>
                  <span className="font-mono font-bold text-rose-400 text-sm">
                    {currentPowderLossPercent}%
                  </span>
                </div>
                <input
                  type="range"
                  min="1.0"
                  max="8.0"
                  step="0.1"
                  value={currentPowderLossPercent}
                  onChange={(e) => setCurrentPowderLossPercent(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>1.0%</span>
                  <span>3.5% (Typical Loss)</span>
                  <span>8.0% (Severe)</span>
                </div>
              </div>

              {/* Input 4: Selected Upgrade Package */}
              <div>
                <label className="font-semibold text-slate-300 block mb-1.5">
                  Selected Upgrade Package:
                </label>
                <div className="space-y-2">
                  {UPGRADE_PACKAGES.map((pkg) => {
                    const isSelected = selectedPackageId === pkg.id;
                    return (
                      <div
                        key={pkg.id}
                        onClick={() => setSelectedPackageId(pkg.id)}
                        className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          isSelected
                            ? 'border-emerald-500 bg-emerald-950/40 ring-1 ring-emerald-500/30 shadow-xs'
                            : 'border-slate-800 hover:bg-slate-900'
                        }`}
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white">{pkg.name}</span>
                            {pkg.badge && (
                              <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                                pkg.badge === 'Best Value' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300'
                              }`}>
                                {pkg.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                            {pkg.description}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-mono font-bold text-white block text-xs">
                            ₹{(pkg.packageCostRupees / 100000).toFixed(2)} L
                          </span>
                          <span className="text-[10px] text-emerald-400 font-bold">
                            {pkg.efficiencyPercent}% Capture
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsScheduleModalOpen(true)}
            className="w-full py-2.5 px-4 bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-200 font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-xs"
          >
            <FileText className="w-4 h-4 text-teal-400" />
            <span>View 12-Month Amortization Ledger</span>
          </button>
        </div>

        {/* Right Column: 12-Month Cumulative Savings Line Chart on Dark Canvas */}
        <div className="lg:col-span-7 bg-[#0B1120]/80 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="text-base font-bold text-white font-['Poppins',sans-serif]">
                  12-Month Cumulative Savings & Break-Even Curve
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Tracking cumulative raw material recovery vs initial capital expenditure
                </p>
              </div>

              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-emerald-400" />
                  <span className="text-slate-300 font-medium">Cumulative Savings</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-teal-400" />
                  <span className="text-slate-300 font-medium">Net Profit Curve</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 border-t border-dashed border-slate-500" />
                  <span className="text-slate-400 font-medium">CapEx</span>
                </div>
              </div>
            </div>

            {/* Recharts Line Chart */}
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={calculation.monthly12ChartData}
                  margin={{ top: 15, right: 20, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11, fill: '#94a3b8' }}
                    stroke="#334155"
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#94a3b8' }}
                    stroke="#334155"
                    unit=" L"
                  />
                  <ReferenceLine
                    y={calculation.monthly12ChartData[0]?.capexBaselineLakh}
                    stroke="#64748b"
                    strokeDasharray="4 4"
                    label={{
                      value: `CapEx: ₹${(selectedPackage.packageCostRupees / 100000).toFixed(2)}L`,
                      position: 'top',
                      fill: '#94a3b8',
                      fontSize: 10,
                    }}
                  />
                  <ReferenceLine
                    y={0}
                    stroke="#334155"
                  />
                  <Tooltip
                    formatter={(val: any, name: any) => [
                      `₹${Number(val || 0)} Lakh`,
                      name === 'cumulativeSavedLakh'
                        ? 'Gross Pigment Saved'
                        : name === 'netCashflowLakh'
                        ? 'Net Profit (After CapEx)'
                        : 'CapEx Level',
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
                  <Line
                    type="monotone"
                    dataKey="cumulativeSavedLakh"
                    name="Gross Savings (₹ Lakh)"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ r: 4, fill: '#10b981' }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="netCashflowLakh"
                    name="Net Cashflow (₹ Lakh)"
                    stroke="#0d9488"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: '#0d9488' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <span className="text-slate-300">
                Break-even occurs in <strong className="text-white font-bold">Month {calculation.breakEvenMonth}</strong> (~{calculation.paybackPeriodDays} days).
              </span>
            </div>
            <div className="font-semibold text-slate-300">
              Year 1 Net Positive Cashflow: <strong className="text-emerald-400 font-mono font-bold">₹{(calculation.netFirstYearProfitRupees / 100000).toFixed(2)} Lakh</strong>
            </div>
          </div>
        </div>
      </div>

      {/* 12-Month Amortization Ledger Modal on Dark Canvas */}
      {isScheduleModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B1120] text-slate-200 rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-700 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsScheduleModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-emerald-400 border border-slate-800 flex items-center justify-center">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-['Poppins',sans-serif]">
                    12-Month Capital Amortization & Cashflow Ledger
                  </h3>
                  <p className="text-xs text-slate-400">
                    {selectedPackage.name} · CapEx: ₹{selectedPackage.packageCostRupees.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto max-h-72">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="sticky top-0 bg-slate-900 border-b border-slate-800 text-slate-400 font-semibold uppercase">
                    <tr>
                      <th className="py-2.5 px-3">Month</th>
                      <th className="py-2.5 px-3 text-right">Powder Reclaimed</th>
                      <th className="py-2.5 px-3 text-right">Monthly Saved</th>
                      <th className="py-2.5 px-3 text-right">Cumulative Saved</th>
                      <th className="py-2.5 px-3 text-right">Net Cashflow</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {calculation.monthly12ChartData.map((row, idx) => {
                      const isPositive = row.netCashflowRupees >= 0;
                      return (
                        <tr key={idx} className={idx + 1 === calculation.breakEvenMonth ? 'bg-emerald-950/40' : ''}>
                          <td className="py-2 px-3 font-semibold text-slate-200">
                            Month {idx + 1}
                            {idx + 1 === calculation.breakEvenMonth && (
                              <span className="ml-2 text-[10px] bg-emerald-600 text-white px-1.5 py-0.5 rounded-full font-bold">
                                Break-Even
                              </span>
                            )}
                          </td>
                          <td className="py-2 px-3 text-right font-mono text-slate-300">
                            {calculation.powderSavedPerMonthKg} kg
                          </td>
                          <td className="py-2 px-3 text-right font-mono text-emerald-400 font-semibold">
                            ₹{calculation.moneySavedPerMonthRupees.toLocaleString('en-IN')}
                          </td>
                          <td className="py-2 px-3 text-right font-mono text-white font-bold">
                            ₹{row.cumulativeSavedRupees.toLocaleString('en-IN')}
                          </td>
                          <td className={`py-2 px-3 text-right font-mono font-bold ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {isPositive ? '+' : ''}₹{row.netCashflowRupees.toLocaleString('en-IN')}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end">
                <button
                  onClick={() => setIsScheduleModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-white btn-primary-gradient rounded-xl shadow-xs"
                >
                  Close Schedule
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
