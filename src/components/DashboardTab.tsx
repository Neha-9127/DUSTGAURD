import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  BarChart,
  Bar,
} from 'recharts';
import {
  AlertTriangle,
  CheckCircle2,
  TrendingDown,
  Layers,
  Wind,
  Info,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  RefreshCw,
  Gauge,
  Sparkles,
} from 'lucide-react';
import { PlantLineStatus, DailyTrend, SolutionOption } from '../types';

interface DashboardTabProps {
  lines: PlantLineStatus[];
  trends: DailyTrend[];
  onNavigateToSimulator: () => void;
  onNavigateToComparison: () => void;
  onOpenLogModal: () => void;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({
  lines,
  trends,
  onNavigateToSimulator,
  onNavigateToComparison,
  onOpenLogModal,
}) => {
  const [selectedChartMetric, setSelectedChartMetric] = useState<'kg' | 'rupees'>('kg');

  // Calculate totals
  const totalDailyLossKg = trends[trends.length - 1]?.totalLossKg || 68.4;
  const totalDailyValueRupees = trends[trends.length - 1]?.valueLossRupees || 16880;
  const avgEfficiency = (
    lines.reduce((acc, l) => acc + l.currentCaptureEfficiency, 0) / lines.length
  ).toFixed(1);

  return (
    <div className="space-y-8">
      {/* Critical Alert Bar */}
      <div className="bg-amber-950/60 border border-amber-800/80 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-xs">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-amber-200">
                Collector Differential Pressure Alert · Line 1 (Mixer 01)
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-900/80 text-amber-300 border border-amber-700">
                118 mmWC
              </span>
            </div>
            <p className="text-xs text-amber-300/80 mt-1 leading-relaxed">
              Heavy Titanium Dioxide (TiO2) cake accumulation blinding fabric sleeves. Suction velocity dropped below 1.4 m/s. Capture efficiency has dropped to 48%, increasing airborne powder loss to 4.8 kg/hr.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
          <button
            onClick={onNavigateToSimulator}
            className="px-3.5 py-1.5 text-xs font-semibold text-amber-200 bg-amber-900/80 hover:bg-amber-800 border border-amber-700 rounded-lg transition-colors whitespace-nowrap"
          >
            Simulate Pulse-Jet Retrofit
          </button>
        </div>
      </div>

      {/* Production Mixing Lines Status */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-white font-['Poppins',sans-serif]">
              Live Mixing Bay Monitoring
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Active compounding lines at GK Polymers Plant 02
            </p>
          </div>
          <span className="text-xs font-medium text-emerald-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Live Telemetry
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {lines.map((line) => {
            const isWarning = line.status === 'warning';
            return (
              <div
                key={line.id}
                className="bg-[#0B1120]/80 rounded-2xl p-5 border border-slate-800 shadow-xl hover:border-emerald-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        {line.activeBatch}
                      </span>
                      <h3 className="text-sm font-bold text-white">
                        {line.name}
                      </h3>
                    </div>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                        isWarning
                          ? 'bg-amber-950 text-amber-300 border border-amber-800'
                          : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                      }`}
                    >
                      {isWarning ? 'Filter Blinding' : 'Nominal'}
                    </span>
                  </div>

                  <div className="text-xs font-medium text-slate-300 mb-4 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                    <span className="text-slate-500">Product:</span> {line.productType}
                  </div>

                  {/* Metrics grid */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800">
                      <span className="text-[11px] text-slate-400 block">Capture Efficiency</span>
                      <span className="text-lg font-bold text-white font-mono tabular-nums">
                        {line.currentCaptureEfficiency}%
                      </span>
                      <span className="text-[10px] text-amber-400 font-medium block">
                        -42% vs optimal
                      </span>
                    </div>
                    <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800">
                      <span className="text-[11px] text-slate-400 block">Dust Emission</span>
                      <span className="text-lg font-bold text-rose-400 font-mono tabular-nums">
                        {line.dustEmissionRateKgH} <span className="text-xs font-normal">kg/hr</span>
                      </span>
                      <span className="text-[10px] text-slate-400 block">
                        ~{Math.round(line.dustEmissionRateKgH * 8)} kg/shift
                      </span>
                    </div>
                  </div>

                  {/* Filter Differential Pressure */}
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between font-medium">
                      <span className="text-slate-400">Filter ΔP (mmWC):</span>
                      <span
                        className={`font-mono font-semibold tabular-nums ${
                          line.filterDifferentialPressure > 100
                            ? 'text-amber-400'
                            : 'text-slate-300'
                        }`}
                      >
                        {line.filterDifferentialPressure} mmWC
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                      <div
                        className={`h-full ${
                          line.filterDifferentialPressure > 100
                            ? 'bg-amber-500'
                            : 'bg-emerald-500'
                        }`}
                        style={{
                          width: `${Math.min(100, (line.filterDifferentialPressure / 140) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-mono">{line.shiftTargetKg} kg shift target</span>
                  <button
                    onClick={onNavigateToSimulator}
                    className="text-emerald-400 hover:underline font-semibold flex items-center gap-1"
                  >
                    <span>Simulate Fix</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Environmental & Financial Impact Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ambient Air Quality Gauge Card */}
        <div className="bg-[#0B1120]/80 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-white">
                Shop Floor Ambient Air Quality (PM10)
              </h3>
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                Elevated Exposure
              </span>
            </div>

            <p className="text-xs text-slate-400 mb-4">
              Breathing zone particulate concentration measured 2m from mixer feed chutes.
            </p>

            <div className="my-4">
              <div className="flex justify-between text-xs mb-1 font-mono">
                <span className="text-slate-400">Current Average:</span>
                <span className="font-bold text-amber-400">142 µg/m³</span>
              </div>
              <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                <div className="bg-amber-500 h-full rounded-full w-[71%]" />
              </div>
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>0 µg/m³</span>
                <span className="text-slate-400 font-semibold">100 (CPCB 8h Limit)</span>
                <span>200 µg/m³</span>
              </div>
            </div>

            <div className="text-xs text-slate-300 space-y-2 mt-4">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Current 50% capture exceeds ambient standard during loading peaks (185 µg/m³).</span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Simulated modular system drops shop PM10 to <strong className="text-emerald-400 font-semibold font-mono">28 µg/m³</strong>.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Raw Material Pigment Loss Value Card */}
        <div className="bg-[#0B1120]/80 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white mb-3">
              Daily Pigment Loss Breakdown
            </h3>
            
            <div className="space-y-3">
              {/* TiO2 Rutile */}
              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-slate-300 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-200 border border-slate-500" />
                    White Masterbatch (Titanium Dioxide)
                  </span>
                  <span className="font-mono font-bold text-white tabular-nums">
                    37.0 kg · ₹10,545/day
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div className="bg-slate-300 h-full w-[54%]" />
                </div>
              </div>

              {/* Carbon Black */}
              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-slate-300 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-700 border border-cyan-400" />
                    Black Masterbatch (Carbon Black N330)
                  </span>
                  <span className="font-mono font-bold text-white tabular-nums">
                    24.8 kg · ₹4,092/day
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div className="bg-cyan-500 h-full w-[36%]" />
                </div>
              </div>

              {/* Additives */}
              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-slate-300 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-400" />
                    Polymer Additives (Antioxidants/UV)
                  </span>
                  <span className="font-mono font-bold text-white tabular-nums">
                    6.6 kg · ₹2,244/day
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div className="bg-teal-400 h-full w-[10%]" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-300">Total Lost Today:</span>
            <span className="font-mono font-bold text-rose-400 text-sm tabular-nums">
              68.4 kg · ₹16,881
            </span>
          </div>
        </div>
      </div>

      {/* 7-Day Trend Analytics Chart */}
      <div className="bg-[#0B1120]/80 rounded-2xl p-6 border border-slate-800 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-white font-['Poppins',sans-serif]">
              7-Day Powder Loss & Financial Impact Trend
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Daily material lost through dust exhaust and shop floor settle
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
              <button
                onClick={() => setSelectedChartMetric('kg')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  selectedChartMetric === 'kg'
                    ? 'bg-slate-800 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Weight (kg/day)
              </button>
              <button
                onClick={() => setSelectedChartMetric('rupees')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  selectedChartMetric === 'rupees'
                    ? 'bg-slate-800 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Monetary Loss (₹)
              </button>
            </div>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {selectedChartMetric === 'kg' ? (
              <AreaChart data={trends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorWhite" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e2e8f0" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="#e2e8f0" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="colorBlack" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="colorAdd" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} stroke="#334155" />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} stroke="#334155" />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload as DailyTrend;
                      return (
                        <div className="bg-[#020617] text-white p-3 rounded-xl shadow-2xl text-xs space-y-1.5 border border-slate-800">
                          <p className="font-bold text-slate-300">Date: {label}</p>
                          <p className="text-slate-300">White TiO2 Lost: <strong className="text-white font-mono">{data.whiteBatchLossKg} kg</strong></p>
                          <p className="text-slate-300">Black Carbon Lost: <strong className="text-cyan-400 font-mono">{data.blackBatchLossKg} kg</strong></p>
                          <p className="text-slate-300">Total Lost: <strong className="text-rose-400 font-mono">{data.totalLossKg} kg</strong></p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                <Area type="monotone" dataKey="whiteBatchLossKg" name="White TiO2 (kg)" stroke="#e2e8f0" fill="url(#colorWhite)" />
                <Area type="monotone" dataKey="blackBatchLossKg" name="Black Carbon (kg)" stroke="#38bdf8" fill="url(#colorBlack)" />
                <Area type="monotone" dataKey="totalLossKg" name="Total Loss (kg)" stroke="#f43f5e" fillOpacity={0} strokeWidth={2} />
              </AreaChart>
            ) : (
              <BarChart data={trends} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} stroke="#334155" />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} stroke="#334155" unit=" ₹" />
                <Tooltip
                  formatter={(val: any) => [`₹${Number(val || 0).toLocaleString('en-IN')}`, 'Daily Monetary Scrap']}
                  contentStyle={{
                    backgroundColor: '#020617',
                    borderColor: '#334155',
                    borderRadius: '0.75rem',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                <Bar dataKey="valueLossRupees" name="Daily Monetary Scrap (₹)" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
