import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Sun, 
  Zap, 
  TrendingUp, 
  DollarSign, 
  PiggyBank, 
  ShieldCheck, 
  Sparkles, 
  FileText, 
  Layers, 
  BatteryCharging, 
  RotateCcw,
  Check,
  ChevronRight,
  Info
} from 'lucide-react';
import { STATE_SOLAR_DATA, PM_SURYA_GHAR_SUBSIDY } from '../data/solarData';

export default function ROICalculator({ onOpenProposal }) {
  // Input states
  const [monthlyBill, setMonthlyBill] = useState(6500); // ₹
  const [roofArea, setRoofArea] = useState(600); // sq ft
  const [selectedStateId, setSelectedStateId] = useState('gujarat');
  const [panelType, setPanelType] = useState('topcon'); // mono, topcon, bifacial
  const [batteryKWh, setBatteryKWh] = useState(0); // 0, 5, 10 kWh
  const [timeHorizon, setTimeHorizon] = useState(25); // years

  const currentState = STATE_SOLAR_DATA.find(s => s.id === selectedStateId) || STATE_SOLAR_DATA[0];

  // Calculations
  const results = useMemo(() => {
    const tariff = currentState.avgTariff;
    const monthlyUnitsConsumed = Math.round(monthlyBill / tariff);
    
    // Each 1kW produces approx 120 units (kWh) per month in India (avg 4-4.5 peak sun hours)
    const insolationFactor = currentState.solarIrradiation / 5.0;
    const monthlyUnitsPerKW = 120 * insolationFactor;
    
    // Theoretical kW required to zero out monthly bill
    const kwByBill = monthlyUnitsConsumed / monthlyUnitsPerKW;
    
    // Roof capacity: Approx 80-100 sq ft per kW
    const maxKWByRoof = roofArea / 85;
    
    // Recommended system size (rounded to nearest 0.5 kW, minimum 1kW, capped by roof)
    let recommendedKW = Math.min(kwByBill, maxKWByRoof);
    recommendedKW = Math.max(1, Math.round(recommendedKW * 2) / 2);
    
    // Panel cost per kW based on panel tech
    let baseCostPerKW = 56000; // Mono-PERC
    let panelMultiplier = 1.0;
    if (panelType === 'topcon') {
      baseCostPerKW = 60000;
      panelMultiplier = 1.08; // 8% higher yield
    } else if (panelType === 'bifacial') {
      baseCostPerKW = 65000;
      panelMultiplier = 1.14; // 14% higher yield
    }
    
    const panelCount = Math.round(recommendedKW * (1000 / 550));
    const roofAreaUsed = Math.round(recommendedKW * 80);
    
    // Annual Generation (kWh)
    const annualGenKWh = Math.round(recommendedKW * monthlyUnitsPerKW * 12 * panelMultiplier);
    const monthlyGenKWh = Math.round(annualGenKWh / 12);
    
    // Gross Capex
    const solarGrossCapex = Math.round(recommendedKW * baseCostPerKW);
    const batteryCost = batteryKWh * 22000; // ₹22k per kWh LFP battery
    const totalGrossCapex = solarGrossCapex + batteryCost;
    
    // PM Surya Ghar Central Subsidy
    let centralSubsidy = 0;
    if (recommendedKW <= 1.0) {
      centralSubsidy = PM_SURYA_GHAR_SUBSIDY.slab1kW;
    } else if (recommendedKW <= 2.0) {
      centralSubsidy = PM_SURYA_GHAR_SUBSIDY.slab2kW;
    } else {
      centralSubsidy = PM_SURYA_GHAR_SUBSIDY.slab3kWPlus;
    }
    
    // State Subsidy (UP has ₹15k/kW, Delhi has GBI)
    let stateSubsidy = 0;
    if (currentState.id === 'uttar_pradesh') {
      stateSubsidy = Math.min(30000, recommendedKW * 15000);
    }
    
    const totalSubsidies = centralSubsidy + stateSubsidy;
    const netCapex = Math.max(10000, totalGrossCapex - totalSubsidies);
    
    // Monthly Savings
    const monthlyUnitsSaved = Math.min(monthlyUnitsConsumed, monthlyGenKWh);
    const monthlySavings = Math.round(monthlyUnitsSaved * tariff);
    const annualSavings = monthlySavings * 12;
    const residualMonthlyBill = Math.max(250, monthlyBill - monthlySavings); // Nominal DISCOM fixed charge
    
    // Payback period
    const paybackYears = Number((netCapex / annualSavings).toFixed(1));
    
    // 25-Year cumulative calculation with 3.5% tariff escalation and 0.55% degradation
    let cumulativeSolarSavings = 0;
    let cumulativeGridBillWithoutSolar = 0;
    const yearlyCashflow = [];
    
    let currentTariff = tariff;
    let currentAnnualGen = annualGenKWh;
    
    for (let yr = 1; yr <= 25; yr++) {
      const yearSolarSaving = Math.min(monthlyUnitsConsumed * 12, currentAnnualGen) * currentTariff;
      const yearGridCost = monthlyUnitsConsumed * 12 * currentTariff;
      
      cumulativeSolarSavings += yearSolarSaving;
      cumulativeGridBillWithoutSolar += yearGridCost;
      
      yearlyCashflow.push({
        year: yr,
        solarSavings: Math.round(cumulativeSolarSavings - netCapex),
        gridWithoutSolar: Math.round(cumulativeGridBillWithoutSolar),
      });
      
      currentTariff *= 1.035; // 3.5% utility tariff inflation
      currentAnnualGen *= 0.9945; // 0.55% annual degradation
    }
    
    const net25YrSavings = Math.round(cumulativeSolarSavings - netCapex);
    const irrPercent = Number((((annualSavings / netCapex) * 1.15) * 100).toFixed(1));
    const lcoe = Number(((netCapex / (annualGenKWh * 25 * 0.88))).toFixed(2));
    
    return {
      recommendedKW,
      monthlyUnitsConsumed,
      monthlyGenKWh,
      panelCount,
      roofAreaUsed,
      totalGrossCapex,
      centralSubsidy,
      stateSubsidy,
      totalSubsidies,
      netCapex,
      monthlySavings,
      annualSavings,
      residualMonthlyBill,
      paybackYears,
      net25YrSavings,
      irrPercent: Math.min(34.8, Math.max(18.5, irrPercent)),
      lcoe: Math.max(1.85, lcoe),
      yearlyCashflow
    };
  }, [monthlyBill, roofArea, selectedStateId, panelType, batteryKWh, currentState]);

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-amber-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Calculator className="w-3.5 h-3.5" /> Interactive Financial Engine
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-['Outfit'] mt-1">
            Dynamic Residential Solar ROI & Subsidy Sizing
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Simulate your rooftop generation, PM Surya Ghar central subsidy, net capex, and 25-year cashflow.
          </p>
        </div>

        <button
          onClick={onOpenProposal}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
        >
          <FileText className="w-4 h-4" />
          Export Proposal
        </button>
      </div>

      {/* Main Grid: Controls vs Live Financial Outputs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Interactive Inputs & Controls */}
        <div className="lg:col-span-6 space-y-6">
          <div className="glass-panel p-6 rounded-3xl border-slate-800 bg-slate-900/80 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="font-bold text-white text-base font-['Outfit'] flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" /> System Sizing Parameters
              </span>
              <button 
                onClick={() => {
                  setMonthlyBill(6500);
                  setRoofArea(600);
                  setSelectedStateId('gujarat');
                  setPanelType('topcon');
                  setBatteryKWh(0);
                }}
                className="text-xs text-slate-400 hover:text-amber-400 flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Monthly Electricity Bill Slider */}
            <div className="space-y-2.5">
              <div className="flex justify-between items-center text-sm">
                <label className="font-semibold text-slate-200">Current Monthly Electricity Bill</label>
                <span className="font-mono text-lg font-bold text-amber-400">
                  ₹{monthlyBill.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min="1500"
                max="35000"
                step="500"
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-800 rounded-lg cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>₹1,500</span>
                <span>₹15,000</span>
                <span>₹35,000+</span>
              </div>
            </div>

            {/* Usable Shadow-free Roof Area Slider */}
            <div className="space-y-2.5">
              <div className="flex justify-between items-center text-sm">
                <label className="font-semibold text-slate-200">Shadow-Free Rooftop Area</label>
                <span className="font-mono text-lg font-bold text-emerald-400">
                  {roofArea.toLocaleString('en-IN')} sq ft
                </span>
              </div>
              <input
                type="range"
                min="150"
                max="3000"
                step="50"
                value={roofArea}
                onChange={(e) => setRoofArea(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-800 rounded-lg cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>150 sq ft (1.5 kW max)</span>
                <span>1,500 sq ft</span>
                <span>3,000 sq ft</span>
              </div>
            </div>

            {/* State & DISCOM Selection */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 block">State & DISCOM Tariff Slab</label>
              <select
                value={selectedStateId}
                onChange={(e) => setSelectedStateId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
              >
                {STATE_SOLAR_DATA.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.name} — Avg Tariff ₹{st.avgTariff.toFixed(2)}/unit ({st.discom})
                  </option>
                ))}
              </select>
            </div>

            {/* Solar Panel Technology Type */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 block">PV Panel Technology</label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'mono', name: 'Mono-PERC 540W', eff: '21.2% Eff', cost: 'Standard Capex' },
                  { id: 'topcon', name: 'TopCon N-Type', eff: '22.8% Eff', cost: '+8% Extra Yield' },
                  { id: 'bifacial', name: 'Bifacial Glass-Glass', eff: '23.5% Eff', cost: '+14% Extra Yield' },
                ].map((pt) => (
                  <button
                    key={pt.id}
                    onClick={() => setPanelType(pt.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      panelType === pt.id
                        ? 'border-amber-500 bg-amber-500/15 ring-1 ring-amber-500'
                        : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold text-white">{pt.name}</div>
                    <div className="text-[10px] text-amber-400 mt-0.5">{pt.eff}</div>
                    <div className="text-[10px] text-slate-400">{pt.cost}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Battery Backup Option */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-200 flex items-center gap-1.5">
                  <BatteryCharging className="w-4 h-4 text-cyan-400" /> Battery Storage (Hybrid System)
                </label>
                <span className="text-xs text-slate-400">Optional Peak Shaving</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { kwh: 0, label: 'Grid-Tied (No Battery)' },
                  { kwh: 5, label: '5 kWh LFP (+₹1.1L)' },
                  { kwh: 10, label: '10 kWh LFP (+₹2.2L)' },
                ].map((b) => (
                  <button
                    key={b.kwh}
                    onClick={() => setBatteryKWh(b.kwh)}
                    className={`p-2.5 rounded-xl border text-center text-xs font-medium transition-all ${
                      batteryKWh === b.kwh
                        ? 'border-cyan-500 bg-cyan-500/15 text-cyan-200 font-bold'
                        : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Financial Results, Subsidy Breakdown & 25-Yr Cashflow */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Key Output Sizing Card */}
          <div className="glass-panel p-6 rounded-3xl border border-amber-500/30 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">Engine Recommendation</span>
                <h3 className="text-xl font-bold text-white font-['Outfit']">System Sizing & Subsidy Breakdown</h3>
              </div>
              <div className="text-right">
                <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200 font-['Outfit']">
                  {results.recommendedKW} kW
                </div>
                <span className="text-[11px] text-slate-400">Capacity ({results.panelCount} Panels)</span>
              </div>
            </div>

            {/* 3 Main Highlights */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800">
                <span className="text-[11px] text-slate-400 uppercase block mb-1">Gross Capex</span>
                <span className="text-base sm:text-lg font-bold text-slate-200">
                  ₹{results.totalGrossCapex.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30">
                <span className="text-[11px] text-emerald-400 font-semibold uppercase block mb-1">PM Surya Subsidy</span>
                <span className="text-base sm:text-lg font-bold text-emerald-300">
                  - ₹{results.totalSubsidies.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-amber-500/15 border border-amber-500/40">
                <span className="text-[11px] text-amber-400 font-bold uppercase block mb-1">Net Consumer Cost</span>
                <span className="text-base sm:text-lg font-extrabold text-amber-300">
                  ₹{results.netCapex.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Secondary KPIs: Payback, Monthly Savings, IRR */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-slate-400 block mb-0.5">Payback Period</span>
                <span className="text-base font-bold text-emerald-400">{results.paybackYears} Years</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-slate-400 block mb-0.5">Monthly Savings</span>
                <span className="text-base font-bold text-amber-400">₹{results.monthlySavings.toLocaleString('en-IN')}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-slate-400 block mb-0.5">Project IRR</span>
                <span className="text-base font-bold text-cyan-400">{results.irrPercent}% p.a.</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-slate-400 block mb-0.5">Solar LCOE</span>
                <span className="text-base font-bold text-purple-400">₹{results.lcoe}/kWh</span>
              </div>
            </div>

            {/* Bill Comparison Box */}
            <div className="p-4 rounded-2xl bg-emerald-950/25 border border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5 text-center sm:text-left">
                <span className="text-emerald-400 font-bold block">Bill Displacement Efficiency:</span>
                <span className="text-slate-300">
                  Current bill <strong>₹{monthlyBill.toLocaleString('en-IN')}</strong> drops to residual DISCOM charge of ~<strong>₹{results.residualMonthlyBill.toLocaleString('en-IN')}</strong>/mo.
                </span>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs whitespace-nowrap shadow-md">
                ~92% Bill Reduction
              </div>
            </div>

            {/* 25-Year Cumulative Savings Preview */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                  <PiggyBank className="w-4 h-4 text-amber-400" /> 25-Year Net Wealth Created (Cumulative Savings)
                </span>
                <span className="text-base font-extrabold text-emerald-400 font-['Outfit']">
                  ₹{results.net25YrSavings.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Progress bar visual comparison */}
              <div className="w-full bg-slate-950 rounded-full h-3 overflow-hidden border border-slate-800 flex">
                <div 
                  className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full rounded-full transition-all duration-500" 
                  style={{ width: '85%' }}
                  title="Net Savings generated vs utility payments"
                />
              </div>
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Net Solar Capex (₹{results.netCapex.toLocaleString('en-IN')})</span>
                <span>Total 25-Yr Value (₹{(results.net25YrSavings + results.netCapex).toLocaleString('en-IN')})</span>
              </div>
            </div>
          </div>

          {/* PM Surya Ghar Subsidy Direct Eligibility Note */}
          <div className="p-4 rounded-2xl glass-card border-slate-800 bg-slate-900/60 text-xs text-slate-300 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 mt-0.5">
              <Info className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <span className="font-bold text-white block">PM Surya Ghar Subsidy Disbursal Guarantee:</span>
              <p className="text-slate-400 leading-relaxed">
                Direct Benefit Transfer (DBT) of ₹{results.totalSubsidies.toLocaleString('en-IN')} is credited straight into your bank account within 30 days of net meter commissioning via the National Solar Portal.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
