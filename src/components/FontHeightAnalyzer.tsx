import React, { useState } from 'react';
import { CalibrationReference, PdpAnalysis, FontMeasurement } from '../types';
import { CALIBRATION_REFERENCES } from '../data/mockData';
import { Ruler, CheckCircle, AlertTriangle, Crosshair, HelpCircle, Info } from 'lucide-react';

interface FontHeightAnalyzerProps {
  imageUrl: string;
  pdpAnalysis: PdpAnalysis;
  fontMeasurements: FontMeasurement[];
  selectedReference: CalibrationReference;
  onSelectReference: (ref: CalibrationReference) => void;
}

export const FontHeightAnalyzer: React.FC<FontHeightAnalyzerProps> = ({
  imageUrl,
  pdpAnalysis,
  fontMeasurements,
  selectedReference,
  onSelectReference,
}) => {
  const [activeItemIndex, setActiveItemIndex] = useState<number>(0);
  const [customScaleMmPerPx, setCustomScaleMmPerPx] = useState<number>(0.05); // 1 px = 0.05 mm (approx 20 px/mm)
  const [manualInspectPx, setManualInspectPx] = useState<number>(28);

  const activeMeasurement = fontMeasurements[activeItemIndex] || fontMeasurements[0];

  // Calculated manual height in mm
  const manualHeightMm = Number((manualInspectPx * customScaleMmPerPx).toFixed(2));
  const isManualCompliant = manualHeightMm >= pdpAnalysis.minimumNumeralHeightMm;
  const deficitPercent = !isManualCompliant
    ? Math.round(((pdpAnalysis.minimumNumeralHeightMm - manualHeightMm) / pdpAnalysis.minimumNumeralHeightMm) * 100)
    : 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1.5 bg-indigo-50 text-indigo-700 rounded-lg">
              <Ruler className="w-5 h-5" />
            </span>
            <h3 className="font-bold text-slate-900 text-base">
              CV Aspect &amp; Font Height Ratio (Proprietary CV Engine)
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Measures physical text height in mm directly from scans via reference geometry &amp; Rule 7 Table 1 verification
          </p>
        </div>

        <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full text-xs font-semibold text-amber-900 self-start sm:self-auto">
          <span>PDP Category:</span>
          <span className="font-mono text-amber-700">{pdpAnalysis.requiredRule7Category}</span>
        </div>
      </div>

      {/* Calibration Reference Bar */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
          <span>1. Optical Reference Geometry for Physical Scale Calibration</span>
          <span className="text-slate-400 font-normal">Standard physical dimension</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {CALIBRATION_REFERENCES.map((ref) => {
            const isSelected = selectedReference.id === ref.id;
            return (
              <button
                key={ref.id}
                id={`btn-calib-${ref.id}`}
                onClick={() => onSelectReference(ref)}
                className={`p-2.5 text-left rounded-xl border text-xs transition-all ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/70 shadow-sm text-indigo-950 font-semibold'
                    : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-slate-50/50'
                }`}
              >
                <div className="font-medium truncate">{ref.name}</div>
                <div className="font-mono text-[11px] text-indigo-600 mt-0.5">
                  {ref.physicalDimensionMm.toFixed(2)} mm
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Inspector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Image with Spatial Bounding Boxes */}
        <div className="lg:col-span-7 bg-slate-950 rounded-xl p-3 flex flex-col justify-between relative overflow-hidden">
          <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-slate-900 flex items-center justify-center border border-slate-800">
            <img
              src={imageUrl}
              alt="Packaging scan"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />

            {/* Overlaid bounding box for active measurement */}
            {activeMeasurement && (
              <div
                className={`absolute border-2 transition-all pointer-events-none rounded ${
                  activeMeasurement.status === 'compliant'
                    ? 'border-emerald-400 bg-emerald-400/20'
                    : 'border-rose-500 bg-rose-500/25 shadow-lg animate-pulse'
                }`}
                style={{
                  left: `${activeMeasurement.box.x}%`,
                  top: `${activeMeasurement.box.y}%`,
                  width: `${activeMeasurement.box.width}%`,
                  height: `${activeMeasurement.box.height}%`,
                }}
              >
                <div className="absolute -top-7 left-0 bg-slate-900/90 backdrop-blur-sm text-white px-2 py-0.5 rounded text-[10px] font-mono whitespace-nowrap border border-slate-700 flex items-center space-x-1">
                  <Crosshair className="w-3 h-3 text-amber-400" />
                  <span>{activeMeasurement.measuredHeightMm.toFixed(2)} mm</span>
                  <span className={activeMeasurement.status === 'compliant' ? 'text-emerald-400' : 'text-rose-400'}>
                    ({activeMeasurement.status === 'compliant' ? 'PASS' : 'VIOLATION'})
                  </span>
                </div>
              </div>
            )}

            {/* Digital Caliper Overlay Indicator */}
            <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700 text-white text-xs flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping"></span>
              <span className="text-[11px] font-mono text-slate-300">
                Calibrated Ref: {selectedReference.name} ({selectedReference.physicalDimensionMm}mm)
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 px-1">
            <span>Spatial Reference Target: Auto-locked on PDP</span>
            <span>Geometric Distortion Filter: Active</span>
          </div>
        </div>

        {/* Right: Statutory Analysis & Caliper Control */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          {/* Detected Declarations to Inspect */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              2. Declaration Font Measurements
            </span>
            <div className="space-y-2">
              {fontMeasurements.map((m, idx) => {
                const isSelected = activeItemIndex === idx;
                const isPassed = m.status === 'compliant';
                return (
                  <div
                    key={idx}
                    onClick={() => setActiveItemIndex(idx)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/50 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs text-slate-900">{m.field}</span>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                          isPassed
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {isPassed ? 'STATUTORY COMPLIANT' : 'DEFICIT VIOLATION'}
                      </span>
                    </div>

                    <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-slate-50 p-1.5 rounded-lg border border-slate-100">
                        <span className="text-[10px] text-slate-500 block">Measured Height:</span>
                        <span className="font-mono font-bold text-slate-800">
                          {m.measuredHeightMm.toFixed(2)} mm
                        </span>
                      </div>
                      <div className="bg-slate-50 p-1.5 rounded-lg border border-slate-100">
                        <span className="text-[10px] text-slate-500 block">Rule 7 Min Required:</span>
                        <span className="font-mono font-bold text-slate-800">
                          {m.minRequiredHeightMm.toFixed(2)} mm
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Table 1 Compliance Card */}
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 text-xs space-y-2">
            <div className="flex items-center justify-between font-semibold text-slate-800 border-b border-slate-200 pb-1.5">
              <span>Rule 7 / Table 1 Statutory Mandate</span>
              <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded">PCR 2011</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600">
              <div>
                <span className="text-slate-400 block">Package Area:</span>
                <span className="font-medium text-slate-800">{pdpAnalysis.totalAreaCm2} cm²</span>
              </div>
              <div>
                <span className="text-slate-400 block">Principal Display Panel:</span>
                <span className="font-medium text-slate-800">
                  {pdpAnalysis.pdpAreaCm2} cm² ({pdpAnalysis.pdpPercentage}% of face)
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Min Numeral Height:</span>
                <span className="font-bold text-slate-900">{pdpAnalysis.minimumNumeralHeightMm} mm</span>
              </div>
              <div>
                <span className="text-slate-400 block">Min Letter Height:</span>
                <span className="font-bold text-slate-900">{pdpAnalysis.minimumLetterHeightMm} mm</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
