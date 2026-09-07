import React from 'react';
import { Languages, Sparkles, Shield, Eye, Waves, SunDim } from 'lucide-react';

interface MultilingualOverlayProps {
  detectedLanguages: string[];
  lightingCondition: string;
  surfaceCurvatureHandled: boolean;
}

export const MultilingualOverlay: React.FC<MultilingualOverlayProps> = ({
  detectedLanguages,
  lightingCondition,
  surfaceCurvatureHandled,
}) => {
  return (
    <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <span className="p-1.5 bg-indigo-500/20 text-indigo-400 rounded-lg border border-indigo-500/30">
            <Languages className="w-5 h-5" />
          </span>
          <div>
            <h3 className="font-bold text-sm text-white">
              Multilingual &amp; Optical Robustness Pipeline
            </h3>
            <p className="text-[11px] text-slate-400">
              Cylindrical surface unwarping, specular foil glare filtering &amp; regional script processing
            </p>
          </div>
        </div>

        <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full text-[11px] font-semibold">
          <Sparkles className="w-3 h-3" />
          <span>Active CV Filters</span>
        </div>
      </div>

      {/* Robustness Indicators Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* 1. Indian Scripts */}
        <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Detected Scripts</span>
            <Languages className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <div className="flex flex-wrap gap-1 mt-1">
            {detectedLanguages.map((lang, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
              >
                {lang}
              </span>
            ))}
          </div>
          <div className="text-[10px] text-slate-400 mt-1">
            Multi-script OCR &amp; transliteration verified
          </div>
        </div>

        {/* 2. Curved Surface Unwarping */}
        <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Surface Geometry</span>
            <Waves className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="font-bold text-xs text-white flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span>{surfaceCurvatureHandled ? 'Cylindrical Unwarp Active' : 'Planar Surface'}</span>
          </div>
          <div className="text-[10px] text-slate-400">
            Corrects bottle/can tangential distortion before OCR
          </div>
        </div>

        {/* 3. Lighting & Foil Glare */}
        <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Field Optical Mode</span>
            <SunDim className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="font-bold text-xs text-white capitalize flex items-center space-x-1.5">
            <span
              className={`w-2 h-2 rounded-full ${
                lightingCondition === 'foil_glare' ? 'bg-amber-400' : 'bg-emerald-400'
              }`}
            ></span>
            <span>{lightingCondition.replace('_', ' ')} compensated</span>
          </div>
          <div className="text-[10px] text-slate-400">
            Polarized glare reduction for metallized pouches
          </div>
        </div>
      </div>
    </div>
  );
};
