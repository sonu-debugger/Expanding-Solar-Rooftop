import React from 'react';
import { 
  X, 
  Download, 
  Printer, 
  CheckCircle2, 
  Sun, 
  Zap, 
  ShieldCheck, 
  Coins, 
  TrendingUp,
  Landmark,
  TreePine,
  Sparkles
} from 'lucide-react';

export default function ExecutiveProposalModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-4xl rounded-3xl bg-slate-900 border border-amber-500/30 shadow-2xl shadow-amber-500/10 overflow-hidden text-slate-100">
        
        {/* Modal Header Bar */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-950/80 no-print">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-500 flex items-center justify-center">
              <Sun className="w-5 h-5 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white font-['Outfit']">
                Executive Feasibility & Investment Brief
              </h3>
              <p className="text-xs text-slate-400">Expanding Solar Rooftop — CleanTech GTM Platform</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-all"
            >
              <Printer className="w-4 h-4" /> Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Proposal Document */}
        <div className="p-6 sm:p-10 space-y-8 max-h-[80vh] overflow-y-auto print:max-h-none print:overflow-visible bg-gradient-to-b from-slate-900 to-slate-950">
          
          {/* Document Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                Strategic CleanTech Feasibility Brief
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] mt-1">
                Residential Rooftop Solar & Financing Dossier
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Prepared under the National PM Surya Ghar: Muft Bijli Yojana Framework
              </p>
            </div>

            <div className="text-right sm:border-l sm:border-slate-800 sm:pl-6">
              <span className="text-xs text-slate-400 block">Date of Generation</span>
              <span className="text-sm font-bold text-white font-mono">
                {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
              <span className="text-[10px] text-emerald-400 block font-semibold mt-0.5">
                Status: Pre-Approved for DBT Subsidy
              </span>
            </div>
          </div>

          {/* Key Executive Summary Matrix */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Proposed Capacity</span>
              <div className="text-xl font-bold text-amber-400 font-['Outfit'] mt-1">5.0 kW (TopCon)</div>
              <span className="text-[10px] text-slate-400">~6,800 kWh / year</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">PM Surya Subsidy</span>
              <div className="text-xl font-bold text-emerald-400 font-['Outfit'] mt-1">₹78,000</div>
              <span className="text-[10px] text-emerald-400 font-medium">Direct Bank Transfer</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Payback Period</span>
              <div className="text-xl font-bold text-cyan-400 font-['Outfit'] mt-1">3.4 Years</div>
              <span className="text-[10px] text-cyan-300">IRR: 29.4% p.a.</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">25-Yr Net Savings</span>
              <div className="text-xl font-bold text-amber-300 font-['Outfit'] mt-1">₹18,45,000</div>
              <span className="text-[10px] text-slate-400">After capex recovery</span>
            </div>
          </div>

          {/* Financial Breakdown Table */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-['Outfit'] uppercase tracking-wider flex items-center gap-1.5">
              <Coins className="w-4 h-4 text-amber-400" /> Capital Expenditure & Subsidy Ledger
            </h4>
            <div className="rounded-2xl border border-slate-800 overflow-hidden bg-slate-950 text-xs">
              <div className="flex justify-between p-3 border-b border-slate-800/80">
                <span className="text-slate-300">Gross Turnkey EPC Capex (5 kW TopCon Bifacial System)</span>
                <span className="font-bold text-white font-mono">₹2,85,000</span>
              </div>
              <div className="flex justify-between p-3 border-b border-slate-800/80 bg-emerald-950/20 text-emerald-300">
                <span>Central Financial Assistance (PM Surya Ghar Subsidy)</span>
                <span className="font-bold font-mono">- ₹78,000</span>
              </div>
              <div className="flex justify-between p-3 border-b border-slate-800/80 bg-emerald-950/20 text-emerald-300">
                <span>State Solar Grant (Eligible DISCOM jurisdictions)</span>
                <span className="font-bold font-mono">- ₹15,000</span>
              </div>
              <div className="flex justify-between p-3 bg-amber-500/10 text-amber-300 font-bold text-sm">
                <span>Net Consumer Outflow (Post-Subsidy)</span>
                <span className="font-mono text-base">₹1,92,000</span>
              </div>
            </div>
          </div>

          {/* Financing Plan Details */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-['Outfit'] uppercase tracking-wider flex items-center gap-1.5">
              <Landmark className="w-4 h-4 text-emerald-400" /> Structured Bank/NBFC Financing (SBI Surya Ghar Model)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase">Loan Amount</span>
                <span className="font-bold text-white font-mono text-sm">₹1,80,000 (95% LTV)</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase">Interest Rate & Tenure</span>
                <span className="font-bold text-emerald-400 font-mono text-sm">7.00% p.a. (5 Years)</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase">Monthly EMI</span>
                <span className="font-bold text-amber-400 font-mono text-sm">₹2,564 / month</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-200">
              💡 <strong>Day-1 Bill Neutrality:</strong> Current monthly electricity bill of ₹6,500 is replaced with ₹2,564 EMI + ₹350 grid fee = <strong>₹3,586 monthly cash surplus</strong> immediately!
            </div>
          </div>

          {/* IoT & Maintenance Guarantee */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-['Outfit'] uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400" /> Smart IoT & Performance Warranties
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">25-Year Linear Degradation Warranty</span>
                  <span className="text-slate-400">Guaranteed ≥ 84.8% power output at Year 25.</span>
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Smart IoT Telemetry & AI Soiling</span>
                  <span className="text-slate-400">Live companion mobile app + predictive dust loss alerts.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer of Modal */}
          <div className="border-t border-slate-800 pt-4 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-400 gap-3">
            <div className="flex items-center gap-2">
              <TreePine className="w-4 h-4 text-emerald-400" />
              <span>Lifetime Environmental Benefit: <strong>75 MT CO₂ Avoided (~1,200 Trees)</strong></span>
            </div>
            <div className="font-mono text-[11px] text-slate-500">
              Dossier Ref: EXP-SOLAR-2026-IND
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
