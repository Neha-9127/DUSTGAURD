import React, { useState } from 'react';
import {
  HeartPulse,
  Sparkles,
  Leaf,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  X,
  FileCheck,
  Download,
  Info,
  ChevronRight,
} from 'lucide-react';

export const HseSection: React.FC = () => {
  const [selectedAuditCard, setSelectedAuditCard] = useState<'worker' | 'workplace' | 'environment' | null>(null);

  const handleDownloadHseChecklist = () => {
    const content = `GK POLYMERS - HEALTH, SAFETY & ENVIRONMENT (HSE) AUDIT CHECKLIST
Plant 02 Masterbatch Compounding Facility (White TiO2 & Black Carbon Black)
Standard: OSHA 29 CFR 1910.1000 & CPCB Industrial Emission Standards

1. WORKER BREATHING ZONE COMPLIANCE:
   [x] Target exposure: <10.0 mg/m3 8-hour Time Weighted Average (TWA)
   [x] Face suction velocity at hood lip: >= 2.2 m/s maintained
   [x] Routine lung function test for compounding operators: Quarterly

2. CROSS-CONTAMINATION PROTOCOLS:
   [x] Line 1 (White TiO2) and Line 2 (Black Carbon) ducting physically isolated
   [x] Dedicated dual hopper receivers with high-integrity butterfly seals
   [x] Zero black soot drift into white virgin polymer resin storage

3. ENVIRONMENTAL & AMBIENT AIR PROTECTION:
   [x] Secondary PTFE nanofiber cartridge emission rate: <5 mg/Nm3
   [x] Clean reclaim cycle returning collected virgin powder directly to blend
   [x] Elimination of hazardous open-drum dumping into industrial landfills

Audited by: Team DustGuard Engineering Quality Assurance`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `GK_Polymers_HSE_Audit_Protocol_${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="bg-[#0B1120]/80 rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl mt-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider bg-slate-900 px-2.5 py-0.5 rounded border border-slate-800">
              Workplace Standards
            </span>
            <span className="text-slate-700">·</span>
            <span className="text-xs font-semibold text-slate-400">CPCB & OSHA Compliance</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white font-['Poppins',sans-serif] mt-1">
            Health, Safety & Environment (HSE)
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Holistic occupational health, cross-contamination mitigation, and environmental sustainability at GK Polymers
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          <button
            onClick={handleDownloadHseChecklist}
            className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-900 text-slate-200 border border-slate-700 hover:bg-slate-800 flex items-center gap-1.5 shadow-xs transition-all"
          >
            <Download className="w-3.5 h-3.5 text-emerald-400" />
            <span>Download HSE Protocol</span>
          </button>
        </div>
      </div>

      {/* 3 Core HSE Cards with Click-to-Inspect Action */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Worker Safety (Less Dust Inhalation) */}
        <div
          onClick={() => setSelectedAuditCard('worker')}
          className="bg-[#070D18]/90 hover:bg-[#0F172A] rounded-2xl p-6 border border-slate-800 hover:border-emerald-500/50 shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer group"
        >
          <div>
            <div className="flex items-start justify-between mb-4">
              <div className="w-11 h-11 rounded-xl bg-rose-950/60 text-rose-400 flex items-center justify-center border border-rose-800/60">
                <HeartPulse className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800 font-mono">
                -84% Inhalation
              </span>
            </div>

            <h3 className="text-base font-bold text-white font-['Poppins',sans-serif] mb-1 group-hover:text-emerald-400 transition-colors">
              Worker Safety
            </h3>
            <span className="text-xs font-semibold text-rose-400 block mb-3">
              Less Dust Inhalation
            </span>

            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Eliminates the dense micro-powder clouds generated during hopper charging of micronized <strong className="text-white font-semibold">Titanium Dioxide (TiO2)</strong> and sub-micron <strong className="text-white font-semibold">Carbon Black</strong>.
            </p>

            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Drops breathing-zone PM10 from 140 µg/m³ to &lt;28 µg/m³</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Complies with OSHA and CPCB 8-hour TWA occupational limits</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Prevents operator pulmonary fatigue and respiratory complaints</span>
              </li>
            </ul>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-800/80 text-[11px] font-semibold text-teal-400 flex items-center justify-between">
            <span>OSHA 29 CFR 1910 Compliant</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Card 2: Clean Workplace (Less Contamination Between White and Black Lines) */}
        <div
          onClick={() => setSelectedAuditCard('workplace')}
          className="bg-[#070D18]/90 hover:bg-[#0F172A] rounded-2xl p-6 border border-slate-800 hover:border-emerald-500/50 shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer group"
        >
          <div>
            <div className="flex items-start justify-between mb-4">
              <div className="w-11 h-11 rounded-xl bg-teal-950/60 text-teal-400 flex items-center justify-center border border-teal-800/60">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-800 font-mono">
                Zero Specks
              </span>
            </div>

            <h3 className="text-base font-bold text-white font-['Poppins',sans-serif] mb-1 group-hover:text-emerald-400 transition-colors">
              Clean Workplace
            </h3>
            <span className="text-xs font-semibold text-teal-400 block mb-3">
              Less White/Black Contamination
            </span>

            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Dedicated dual extraction prevents airborne Carbon Black soot from drifting into the White masterbatch bay, eliminating costly speck defects and customer batch rejections.
            </p>

            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>100% segregated ductwork prevents carbon drift into TiO2 bays</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Reduces off-spec white masterbatch scrap rejections by 92%</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Cuts shift-end cleanup downtime from 90 mins to under 20 mins</span>
              </li>
            </ul>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-800/80 text-[11px] font-semibold text-teal-400 flex items-center justify-between">
            <span>Dual Line Segregation Protocol</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Card 3: Environmental Impact (Less Particulate Emission) */}
        <div
          onClick={() => setSelectedAuditCard('environment')}
          className="bg-[#070D18]/90 hover:bg-[#0F172A] rounded-2xl p-6 border border-slate-800 hover:border-emerald-500/50 shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer group"
        >
          <div>
            <div className="flex items-start justify-between mb-4">
              <div className="w-11 h-11 rounded-xl bg-emerald-950/60 text-emerald-400 flex items-center justify-center border border-emerald-800/60">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-mono">
                -92% Stack Fugitive
              </span>
            </div>

            <h3 className="text-base font-bold text-white font-['Poppins',sans-serif] mb-1 group-hover:text-emerald-400 transition-colors">
              Environmental Impact
            </h3>
            <span className="text-xs font-semibold text-emerald-400 block mb-3">
              Less Particulate Emission
            </span>

            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              High-efficiency nanofiber filtration prevents toxic fugitive particulate venting into the local industrial air shed, keeping GK Polymers fully compliant with state pollution board (SPCB) norms.
            </p>

            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Reduces stack PM emissions from 150 mg/Nm³ to &lt;8 mg/Nm³</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Recovers up to 22.4 tons of virgin pigment powder per year</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Prevents landfill waste from floor-swept contaminated powder</span>
              </li>
            </ul>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-800/80 text-[11px] font-semibold text-teal-400 flex items-center justify-between">
            <span>CPCB Emission Standards &lt;10 mg/m³</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* HSE Detailed Audit Modal on Dark Canvas */}
      {selectedAuditCard && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B1120] text-slate-200 rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-700 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedAuditCard(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-emerald-400 border border-slate-800 flex items-center justify-center">
                  <FileCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-['Poppins',sans-serif]">
                    {selectedAuditCard === 'worker' && 'Worker Occupational Safety & Respiratory Protocol'}
                    {selectedAuditCard === 'workplace' && 'Zero Cross-Contamination Quality Architecture'}
                    {selectedAuditCard === 'environment' && 'Environmental Emissions & Sustainability Compliance'}
                  </h3>
                  <span className="text-xs text-slate-400">GK Polymers Masterbatch Plant 02 Audit Dossier</span>
                </div>
              </div>

              <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 text-xs space-y-2">
                {selectedAuditCard === 'worker' && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Target Airborne Concentration:</span>
                      <span className="font-mono font-bold text-emerald-400">&lt; 10.0 mg/m³</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Hazard Category:</span>
                      <span className="font-semibold text-slate-200">TiO2 (Group 2B) & Carbon Black (Respirable)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Face Suction Velocity:</span>
                      <span className="font-mono font-bold text-white">2.2 m/s maintained at mixer lip</span>
                    </div>
                  </>
                )}

                {selectedAuditCard === 'workplace' && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Contamination Risk Level:</span>
                      <span className="font-bold text-emerald-400">Zero (100% Segregated Dual Extraction)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">TiO2 White Masterbatch Purity:</span>
                      <span className="font-mono font-bold text-white">&gt; 99.98% Whiteness Index</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Batch Reject Savings:</span>
                      <span className="font-mono font-bold text-emerald-400">₹1.85 Lakhs / month in reprocessed scrap</span>
                    </div>
                  </>
                )}

                {selectedAuditCard === 'environment' && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Stack Particulate Emission:</span>
                      <span className="font-mono font-bold text-emerald-400">&lt; 8 mg/Nm³ (Norm: &lt; 50 mg/Nm³)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Annual Recovered Polymer:</span>
                      <span className="font-mono font-bold text-white">22.4 Metric Tons Reused</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Environmental Regulatory Status:</span>
                      <span className="font-bold text-emerald-400">Fully SPCB & CPCB Compliant</span>
                    </div>
                  </>
                )}
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={handleDownloadHseChecklist}
                  className="font-bold text-emerald-400 hover:underline flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Full Audit Checklist</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedAuditCard(null)}
                  className="px-4 py-2 font-bold text-white btn-primary-gradient rounded-xl shadow-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
