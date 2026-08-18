import React, { useState, useMemo } from 'react';
import { 
  Landmark, 
  Coins, 
  TrendingUp, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Users, 
  Target, 
  Briefcase, 
  Share2, 
  Percent, 
  DollarSign, 
  Check, 
  Info,
  Clock,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { FINANCING_PROVIDERS } from '../data/solarData';

export default function GTMFinancing({ onOpenProposal }) {
  // Financing simulator state
  const [selectedProviderIndex, setSelectedProviderIndex] = useState(0);
  const [loanAmount, setLoanAmount] = useState(150000); // ₹1.5L
  const [loanTenureYears, setLoanTenureYears] = useState(5);
  const [currentBill, setCurrentBill] = useState(5500);

  const selectedProvider = FINANCING_PROVIDERS[selectedProviderIndex];

  // EMI Calculation: P * r * (1+r)^n / ((1+r)^n - 1)
  const emiResults = useMemo(() => {
    const principal = loanAmount;
    const annualRate = selectedProvider.interestRate;
    const months = loanTenureYears * 12;

    let monthlyEMI = 0;
    if (annualRate === 0) {
      monthlyEMI = Math.round(principal / months);
    } else {
      const monthlyRate = annualRate / (12 * 100);
      monthlyEMI = Math.round(
        (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1)
      );
    }

    const totalRepayment = monthlyEMI * months;
    const totalInterest = totalRepayment - principal;
    const residualBill = 350; // Nominal fixed meter charges
    const totalNewOutflow = monthlyEMI + residualBill;
    const immediateMonthlySavings = currentBill - totalNewOutflow;
    const isBillNeutral = immediateMonthlySavings >= 0;

    return {
      monthlyEMI,
      totalRepayment,
      totalInterest,
      residualBill,
      totalNewOutflow,
      immediateMonthlySavings,
      isBillNeutral
    };
  }, [loanAmount, loanTenureYears, selectedProvider, currentBill]);

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-amber-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Landmark className="w-3.5 h-3.5" /> Affordability & Go-To-Market Architecture
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-['Outfit'] mt-1">
            Bank/NBFC Financing & Bill-Neutrality Strategy
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Structuring zero-downpayment loans and hyper-scaled channel distribution to accelerate solar adoption across India.
          </p>
        </div>

        <button
          onClick={onOpenProposal}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/20 active:scale-95 transition-all"
        >
          <Sparkles className="w-4 h-4" />
          Request Financing Pre-Approval
        </button>
      </div>

      {/* Bill Neutrality & EMI Architect (Hero Card) */}
      <section className="glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/30 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-800 pb-6">
          <div className="space-y-1">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" /> The "Zero-Cost Solar" Bill Neutrality Model
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
              Monthly Solar EMI ≤ Displaced Utility Electricity Bill
            </h3>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              By replacing your recurring utility payment with a subsidized bank loan installment, you achieve positive net cash flow from <strong>Day 1</strong> with zero upfront equity.
            </p>
          </div>

          {/* Neutrality Result Pill */}
          <div className={`p-4 rounded-2xl border text-center ${
            emiResults.isBillNeutral 
              ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300' 
              : 'bg-amber-950/50 border-amber-500/40 text-amber-300'
          }`}>
            <span className="text-[10px] uppercase font-bold tracking-wider block">Day-1 Monthly Net Cashflow</span>
            <div className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] font-mono">
              {emiResults.immediateMonthlySavings >= 0 ? '+' : ''}₹{emiResults.immediateMonthlySavings.toLocaleString('en-IN')}/mo
            </div>
            <span className="text-[11px] font-semibold">
              {emiResults.isBillNeutral ? '✅ 100% Bill-Neutral & Cash-Positive' : 'Slight positive capital contribution'}
            </span>
          </div>
        </div>

        {/* 3 Step Visual Comparison: Current Bill vs (EMI + Residual) vs Post-Loan */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
            <div className="flex justify-between items-center text-slate-400 text-xs font-semibold">
              <span>STATUS QUO</span>
              <span className="text-rose-400">Current Grid Bill</span>
            </div>
            <div className="text-2xl font-bold text-white font-['Outfit']">
              ₹{currentBill.toLocaleString('en-IN')} <span className="text-xs text-slate-400 font-sans">/ month</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Perpetual expense increasing by ~3.5% annually. Zero asset ownership.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-3">
            <div className="flex justify-between items-center text-amber-300 text-xs font-semibold">
              <span>YEARS 1–{loanTenureYears} (LOAN PERIOD)</span>
              <span className="text-amber-400">Solar EMI + Grid</span>
            </div>
            <div className="text-2xl font-bold text-amber-400 font-['Outfit']">
              ₹{emiResults.totalNewOutflow.toLocaleString('en-IN')} <span className="text-xs text-slate-300 font-sans">/ month</span>
            </div>
            <p className="text-[11px] text-amber-200">
              ₹{emiResults.monthlyEMI.toLocaleString('en-IN')} EMI + ₹{emiResults.residualBill} grid fee = Instant ₹{emiResults.immediateMonthlySavings} in pocket.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 space-y-3">
            <div className="flex justify-between items-center text-emerald-300 text-xs font-semibold">
              <span>YEARS {loanTenureYears + 1}–25 (ASSET OWNED)</span>
              <span className="text-emerald-400">100% Free Solar</span>
            </div>
            <div className="text-2xl font-bold text-emerald-400 font-['Outfit']">
              ~₹{emiResults.residualBill} <span className="text-xs text-emerald-200 font-sans">/ month</span>
            </div>
            <p className="text-[11px] text-emerald-200">
              Loan fully repaid. Solar system generates free green electricity for next 20 years.
            </p>
          </div>
        </div>

        {/* Interactive Loan Parameter Customizer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
          
          {/* Provider Selection Tabs */}
          <div className="lg:col-span-6 space-y-3">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
              Select Bank / NBFC Lending Partner
            </label>
            <div className="space-y-2">
              {FINANCING_PROVIDERS.map((prov, index) => {
                const isSelected = selectedProviderIndex === index;
                return (
                  <button
                    key={prov.name}
                    onClick={() => {
                      setSelectedProviderIndex(index);
                      setLoanTenureYears(Math.min(loanTenureYears, prov.maxTenureYears));
                    }}
                    className={`w-full p-3.5 rounded-2xl text-left transition-all border flex items-center justify-between ${
                      isSelected
                        ? 'bg-amber-500/15 border-amber-500 ring-1 ring-amber-500 shadow-md'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white font-['Outfit']">{prov.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30">
                          {prov.badge}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">{prov.scheme}</div>
                    </div>

                    <div className="text-right">
                      <span className="text-sm font-extrabold text-emerald-400 font-mono">
                        {prov.interestRate > 0 ? `${prov.interestRate.toFixed(2)}% p.a.` : '0% Subsidized'}
                      </span>
                      <span className="text-[10px] text-slate-400 block">Up to {prov.maxTenureYears} yrs</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sliders for Loan Amount & Tenure */}
          <div className="lg:col-span-6 glass-card p-5 rounded-2xl border-slate-800 bg-slate-950/70 space-y-5">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
              Loan Sizing & Tenure Customizer
            </span>

            {/* Loan Amount Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-semibold">Net Loan Principal</span>
                <span className="font-mono text-base font-bold text-amber-400">
                  ₹{loanAmount.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min="50000"
                max="400000"
                step="10000"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>₹50,000</span>
                <span>₹2,00,000</span>
                <span>₹4,00,000</span>
              </div>
            </div>

            {/* Loan Tenure Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-semibold">Repayment Tenure</span>
                <span className="font-mono text-base font-bold text-emerald-400">
                  {loanTenureYears} Years ({loanTenureYears * 12} Months)
                </span>
              </div>
              <input
                type="range"
                min="1"
                max={selectedProvider.maxTenureYears}
                step="1"
                value={loanTenureYears}
                onChange={(e) => setLoanTenureYears(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>1 Year</span>
                <span>{Math.round(selectedProvider.maxTenureYears / 2)} Years</span>
                <span>{selectedProvider.maxTenureYears} Years</span>
              </div>
            </div>

            {/* Loan Highlight Box */}
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-1">
              <div className="flex items-center justify-between text-slate-400">
                <span>Processing Fee: <strong className="text-white">{selectedProvider.processingFee}</strong></span>
                <span>Total Interest: <strong className="text-amber-400 font-mono">₹{emiResults.totalInterest.toLocaleString('en-IN')}</strong></span>
              </div>
              <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                {selectedProvider.highlights}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Pillar Go-to-Market (GTM) Strategy Playbook */}
      <section className="space-y-6">
        <div>
          <div className="text-cyan-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5" /> Scale Strategy
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit'] mt-1">
            The 4-Pillar CleanTech GTM Acceleration Playbook
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Engineered to achieve rapid pan-India customer acquisition at high LTV/CAC efficiency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Pillar 1 */}
          <div className="glass-panel p-6 rounded-3xl border-slate-800 bg-slate-900/80 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold font-['Outfit'] text-lg">
              01
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              Digital D2C & Satellite Roof Scanner Funnel
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Targeted digital acquisition across high-tariff pin codes. Prospective homeowners enter their address to receive an instant 3D shadow assessment and automated PM Surya Ghar subsidy estimate within 30 seconds.
            </p>
            <div className="text-[11px] font-semibold text-amber-400 flex items-center gap-1 pt-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Cuts Customer Acquisition Cost (CAC) by 45%
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="glass-panel p-6 rounded-3xl border-slate-800 bg-slate-900/80 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold font-['Outfit'] text-lg">
              02
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              RWA & Gated Society Community Blitz
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Bulk group net metering partnerships with Resident Welfare Associations. Clustering 25–50 villa installations in single gated societies drives massive logistics synergies, crane rental discounts, and neighborhood referral virality.
            </p>
            <div className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1 pt-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Multiplies referral conversion to 34%
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="glass-panel p-6 rounded-3xl border-slate-800 bg-slate-900/80 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold font-['Outfit'] text-lg">
              03
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              Certified Hyperlocal EPC & Technician Network
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Standardized procurement of Tier-1 TopCon panels directly from OEMs, fulfilled through audited local EPC partners using standardized mounting hardware, strict safety protocols, and a guaranteed 7-day commissioning SLA.
            </p>
            <div className="text-[11px] font-semibold text-cyan-400 flex items-center gap-1 pt-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> 99.2% on-time net meter synchronization
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="glass-panel p-6 rounded-3xl border-slate-800 bg-slate-900/80 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold font-['Outfit'] text-lg">
              04
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              Embedded FinTech & DISCOM Portal Integrations
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Direct API hooks into State DISCOM billing portals and national lending platforms (SBI, IREDA, Tata Capital), enabling one-click pre-approved solar loans bundled with the consumer’s existing monthly electricity bill.
            </p>
            <div className="text-[11px] font-semibold text-purple-400 flex items-center gap-1 pt-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Zero-friction digital KYC & instant sanction
            </div>
          </div>
        </div>
      </section>

      {/* Unit Economics & Scale Metrics */}
      <section className="glass-card p-6 rounded-3xl border-slate-800 bg-slate-900/60 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-base font-bold text-white font-['Outfit'] flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" /> Unit Economics & Scalability Model (Per 3kW System)
          </h3>
          <span className="text-xs text-emerald-400 font-semibold">LTV / CAC = 4.8x</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-slate-400 block mb-0.5">Average Order Value</span>
            <span className="text-base font-bold text-white font-mono">₹1,85,000</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-slate-400 block mb-0.5">Blended CAC</span>
            <span className="text-base font-bold text-amber-400 font-mono">₹9,200</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-slate-400 block mb-0.5">Gross Margin</span>
            <span className="text-base font-bold text-emerald-400 font-mono">21.5% (₹39.7k)</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-slate-400 block mb-0.5">Payback Period</span>
            <span className="text-base font-bold text-cyan-400 font-mono">3.4 Years</span>
          </div>
        </div>
      </section>
    </div>
  );
}
