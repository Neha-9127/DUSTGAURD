import React, { useState } from 'react';
import {
  Download,
  Filter,
  Plus,
  Search,
  AlertCircle,
  CheckCircle,
  FileSpreadsheet,
  ArrowUpDown,
  Tag,
  Layers,
  IndianRupee,
} from 'lucide-react';
import { BatchRecord } from '../types';

interface WasteTrackerTabProps {
  batches: BatchRecord[];
  onOpenLogModal: () => void;
}

export const WasteTrackerTab: React.FC<WasteTrackerTabProps> = ({
  batches,
  onOpenLogModal,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [productFilter, setProductFilter] = useState<string>('all');
  const [shiftFilter, setShiftFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<'date' | 'dustEscapedKg' | 'financialLossRupees'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Filtered and sorted batches
  const filteredBatches = batches
    .filter((b) => {
      const matchesSearch =
        b.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.operator.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.lineName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (b.notes && b.notes.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesProduct =
        productFilter === 'all' ||
        (productFilter === 'white' && b.productType.includes('White')) ||
        (productFilter === 'black' && b.productType.includes('Black')) ||
        (productFilter === 'additive' && b.productType.includes('Additive'));

      const matchesShift = shiftFilter === 'all' || b.shift.includes(shiftFilter);

      return matchesSearch && matchesProduct && matchesShift;
    })
    .sort((a, b) => {
      let comparison = 0;
      if (sortField === 'date') {
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
      } else if (sortField === 'dustEscapedKg') {
        comparison = a.dustEscapedKg - b.dustEscapedKg;
      } else if (sortField === 'financialLossRupees') {
        comparison = a.financialLossRupees - b.financialLossRupees;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

  // Aggregate stats
  const totalEscapedKg = filteredBatches.reduce((acc, b) => acc + b.dustEscapedKg, 0);
  const totalCapturedKg = filteredBatches.reduce((acc, b) => acc + b.dustCapturedKg, 0);
  const totalLossRupees = filteredBatches.reduce((acc, b) => acc + b.financialLossRupees, 0);
  const avgEfficiency =
    filteredBatches.length > 0
      ? (
          filteredBatches.reduce((acc, b) => acc + b.captureEfficiencyPercent, 0) /
          filteredBatches.length
        ).toFixed(1)
      : '0.0';

  // Export CSV
  const handleExportCSV = () => {
    const headers = [
      'Batch ID',
      'Date',
      'Shift',
      'Line',
      'Product Type',
      'Batch Wt (kg)',
      'Dust Generated (kg)',
      'Dust Captured (kg)',
      'Dust Escaped (kg)',
      'Efficiency %',
      'Financial Loss (INR)',
      'Filter ΔP (mmWC)',
      'Operator',
      'Notes',
    ];

    const rows = filteredBatches.map((b) => [
      b.id,
      b.date,
      `"${b.shift}"`,
      `"${b.lineName}"`,
      `"${b.productType}"`,
      b.batchWeightKg,
      b.dustGeneratedKg,
      b.dustCapturedKg,
      b.dustEscapedKg,
      b.captureEfficiencyPercent,
      b.financialLossRupees,
      b.filterPressureMmWc,
      `"${b.operator}"`,
      `"${b.notes || ''}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `DustGuard_GKPolymers_BatchWaste_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleSort = (field: 'date' | 'dustEscapedKg' | 'financialLossRupees') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header and Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Batch Powder Waste & Emission Ledger
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Shift-by-shift recording of pigment loss, capture velocity, and financial scrap value
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-all shadow-xs whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={onOpenLogModal}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all shadow-sm shadow-emerald-200 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Log Batch Run</span>
          </button>
        </div>
      </div>

      {/* Aggregate Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-slate-200/90 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Total Batches Filtered
          </span>
          <span className="text-2xl font-bold text-slate-900 font-mono mt-1 block">
            {filteredBatches.length}
          </span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">
            Across {linesCount(batches)} production lines
          </span>
        </div>

        <div className="bg-white rounded-xl p-4 border border-slate-200/90 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Total Powder Lost (Air & Floor)
          </span>
          <span className="text-2xl font-bold text-rose-600 font-mono mt-1 block tabular-nums">
            {totalEscapedKg.toFixed(1)} <span className="text-xs font-normal text-slate-600">kg</span>
          </span>
          <span className="text-[10px] text-rose-500 mt-0.5 block">
            Scrap / unrecoverable dust
          </span>
        </div>

        <div className="bg-white rounded-xl p-4 border border-slate-200/90 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Cumulative Raw Material Loss
          </span>
          <span className="text-2xl font-bold text-slate-900 font-mono mt-1 block tabular-nums">
            ₹{totalLossRupees.toLocaleString('en-IN')}
          </span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">
            Avg ₹{(totalLossRupees / (filteredBatches.length || 1)).toFixed(0)} per batch
          </span>
        </div>

        <div className="bg-white rounded-xl p-4 border border-slate-200/90 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Avg Capture Efficiency
          </span>
          <span className="text-2xl font-bold text-amber-600 font-mono mt-1 block tabular-nums">
            {avgEfficiency}%
          </span>
          <span className="text-[10px] text-amber-600 mt-0.5 block">
            Existing 50% baseline
          </span>
        </div>
      </div>

      {/* Filter and Search Controls */}
      <div className="bg-white rounded-xl p-3.5 border border-slate-200/90 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[280px]">
          {/* Search Box */}
          <div className="relative flex-1 min-w-[180px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search batch ID, operator, line, notes..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
            />
          </div>

          {/* Product Filter */}
          <select
            value={productFilter}
            onChange={(e) => setProductFilter(e.target.value)}
            className="py-1.5 px-3 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          >
            <option value="all">All Masterbatches</option>
            <option value="white">White MB (TiO2)</option>
            <option value="black">Black MB (Carbon Black)</option>
            <option value="additive">Additive Masterbatch</option>
          </select>

          {/* Shift Filter */}
          <select
            value={shiftFilter}
            onChange={(e) => setShiftFilter(e.target.value)}
            className="py-1.5 px-3 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          >
            <option value="all">All Shifts</option>
            <option value="Shift A">Shift A (Morning)</option>
            <option value="Shift B">Shift B (Evening)</option>
            <option value="Shift C">Shift C (Night)</option>
          </select>
        </div>

        {/* Quick clear filter */}
        {(searchTerm || productFilter !== 'all' || shiftFilter !== 'all') && (
          <button
            onClick={() => {
              setSearchTerm('');
              setProductFilter('all');
              setShiftFilter('all');
            }}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Batches Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
                <th
                  onClick={() => toggleSort('date')}
                  className="py-3 px-4 cursor-pointer hover:text-slate-900 select-none whitespace-nowrap"
                >
                  <div className="flex items-center gap-1">
                    <span>Batch ID / Date</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4 whitespace-nowrap">Product / Line</th>
                <th className="py-3 px-4 whitespace-nowrap text-right">Batch Wt</th>
                <th className="py-3 px-4 whitespace-nowrap text-right">Dust Gen</th>
                <th className="py-3 px-4 whitespace-nowrap text-right">Captured</th>
                <th
                  onClick={() => toggleSort('dustEscapedKg')}
                  className="py-3 px-4 cursor-pointer hover:text-slate-900 select-none whitespace-nowrap text-right text-rose-600"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>Escaped Loss</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4 whitespace-nowrap text-center">Efficiency</th>
                <th
                  onClick={() => toggleSort('financialLossRupees')}
                  className="py-3 px-4 cursor-pointer hover:text-slate-900 select-none whitespace-nowrap text-right"
                >
                  <div className="flex items-center justify-end gap-1">
                    <span>Value Lost (₹)</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4 whitespace-nowrap text-right">Filter ΔP</th>
                <th className="py-3 px-4 whitespace-nowrap">Operator / Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBatches.length > 0 ? (
                filteredBatches.map((b) => {
                  const isWhite = b.productType.includes('White');
                  const isBlack = b.productType.includes('Black');
                  const isHighPressure = b.filterPressureMmWc > 105;

                  return (
                    <tr
                      key={b.id}
                      className="hover:bg-slate-50/70 transition-colors group"
                    >
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className="font-mono font-bold text-slate-900 block">
                          {b.id}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {b.date} · {b.shift.split(' ')[0]}
                        </span>
                      </td>

                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-1.5 font-medium text-slate-800">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isWhite
                                ? 'bg-slate-400 border border-slate-500'
                                : isBlack
                                ? 'bg-slate-950'
                                : 'bg-teal-500'
                            }`}
                          />
                          <span>{b.productType}</span>
                        </div>
                        <span className="text-[11px] text-slate-400">
                          {b.lineName}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700 whitespace-nowrap">
                        {b.batchWeightKg.toLocaleString()} kg
                      </td>

                      <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-600 whitespace-nowrap">
                        {b.dustGeneratedKg.toFixed(1)} kg
                      </td>

                      <td className="py-3 px-4 text-right font-mono tabular-nums text-emerald-700 whitespace-nowrap">
                        {b.dustCapturedKg.toFixed(1)} kg
                      </td>

                      <td className="py-3 px-4 text-right font-mono font-bold tabular-nums text-rose-600 whitespace-nowrap">
                        {b.dustEscapedKg.toFixed(1)} kg
                      </td>

                      <td className="py-3 px-4 text-center whitespace-nowrap">
                        <span className="inline-block px-2 py-0.5 rounded font-mono font-bold text-[11px] bg-amber-50 text-amber-700 border border-amber-200">
                          {b.captureEfficiencyPercent.toFixed(1)}%
                        </span>
                      </td>

                      <td className="py-3 px-4 text-right font-mono font-bold tabular-nums text-slate-900 whitespace-nowrap">
                        ₹{b.financialLossRupees.toLocaleString('en-IN')}
                      </td>

                      <td className="py-3 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                        <span
                          className={`font-semibold ${
                            isHighPressure ? 'text-amber-600 font-bold' : 'text-slate-600'
                          }`}
                        >
                          {b.filterPressureMmWc} mmWC
                        </span>
                      </td>

                      <td className="py-3 px-4">
                        <span className="font-medium text-slate-700 block">
                          {b.operator}
                        </span>
                        {b.notes && (
                          <span className="text-[11px] text-slate-400 italic truncate max-w-xs block">
                            {b.notes}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-slate-400 text-sm">
                    No batches match the current search filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

function linesCount(batches: BatchRecord[]): number {
  return new Set(batches.map((b) => b.lineId)).size;
}
