import React, { useState, useEffect, useRef } from 'react';
import { LabelAuditResult, CalibrationReference, PackagingType } from '../types';
import { CALIBRATION_REFERENCES, SAMPLE_LABEL_AUDITS } from '../data/mockData';
import { MultilingualOverlay } from './MultilingualOverlay';
import {
  Camera,
  Upload,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FileCheck,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  MapPin,
  Zap,
  Sparkles,
  Ruler,
  Scan,
  Building2,
  Scale,
  Clock,
  ArrowRight,
} from 'lucide-react';

interface InspectorViewProps {
  currentAudit: LabelAuditResult;
  onAuditSelect: (audit: LabelAuditResult) => void;
  onRunAudit: (options: {
    imageBase64?: string;
    sampleId?: string;
    packagingType: PackagingType;
    widthCm: number;
    heightCm: number;
    referenceId: string;
  }) => Promise<void>;
  isLoading: boolean;
  onOpenNoticeModal: (audit: LabelAuditResult) => void;
}

export const InspectorView: React.FC<InspectorViewProps> = ({
  currentAudit,
  onAuditSelect,
  onRunAudit,
  isLoading,
  onOpenNoticeModal,
}) => {
  const [selectedRef, setSelectedRef] = useState<CalibrationReference>(CALIBRATION_REFERENCES[0]);
  const [activeTab, setActiveTab] = useState<'declarations' | 'font_cv' | 'emaap'>('declarations');
  const [expandedRuleId, setExpandedRuleId] = useState<string | null>('r6_mrp');
  const [focusedRuleId, setFocusedRuleId] = useState<string | null>('r6_qty');
  const [selectedPackaging, setSelectedPackaging] = useState<PackagingType>(currentAudit.packagingType || 'box');
  const [widthCm, setWidthCm] = useState<number>(currentAudit.pdpAnalysis?.packageWidthCm || 15);
  const [heightCm, setHeightCm] = useState<number>(currentAudit.pdpAnalysis?.packageHeightCm || 10);
  const [showBoundingBoxes, setShowBoundingBoxes] = useState<boolean>(true);
  const [localImagePreview, setLocalImagePreview] = useState<string | null>(null);
  const [scanStepIndex, setScanStepIndex] = useState<number>(0);
  const [scanElapsedSeconds, setScanElapsedSeconds] = useState<number>(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync package dimensions when audit changes
  useEffect(() => {
    if (currentAudit.pdpAnalysis) {
      setWidthCm(currentAudit.pdpAnalysis.packageWidthCm);
      setHeightCm(currentAudit.pdpAnalysis.packageHeightCm);
    }
    if (currentAudit.packagingType) {
      setSelectedPackaging(currentAudit.packagingType);
    }
  }, [currentAudit]);

  // Handle simulated progress steps during loading
  useEffect(() => {
    let interval: any;
    if (isLoading) {
      setScanStepIndex(0);
      setScanElapsedSeconds(0);
      interval = setInterval(() => {
        setScanElapsedSeconds((prev) => Number((prev + 0.2).toFixed(1)));
        setScanStepIndex((prev) => (prev < 3 ? prev + 1 : prev));
      }, 900);
    } else {
      setLocalImagePreview(null);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        setLocalImagePreview(base64);
        onRunAudit({
          imageBase64: base64,
          packagingType: selectedPackaging,
          widthCm,
          heightCm,
          referenceId: selectedRef.id,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        setLocalImagePreview(base64);
        onRunAudit({
          imageBase64: base64,
          packagingType: selectedPackaging,
          widthCm,
          heightCm,
          referenceId: selectedRef.id,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSampleClick = (sample: LabelAuditResult) => {
    setLocalImagePreview(null);
    onAuditSelect(sample);
  };

  // Image to display
  const displayImageUrl = localImagePreview || currentAudit.imageUrl;

  const scanSteps = [
    'PDP Optical Normalization & Geometric Orientation...',
    'Vision OCR: Reading Rule 6 Mandatory Declarations...',
    'Rule 7 Font Ratio Calibration vs Table 1 (mm scale)...',
    'Cross-Referencing Rule 27 e-Maap Manufacturer Registry...',
  ];

  return (
    <div className="space-y-6">
      {/* Top Header & Quick Sample Selector */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="p-1.5 bg-amber-500 text-slate-950 rounded-lg font-black text-xs">
                PCR 2011
              </span>
              <h2 className="font-bold text-slate-900 text-lg sm:text-xl">
                Field Inspection &amp; Packaged Commodity Verification
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Upload any product packaging photo for instant automated Legal Metrology Act, 2009 verification (Rules 6, 7 &amp; 27)
            </p>
          </div>

          {/* Action Trigger Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              className="hidden"
              onChange={handleFileUpload}
              disabled={isLoading}
            />

            <button
              id="btn-upload-photo-main"
              onClick={() => fileInputRef.current?.click()}
              disabled={isLoading}
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-md transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>{isLoading ? 'Scanning in progress...' : 'Scan New Packaging Photo'}</span>
            </button>
          </div>
        </div>

        {/* Preloaded Sample Scans for Rapid Benchmarking */}
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold text-slate-500 mr-1 flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Preloaded Field Benchmark Samples:</span>
            </span>
            {SAMPLE_LABEL_AUDITS.map((sample, idx) => {
              const isSelected = currentAudit.auditId === sample.auditId;
              const isPassed = sample.overallCompliance === 'compliant';
              return (
                <button
                  key={sample.auditId}
                  id={`btn-sample-${idx}`}
                  onClick={() => handleSampleClick(sample)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center space-x-1.5 cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white shadow-sm ring-2 ring-slate-900 ring-offset-1'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <span>{sample.productName.split(' ')[0]}</span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isPassed ? 'bg-emerald-400' : 'bg-rose-400'
                    }`}
                  ></span>
                </button>
              );
            })}
          </div>

          {/* Calibrated Processing Speed SLA */}
          <div className="text-xs text-slate-500 font-mono flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            <span>AI Verification SLA:</span>
            <strong className="text-emerald-700 font-bold">
              {currentAudit.processingTimeSeconds.toFixed(1)}s
            </strong>
          </div>
        </div>
      </div>

      {/* Main Dual-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Optical Evidence Viewfinder & Bounding Box HUD (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="bg-slate-950 rounded-2xl border border-slate-800 shadow-lg overflow-hidden flex flex-col"
          >
            {/* Viewfinder Top HUD Bar */}
            <div className="p-3 bg-slate-900/90 border-b border-slate-800 text-white flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
                <span className="font-mono font-bold uppercase tracking-wider text-[11px] text-slate-300">
                  Optical Evidence Feed
                </span>
              </div>

              {/* View Filters */}
              <div className="flex items-center space-x-1.5">
                <button
                  onClick={() => setShowBoundingBoxes(!showBoundingBoxes)}
                  className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    showBoundingBoxes
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {showBoundingBoxes ? 'Boxes ON' : 'Boxes OFF'}
                </button>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  title="Upload different image"
                  className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Primary Visual Canvas */}
            <div className="relative aspect-[4/3] w-full bg-slate-950 flex items-center justify-center overflow-hidden select-none">
              <img
                src={displayImageUrl}
                alt={currentAudit.productName}
                className={`w-full h-full object-contain transition-opacity duration-300 ${
                  isLoading ? 'opacity-40 filter blur-xs' : 'opacity-100'
                }`}
                referrerPolicy="no-referrer"
              />

              {/* Laser Scanning Animation when loading */}
              {isLoading && (
                <div className="absolute inset-0 z-20 pointer-events-none flex flex-col items-center justify-between p-6">
                  {/* Moving horizontal laser bar */}
                  <div className="w-full h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_15px_#f59e0b] animate-bounce"></div>

                  {/* Real-time Status Card in Center */}
                  <div className="bg-slate-900/90 backdrop-blur-md border border-amber-500/40 p-4 rounded-xl text-center max-w-xs shadow-2xl space-y-2">
                    <div className="inline-flex items-center space-x-2 text-amber-400 text-xs font-mono font-bold">
                      <Zap className="w-4 h-4 animate-spin text-amber-400" />
                      <span>AI Vision OCR Active</span>
                    </div>
                    <p className="text-xs text-white font-medium">
                      {scanSteps[scanStepIndex]}
                    </p>
                    <div className="text-[10px] text-slate-400 font-mono">
                      Elapsed: {scanElapsedSeconds}s | Legal Metrology Rules 6 &amp; 7
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-amber-500 h-full transition-all duration-300 rounded-full"
                        style={{ width: `${Math.min(95, (scanStepIndex + 1) * 25)}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="w-full text-center text-[10px] text-slate-400 font-mono">
                    Direct packaging inspection with millimeter geometric calibration
                  </div>
                </div>
              )}

              {/* Overlaid Interactive Bounding Boxes (When not loading) */}
              {!isLoading && showBoundingBoxes && (
                <div className="absolute inset-0 z-10 pointer-events-none">
                  {currentAudit.declarations
                    .filter((d) => d.boundingBox)
                    .map((item) => {
                      const isFocused = focusedRuleId === item.id;
                      const box = item.boundingBox!;
                      const isCompliant = item.status === 'compliant';
                      const isWarning = item.status === 'warning';

                      const borderColor = isCompliant
                        ? 'border-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]'
                        : isWarning
                        ? 'border-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                        : 'border-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.6)]';

                      const bgLabelColor = isCompliant
                        ? 'bg-emerald-600'
                        : isWarning
                        ? 'bg-amber-600'
                        : 'bg-rose-600';

                      return (
                        <div
                          key={item.id}
                          onClick={() => {
                            setFocusedRuleId(item.id);
                            setExpandedRuleId(item.id);
                          }}
                          className={`absolute border-2 transition-all duration-200 pointer-events-auto cursor-pointer rounded-sm ${borderColor} ${
                            isFocused
                              ? 'bg-white/10 ring-2 ring-white ring-offset-1'
                              : 'hover:bg-white/5 opacity-85 hover:opacity-100'
                          }`}
                          style={{
                            left: `${box.x}%`,
                            top: `${box.y}%`,
                            width: `${box.width}%`,
                            height: `${box.height}%`,
                          }}
                        >
                          {/* Label tag */}
                          <div
                            className={`absolute -top-5 left-0 px-1.5 py-0.5 rounded text-[9px] font-bold text-white uppercase tracking-wider whitespace-nowrap shadow-sm ${bgLabelColor}`}
                          >
                            {item.ruleCode.split(' ')[0]} - {item.field.split(' ')[0]}
                            {item.measuredHeightMm && ` (${item.measuredHeightMm}mm)`}
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>

            {/* Viewfinder Bottom Panel: Calibration Presets & Geometry Controls */}
            <div className="p-3.5 bg-slate-900 border-t border-slate-800 text-slate-300 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-400 flex items-center space-x-1">
                  <Ruler className="w-3.5 h-3.5 text-amber-400" />
                  <span>Physical Dimension Calibration</span>
                </span>
                <span className="font-mono text-amber-400 text-[11px]">
                  {widthCm}cm × {heightCm}cm ({selectedPackaging})
                </span>
              </div>

              {/* Reference Dimension Selector */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                {CALIBRATION_REFERENCES.slice(0, 2).map((ref) => {
                  const isSel = selectedRef.id === ref.id;
                  return (
                    <button
                      key={ref.id}
                      onClick={() => setSelectedRef(ref)}
                      className={`p-2 rounded-lg text-left border transition-all cursor-pointer ${
                        isSel
                          ? 'border-amber-500 bg-amber-500/10 text-white font-medium'
                          : 'border-slate-800 bg-slate-800/60 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="truncate text-[11px]">{ref.name}</div>
                      <div className="font-mono text-[10px] text-amber-400">
                        {ref.physicalDimensionMm} mm standard
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Rule 7 Target Display */}
              <div className="flex items-center justify-between pt-1 border-t border-slate-800/80 text-[11px]">
                <span className="text-slate-400">Rule 7 Min Font Target:</span>
                <span className="font-mono font-bold text-white bg-slate-800 px-2 py-0.5 rounded">
                  {currentAudit.pdpAnalysis?.minimumNumeralHeightMm.toFixed(2) || '2.00'} mm
                </span>
              </div>
            </div>
          </div>

          {/* Quick Guidance Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-600 space-y-1">
            <div className="font-bold text-slate-800 flex items-center space-x-1.5">
              <Scan className="w-4 h-4 text-amber-600" />
              <span>Inspector Photo Guidelines</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-500">
              For best compliance accuracy, photograph the Principal Display Panel (PDP) flat with clear visibility of the Net Quantity and MRP declaration areas.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Real-Time Statutory Audit Results & Declarations (7 Cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Main Inspection Banner Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-900 text-white p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                        currentAudit.overallCompliance === 'compliant'
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-rose-500 text-white'
                      }`}
                    >
                      {currentAudit.overallCompliance === 'compliant'
                        ? 'Rule 6 & 27 Compliant'
                        : 'Statutory Violations Flagged'}
                    </span>
                    <span className="text-xs text-slate-300 font-mono font-bold">
                      Score: {currentAudit.complianceScore}/100
                    </span>
                  </div>

                  <h3 className="font-bold text-lg sm:text-xl text-white mt-1.5">
                    {currentAudit.productName}
                  </h3>

                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-400 mt-1">
                    <span className="text-amber-400 font-semibold">{currentAudit.brand}</span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{currentAudit.location.marketName}, {currentAudit.location.city}</span>
                    </span>
                  </div>
                </div>

                {/* Statutory Rule 32 Notice Button */}
                {currentAudit.overallCompliance !== 'compliant' && (
                  <button
                    id="btn-issue-notice-main"
                    onClick={() => onOpenNoticeModal(currentAudit)}
                    className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center space-x-2 self-start sm:self-auto shrink-0 active:scale-95 cursor-pointer"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    <span>Generate Rule 32 Notice</span>
                  </button>
                )}
              </div>
            </div>

            {/* Navigation Tabs: Declarations, Font CV, e-Maap */}
            <div className="px-5 border-b border-slate-100 flex space-x-4 bg-slate-50/50">
              <button
                id="tab-declarations"
                onClick={() => setActiveTab('declarations')}
                className={`py-3 text-xs font-bold border-b-2 transition-all flex items-center space-x-1.5 cursor-pointer ${
                  activeTab === 'declarations'
                    ? 'border-amber-500 text-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                <FileCheck className="w-4 h-4 text-amber-500" />
                <span>Rule 6 Mandatory Declarations ({currentAudit.declarations.length})</span>
              </button>

              <button
                id="tab-font-cv"
                onClick={() => setActiveTab('font_cv')}
                className={`py-3 text-xs font-bold border-b-2 transition-all flex items-center space-x-1.5 cursor-pointer ${
                  activeTab === 'font_cv'
                    ? 'border-amber-500 text-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                <Scale className="w-4 h-4 text-amber-500" />
                <span>Rule 7 Font Ratio</span>
              </button>

              <button
                id="tab-emaap"
                onClick={() => setActiveTab('emaap')}
                className={`py-3 text-xs font-bold border-b-2 transition-all flex items-center space-x-1.5 cursor-pointer ${
                  activeTab === 'emaap'
                    ? 'border-amber-500 text-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                <Building2 className="w-4 h-4 text-amber-500" />
                <span>Rule 27 e-Maap Registry</span>
                <span
                  className={`w-2 h-2 rounded-full ${
                    currentAudit.emaapVerification?.rule27Compliant ? 'bg-emerald-500' : 'bg-rose-500'
                  }`}
                ></span>
              </button>
            </div>

            {/* Tab 1: Detailed Rule 6 Declarations */}
            {activeTab === 'declarations' && (
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500 pb-1">
                  <span>Statutory Clause &amp; Extracted Label Text</span>
                  <span>Legal Metrology Verdict</span>
                </div>

                <div className="space-y-2.5">
                  {currentAudit.declarations.map((item) => {
                    const isExpanded = expandedRuleId === item.id;
                    const isFocused = focusedRuleId === item.id;
                    const isCompliant = item.status === 'compliant';
                    const isWarning = item.status === 'warning';

                    return (
                      <div
                        key={item.id}
                        className={`rounded-xl border transition-all ${
                          isFocused
                            ? 'ring-2 ring-amber-500 border-amber-400 bg-amber-50/30'
                            : !isCompliant
                            ? isWarning
                              ? 'border-amber-200 bg-amber-50/20'
                              : 'border-rose-200 bg-rose-50/30'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div
                          onClick={() => {
                            setExpandedRuleId(isExpanded ? null : item.id);
                            setFocusedRuleId(item.id);
                          }}
                          className="p-3.5 flex items-center justify-between cursor-pointer"
                        >
                          <div className="flex items-start space-x-3">
                            <span className="mt-0.5 shrink-0">
                              {isCompliant ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              ) : isWarning ? (
                                <AlertTriangle className="w-4 h-4 text-amber-600" />
                              ) : (
                                <XCircle className="w-4 h-4 text-rose-600" />
                              )}
                            </span>
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-mono text-[11px] font-bold text-slate-500">
                                  {item.ruleCode}
                                </span>
                                <span className="font-bold text-xs text-slate-900">
                                  {item.field}
                                </span>
                              </div>
                              <div className="text-xs font-mono text-slate-800 mt-1 bg-slate-50 px-2 py-1 rounded border border-slate-100 line-clamp-1">
                                {item.extractedValue || 'Declaration omitted / not detected'}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3 shrink-0">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${
                                isCompliant
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : isWarning
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {item.status}
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4 text-slate-400" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-slate-400" />
                            )}
                          </div>
                        </div>

                        {/* Expanded Detail View */}
                        {isExpanded && (
                          <div className="px-4 pb-3.5 pt-1 border-t border-slate-100 text-xs space-y-2.5">
                            <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                              <span className="text-[10px] font-bold uppercase text-slate-400 block">
                                Statutory Mandate (Packaged Commodities Rules 2011):
                              </span>
                              <span className="text-slate-800 font-medium">{item.statutoryRequirement}</span>
                            </div>

                            {item.detectedIssue && (
                              <div className="bg-rose-50 p-2.5 rounded-lg border border-rose-200 text-rose-900 font-medium">
                                <span className="text-[10px] font-bold uppercase text-rose-700 block">
                                  Statutory Non-Compliance Established:
                                </span>
                                {item.detectedIssue}
                              </div>
                            )}

                            {item.measuredHeightMm && item.minRequiredHeightMm && (
                              <div className="grid grid-cols-2 gap-2 text-[11px]">
                                <div className="bg-slate-50 p-2 rounded border border-slate-200">
                                  <span className="text-slate-400 block text-[10px]">Measured Numeral Font:</span>
                                  <strong className="font-mono text-slate-900">{item.measuredHeightMm.toFixed(2)} mm</strong>
                                </div>
                                <div className="bg-slate-50 p-2 rounded border border-slate-200">
                                  <span className="text-slate-400 block text-[10px]">Rule 7 Table 1 Minimum:</span>
                                  <strong className="font-mono text-slate-900">{item.minRequiredHeightMm.toFixed(2)} mm</strong>
                                </div>
                              </div>
                            )}

                            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                              <span>Vision OCR Confidence: {(item.confidence * 100).toFixed(0)}%</span>
                              <button
                                onClick={() => setFocusedRuleId(item.id)}
                                className="text-amber-600 font-bold hover:underline flex items-center space-x-1 cursor-pointer"
                              >
                                <span>Highlight on Packaging Image</span>
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tab 2: Rule 7 Font Height Millimeter Analysis */}
            {activeTab === 'font_cv' && (
              <div className="p-5 space-y-4 text-xs">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">
                      Rule 7 Table 1: Minimum Height of Numerals &amp; Letters
                    </span>
                    <span className="font-mono bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full font-bold">
                      Category: {currentAudit.pdpAnalysis?.requiredRule7Category}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="bg-white p-3 rounded-lg border border-slate-200">
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Total Label Area:</span>
                      <strong className="text-sm font-mono text-slate-900">
                        {currentAudit.pdpAnalysis?.totalAreaCm2.toFixed(1)} cm²
                      </strong>
                    </div>

                    <div className="bg-white p-3 rounded-lg border border-slate-200">
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">PDP Area (40% rule):</span>
                      <strong className="text-sm font-mono text-slate-900">
                        {currentAudit.pdpAnalysis?.pdpAreaCm2.toFixed(1)} cm²
                      </strong>
                    </div>

                    <div className="bg-white p-3 rounded-lg border border-slate-200">
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Mandatory Min Height:</span>
                      <strong className="text-sm font-mono text-amber-600">
                        {currentAudit.pdpAnalysis?.minimumNumeralHeightMm.toFixed(2)} mm
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Measurements List */}
                <div className="space-y-2">
                  <span className="font-bold text-slate-800 text-xs block">
                    Optical Measurements Extracted from Packaging:
                  </span>
                  {currentAudit.fontMeasurements.map((m, idx) => {
                    const isPass = m.status === 'compliant';
                    return (
                      <div
                        key={idx}
                        className="bg-white border border-slate-200 p-3 rounded-xl flex items-center justify-between"
                      >
                        <div>
                          <div className="font-bold text-slate-900">{m.field}</div>
                          <div className="font-mono text-slate-500 text-[11px] mt-0.5">
                            Text: "{m.text}"
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono font-bold text-slate-900">
                            {m.measuredHeightMm.toFixed(2)} mm
                          </div>
                          <span
                            className={`inline-block px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                              isPass ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {isPass ? 'Compliant' : 'Deficient'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tab 3: e-Maap Rule 27 Registration Check */}
            {activeTab === 'emaap' && (
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">
                      National e-Maap Manufacturer / Packer Verification
                    </h4>
                    <p className="text-xs text-slate-500">
                      Cross-referenced against Ministry of Consumer Affairs national LMPC portal
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase ${
                      currentAudit.emaapVerification?.rule27Compliant
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {currentAudit.emaapVerification?.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">
                      Registration Certificate No:
                    </span>
                    <span className="font-mono font-bold text-slate-900">
                      {currentAudit.emaapVerification?.registrationNumber}
                    </span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">
                      Registered Legal Entity:
                    </span>
                    <span className="font-bold text-slate-900">
                      {currentAudit.emaapVerification?.companyName}
                    </span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 sm:col-span-2">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">
                      Registered Manufacturing / Packing Address:
                    </span>
                    <span className="text-slate-800">
                      {currentAudit.emaapVerification?.registeredAddress}
                    </span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">
                      Issue Date:
                    </span>
                    <span className="text-slate-800 font-mono">
                      {currentAudit.emaapVerification?.issueDate}
                    </span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">
                      Validity Date:
                    </span>
                    <span className="text-slate-800 font-mono">
                      {currentAudit.emaapVerification?.validUntil}
                    </span>
                  </div>
                </div>

                {!currentAudit.emaapVerification?.rule27Compliant && (
                  <div className="bg-rose-50 border border-rose-200 p-3.5 rounded-xl text-xs text-rose-900 space-y-1">
                    <span className="font-bold flex items-center space-x-1.5 text-rose-800">
                      <AlertTriangle className="w-4 h-4 text-rose-600" />
                      <span>Contravention of Rule 27 Established</span>
                    </span>
                    <p className="text-[11px] leading-relaxed">
                      Every pre-packaged commodity manufacturer, packer, or importer must possess a valid LMPC registration certificate issued by the Director or Controller of Legal Metrology. Packaging without active registration is a punishable offense under Section 36(1).
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Multilingual and Environmental Robustness Footnote */}
            <div className="p-5 pt-0">
              <MultilingualOverlay
                detectedLanguages={currentAudit.detectedLanguages}
                lightingCondition={currentAudit.lightingCondition}
                surfaceCurvatureHandled={currentAudit.surfaceCurvatureHandled}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
