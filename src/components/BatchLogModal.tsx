import React, { useState } from 'react';
import { X, Plus, AlertCircle, CheckCircle, ShieldAlert } from 'lucide-react';
import { BatchRecord } from '../types';

interface BatchLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddBatch: (batch: BatchRecord) => void;
}

export const BatchLogModal: React.FC<BatchLogModalProps> = ({
  isOpen,
  onClose,
  onAddBatch,
}) => {
  const [productType, setProductType] = useState<BatchRecord['productType']>('White Masterbatch (TiO2)');
  const [lineId, setLineId] = useState<'line-1' | 'line-2' | 'line-3'>('line-1');
  const [shift, setShift] = useState<BatchRecord['shift']>('Shift A (Morning)');
  const [batchWeightKg, setBatchWeightKg] = useState<number>(2000);
  const [pigmentLoadingPercent, setPigmentLoadingPercent] = useState<number>(60);
  const [dustGeneratedKg, setDustGeneratedKg] = useState<number>(45);
  const [captureEfficiencyPercent, setCaptureEfficiencyPercent] = useState<number>(50);
  const [filterPressureMmWc, setFilterPressureMmWc] = useState<number>(110);
  const [operator, setOperator] = useState<string>('Rajesh K.');
  const [notes, setNotes] = useState<string>('');

  if (!isOpen) return null;

  // Pricing
  const pigmentCost = productType.includes('White')
    ? 285
    : productType.includes('Black')
    ? 165
    : 340;

  const dustCapturedKg = (dustGeneratedKg * (captureEfficiencyPercent / 100));
  const dustEscapedKg = dustGeneratedKg - dustCapturedKg;
  const financialLossRupees = Math.round(dustEscapedKg * pigmentCost);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lineNames = {
      'line-1': 'Line 1 (Mixer 01)',
      'line-2': 'Line 2 (Banbury)',
      'line-3': 'Line 3 (Blender 03)',
    };

    const newRecord: BatchRecord = {
      id: `REC-${Math.floor(100 + Math.random() * 900)}`,
      date: new Date().toISOString().slice(0, 10),
      shift,
      lineId,
      lineName: lineNames[lineId],
      productType,
      batchWeightKg,
      pigmentLoadingPercent,
      pigmentCostPerKg: pigmentCost,
      dustGeneratedKg,
      dustCapturedKg,
      dustEscapedKg,
      captureEfficiencyPercent,
      financialLossRupees,
      filterPressureMmWc,
      operator,
      notes: notes || undefined,
    };

    onAddBatch(newRecord);
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0B1120] text-slate-200 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-700 overflow-y-auto max-h-[90vh] transition-all"
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-['Poppins',sans-serif]">
                Log Masterbatch Mixing Run
              </h3>
              <p className="text-[11px] text-slate-400">
                Record batch powder emission & dust collector readings
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Product Type & Line */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-300 block mb-1">
                Product Formulation:
              </label>
              <select
                value={productType}
                onChange={(e) => setProductType(e.target.value as any)}
                className="w-full p-2 bg-slate-900 border border-slate-800 rounded-lg text-white font-medium focus:ring-2 focus:ring-emerald-500/30"
              >
                <option value="White Masterbatch (TiO2)">White MB (TiO2 Rutile)</option>
                <option value="Black Masterbatch (Carbon Black)">Black MB (Carbon Black N330)</option>
                <option value="Additive Masterbatch">Additive / UV Blend</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-300 block mb-1">
                Mixing Bay / Line:
              </label>
              <select
                value={lineId}
                onChange={(e) => setLineId(e.target.value as any)}
                className="w-full p-2 bg-slate-900 border border-slate-800 rounded-lg text-white font-medium focus:ring-2 focus:ring-emerald-500/30"
              >
                <option value="line-1">Line 1 · High-Speed Mixer 01</option>
                <option value="line-2">Line 2 · Banbury Compounding</option>
                <option value="line-3">Line 3 · Ribbon Blender 03</option>
              </select>
            </div>
          </div>

          {/* Shift & Operator */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-300 block mb-1">
                Operating Shift:
              </label>
              <select
                value={shift}
                onChange={(e) => setShift(e.target.value as any)}
                className="w-full p-2 bg-slate-900 border border-slate-800 rounded-lg text-white font-medium focus:ring-2 focus:ring-emerald-500/30"
              >
                <option value="Shift A (Morning)">Shift A (06:00 - 14:00)</option>
                <option value="Shift B (Evening)">Shift B (14:00 - 22:00)</option>
                <option value="Shift C (Night)">Shift C (22:00 - 06:00)</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-300 block mb-1">
                Station Operator:
              </label>
              <input
                type="text"
                required
                value={operator}
                onChange={(e) => setOperator(e.target.value)}
                placeholder="Operator name"
                className="w-full p-2 bg-slate-900 border border-slate-800 rounded-lg text-white font-medium focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>
          </div>

          {/* Batch Weight & Pigment Loading */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-300 block mb-1">
                Total Batch Weight (kg):
              </label>
              <input
                type="number"
                min="100"
                max="10000"
                step="50"
                value={batchWeightKg}
                onChange={(e) => setBatchWeightKg(Number(e.target.value))}
                className="w-full p-2 bg-slate-900 border border-slate-800 rounded-lg text-white font-mono font-medium focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-300 block mb-1">
                Pigment Active %:
              </label>
              <input
                type="number"
                min="5"
                max="85"
                value={pigmentLoadingPercent}
                onChange={(e) => setPigmentLoadingPercent(Number(e.target.value))}
                className="w-full p-2 bg-slate-900 border border-slate-800 rounded-lg text-white font-mono font-medium focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>
          </div>

          {/* Dust Generated & Capture Efficiency */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-300 block mb-1">
                Airborne Dust Generated (kg):
              </label>
              <input
                type="number"
                min="5"
                max="200"
                value={dustGeneratedKg}
                onChange={(e) => setDustGeneratedKg(Number(e.target.value))}
                className="w-full p-2 bg-slate-900 border border-slate-800 rounded-lg text-white font-mono font-medium focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-300 block mb-1">
                Current Collector Efficiency (%):
              </label>
              <input
                type="number"
                min="20"
                max="99"
                value={captureEfficiencyPercent}
                onChange={(e) => setCaptureEfficiencyPercent(Number(e.target.value))}
                className="w-full p-2 bg-slate-900 border border-slate-800 rounded-lg text-white font-mono font-medium focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>
          </div>

          {/* Calculated Output Preview */}
          <div className="p-3.5 bg-slate-900/90 rounded-xl border border-slate-800 space-y-1.5">
            <div className="flex justify-between items-center text-slate-400">
              <span>Captured in Collector:</span>
              <span className="font-mono text-emerald-400 font-bold">{dustCapturedKg.toFixed(1)} kg</span>
            </div>
            <div className="flex justify-between items-center text-slate-400">
              <span>Escaped onto Floor / Vent:</span>
              <span className="font-mono text-rose-400 font-bold">{dustEscapedKg.toFixed(1)} kg</span>
            </div>
            <div className="flex justify-between items-center pt-1.5 border-t border-slate-800 font-semibold">
              <span className="text-white">Batch Monetary Loss:</span>
              <span className="font-mono text-rose-400 text-sm font-bold">₹{financialLossRupees.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 font-semibold text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 font-bold text-white btn-primary-gradient rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Record</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
