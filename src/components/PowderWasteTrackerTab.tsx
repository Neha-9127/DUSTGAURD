import React, { useState, useMemo } from 'react';
import {
  Scale,
  PlusCircle,
  IndianRupee,
  Layers,
  TrendingDown,
  Trash2,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  FileSpreadsheet,
  Download,
  Info,
  ArrowRight,
  Eye,
  X,
  ShieldCheck,
  Sparkles,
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
  Cell,
} from 'recharts';

export interface PowderBatchEntry {
  id: string;
  batchNumber: string;
  pigmentType: 'White (TiO2)' | 'Black (Carbon Black)';
  quantityLoadedKg: number;
  quantityInFinalMixKg: number;
  powderLostKg: number;
  powderLostPercent: number;
  valueLostRupees: number;
  timestamp: string;
}

const INITIAL_SAMPLE_BATCHES: PowderBatchEntry[] = [
  {
    id: 'BATCH-001',
    batchNumber: 'BATCH-W-841',
    pigmentType: 'White (TiO2)',
    quantityLoadedKg: 1500,
    quantityInFinalMixKg: 1446,
    powderLostKg: 54.0,
    powderLostPercent: 3.6,
    valueLostRupees: 15390,
    timestamp: '2026-10-23 06:15',
  },
  {
    id: 'BATCH-002',
    batchNumber: 'BATCH-B-318',
    pigmentType: 'Black (Carbon Black)',
    quantityLoadedKg: 1200,
    quantityInFinalMixKg: 1168,
    powderLostKg: 32.0,
    powderLostPercent: 2.67,
    valueLostRupees: 5280,
    timestamp: '2026-10-23 04:30',
  },
  {
    id: 'BATCH-003',
    batchNumber: 'BATCH-W-842',
    pigmentType: 'White (TiO2)',
    quantityLoadedKg: 2000,
    quantityInFinalMixKg: 1932,
    powderLostKg: 68.0,
    powderLostPercent: 3.4,
    valueLostRupees: 19380,
    timestamp: '2026-10-22 21:40',
  },
  {
    id: 'BATCH-004',
    batchNumber: 'BATCH-B-319',
    pigmentType: 'Black (Carbon Black)',
    quantityLoadedKg: 1600,
    quantityInFinalMixKg: 1556,
    powderLostKg: 44.0,
    powderLostPercent: 2.75,
    valueLostRupees: 7260,
    timestamp: '2026-10-22 18:25',
  },
  {
    id: 'BATCH-005',
    batchNumber: 'BATCH-W-843',
    pigmentType: 'White (TiO2)',
    quantityLoadedKg: 1800,
    quantityInFinalMixKg: 1739,
    powderLostKg: 61.0,
    powderLostPercent: 3.39,
    valueLostRupees: 17385,
    timestamp: '2026-10-22 14:10',
  },
  {
    id: 'BATCH-006',
    batchNumber: 'BATCH-B-320',
    pigmentType: 'Black (Carbon Black)',
    quantityLoadedKg: 1400,
    quantityInFinalMixKg: 1362,
    powderLostKg: 38.0,
    powderLostPercent: 2.71,
    valueLostRupees: 6270,
    timestamp: '2026-10-22 10:50',
  },
];

interface PowderWasteTrackerTabProps {
  onNavigateToSimulator?: () => void;
  onNavigateToROI?: () => void;
}

