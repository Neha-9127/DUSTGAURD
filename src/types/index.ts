export interface BatchRecord {
  id: string;
  date: string;
  shift: 'Shift A (Morning)' | 'Shift B (Evening)' | 'Shift C (Night)';
  lineId: 'line-1' | 'line-2' | 'line-3';
  lineName: string;
  productType: 'White Masterbatch (TiO2)' | 'Black Masterbatch (Carbon Black)' | 'Additive Masterbatch';
  batchWeightKg: number;
  pigmentLoadingPercent: number; // e.g. 50% TiO2 or 40% Carbon Black
  pigmentCostPerKg: number; // ₹/kg
  dustGeneratedKg: number;
  dustCapturedKg: number;
  dustEscapedKg: number;
  captureEfficiencyPercent: number;
  financialLossRupees: number;
  filterPressureMmWc: number; // mm of water column
  operator: string;
  notes?: string;
}

export interface SolutionOption {
  id: string;
  name: string;
  tagline: string;
  tier: 'status-quo' | 'retrofit' | 'recommended' | 'overhaul';
  capexRupees: number;
  opexMonthlyRupees: number;
  efficiencyPercent: number;
  powderRecoveredKgPerDay: number;
  powderLostKgPerDay: number;
  monthlySavingsRupees: number;
  paybackMonths: number;
  colorSeparationRisk: 'High' | 'Low' | 'Zero (Dedicated Dual)';
  maintenanceFrequency: string;
  description: string;
  keyFeatures: string[];
  pros: string[];
  cons: string[];
}

export interface DailyTrend {
  day: string;
  date: string;
  whiteBatchLossKg: number;
  blackBatchLossKg: number;
  additiveLossKg: number;
  totalLossKg: number;
  valueLossRupees: number;
  efficiencyPercent: number;
  pm10Level: number; // ug/m3
}

export interface PlantLineStatus {
  id: string;
  name: string;
  productType: string;
  activeBatch: string;
  status: 'running' | 'warning' | 'idle';
  currentCaptureEfficiency: number;
  dustEmissionRateKgH: number;
  filterDifferentialPressure: number; // mmWC (normal: 40-90, warning >110)
  primaryPigment: string;
  unitPigmentPrice: number;
  shiftTargetKg: number;
  completedKg: number;
}
