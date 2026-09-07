import React from 'react';
import { InspectionMode } from '../types';
import { ShieldCheck, Smartphone, Monitor, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

interface NavbarProps {
  currentMode: InspectionMode;
  onModeChange: (mode: InspectionMode) => void;
  isAiConnected: boolean;
  totalAuditsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentMode,
  onModeChange,
  isAiConnected,
  totalAuditsCount,
}) => {
  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand & SIH 2026 Emblem */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-inner font-black text-slate-950 text-xl tracking-tighter">
              <ShieldCheck className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-base sm:text-lg tracking-tight text-white">
                  LegalMetrology.AI
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  SIH 2026
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                Dept. of Consumer Affairs • Legal Metrology (Packaged Commodities) Rules 2011 • e-Maap
              </p>
            </div>
          </div>

          {/* Dual Interface Switcher (Mobile Inspector vs Web Central Portal) */}
          <div className="flex items-center space-x-1 sm:space-x-2 bg-slate-800/90 p-1 rounded-xl border border-slate-700">
            <button
              id="btn-nav-inspector-mode"
              onClick={() => onModeChange('inspector_mobile')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentMode === 'inspector_mobile'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Inspector Mobile App</span>
              <span className="hidden md:inline text-[10px] opacity-80">(Field Audit)</span>
            </button>

            <button
              id="btn-nav-regulator-mode"
              onClick={() => onModeChange('regulator_portal')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentMode === 'regulator_portal'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Central Web Portal</span>
              <span className="hidden md:inline text-[10px] opacity-80">(Regulator)</span>
            </button>
          </div>

          {/* System Status Pills */}
          <div className="hidden lg:flex items-center space-x-3">
            <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-xs text-slate-300 border border-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-[11px]">Audit Speed: &lt;10s SLA</span>
            </div>

            <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-slate-800 text-[11px] text-slate-300 border border-slate-700">
              {isAiConnected ? (
                <>
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span className="text-amber-300 font-medium">Gemini 3.8 Vision Active</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span>Deterministic Rule Engine</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
