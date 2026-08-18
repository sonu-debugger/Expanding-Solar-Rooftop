import React from 'react';
import { Sun, BarChart3, Calculator, Cpu, Landmark, Download, Sparkles } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, onOpenProposal }) {
  const navItems = [
    { id: 'market', label: 'Market Analysis', icon: BarChart3 },
    { id: 'roi', label: 'ROI Calculator', icon: Calculator },
    { id: 'iot', label: 'Smart IoT Hub', icon: Cpu },
    { id: 'gtm', label: 'GTM & Financing', icon: Landmark },
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/80">
      {/* Top micro ticker */}
      <div className="bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-amber-500/10 border-b border-amber-500/20 py-1 px-4 text-xs font-medium text-amber-300 text-center flex items-center justify-center gap-3">
        <span className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full font-semibold text-[11px] animate-pulse">
          <Sparkles className="w-3 h-3 text-amber-400" />
          PM SURYA GHAR LIVE
        </span>
        <span className="hidden sm:inline">
          India Residential Rooftop Solar: <strong>$4.5B Market by 2030 (15–18% CAGR)</strong> | Subsidies up to <strong>₹78,000</strong>
        </span>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('market')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Sun className="w-6 h-6 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-white font-['Outfit']">
                  Expanding Solar <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">Rooftop</span>
                </span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-semibold px-2 py-0.5 rounded border border-emerald-500/30">
                  CleanTech GTM
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">Residential Clean Energy & Smart IoT Acceleration</p>
            </div>
          </div>

          {/* Desktop Nav Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Button */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={onOpenProposal}
              className="flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-lg shadow-emerald-500/20 active:scale-95"
            >
              <Download className="w-4 h-4 stroke-[2.5]" />
              <span className="hidden sm:inline">Executive Feasibility Proposal</span>
              <span className="sm:hidden">Proposal</span>
            </button>
          </div>
        </div>

        {/* Mobile Tab Strip */}
        <div className="md:hidden flex items-center justify-between overflow-x-auto py-2.5 gap-2 border-t border-slate-800/60">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
