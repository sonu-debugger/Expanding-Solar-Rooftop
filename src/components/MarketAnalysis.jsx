import React, { useState } from 'react';
import { 
  TrendingUp, 
  ShieldAlert, 
  MapPin, 
  Users, 
  Zap, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowUpRight, 
  Sparkles, 
  Home, 
  Building, 
  Briefcase,
  HelpCircle,
  BarChart2,
  Coins
} from 'lucide-react';
import { STATE_SOLAR_DATA, CUSTOMER_PERSONAS, ADOPTION_BARRIERS, MARKET_METRICS } from '../data/solarData';

export default function MarketAnalysis({ onNavigateToROI }) {
  const [selectedState, setSelectedState] = useState(STATE_SOLAR_DATA[0]);
  const [selectedPersona, setSelectedPersona] = useState(CUSTOMER_PERSONAS[0]);
  const [expandedBarrier, setExpandedBarrier] = useState(0);

  const getPersonaIcon = (iconName) => {
    switch (iconName) {
      case 'Home': return <Home className="w-5 h-5" />;
      case 'Building': return <Building className="w-5 h-5" />;
      case 'Users': return <Users className="w-5 h-5" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5" />;
      default: return <Home className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-12">
      {/* Hero Banner with Key Market Metrics */}
      <section className="relative overflow-hidden rounded-3xl glass-panel p-6 sm:p-10 border border-amber-500/20 bg-gradient-to-b from-slate-900/90 via-slate-950/90 to-slate-900/90">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-wide uppercase">
              <Zap className="w-3.5 h-3.5" /> India CleanTech Market Study & GTM Architecture
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-['Outfit'] leading-tight">
              India’s Residential <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-500">
                Solar Rooftop Landscape
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Analyzing India’s surging <strong>$4.5 Billion residential solar market</strong> (15–18% CAGR by 2030).
              Empowered by the <em>PM Surya Ghar: Muft Bijli Yojana</em> (10M home target), this platform resolves consumer friction around high upfront costs, ROI opacity, and unorganized EPC services through smart IoT product design and flexible bank/NBFC financing.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={onNavigateToROI}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-lg shadow-amber-500/25 transition-all active:scale-95"
              >
                Launch Dynamic ROI Calculator
                <ArrowUpRight className="w-4 h-4 stroke-[3]" />
              </button>
              <div className="text-xs text-slate-400 flex items-center gap-1.5 pl-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Updated with 2024-2026 PM Surya Ghar Subsidies
              </div>
            </div>
          </div>

          {/* 4 Stat Cards */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            <div className="glass-card p-4 rounded-2xl border-amber-500/20 bg-slate-900/80">
              <div className="flex items-center justify-between text-slate-400 mb-1">
                <span className="text-xs font-semibold uppercase tracking-wider">Market Size 2030</span>
                <Coins className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">$4.5B</div>
              <div className="text-[11px] text-amber-400 font-semibold mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> 15–18% CAGR
              </div>
            </div>

            <div className="glass-card p-4 rounded-2xl border-emerald-500/20 bg-slate-900/80">
              <div className="flex items-center justify-between text-slate-400 mb-1">
                <span className="text-xs font-semibold uppercase tracking-wider">Target Households</span>
                <Home className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">10 Million</div>
              <div className="text-[11px] text-emerald-400 font-semibold mt-1">
                PM Surya Ghar Yojana
              </div>
            </div>

            <div className="glass-card p-4 rounded-2xl border-cyan-500/20 bg-slate-900/80">
              <div className="flex items-center justify-between text-slate-400 mb-1">
                <span className="text-xs font-semibold uppercase tracking-wider">Max Subsidy</span>
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">₹78,000</div>
              <div className="text-[11px] text-cyan-300 font-medium mt-1">
                Direct DBT for ≥3kW Systems
              </div>
            </div>

            <div className="glass-card p-4 rounded-2xl border-purple-500/20 bg-slate-900/80">
              <div className="flex items-center justify-between text-slate-400 mb-1">
                <span className="text-xs font-semibold uppercase tracking-wider">Adoption Headroom</span>
                <BarChart2 className="w-4 h-4 text-purple-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">&lt; 2.5%</div>
              <div className="text-[11px] text-purple-300 font-medium mt-1">
                Current Rooftop Penetration
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* State-by-State Solar Landscape & DISCOM Economics */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Regional Insolation & Tariff Analysis
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit'] mt-1">
              State-by-State Residential Solar Potential
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Select a state to inspect local DISCOM tariff slabs, solar irradiation, and policy incentives.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* State Selection Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {STATE_SOLAR_DATA.map((st) => {
              const isSelected = selectedState.id === st.id;
              return (
                <button
                  key={st.id}
                  onClick={() => setSelectedState(st)}
                  className={`p-3.5 rounded-2xl text-left transition-all border ${
                    isSelected
                      ? 'bg-gradient-to-b from-amber-500/20 to-slate-900 border-amber-500/60 shadow-lg shadow-amber-500/15 ring-1 ring-amber-500/50'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-400">Rank #{st.solarRooftopRank}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 font-mono">
                      {st.cagr}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-white font-['Outfit'] truncate">{st.name}</div>
                  <div className="text-xs text-slate-400 mt-1">₹{st.avgTariff.toFixed(2)}/kWh</div>
                </button>
              );
            })}
          </div>

          {/* State Deep-Dive Card */}
          <div className="lg:col-span-5 glass-panel p-6 rounded-2xl border-amber-500/30 bg-slate-900/90 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider">Selected Region</span>
                <h3 className="text-xl font-bold text-white font-['Outfit']">{selectedState.name}</h3>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400">DISCOM Grid Tariff</span>
                <div className="text-lg font-bold text-emerald-400">₹{selectedState.avgTariff.toFixed(2)} / kWh</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-slate-400 block mb-0.5">Primary Utilities</span>
                <span className="font-semibold text-slate-200">{selectedState.discom}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-slate-400 block mb-0.5">Solar Radiation</span>
                <span className="font-semibold text-amber-300">{selectedState.solarIrradiation} kWh/m²/day</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-slate-400 block mb-0.5">Annual Sunshine</span>
                <span className="font-semibold text-slate-200">{selectedState.sunshineDays} Sunny Days/yr</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-slate-400 block mb-0.5">Untapped Potential</span>
                <span className="font-semibold text-cyan-300">{(selectedState.potentialMW / 1000).toFixed(1)} GW Target</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 leading-relaxed">
              <strong>Policy & Adoption Insight:</strong> {selectedState.stateSubsidyNote}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Adoption Barriers Matrix (The 4 Core Problem Pillars) */}
      <section className="space-y-6">
        <div>
          <div className="text-rose-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" /> Customer Pain Point Evaluation
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit'] mt-1">
            The 4 Major Customer Adoption Barriers & Strategic Interventions
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Empirical analysis of why 97.5% of eligible Indian homeowners have yet to install rooftop solar, and how our GTM strategy dismantles each barrier.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ADOPTION_BARRIERS.map((barrier, index) => {
            const isExpanded = expandedBarrier === index;
            return (
              <div
                key={index}
                onClick={() => setExpandedBarrier(index)}
                className={`glass-panel p-5 rounded-2xl cursor-pointer transition-all border ${
                  isExpanded
                    ? 'border-amber-500/50 bg-slate-900/95 shadow-xl shadow-amber-500/10 ring-1 ring-amber-500/40'
                    : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded ${
                      barrier.severity === 'Critical' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
                      barrier.severity === 'High' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                      'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                    }`}>
                      {barrier.severity} Barrier • {barrier.percentageAffected}
                    </span>
                    <h3 className="text-lg font-bold text-white font-['Outfit'] mt-2">
                      {barrier.category}
                    </h3>
                  </div>
                </div>

                <div className="mt-3 space-y-3 text-xs">
                  <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-800/40 text-rose-200">
                    <span className="font-bold flex items-center gap-1 text-rose-400 mb-1">
                      <AlertTriangle className="w-3.5 h-3.5" /> Customer Pain Point:
                    </span>
                    {barrier.problem}
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-800/40 text-emerald-200">
                    <span className="font-bold flex items-center gap-1 text-emerald-400 mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> CleanTech Solution & GTM Fix:
                    </span>
                    {barrier.solution}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Target Customer Personas & Micro-Segmentation */}
      <section className="space-y-6">
        <div>
          <div className="text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" /> Consumer Segmentation & ICPs
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit'] mt-1">
            Target Customer Persona Profiles
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Tailored value propositions engineered for diverse residential power consumption patterns.
          </p>
        </div>

        {/* Persona Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CUSTOMER_PERSONAS.map((p) => {
            const isSelected = selectedPersona.id === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedPersona(p)}
                className={`p-4 rounded-2xl text-left transition-all border flex items-center gap-3 ${
                  isSelected
                    ? 'bg-emerald-500/15 border-emerald-500/60 shadow-lg shadow-emerald-500/10 ring-1 ring-emerald-500/50'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className={`p-2.5 rounded-xl ${isSelected ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-800 text-emerald-400'}`}>
                  {getPersonaIcon(p.icon)}
                </div>
                <div>
                  <div className="text-sm font-bold text-white font-['Outfit'] line-clamp-1">{p.title}</div>
                  <div className="text-[11px] text-slate-400">{p.monthlyBill}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Persona Deep Dive Card */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-emerald-500/30 bg-slate-900/90 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">{selectedPersona.tagline}</span>
              <h3 className="text-2xl font-bold text-white font-['Outfit']">{selectedPersona.title}</h3>
            </div>
            <div className="flex items-center gap-4 bg-slate-950/60 px-4 py-2 rounded-2xl border border-slate-800">
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Monthly Bill</span>
                <span className="text-sm font-bold text-amber-400">{selectedPersona.monthlyBill}</span>
              </div>
              <div className="w-px h-6 bg-slate-800"></div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Typical System</span>
                <span className="text-sm font-bold text-emerald-400">{selectedPersona.typicalSystem}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-2">
              <span className="font-bold text-amber-400 uppercase tracking-wider block">Key Buying Drivers</span>
              <ul className="space-y-1.5 text-slate-300">
                {selectedPersona.keyDrivers.map((driver, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>{driver}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-2">
              <span className="font-bold text-rose-400 uppercase tracking-wider block">Customer Anxieties</span>
              <ul className="space-y-1.5 text-slate-300">
                {selectedPersona.painPoints.map((pain, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>{pain}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-2">
              <span className="font-bold text-emerald-400 uppercase tracking-wider block">GTM Sales Pitch & Package</span>
              <p className="text-emerald-200 leading-relaxed">
                {selectedPersona.recommendedPitch}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