export const PowderWasteTrackerTab: React.FC<PowderWasteTrackerTabProps> = ({
  onNavigateToSimulator,
  onNavigateToROI,
}) => {
  const [batches, setBatches] = useState<PowderBatchEntry[]>(INITIAL_SAMPLE_BATCHES);
  const [selectedBatchForInspection, setSelectedBatchForInspection] = useState<PowderBatchEntry | null>(null);

  // Form State
  const [batchNumber, setBatchNumber] = useState<string>('BATCH-W-844');
  const [pigmentType, setPigmentType] = useState<'White (TiO2)' | 'Black (Carbon Black)'>('White (TiO2)');
  const [quantityLoadedStr, setQuantityLoadedStr] = useState<string>('2000');
  const [quantityFinalStr, setQuantityFinalStr] = useState<string>('1934');
  const [formError, setFormError] = useState<string | null>(null);

  // Parse numeric values
  const loadedKg = parseFloat(quantityLoadedStr) || 0;
  const finalKg = parseFloat(quantityFinalStr) || 0;

  // Real-time auto-calculation of powder lost
  const autoPowderLostKg = useMemo(() => {
    if (loadedKg <= 0 || finalKg <= 0 || finalKg > loadedKg) return 0;
    return Number((loadedKg - finalKg).toFixed(1));
  }, [loadedKg, finalKg]);

  const autoPowderLostPercent = useMemo(() => {
    if (loadedKg <= 0 || autoPowderLostKg <= 0) return 0;
    return Number(((autoPowderLostKg / loadedKg) * 100).toFixed(2));
  }, [loadedKg, autoPowderLostKg]);

  // Unit pricing: ₹285/kg for White TiO2 Rutile, ₹165/kg for Carbon Black N330
  const unitPricePerKg = pigmentType.includes('White') ? 285 : 165;
  const autoValueLostRupees = useMemo(() => {
    return Math.round(autoPowderLostKg * unitPricePerKg);
  }, [autoPowderLostKg, unitPricePerKg]);

  const handleSubmitBatch = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!batchNumber.trim()) {
      setFormError('Please enter a valid Batch Number.');
      return;
    }
    if (loadedKg <= 0) {
      setFormError('Quantity loaded must be greater than 0 kg.');
      return;
    }
    if (finalKg <= 0) {
      setFormError('Quantity in final mix must be greater than 0 kg.');
      return;
    }
    if (finalKg >= loadedKg) {
      setFormError('Quantity in final mix must be less than quantity loaded to calculate powder loss.');
      return;
    }

    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newEntry: PowderBatchEntry = {
      id: `BATCH-${Date.now()}`,
      batchNumber: batchNumber.trim().toUpperCase(),
      pigmentType,
      quantityLoadedKg: loadedKg,
      quantityInFinalMixKg: finalKg,
      powderLostKg: autoPowderLostKg,
      powderLostPercent: autoPowderLostPercent,
      valueLostRupees: autoValueLostRupees,
      timestamp: formattedDate,
    };

    setBatches((prev) => [newEntry, ...prev]);

    // Setup next suggested batch number
    const isWhite = pigmentType.includes('White');
    const nextNum = Math.floor(845 + Math.random() * 50);
    setBatchNumber(isWhite ? `BATCH-W-${nextNum}` : `BATCH-B-${nextNum - 500}`);
    setQuantityLoadedStr('2000');
    setQuantityFinalStr('1934');
  };

  const handleDeleteBatch = (id: string) => {
    setBatches((prev) => prev.filter((b) => b.id !== id));
  };

  const handleResetToSamples = () => {
    setBatches(INITIAL_SAMPLE_BATCHES);
    setBatchNumber('BATCH-W-844');
    setQuantityLoadedStr('2000');
    setQuantityFinalStr('1934');
    setFormError(null);
  };

  const handleExportCSV = () => {
    const headers = ['Batch Number,Pigment Type,Loaded (kg),Final Mix (kg),Lost (kg),Loss (%),Value Lost (INR),Timestamp'];
    const rows = batches.map(b => `"${b.batchNumber}","${b.pigmentType}",${b.quantityLoadedKg},${b.quantityInFinalMixKg},${b.powderLostKg},${b.powderLostPercent},${b.valueLostRupees},"${b.timestamp}"`);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `DustGuard_Batch_Ledger_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Aggregated Summary Statistics
  const summary = useMemo(() => {
    const totalLostKg = batches.reduce((acc, b) => acc + b.powderLostKg, 0);
    const totalValueLostRupees = batches.reduce((acc, b) => acc + b.valueLostRupees, 0);
    const totalLoadedKg = batches.reduce((acc, b) => acc + b.quantityLoadedKg, 0);

    const whiteBatches = batches.filter((b) => b.pigmentType.includes('White'));
    const blackBatches = batches.filter((b) => b.pigmentType.includes('Black'));

    const whiteLostKg = whiteBatches.reduce((acc, b) => acc + b.powderLostKg, 0);
    const whiteValueLost = whiteBatches.reduce((acc, b) => acc + b.valueLostRupees, 0);
    const whiteLoadedKg = whiteBatches.reduce((acc, b) => acc + b.quantityLoadedKg, 0);
    const whiteAvgPercent =
      whiteLoadedKg > 0 ? Number(((whiteLostKg / whiteLoadedKg) * 100).toFixed(2)) : 0;

    const blackLostKg = blackBatches.reduce((acc, b) => acc + b.powderLostKg, 0);
    const blackValueLost = blackBatches.reduce((acc, b) => acc + b.valueLostRupees, 0);
    const blackLoadedKg = blackBatches.reduce((acc, b) => acc + b.quantityLoadedKg, 0);
    const blackAvgPercent =
      blackLoadedKg > 0 ? Number(((blackLostKg / blackLoadedKg) * 100).toFixed(2)) : 0;

    const avgLossPercent =
      totalLoadedKg > 0 ? Number(((totalLostKg / totalLoadedKg) * 100).toFixed(2)) : 0;

    return {
      totalLostKg,
      totalValueLostRupees,
      totalLoadedKg,
      avgLossPercent,
      whiteBatchesCount: whiteBatches.length,
      blackBatchesCount: blackBatches.length,
      whiteLostKg,
      whiteValueLost,
      whiteAvgPercent,
      blackLostKg,
      blackValueLost,
      blackAvgPercent,
    };
  }, [batches]);

  // Bar Chart Data: White vs Black Masterbatch
  const chartComparisonData = useMemo(() => {
    return [
      {
        category: 'White Masterbatch (TiO2)',
        shortName: 'White TiO2',
        totalLostKg: Number(summary.whiteLostKg.toFixed(1)),
        avgLossKgPerBatch:
          summary.whiteBatchesCount > 0
            ? Number((summary.whiteLostKg / summary.whiteBatchesCount).toFixed(1))
            : 0,
        lossPercent: summary.whiteAvgPercent,
        valueLostRupees: summary.whiteValueLost,
        unitPrice: 285,
        type: 'white',
      },
      {
        category: 'Black Masterbatch (Carbon Black)',
        shortName: 'Black Carbon',
        totalLostKg: Number(summary.blackLostKg.toFixed(1)),
        avgLossKgPerBatch:
          summary.blackBatchesCount > 0
            ? Number((summary.blackLostKg / summary.blackBatchesCount).toFixed(1))
            : 0,
        lossPercent: summary.blackAvgPercent,
        valueLostRupees: summary.blackValueLost,
        unitPrice: 165,
        type: 'black',
      },
    ];
  }, [summary]);

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white font-['Poppins',sans-serif]">
            Powder Waste Tracker & Batch Ledger
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Log raw pigment charging vs finished compounded yield to track physical loss and monetary loss in ₹
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-xl transition-all shadow-xs"
            title="Export logged batches as CSV spreadsheet"
          >
            <Download className="w-3.5 h-3.5 text-teal-400" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handleResetToSamples}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-400 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white rounded-xl transition-all shadow-xs"
            title="Reset ledger to 6 default sample batches"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            <span>Reset Samples</span>
          </button>
        </div>
      </div>

      {/* Summary Cards Showing Total Powder Lost and Value in ₹ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Powder Lost (kg) */}
        <div className="bg-[#0B1120]/80 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Total Powder Lost
              </span>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-rose-400 font-mono tracking-tight tabular-nums">
                  {summary.totalLostKg.toFixed(1)}
                </span>
                <span className="text-xs font-bold text-slate-400">kg</span>
              </div>
            </div>
            <div className="w-9 h-9 rounded-xl bg-rose-950/60 text-rose-400 flex items-center justify-center border border-rose-800/60">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-800 text-[11px] flex justify-between text-slate-400">
            <span>Logged Across:</span>
            <span className="font-semibold text-slate-200">{batches.length} Batches</span>
          </div>
        </div>

        {/* Card 2: Financial Value Lost (₹) */}
        <div className="bg-[#0B1120]/80 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Total Value Lost (₹)
              </span>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-emerald-400 font-mono tracking-tight tabular-nums">
                  ₹{summary.totalValueLostRupees.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
            <div className="w-9 h-9 rounded-xl bg-emerald-950/60 text-emerald-400 border border-emerald-800/60 flex items-center justify-center">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-800 text-[11px] flex justify-between text-slate-400">
            <span>Monthly Run-rate:</span>
            <span className="font-semibold text-rose-400">~₹4,12,000 / mo</span>
          </div>
        </div>

        {/* Card 3: White Masterbatch (TiO2) Subtotal */}
        <div className="bg-[#0B1120]/80 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                White TiO2 Lost
              </span>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-slate-100 font-mono tracking-tight tabular-nums">
                  {summary.whiteLostKg.toFixed(1)}
                </span>
                <span className="text-xs font-bold text-slate-400">kg</span>
              </div>
            </div>
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-slate-200 flex items-center justify-center border border-slate-700">
              <Scale className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-800 text-[11px] flex justify-between text-slate-400">
            <span>Financial loss:</span>
            <span className="font-semibold text-emerald-400">₹{summary.whiteValueLost.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Card 4: Black Masterbatch Subtotal */}
        <div className="bg-[#0B1120]/80 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Black Carbon Lost
              </span>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-slate-100 font-mono tracking-tight tabular-nums">
                  {summary.blackLostKg.toFixed(1)}
                </span>
                <span className="text-xs font-bold text-slate-400">kg</span>
              </div>
            </div>
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-cyan-400 border border-slate-700 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-800 text-[11px] flex justify-between text-slate-400">
            <span>Financial loss:</span>
            <span className="font-semibold text-slate-300">₹{summary.blackValueLost.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Split: Input Form (Left) & Bar Chart (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Input Form with Auto-Calculation */}
        <div className="lg:col-span-5 bg-[#0B1120]/80 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <div>
                <h3 className="text-base font-bold text-white font-['Poppins',sans-serif]">
                  Log Masterbatch Mixing Batch
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Input charged raw powder vs compounded final yield
                </p>
              </div>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-900 text-emerald-400 border border-slate-800">
                Auto-Calculating
              </span>
            </div>

            {formError && (
              <div className="p-3 mb-4 rounded-xl bg-rose-950/60 border border-rose-800 text-xs text-rose-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmitBatch} className="space-y-4 text-xs">
              {/* Field 1: Batch Number */}
              <div>
                <label className="font-semibold text-slate-300 block mb-1">
                  Batch Number:
                </label>
                <input
                  type="text"
                  required
                  value={batchNumber}
                  onChange={(e) => setBatchNumber(e.target.value)}
                  placeholder="e.g. BATCH-W-844"
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white font-mono font-bold uppercase focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                />
              </div>

              {/* Field 2: Pigment Type (White or Black) */}
              <div>
                <label className="font-semibold text-slate-300 block mb-1.5">
                  Pigment Formulation:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPigmentType('White (TiO2)');
                      if (batchNumber.startsWith('BATCH-B-')) {
                        setBatchNumber(batchNumber.replace('BATCH-B-', 'BATCH-W-'));
                      }
                    }}
                    className={`p-3 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                      pigmentType.includes('White')
                        ? 'border-emerald-500 bg-emerald-950/40 text-emerald-200 font-bold ring-1 ring-emerald-500'
                        : 'border-slate-800 hover:bg-slate-900 text-slate-300'
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full bg-slate-200 border-2 border-slate-600 shrink-0" />
                    <div>
                      <div className="leading-tight">White (TiO2)</div>
                      <div className="text-[10px] text-slate-400 font-normal">₹285/kg Rutile</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPigmentType('Black (Carbon Black)');
                      if (batchNumber.startsWith('BATCH-W-')) {
                        setBatchNumber(batchNumber.replace('BATCH-W-', 'BATCH-B-'));
                      }
                    }}
                    className={`p-3 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                      pigmentType.includes('Black')
                        ? 'border-cyan-500 bg-slate-900 text-cyan-200 font-bold ring-1 ring-cyan-500'
                        : 'border-slate-800 hover:bg-slate-900 text-slate-300'
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full bg-slate-600 shrink-0" />
                    <div>
                      <div className="leading-tight">Black (Carbon)</div>
                      <div className="text-[10px] text-slate-400 font-normal">₹165/kg N330</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Field 3: Quantity Loaded (kg) */}
              <div>
                <label className="font-semibold text-slate-300 block mb-1">
                  Quantity Loaded into High-Speed Mixer (kg):
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  required
                  value={quantityLoadedStr}
                  onChange={(e) => setQuantityLoadedStr(e.target.value)}
                  placeholder="e.g. 2000"
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                />
              </div>

              {/* Field 4: Quantity in Final Mix (kg) */}
              <div>
                <label className="font-semibold text-slate-300 block mb-1">
                  Quantity in Final Yield / Extruded Compound (kg):
                </label>
                <input
                  type="number"
                  min="0.1"
                  step="0.5"
                  required
                  value={quantityFinalStr}
                  onChange={(e) => setQuantityFinalStr(e.target.value)}
                  placeholder="e.g. 1934"
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                />
              </div>

              {/* Live Calculation Display Box */}
              <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-medium">Auto-Calculated Loss (kg):</span>
                  <span className="font-mono font-bold text-rose-400 text-sm">
                    {autoPowderLostKg.toFixed(1)} kg
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-medium">Auto-Calculated Loss (%):</span>
                  <span className="font-mono font-bold text-amber-400 text-sm">
                    {autoPowderLostPercent.toFixed(2)}%
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-slate-800">
                  <span className="text-slate-200 font-bold">Estimated Scrap Value:</span>
                  <span className="font-mono font-extrabold text-emerald-400 text-sm">
                    ₹{autoValueLostRupees.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-2.5 px-4 btn-primary-gradient text-white font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-xs"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Submit Batch to Ledger</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Bar Chart Comparing Powder Loss in White vs Black Batches */}
        <div className="lg:col-span-7 bg-[#0B1120]/80 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-base font-bold text-white font-['Poppins',sans-serif]">
                  Powder Loss: White vs Black Masterbatch Comparison
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Visual breakdown of micro-powder waste volumes and financial impact
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
                  <span className="w-3.5 h-3.5 rounded-sm bg-slate-200 border-2 border-slate-600" />
                  White (TiO2)
                </span>
                <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
                  <span className="w-3.5 h-3.5 rounded-sm bg-slate-700 border border-cyan-400" />
                  Black (Carbon)
                </span>
              </div>
            </div>

            {/* Recharts Bar Chart on Dark Canvas */}
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartComparisonData}
                  margin={{ top: 15, right: 20, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                  <XAxis
                    dataKey="shortName"
                    tick={{ fontSize: 12, fill: '#cbd5e1', fontWeight: 600 }}
                    stroke="#334155"
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#94a3b8' }}
                    stroke="#334155"
                    unit=" kg"
                  />
                  <Tooltip
                    formatter={(val: any, name: any) => [
                      `${Number(val || 0)} kg`,
                      name === 'totalLostKg'
                        ? 'Total Powder Lost'
                        : 'Avg Loss per Batch',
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
                    dataKey="totalLostKg"
                    name="Total Powder Lost (kg)"
                    radius={[6, 6, 0, 0]}
                  >
                    {chartComparisonData.map((entry, index) => (
                      <Cell
                        key={`cell-total-${index}`}
                        fill={entry.type === 'white' ? '#e2e8f0' : '#334155'}
                        stroke={entry.type === 'white' ? '#94a3b8' : '#38bdf8'}
                        strokeWidth={2}
                      />
                    ))}
                  </Bar>
                  <Bar
                    dataKey="avgLossKgPerBatch"
                    name="Avg Loss / Batch (kg)"
                    fill="#0D9488"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Analytical Takeaways */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 pt-3 border-t border-slate-800 text-xs">
              <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800">
                <span className="font-bold text-emerald-400 block mb-0.5">
                  White Masterbatch (TiO2):
                </span>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  Dense TiO2 loses an average of <strong className="font-mono text-white font-bold">{((summary.whiteLostKg / (summary.whiteBatchesCount || 1))).toFixed(1)} kg</strong> per batch. At ₹285/kg, it accounts for <strong className="font-mono text-emerald-400 font-bold">{Math.round((summary.whiteValueLost / (summary.totalValueLostRupees || 1)) * 100)}%</strong> of plant monetary powder loss.
                </p>
              </div>

              <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800">
                <span className="font-bold text-cyan-400 block mb-0.5">
                  Black Masterbatch (Carbon Black):
                </span>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  Carbon Black N330 sub-micron soot causes filter blinding and cross-contamination. Losing <strong className="font-mono text-white font-bold">{((summary.blackLostKg / (summary.blackBatchesCount || 1))).toFixed(1)} kg/batch</strong>, it demands segregated negative-pressure extraction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mandatory Table of Recent Batches on Dark Canvas */}
      <div className="bg-[#0B1120]/80 rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-white font-['Poppins',sans-serif]">
              Recent Batch Compounding Ledger
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Showing {batches.length} batches. Click any row to view deep compounding details & recovery options.
            </p>
          </div>
          <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Real-time Ledger Synchronized</span>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900/90 border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                <th className="py-3 px-4 whitespace-nowrap">Batch Number</th>
                <th className="py-3 px-4 whitespace-nowrap">Pigment Type</th>
                <th className="py-3 px-4 whitespace-nowrap text-right">Quantity Loaded</th>
                <th className="py-3 px-4 whitespace-nowrap text-right">Final Mix</th>
                <th className="py-3 px-4 whitespace-nowrap text-right text-rose-400 font-bold">
                  Powder Lost (kg)
                </th>
                <th className="py-3 px-4 whitespace-nowrap text-right font-bold">
                  Loss (%)
                </th>
                <th className="py-3 px-4 whitespace-nowrap text-right">
                  Value Lost (₹)
                </th>
                <th className="py-3 px-4 whitespace-nowrap text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {batches.map((batch) => {
                const isWhite = batch.pigmentType.includes('White');
                return (
                  <tr
                    key={batch.id}
                    onClick={() => setSelectedBatchForInspection(batch)}
                    className="hover:bg-slate-800/50 cursor-pointer transition-colors group"
                  >
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="font-mono font-bold text-white group-hover:text-emerald-400 block">
                        {batch.batchNumber}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {batch.timestamp}
                      </span>
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${
                            isWhite
                              ? 'bg-slate-200 border border-slate-500'
                              : 'bg-slate-700 border border-cyan-400'
                          }`}
                        />
                        <span className="font-medium text-slate-200">
                          {batch.pigmentType}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500">
                        {isWhite ? '₹285/kg (TiO2 Rutile)' : '₹165/kg (Carbon Black)'}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right font-mono font-semibold text-slate-300 tabular-nums whitespace-nowrap">
                      {batch.quantityLoadedKg.toLocaleString()} kg
                    </td>

                    <td className="py-3 px-4 text-right font-mono text-emerald-400 font-semibold tabular-nums whitespace-nowrap">
                      {batch.quantityInFinalMixKg.toLocaleString()} kg
                    </td>

                    <td className="py-3 px-4 text-right font-mono font-bold text-rose-400 tabular-nums whitespace-nowrap">
                      {batch.powderLostKg.toFixed(1)} kg
                    </td>

                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <span className="inline-block px-2 py-0.5 rounded font-mono font-bold text-[11px] bg-amber-950/70 text-amber-300 border border-amber-800/60">
                        {batch.powderLostPercent.toFixed(2)}%
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right font-mono font-bold text-emerald-400 tabular-nums whitespace-nowrap">
                      ₹{batch.valueLostRupees.toLocaleString('en-IN')}
                    </td>

                    <td className="py-3 px-4 text-center whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => setSelectedBatchForInspection(batch)}
                          className="p-1 text-slate-400 hover:text-teal-400 hover:bg-slate-800 rounded transition-colors"
                          title="Inspect batch compounding details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteBatch(batch.id)}
                          className="p-1 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded transition-colors"
                          title="Delete batch entry"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Batch Inspection Modal (Dark Theme) */}
      {selectedBatchForInspection && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B1120] text-slate-200 rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-700 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedBatchForInspection(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-emerald-400 border border-slate-800 flex items-center justify-center">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-['Poppins',sans-serif]">
                    Batch Audit Dossier: {selectedBatchForInspection.batchNumber}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Logged at {selectedBatchForInspection.timestamp} · GK Polymers Compounding
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block">Formulation Type:</span>
                  <span className="font-bold text-white mt-0.5 block">{selectedBatchForInspection.pigmentType}</span>
                </div>
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block">Unit Cost:</span>
                  <span className="font-mono font-bold text-emerald-400 mt-0.5 block">
                    {selectedBatchForInspection.pigmentType.includes('White') ? '₹285 / kg' : '₹165 / kg'}
                  </span>
                </div>
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block">Charged Raw Mass:</span>
                  <span className="font-mono font-bold text-white mt-0.5 block">{selectedBatchForInspection.quantityLoadedKg} kg</span>
                </div>
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block">Yield Recovered:</span>
                  <span className="font-mono font-bold text-emerald-400 mt-0.5 block">{selectedBatchForInspection.quantityInFinalMixKg} kg</span>
                </div>
              </div>

              <div className="p-4 bg-rose-950/40 rounded-xl border border-rose-900 text-xs flex items-center justify-between">
                <div>
                  <span className="font-bold text-rose-300 block">Uncaptured Fugitive Dust Mass</span>
                  <span className="text-rose-400/80">Escaped through 50% capture baghouse into atmosphere & floor scrap</span>
                </div>
                <div className="text-right">
                  <span className="font-mono font-extrabold text-rose-400 text-base block">{selectedBatchForInspection.powderLostKg} kg</span>
                  <span className="font-mono font-bold text-rose-300 text-xs">₹{selectedBatchForInspection.valueLostRupees.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2 text-xs">
                <button
                  onClick={() => setSelectedBatchForInspection(null)}
                  className="px-4 py-2 font-semibold text-slate-400 hover:bg-slate-800 rounded-xl"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setSelectedBatchForInspection(null);
                    if (onNavigateToSimulator) onNavigateToSimulator();
                  }}
                  className="px-4 py-2 font-bold text-white btn-primary-gradient rounded-xl shadow-xs"
                >
                  Simulate Upgrades to Save This Loss
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
