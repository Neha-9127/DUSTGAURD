import React, { useState, useEffect } from 'react';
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
import {
  AlertTriangle,
  AlertOctagon,
  CheckCircle2,
  Gauge,
  Play,
  Pause,
  Zap,
  Activity,
  Wind,
  Layers,
  Clock,
  ArrowRight,
  TrendingUp,
  RefreshCw,
  X,
  FileText,
  Sliders,
  Scale,
  ShieldCheck,
  ChevronRight,
  Info,
} from 'lucide-react';

interface DataPoint {
  time: string;
  dustLevel: number;
  dustLevelWhite?: number;
  dustLevelBlack?: number;
  efficiency: number;
  safeLimit: number;
}

interface LiveMonitorTabProps {
  onNavigateToSimulator?: () => void;
  onNavigateToTracker?: () => void;
  onNavigateToComparison?: () => void;
}

export const LiveMonitorTab: React.FC<LiveMonitorTabProps> = ({
  onNavigateToSimulator,
  onNavigateToTracker,
  onNavigateToComparison,
}) => {
  // Selected line: White Masterbatch (TiO2) vs Black Masterbatch (Carbon Black)
  const [activeLine, setActiveLine] = useState<'white' | 'black'>('white');
  const [isLive, setIsLive] = useState<boolean>(true);
  const [spikeTriggered, setSpikeTriggered] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'single' | 'both'>('single');

  // Diagnostic modal state for feature drilldowns
  const [activeModal, setActiveModal] = useState<'alert' | 'collector' | 'line-spec' | null>(null);

  // Peak and state tracking
  const [peakDustWhite, setPeakDustWhite] = useState<number>(13.4);
  const [peakDustBlack, setPeakDustBlack] = useState<number>(11.8);
  const [exceedCountWhite, setExceedCountWhite] = useState<number>(4);
  const [exceedCountBlack, setExceedCountBlack] = useState<number>(3);

  // Generate initial history for both lines
  const generateInitialHistory = (line: 'white' | 'black') => {
    const points: DataPoint[] = [];
    const now = Date.now();
    for (let i = 18; i >= 0; i--) {
      const timeStr = new Date(now - i * 2000).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      const baseVal = line === 'white' ? 8.2 : 7.4;
      const variance = Math.sin(i * 0.6) * 2.2 + (Math.random() - 0.5) * 1.5;
      const dust = Math.max(2.5, Math.min(16, Number((baseVal + variance).toFixed(1))));
      const eff = Number((50 + (Math.random() - 0.5) * 2.8).toFixed(1));
      points.push({
        time: timeStr,
        dustLevel: dust,
        efficiency: eff,
        safeLimit: 10,
      });
    }
    return points;
  };

  const [historyWhite, setHistoryWhite] = useState<DataPoint[]>(() =>
    generateInitialHistory('white')
  );
  const [historyBlack, setHistoryBlack] = useState<DataPoint[]>(() =>
    generateInitialHistory('black')
  );

  // Current values
  const currentHistory = activeLine === 'white' ? historyWhite : historyBlack;
  const currentPoint = currentHistory[currentHistory.length - 1] || {
    time: '--:--:--',
    dustLevel: 8.5,
    efficiency: 50.2,
    safeLimit: 10,
  };
  const currentDust = currentPoint.dustLevel;
  const currentEfficiency = currentPoint.efficiency;
  const isLimitExceeded = currentDust > 10.0;

  // Merged data for dual line view
  const combinedHistory: DataPoint[] = historyWhite.map((pt, idx) => ({
    time: pt.time,
    dustLevel: pt.dustLevel,
    dustLevelWhite: pt.dustLevel,
    dustLevelBlack: historyBlack[idx]?.dustLevel ?? 7.0,
    safeLimit: 10,
    efficiency: pt.efficiency,
  }));

  // Real-time tick every 2 seconds
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

      // Update White Line
      setHistoryWhite((prev) => {
        const last = prev[prev.length - 1]?.dustLevel || 8.5;
        let nextVal: number;
        if (spikeTriggered && activeLine === 'white') {
          nextVal = Number((12.5 + Math.random() * 2.5).toFixed(1));
        } else {
          const delta = (Math.random() - 0.48) * 1.6;
          nextVal = Math.max(3.0, Math.min(15.5, Number((last * 0.7 + (8.5 + delta) * 0.3).toFixed(1))));
        }
        const nextEff = Number((49.5 + (Math.random() - 0.5) * 2.5).toFixed(1));
        const updated = [...prev.slice(1), { time: timeStr, dustLevel: nextVal, efficiency: nextEff, safeLimit: 10 }];

        if (nextVal > peakDustWhite) setPeakDustWhite(nextVal);
        if (nextVal > 10) setExceedCountWhite((c) => c + 1);

        return updated;
      });

      // Update Black Line
      setHistoryBlack((prev) => {
        const last = prev[prev.length - 1]?.dustLevel || 7.5;
        let nextVal: number;
        if (spikeTriggered && activeLine === 'black') {
          nextVal = Number((11.8 + Math.random() * 2.8).toFixed(1));
        } else {
          const delta = (Math.random() - 0.48) * 1.4;
          nextVal = Math.max(3.2, Math.min(14.0, Number((last * 0.7 + (7.8 + delta) * 0.3).toFixed(1))));
        }
        const nextEff = Number((51.0 + (Math.random() - 0.5) * 2.2).toFixed(1));
        const updated = [...prev.slice(1), { time: timeStr, dustLevel: nextVal, efficiency: nextEff, safeLimit: 10 }];

        if (nextVal > peakDustBlack) setPeakDustBlack(nextVal);
        if (nextVal > 10) setExceedCountBlack((c) => c + 1);

        return updated;
      });

      // Clear spike after 2 cycles
      if (spikeTriggered) {
        setSpikeTriggered(false);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isLive, spikeTriggered, activeLine, peakDustWhite, peakDustBlack]);

  const triggerSpike = () => {
    setSpikeTriggered(true);
  };

  // Semi-circle SVG Gauge Math (0 to 20 mg/m³)
  const maxScale = 20;
  const clampedValue = Math.min(maxScale, Math.max(0, currentDust));
  const needleAngle = -90 + (clampedValue / maxScale) * 180;

  return (
    <div className="space-y-6">
      {/* Top Header & Line Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-white font-['Poppins',sans-serif]">
              Live Mixing Bay Dust Monitoring
            </h2>
            <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-900 text-emerald-400 border border-slate-800 shadow-inner">
              <span className={`w-2 h-2 rounded-full ${isLive ? 'bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]' : 'bg-slate-500'}`} />
              <span>{isLive ? 'Live Sensor Feed (2s)' : 'Feed Paused'}</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time optical particulate sensors at GK Polymers compounding mixer intake hoods
          </p>
        </div>

        {/* Line Switcher Toggle + Live Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Line Switcher Toggle */}
          <div className="flex items-center p-1 bg-slate-900 rounded-xl border border-slate-800 shadow-inner">
            <button
              onClick={() => setActiveLine('white')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeLine === 'white'
                  ? 'bg-slate-800 text-white shadow-xs border border-slate-700'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-slate-200 border border-slate-400" />
              <span>White Masterbatch (TiO2)</span>
            </button>
            <button
              onClick={() => setActiveLine('black')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeLine === 'black'
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800 shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
              <span>Black Masterbatch (Carbon)</span>
            </button>
          </div>

          {/* Pause / Resume Button */}
          <button
            onClick={() => setIsLive(!isLive)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-xl transition-colors shadow-xs"
            title={isLive ? 'Pause live polling' : 'Resume live polling'}
          >
            {isLive ? <Pause className="w-3.5 h-3.5 text-slate-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
            <span>{isLive ? 'Pause' : 'Resume'}</span>
          </button>

          {/* Simulate Charging Dust Spike Button */}
          <button
            onClick={triggerSpike}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-amber-300 bg-amber-950/70 hover:bg-amber-900/80 border border-amber-800/80 rounded-xl transition-all active:scale-95 shadow-xs"
            title="Simulate sudden dust puff during powder dumping into mixer"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Simulate Powder Dump Spike</span>
          </button>
        </div>
      </div>

      {/* Mandatory Dynamic Alert Panel with Click-to-Inspect Action */}
      <div
        className={`rounded-2xl p-5 border transition-all duration-300 shadow-xl ${
          isLimitExceeded
            ? 'bg-rose-950/60 border-rose-800/80 text-rose-200 ring-1 ring-rose-500/30'
            : 'bg-emerald-950/50 border-emerald-800/70 text-emerald-200 ring-1 ring-emerald-500/30'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-lg ${
                isLimitExceeded ? 'bg-rose-600 text-white animate-bounce shadow-rose-900/50' : 'bg-emerald-600 text-white shadow-emerald-900/50'
              }`}
            >
              {isLimitExceeded ? <AlertOctagon className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-base font-extrabold tracking-tight text-white">
                  {isLimitExceeded
                    ? `CRITICAL ALERT: Dust Concentration Exceeded Safe Limit (${currentDust} mg/m³ > 10.0 mg/m³)`
                    : `NORMAL STATUS: Dust Concentration Within Occupational Limit (${currentDust} mg/m³ ≤ 10.0 mg/m³)`}
                </span>
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full font-mono ${
                    isLimitExceeded ? 'bg-rose-900/80 text-rose-300 border border-rose-700' : 'bg-emerald-900/80 text-emerald-300 border border-emerald-700'
                  }`}
                >
                  {isLimitExceeded ? 'NON-COMPLIANT' : 'COMPLIANT'}
                </span>
              </div>

              <p className="text-xs mt-1 leading-relaxed text-slate-300 max-w-4xl">
                {isLimitExceeded
                  ? activeLine === 'white'
                    ? 'Titanium Dioxide (TiO2) sub-micron pigment plume detected at Line 1 mixer mouth. Existing 50% capture hood cannot contain the thermal plume during manual bag charging, venting airborne pigment into the operator bay.'
                    : 'Carbon Black (N330) fluffy soot plume detected at Line 2 Banbury hopper. Existing non-pulsed cloth bag filter is experiencing cake blinding, allowing respirable dust to exceed 10.0 mg/m³.'
                  : `Ambient extraction in ${
                      activeLine === 'white' ? 'White Masterbatch Line 1' : 'Black Masterbatch Line 2'
                    } is currently within the 10.0 mg/m³ threshold. However, collector capture efficiency is only ~${currentEfficiency}%, wasting ~68 kg/day of virgin polymer pigment.`}
              </p>
            </div>
          </div>

          {/* Interactive Feature Actions */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0 self-end lg:self-center">
            <button
              onClick={() => setActiveModal('alert')}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold bg-slate-900 text-slate-200 hover:text-white border border-slate-700 hover:border-emerald-500 rounded-xl shadow-xs transition-all active:scale-95"
            >
              <Info className="w-3.5 h-3.5 text-teal-400" />
              <span>Inspection Details</span>
            </button>
            {isLimitExceeded ? (
              <button
                onClick={onNavigateToSimulator}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-500 rounded-xl shadow-md transition-all active:scale-95"
              >
                <span>Mitigate With Upgrades</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={onNavigateToSimulator}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white btn-primary-gradient rounded-xl shadow-md transition-all active:scale-95"
              >
                <span>Simulate 88%+ Solution</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Grid: Gauge & Collector Efficiency Meter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Dust Concentration Gauge with Green, Amber, Red Zones */}
        <div className="lg:col-span-5 bg-[#0B1120]/80 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div>
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Airborne Particulate Gauge
                </span>
                <h3 className="text-base font-bold text-white font-['Poppins',sans-serif]">
                  Dust Concentration (mg/m³)
                </h3>
              </div>
              <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400">
                <Gauge className="w-4 h-4" />
              </div>
            </div>

            <p className="text-xs text-slate-400 mb-4">
              Real-time optical probe at mixer hood intake. CPCB & OSHA safe occupational limit: <strong className="text-slate-200">10.0 mg/m³</strong>.
            </p>

            {/* Custom SVG Semi-Circular Gauge */}
            <div className="relative flex flex-col items-center justify-center my-2">
              <svg viewBox="0 0 200 125" className="w-64 sm:w-72 overflow-visible">
                {/* Green Zone: 0 to 6 mg/m³ */}
                <path
                  d="M 20 100 A 80 80 0 0 1 52.98 35.28"
                  fill="none"
                  stroke="#16a34a"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                {/* Amber Zone: 6 to 10 mg/m³ */}
                <path
                  d="M 52.98 35.28 A 80 80 0 0 1 100 20"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="14"
                />
                {/* Red Zone: 10 to 20 mg/m³ */}
                <path
                  d="M 100 20 A 80 80 0 0 1 180 100"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="14"
                  strokeLinecap="round"
                />

                {/* Safe Limit 10 mg/m³ Tick Marker */}
                <line
                  x1="100"
                  y1="10"
                  x2="100"
                  y2="28"
                  stroke="#f87171"
                  strokeWidth="3"
                />
                <text
                  x="100"
                  y="7"
                  textAnchor="middle"
                  className="text-[7.5px] font-extrabold fill-rose-400"
                >
                  SAFE LIMIT 10 mg/m³
                </text>

                {/* Gauge Needle */}
                <g
                  transform={`rotate(${needleAngle}, 100, 100)`}
                  className="transition-transform duration-500 ease-out"
                >
                  <polygon
                    points="97,100 103,100 100.8,24 99.2,24"
                    fill="#38bdf8"
                  />
                  <circle cx="100" cy="100" r="7" fill="#38bdf8" />
                  <circle cx="100" cy="100" r="3" fill="#0f172a" />
                </g>

                {/* Labels around the arc */}
                <text x="18" y="116" textAnchor="middle" className="text-[9px] font-bold fill-emerald-400">0</text>
                <text x="52" y="28" textAnchor="middle" className="text-[8px] font-semibold fill-amber-400">6 (Warn)</text>
                <text x="182" y="116" textAnchor="middle" className="text-[9px] font-bold fill-rose-400">20</text>
              </svg>

              {/* Digital Readout */}
              <div className="text-center -mt-3">
                <div className="flex items-baseline justify-center gap-1">
                  <span
                    className={`text-4xl font-extrabold font-mono tracking-tight tabular-nums ${
                      currentDust > 10
                        ? 'text-rose-400 animate-pulse'
                        : currentDust > 6
                        ? 'text-amber-400'
                        : 'text-emerald-400'
                    }`}
                  >
                    {currentDust.toFixed(1)}
                  </span>
                  <span className="text-sm font-bold text-slate-400">mg/m³</span>
                </div>

                <div className="mt-1 flex items-center justify-center gap-1.5 text-xs font-semibold">
                  <span
                    className={`inline-block w-2.5 h-2.5 rounded-full ${
                      currentDust > 10 ? 'bg-rose-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]' : currentDust > 6 ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]' : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]'
                    }`}
                  />
                  <span className="text-slate-300">
                    {currentDust > 10
                      ? 'Critical Limit Exceeded'
                      : currentDust > 6
                      ? 'Elevated Warning Level'
                      : 'Safe Occupational Level'}
                  </span>
                </div>
              </div>
            </div>

            {/* Zone legend */}
            <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-800 text-center text-[11px]">
              <div className="p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-800/40">
                <span className="font-bold text-emerald-400 block">Green (0 - 6)</span>
                <span className="text-emerald-300 text-[10px]">Safe Normal</span>
              </div>
              <div className="p-1.5 rounded-lg bg-amber-950/40 border border-amber-800/40">
                <span className="font-bold text-amber-400 block">Amber (6 - 10)</span>
                <span className="text-amber-300 text-[10px]">Warning Zone</span>
              </div>
              <div className="p-1.5 rounded-lg bg-rose-950/40 border border-rose-800/40">
                <span className="font-bold text-rose-400 block">Red (&gt; 10)</span>
                <span className="text-rose-300 text-[10px]">Non-Compliant</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Collector Efficiency Meter (~50%) & Telemetry */}
        <div className="lg:col-span-7 space-y-6">
          {/* Collector Efficiency Meter Card */}
          <div className="bg-[#0B1120]/80 rounded-2xl p-6 border border-slate-800 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Active Dust Collector Health
                </span>
                <h3 className="text-base font-bold text-white font-['Poppins',sans-serif] mt-0.5">
                  Collector Capture Efficiency
                </h3>
              </div>
              <button
                onClick={() => setActiveModal('collector')}
                className="text-xs text-teal-400 hover:text-white font-semibold flex items-center gap-1"
              >
                <span>View Diagnostics</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-extrabold text-amber-400 font-mono tracking-tight">
                  {currentEfficiency.toFixed(1)}%
                </span>
                <div className="text-xs text-slate-400">
                  <span className="font-semibold text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800/60">
                    Existing Collector (Deficient)
                  </span>
                  <div className="mt-1">50% of airborne powder escapes filter bags</div>
                </div>
              </div>

              <button
                onClick={onNavigateToComparison}
                className="px-3.5 py-2 text-xs font-bold text-white btn-primary-gradient rounded-xl shadow-xs transition-all active:scale-95 shrink-0"
              >
                Compare Upgrade Packages
              </button>
            </div>

            {/* Animated Efficiency Progress Bar */}
            <div className="mt-4">
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-400">Current Capture: ~50%</span>
                <span className="text-emerald-400 font-bold">Low-Cost Target: 88% - 95%</span>
              </div>
              <div className="w-full h-3.5 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800 relative">
                <div
                  className="h-full bg-amber-500 rounded-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(245,158,11,0.5)]"
                  style={{ width: `${currentEfficiency}%` }}
                />
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-emerald-400 z-10 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                  style={{ left: '88%' }}
                  title="Target efficiency with low-cost package"
                />
              </div>
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>0% (No suction)</span>
                <span>50% (Current baghouse)</span>
                <span className="text-emerald-400 font-bold">88% (Upgrade Target)</span>
                <span>100% (Theoretical max)</span>
              </div>
            </div>
          </div>

          {/* Line Telemetry Card */}
          <div className="bg-[#0B1120]/80 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-white">
                Active Line: {activeLine === 'white' ? 'White Masterbatch (Line 1)' : 'Black Masterbatch (Line 2)'}
              </span>
              <button
                onClick={() => setActiveModal('line-spec')}
                className="text-[11px] text-teal-400 hover:underline font-mono"
              >
                Formula: {activeLine === 'white' ? 'TiO2 60% in LLDPE' : 'Carbon Black 45% in LDPE'} →
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-slate-400 text-[10px] uppercase block">Peak Dust Today</span>
                <span className="font-mono font-bold text-white text-sm tabular-nums">
                  {activeLine === 'white' ? peakDustWhite.toFixed(1) : peakDustBlack.toFixed(1)} mg/m³
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-slate-400 text-[10px] uppercase block">Exceed Events</span>
                <span className="font-mono font-bold text-rose-400 text-sm tabular-nums">
                  {activeLine === 'white' ? exceedCountWhite : exceedCountBlack} times
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-slate-400 text-[10px] uppercase block">Pigment Unit Cost</span>
                <span className="font-mono font-bold text-white text-sm tabular-nums">
                  {activeLine === 'white' ? '₹285/kg' : '₹165/kg'}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-slate-400 text-[10px] uppercase block">Daily Scrap Value</span>
                <span className="font-mono font-bold text-emerald-400 text-sm tabular-nums">
                  {activeLine === 'white' ? '₹15,390' : '₹5,280'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Line Chart of Dust Level Over Time on Dark Canvas */}
      <div className="bg-[#0B1120]/80 rounded-2xl p-6 border border-slate-800 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-white font-['Poppins',sans-serif]">
                Live Dust Concentration Trend Over Time
              </h3>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 text-emerald-400 border border-slate-800">
                Last 40s (2s Intervals)
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Continuously plotting particulate levels against CPCB 10 mg/m³ occupational exposure limit
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs">
            {/* View Mode Toggle */}
            <div className="flex items-center bg-slate-900 p-0.5 rounded-lg border border-slate-800">
              <button
                onClick={() => setViewMode('single')}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all ${
                  viewMode === 'single' ? 'bg-slate-800 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                Active Line
              </button>
              <button
                onClick={() => setViewMode('both')}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all ${
                  viewMode === 'both' ? 'bg-slate-800 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                Both Lines
              </button>
            </div>

            {/* Chart Legend */}
            <div className="hidden sm:flex items-center gap-4 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-slate-100 border-2 border-slate-500" />
                <span className="text-slate-300 font-semibold">White TiO2</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-slate-700 border border-slate-500" />
                <span className="text-slate-300 font-semibold">Black Carbon</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-0.5 border-t-2 border-dashed border-rose-500" />
                <span className="text-rose-400 font-bold">10 mg/m³ Limit</span>
              </div>
            </div>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={viewMode === 'both' ? combinedHistory : currentHistory}
              margin={{ top: 15, right: 20, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                stroke="#334155"
              />
              <YAxis
                domain={[0, 18]}
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                stroke="#334155"
                unit=" mg"
              />
              <ReferenceLine
                y={10}
                stroke="#ef4444"
                strokeDasharray="4 4"
                strokeWidth={2}
                label={{
                  value: 'Safe Limit: 10 mg/m³',
                  position: 'insideTopRight',
                  fill: '#f87171',
                  fontSize: 11,
                  fontWeight: 'bold',
                }}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-[#020617] text-white p-3 rounded-xl shadow-2xl text-xs space-y-1.5 border border-slate-800">
                        <p className="font-bold text-slate-300">Timestamp: {label}</p>
                        {payload.map((item: any, idx: number) => {
                          const val = Number(item.value || 0);
                          const isOver = val > 10;
                          return (
                            <div key={idx} className="flex items-center justify-between gap-4">
                              <span className="text-slate-400">{item.name || 'Dust Level'}:</span>
                              <span className={`font-mono font-bold ${isOver ? 'text-rose-400' : 'text-emerald-400'}`}>
                                {val.toFixed(1)} mg/m³
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    );
                  }
                  return null;
                }}
              />
              {viewMode === 'both' ? (
                <>
                  <Line
                    type="monotone"
                    name="White Masterbatch (TiO2)"
                    dataKey="dustLevelWhite"
                    stroke="#e2e8f0"
                    strokeWidth={3}
                    dot={{
                      r: 4,
                      fill: '#ffffff',
                      stroke: '#475569',
                      strokeWidth: 2,
                    }}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    name="Black Masterbatch (Carbon)"
                    dataKey="dustLevelBlack"
                    stroke="#38bdf8"
                    strokeWidth={3}
                    dot={{
                      r: 4,
                      fill: '#0f172a',
                      stroke: '#38bdf8',
                      strokeWidth: 2,
                    }}
                    isAnimationActive={false}
                  />
                </>
              ) : (
                <Line
                  type="monotone"
                  name={activeLine === 'white' ? 'White Masterbatch (TiO2)' : 'Black Masterbatch (Carbon)'}
                  dataKey="dustLevel"
                  stroke={activeLine === 'white' ? '#e2e8f0' : '#38bdf8'}
                  strokeWidth={3}
                  dot={{
                    r: 4,
                    fill: activeLine === 'white' ? '#ffffff' : '#0f172a',
                    stroke: activeLine === 'white' ? '#475569' : '#38bdf8',
                    strokeWidth: 2,
                  }}
                  activeDot={{ r: 6 }}
                  isAnimationActive={false}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Interactive Detail Modal: Dark Theme */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B1120] text-slate-200 rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-700 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            {activeModal === 'alert' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isLimitExceeded ? 'bg-rose-950 text-rose-400 border border-rose-800' : 'bg-emerald-950 text-emerald-400 border border-emerald-800'}`}>
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-['Poppins',sans-serif]">
                      Air Quality Diagnostic & Surge Protocol
                    </h3>
                    <p className="text-xs text-slate-400">GK Polymers Masterbatch Mixing Station 02</p>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Current Reading:</span>
                    <span className="font-mono font-bold text-white">{currentDust.toFixed(1)} mg/m³</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Safe Exposure Limit:</span>
                    <span className="font-mono font-bold text-rose-400">10.0 mg/m³ (CPCB & OSHA TWA)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Primary Pigment at Bay:</span>
                    <span className="font-bold text-slate-200">{activeLine === 'white' ? 'Titanium Dioxide (TiO2 Rutile)' : 'Carbon Black (High Dispersion N330)'}</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-200 mb-1">Standard Operating Remediation (SOP):</h4>
                  <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                    <li>Ramp down high-shear mixer speed to 300 RPM during initial powder charging.</li>
                    <li>Inspect flexible canvas sleeve at hopper mouth for leakage or clamp loosening.</li>
                    <li>Verify differential pressure gauge on baghouse; trigger manual compressed air pulse if blinded.</li>
                    <li>Retrofit with flanged negative-pressure hood to capture thermal vortex before bay dispersion.</li>
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                  <button
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-400 hover:bg-slate-800 rounded-xl"
                  >
                    Dismiss
                  </button>
                  <button
                    onClick={() => {
                      setActiveModal(null);
                      if (onNavigateToSimulator) onNavigateToSimulator();
                    }}
                    className="px-4 py-2 text-xs font-bold text-white btn-primary-gradient rounded-xl shadow-xs"
                  >
                    Simulate Low-Cost Upgrades
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'collector' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-950 text-amber-400 border border-amber-800 flex items-center justify-center">
                    <Sliders className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-['Poppins',sans-serif]">
                      Dust Collector Capture Deficiency Analysis
                    </h3>
                    <p className="text-xs text-slate-400">Technical Breakdown of Existing 50% Capture Efficiency</p>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  The existing dust extraction unit uses standard non-pulsed cloth bags. The fine particle size of <strong className="text-white">TiO2 (0.2 - 0.3 µm)</strong> and <strong className="text-white">Carbon Black (&lt;0.1 µm)</strong> rapidly blinds the fabric pores, creating high back-pressure that drops face suction velocity from 2.5 m/s down to 0.9 m/s.
                </p>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-rose-950/40 border border-rose-900 rounded-xl">
                    <span className="font-bold text-rose-300 block">Existing System</span>
                    <span className="text-slate-400">50% Capture Efficiency</span>
                    <span className="text-[11px] text-rose-400 block mt-1">~68 kg virgin powder lost/day</span>
                  </div>
                  <div className="p-3 bg-emerald-950/40 border border-emerald-900 rounded-xl">
                    <span className="font-bold text-emerald-300 block">Engineered Upgrade</span>
                    <span className="text-slate-400">88% - 95% Efficiency</span>
                    <span className="text-[11px] text-emerald-400 block mt-1">Saves ₹2.48 Lakhs/month</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                  <button
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-400 hover:bg-slate-800 rounded-xl"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setActiveModal(null);
                      if (onNavigateToComparison) onNavigateToComparison();
                    }}
                    className="px-4 py-2 text-xs font-bold text-white btn-primary-gradient rounded-xl shadow-xs"
                  >
                    Compare Solutions
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'line-spec' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-emerald-400 border border-slate-800 flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-['Poppins',sans-serif]">
                      Masterbatch Formulation Specifications
                    </h3>
                    <p className="text-xs text-slate-400">GK Polymers Recipe Quality Standards</p>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                    <span className="font-bold text-white block">White Masterbatch Bay (Line 1):</span>
                    <p className="text-slate-300">
                      Formulation: 60% Rutile TiO2 in LLDPE carrier. Micronized particle size requires high surface wetting. Bulk powder dumping causes heavy white airborne haze. Raw material cost: ₹285/kg.
                    </p>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                    <span className="font-bold text-white block">Black Masterbatch Bay (Line 2):</span>
                    <p className="text-slate-300">
                      Formulation: 45% Carbon Black N330 in LDPE carrier. Fluffy sub-micron soot clings to surfaces. Cross-contamination into white lines causes instant customer batch rejections. Raw material cost: ₹165/kg.
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                  <button
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-400 hover:bg-slate-800 rounded-xl"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setActiveModal(null);
                      if (onNavigateToTracker) onNavigateToTracker();
                    }}
                    className="px-4 py-2 text-xs font-bold text-white btn-primary-gradient rounded-xl shadow-xs"
                  >
                    View Batch Waste Ledger
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
