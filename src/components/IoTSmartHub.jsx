import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  Sun, 
  CloudRain, 
  CloudSun, 
  Wind, 
  Smartphone, 
  Activity, 
  Zap, 
  CheckCircle2, 
  AlertCircle, 
  Wifi, 
  Battery, 
  ArrowDownRight, 
  ArrowUpRight, 
  TreePine, 
  Flame, 
  Sparkles,
  Droplets,
  Calendar,
  Layers
} from 'lucide-react';

export default function IoTSmartHub() {
  const [weatherMode, setWeatherMode] = useState('sunny'); // sunny, cloudy, monsoon, dusty
  const [currentHour, setCurrentHour] = useState(13); // 1 PM peak
  const [isCleaningActive, setIsCleaningActive] = useState(false);

  // Weather simulation factors
  const weatherConfig = {
    sunny: { name: 'Clear Sunny Sky', yieldFactor: 1.0, icon: Sun, color: 'text-amber-400', desc: 'Peak 5.6 kWh/m² irradiance; optimal MPPT tracking.' },
    cloudy: { name: 'Intermittent Clouds', yieldFactor: 0.72, icon: CloudSun, color: 'text-yellow-300', desc: 'Diffused sunlight; micro-inverter fast MPPT adjustment.' },
    monsoon: { name: 'Monsoon Heavy Overcast', yieldFactor: 0.28, icon: CloudRain, color: 'text-cyan-400', desc: 'Low ambient light; minimal generation; self-cleaning rain effect.' },
    dusty: { name: 'Heavy Dust & Soiling', yieldFactor: 0.78, icon: Wind, color: 'text-rose-400', desc: '22% optical transmittance loss from urban particulate matter.' },
  };

  const currentCfg = weatherConfig[weatherMode];

  // Generation curve profile by hour (6 AM to 6 PM)
  const baseCurve = [
    { hour: 6, label: '6 AM', genPct: 0.05 },
    { hour: 7, label: '7 AM', genPct: 0.18 },
    { hour: 8, label: '8 AM', genPct: 0.38 },
    { hour: 9, label: '9 AM', genPct: 0.62 },
    { hour: 10, label: '10 AM', genPct: 0.82 },
    { hour: 11, label: '11 AM', genPct: 0.95 },
    { hour: 12, label: '12 PM', genPct: 1.00 },
    { hour: 13, label: '1 PM', genPct: 0.98 },
    { hour: 14, label: '2 PM', genPct: 0.88 },
    { hour: 15, label: '3 PM', genPct: 0.68 },
    { hour: 16, label: '4 PM', genPct: 0.42 },
    { hour: 17, label: '5 PM', genPct: 0.20 },
    { hour: 18, label: '6 PM', genPct: 0.04 },
  ];

  // Dynamic telemetry calculations for a 5kW reference system
  const maxCapacityKW = 5.0;
  const currentGenPct = (baseCurve.find(p => p.hour === currentHour)?.genPct || 0.5) * currentCfg.yieldFactor;
  const liveGenKW = Number((maxCapacityKW * currentGenPct).toFixed(2));
  
  // Home consumption base
  const homeLoadKW = currentHour >= 12 && currentHour <= 15 ? 2.10 : 1.45;
  const netExportKW = Math.max(0, Number((liveGenKW - homeLoadKW).toFixed(2)));
  const netImportKW = Math.max(0, Number((homeLoadKW - liveGenKW).toFixed(2)));

  // Daily energy accumulator
  const dailyGenKWh = Number((liveGenKW * 5.4).toFixed(1));
  const dailyRupeeSaved = Math.round(dailyGenKWh * 8.2);

  // Environmental counters
  const lifetimeTrees = Math.round(dailyGenKWh * 48);
  const co2AvoidedTons = (dailyGenKWh * 0.82 * 365 * 25 / 1000).toFixed(1);

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-cyan-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" /> Next-Gen CleanTech Hardware & Software
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-['Outfit'] mt-1">
            Smart IoT Inverter & Mobile Telemetry Twin
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Simulate real-time generation curves, AI predictive soiling diagnostics, and companion mobile app insights.
          </p>
        </div>

        {/* Weather simulation pills */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900/90 rounded-2xl border border-slate-800">
          {Object.entries(weatherConfig).map(([key, item]) => {
            const Icon = item.icon;
            const isSelected = weatherMode === key;
            return (
              <button
                key={key}
                onClick={() => {
                  setWeatherMode(key);
                  setIsCleaningActive(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Telemetry & Inverter Twin + Mobile Phone Mockup */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (8 Cols): Generation Bell Curve & Inverter Health Matrix */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Live Generation Visualizer & Interactive Diurnal Curve */}
          <div className="glass-panel p-6 rounded-3xl border-slate-800 bg-slate-900/80 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">Live System Telemetry</span>
                <h3 className="text-xl font-bold text-white font-['Outfit'] flex items-center gap-2">
                  <Activity className="w-5 h-5 text-emerald-400 animate-pulse" /> 5 kW Solar PV Array (Active)
                </h3>
              </div>
              
              {/* Simulation Status Badge */}
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 uppercase block">Telemetry Protocol</span>
                  <span className="text-xs font-mono text-cyan-300 flex items-center gap-1">
                    <Wifi className="w-3 h-3 text-emerald-400" /> Modbus RTU / MQTT
                  </span>
                </div>
                <div className="px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-amber-400">
                  {currentHour}:00 HRS
                </div>
              </div>
            </div>

            {/* Live Instantaneous Power Dashboard (3 Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-center">
                <span className="text-[11px] text-amber-300 uppercase font-semibold block mb-1">Solar PV Generation</span>
                <div className="text-3xl font-extrabold text-amber-400 font-mono font-['Outfit']">
                  {liveGenKW} <span className="text-sm font-sans">kW</span>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">{currentCfg.name}</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 text-center">
                <span className="text-[11px] text-slate-400 uppercase font-semibold block mb-1">Home Consumption</span>
                <div className="text-3xl font-extrabold text-slate-200 font-mono font-['Outfit']">
                  {homeLoadKW} <span className="text-sm font-sans">kW</span>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">Active Domestic Load</span>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center">
                <span className="text-[11px] text-emerald-300 uppercase font-semibold block mb-1">
                  {netExportKW > 0 ? 'Net Grid Export (DISCOM)' : 'Net Grid Import'}
                </span>
                <div className="text-3xl font-extrabold text-emerald-400 font-mono font-['Outfit'] flex items-center justify-center gap-1">
                  {netExportKW > 0 ? (
                    <>
                      <ArrowUpRight className="w-6 h-6 text-emerald-400" />
                      +{netExportKW}
                    </>
                  ) : (
                    <>
                      <ArrowDownRight className="w-6 h-6 text-rose-400" />
                      -{netImportKW}
                    </>
                  )}
                  <span className="text-sm font-sans">kW</span>
                </div>
                <span className="text-[10px] text-emerald-400 mt-1 block font-medium">
                  {netExportKW > 0 ? 'Bi-directional Meter Earning' : 'Utility Dispatched'}
                </span>
              </div>
            </div>

            {/* Interactive Solar Diurnal Curve (Bar / Timeline) */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300 font-semibold">Diurnal Generation Profile (6:00 AM - 6:00 PM)</span>
                <span className="text-slate-400 text-[11px]">Click any hour to simulate peak sun angle</span>
              </div>

              <div className="grid grid-cols-13 gap-1.5 h-32 items-end pt-4 pb-1 px-2 bg-slate-950/60 rounded-2xl border border-slate-800">
                {baseCurve.map((point) => {
                  const barHeightPct = Math.max(8, Math.round(point.genPct * currentCfg.yieldFactor * 100));
                  const isCurrent = point.hour === currentHour;
                  return (
                    <button
                      key={point.hour}
                      onClick={() => setCurrentHour(point.hour)}
                      className="group relative flex flex-col items-center h-full justify-end w-full focus:outline-none"
                    >
                      {/* Tooltip on hover */}
                      <div className="absolute -top-7 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-[10px] text-white px-1.5 py-0.5 rounded shadow pointer-events-none whitespace-nowrap z-20">
                        {(maxCapacityKW * point.genPct * currentCfg.yieldFactor).toFixed(1)} kW
                      </div>

                      <div
                        className={`w-full rounded-t-md transition-all duration-300 ${
                          isCurrent
                            ? 'bg-gradient-to-t from-amber-500 to-yellow-300 shadow-lg shadow-amber-500/40 ring-2 ring-amber-400'
                            : 'bg-slate-800 hover:bg-amber-500/60'
                        }`}
                        style={{ height: `${barHeightPct}%` }}
                      />
                      <span className={`text-[9px] mt-1.5 font-mono ${isCurrent ? 'text-amber-400 font-bold' : 'text-slate-500'}`}>
                        {point.hour}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Current Weather Condition Description */}
            <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className={`p-2 rounded-xl bg-slate-900 ${currentCfg.color}`}>
                  {React.createElement(currentCfg.icon, { className: 'w-4 h-4' })}
                </div>
                <div>
                  <span className="font-bold text-white block">{currentCfg.name}</span>
                  <span className="text-slate-400">{currentCfg.desc}</span>
                </div>
              </div>
              <span className="font-mono text-xs text-amber-400 font-bold bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
                {(currentCfg.yieldFactor * 100).toFixed(0)}% Yield
              </span>
            </div>
          </div>

          {/* AI Predictive Dust / Soiling Loss & Smart AMC Dispatch */}
          <div className={`glass-panel p-6 rounded-3xl border transition-all ${
            weatherMode === 'dusty' && !isCleaningActive
              ? 'border-rose-500/50 bg-rose-950/20 shadow-xl shadow-rose-500/10'
              : 'border-slate-800 bg-slate-900/80'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    AI Predictive Soiling & Cleaning Alert
                  </span>
                </div>
                <h4 className="text-base font-bold text-white font-['Outfit']">
                  Optical Transmittance & Cleaning Optimization Engine
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {weatherMode === 'dusty' && !isCleaningActive ? (
                    <span className="text-rose-300 font-semibold">
                      ⚠️ Alert: Pyranometer differential indicates 22% soiling loss (~₹58/day loss). Solar washing recommended!
                    </span>
                  ) : (
                    <span>
                      Panel cleanliness is at 98.6%. Next automated predictive wash scheduled in 14 days.
                    </span>
                  )}
                </p>
              </div>

              {/* Cleaning Trigger Button */}
              {weatherMode === 'dusty' && !isCleaningActive ? (
                <button
                  onClick={() => {
                    setIsCleaningActive(true);
                    setWeatherMode('sunny');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 whitespace-nowrap active:scale-95 transition-all"
                >
                  <Sparkles className="w-4 h-4" /> Trigger Auto-Wash (AMC)
                </button>
              ) : (
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
                  <CheckCircle2 className="w-4 h-4" /> Clean & Optimal
                </div>
              )}
            </div>

            {/* Inverter Hardware Telemetry Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-4 mt-4 border-t border-slate-800/80">
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase">MPPT Efficiency</span>
                <span className="font-bold text-emerald-400 font-mono text-sm">98.4%</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase">String 1 DC Voltage</span>
                <span className="font-bold text-slate-200 font-mono text-sm">385.2 V</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase">Inverter Temperature</span>
                <span className="font-bold text-amber-300 font-mono text-sm">41.8 °C (Safe)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase">Grid Frequency</span>
                <span className="font-bold text-slate-200 font-mono text-sm">50.02 Hz</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (4 Cols): Mobile App Twin Mockup (Homeowner Companion App) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="relative mx-auto w-full max-w-[320px] rounded-[38px] p-3.5 bg-slate-900 border-4 border-slate-700 shadow-2xl shadow-amber-500/10">
            {/* Phone Notch & Speaker */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-4 bg-slate-950 rounded-full z-30 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-800 mr-2" />
              <div className="w-8 h-1 rounded-full bg-slate-800" />
            </div>

            {/* Mobile Screen Content */}
            <div className="bg-slate-950 rounded-[30px] p-4 pt-8 text-white space-y-4 border border-slate-800">
              
              {/* App Bar */}
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-amber-500 flex items-center justify-center">
                    <Sun className="w-4 h-4 text-slate-950 stroke-[3]" />
                  </div>
                  <span className="font-bold text-xs font-['Outfit']">SolarPulse App</span>
                </div>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-mono">
                  ● Live
                </span>
              </div>

              {/* Today's Generation & Earnings Widget */}
              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-500/20 via-slate-900 to-slate-900 border border-amber-500/30 text-center space-y-1">
                <span className="text-[10px] text-amber-300 font-semibold uppercase">Today's Generation</span>
                <div className="text-3xl font-extrabold text-amber-400 font-['Outfit'] font-mono">
                  {dailyGenKWh} <span className="text-xs font-sans">kWh</span>
                </div>
                <div className="text-xs text-emerald-400 font-bold pt-1">
                  + ₹{dailyRupeeSaved} Saved Today
                </div>
              </div>

              {/* Power Flow Breakdown */}
              <div className="space-y-2 text-xs">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Live Power Distribution</span>
                
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 flex items-center justify-between">
                  <span className="text-slate-300 flex items-center gap-1.5">
                    <Sun className="w-3.5 h-3.5 text-amber-400" /> PV Inverter
                  </span>
                  <span className="font-bold text-amber-400 font-mono">{liveGenKW} kW</span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 flex items-center justify-between">
                  <span className="text-slate-300 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-blue-400" /> Home Load
                  </span>
                  <span className="font-bold text-slate-200 font-mono">{homeLoadKW} kW</span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 flex items-center justify-between">
                  <span className="text-slate-300 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-emerald-400" /> Net Export
                  </span>
                  <span className="font-bold text-emerald-400 font-mono">+{netExportKW} kW</span>
                </div>
              </div>

              {/* Smart Appliance Scheduling Recommendation */}
              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-[11px] text-emerald-200 space-y-1">
                <span className="font-bold flex items-center gap-1 text-emerald-400">
                  <Sparkles className="w-3 h-3" /> AI Smart Appliance Tip:
                </span>
                <p className="text-[10px] text-slate-300 leading-snug">
                  Peak solar surplus ({netExportKW} kW) detected. Run EV Charger or Washing Machine right now for <strong>₹0 marginal cost</strong>!
                </p>
              </div>

              {/* Net Metering Credit Month-to-Date */}
              <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block">DISCOM Credit</span>
                  <span className="font-bold text-white">₹4,280</span>
                </div>
                <button className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-[10px] font-bold">
                  View Bill
                </button>
              </div>
            </div>
          </div>

          {/* Environmental Carbon Impact Badge */}
          <div className="glass-card p-4 rounded-2xl border-emerald-500/20 bg-slate-900/80 space-y-3 text-xs">
            <span className="font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <TreePine className="w-4 h-4" /> Lifetime Clean Impact
            </span>
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-base font-bold text-emerald-300 font-mono">{co2AvoidedTons} MT</div>
                <span className="text-[10px] text-slate-400">CO₂ Avoided</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-base font-bold text-emerald-300 font-mono">{lifetimeTrees}</div>
                <span className="text-[10px] text-slate-400">Trees Equivalent</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
