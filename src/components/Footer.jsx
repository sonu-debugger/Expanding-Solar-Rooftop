import React from 'react';
import { Sun, Github, ExternalLink, Zap, Heart, Shield } from 'lucide-react';

export default function Footer({ onOpenProposal }) {
  return (
    <footer className="mt-20 border-t border-slate-800/80 glass-panel bg-slate-950/90 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950">
                <Sun className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="font-bold text-base text-white font-['Outfit']">
                Expanding Solar <span className="text-amber-400">Rooftop</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Comprehensive CleanTech GTM Strategy, Residential Market Intelligence ($4.5B TAM by 2030), Smart IoT Product Architecture & NBFC/Bank Financing Solutions for Indian Homeowners.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com/sonu-debugger/Expanding-Solar-Rooftop"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 transition-all font-mono text-xs"
              >
                <Github className="w-3.5 h-3.5" />
                <span>sonu-debugger/Expanding-Solar-Rooftop</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Pillars Col */}
          <div className="md:col-span-4 space-y-2">
            <span className="font-bold text-white uppercase tracking-wider text-[11px] block mb-2">
              Strategic Deliverables
            </span>
            <ul className="space-y-1.5 text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                <span>$4.5B India Residential Solar Market Analysis (15–18% CAGR)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>PM Surya Ghar: Muft Bijli Yojana Central Subsidy Integration</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>Smart IoT Inverter Telemetry & Predictive Soiling Twin</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                <span>Zero-Downpayment Bank & NBFC Loan Structuring (SBI, Tata, HDFC)</span>
              </li>
            </ul>
          </div>

          {/* Quick Actions Col */}
          <div className="md:col-span-3 space-y-3">
            <span className="font-bold text-white uppercase tracking-wider text-[11px] block mb-2">
              CleanTech Documentation
            </span>
            <div className="space-y-2">
              <button
                onClick={onOpenProposal}
                className="w-full text-left p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-200 transition-all text-xs font-semibold flex items-center justify-between"
              >
                <span>Executive Feasibility Dossier</span>
                <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              </button>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-300">
                ⚡ Accelerating India’s Clean Energy Transition to 500 GW Non-Fossil Capacity.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} Expanding Solar Rooftop. All rights reserved. CleanTech GTM & SaaS Platform.
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-emerald-400">
              <Shield className="w-3.5 h-3.5" /> 100% Secure Financial Simulation
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
