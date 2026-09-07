/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { InspectionMode, LabelAuditResult, LegalNotice, PackagingType } from './types';
import { SAMPLE_LABEL_AUDITS, INITIAL_LEGAL_NOTICES } from './data/mockData';
import { Navbar } from './components/Navbar';
import { InspectorView } from './components/InspectorView';
import { ECommerceAuditor } from './components/ECommerceAuditor';
import { EmaapRegistry } from './components/EmaapRegistry';
import { RegulatorAnalytics } from './components/RegulatorAnalytics';
import { LegalNoticeModal } from './components/LegalNoticeModal';
import {
  Smartphone,
  Monitor,
  Globe,
  Database,
  BarChart3,
  ShieldCheck,
  Zap,
  Layers,
  Award,
} from 'lucide-react';

export default function App() {
  const [currentMode, setCurrentMode] = useState<InspectionMode>('inspector_mobile');
  const [regulatorSubTab, setRegulatorSubTab] = useState<'analytics' | 'ecom' | 'emaap'>('analytics');
  const [currentAudit, setCurrentAudit] = useState<LabelAuditResult>(SAMPLE_LABEL_AUDITS[0]);
  const [activeNotice, setActiveNotice] = useState<LegalNotice | null>(null);
  const [isNoticeModalOpen, setIsNoticeModalOpen] = useState<boolean>(false);
  const [isAiConnected, setIsAiConnected] = useState<boolean>(false);
  const [isLoadingAudit, setIsLoadingAudit] = useState<boolean>(false);

  useEffect(() => {
    async function checkHealth() {
      try {
        const res = await fetch('/api/health');
        const data = await res.json();
        setIsAiConnected(Boolean(data.geminiConnected));
      } catch {
        setIsAiConnected(false);
      }
    }
    checkHealth();
  }, []);

  const handleRunAudit = async (options: {
    imageBase64?: string;
    sampleId?: string;
    packagingType: PackagingType;
    widthCm: number;
    heightCm: number;
    referenceId: string;
  }) => {
    setIsLoadingAudit(true);
    try {
      const res = await fetch('/api/audit/physical-label', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(options),
      });
      const data = await res.json();
      if (data.audit) {
        setCurrentAudit(data.audit);
      }
    } catch (e) {
      console.error('Audit failed:', e);
    } finally {
      setIsLoadingAudit(false);
    }
  };

  const handleOpenNoticeForAudit = (audit: LabelAuditResult) => {
    const notice: LegalNotice = {
      noticeId: `LM/NOT/2026/09/${Math.floor(1000 + Math.random() * 9000)}`,
      dateOfIssue: new Date().toISOString().split('T')[0],
      ruleCode: audit.suggestedNotice?.statutorySection || 'Rule 32 / Section 36(1)',
      targetEntityName: audit.brand,
      targetAddress: audit.emaapVerification?.registeredAddress || 'Registered Office, India',
      productName: audit.productName,
      batchNumber: `B-${Math.floor(10000 + Math.random() * 90000)}`,
      inspectionLocation: `${audit.location.marketName}, ${audit.location.city}`,
      inspectionOfficer: audit.inspectorId,
      officerDesignation: 'Inspector of Legal Metrology, Enforcement Wing',
      violations: audit.suggestedNotice?.violationsSummary || [
        'Contravention of Rule 6 mandatory declarations',
      ],
      statutoryClauses: [
        'Section 18 of Legal Metrology Act, 2009 (Declarations on pre-packaged commodities)',
        'Rules 6, 7 & 27 of Legal Metrology (Packaged Commodities) Rules, 2011',
        'Penal provision Section 36(1) / Section 36(2)',
      ],
      compoundingFeeInr: audit.suggestedNotice?.recommendedPenaltyInr || 25000,
      responseDeadlineDays: 7,
      evidenceSnapshotUrl: audit.imageUrl,
      status: 'draft',
    };

    setActiveNotice(notice);
    setIsNoticeModalOpen(true);
  };

  const handleOpenNoticeCustom = (data: Partial<LegalNotice>) => {
    const notice: LegalNotice = {
      noticeId: `LM/NOT/2026/09/${Math.floor(1000 + Math.random() * 9000)}`,
      dateOfIssue: new Date().toISOString().split('T')[0],
      ruleCode: data.ruleCode || 'Rule 32 / Section 36(1)',
      targetEntityName: data.targetEntityName || 'Respondent Company',
      targetAddress: data.targetAddress || 'Marketplace Seller Address',
      productName: data.productName || 'E-Commerce Commodity',
      batchNumber: 'DIGITAL-AUDIT-ECOM',
      inspectionLocation: 'Cyber Compliance / Digital Marketplace Crawler',
      inspectionOfficer: 'INSP-LM-CYBER-01',
      officerDesignation: 'Cyber Inspector of Legal Metrology',
      violations: data.violations || ['Rule 6(10) E-Commerce Violations'],
      statutoryClauses: [
        'Section 18 & Section 36 of Legal Metrology Act, 2009',
        'Rule 6(10) of Legal Metrology (Packaged Commodities) Rules, 2011',
      ],
      compoundingFeeInr: data.compoundingFeeInr || 25000,
      responseDeadlineDays: 7,
      evidenceSnapshotUrl:
        'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=800&auto=format&fit=crop&q=80',
      status: 'draft',
    };

    setActiveNotice(notice);
    setIsNoticeModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-900 font-sans antialiased">
      {/* Institutional Top Navbar */}
      <Navbar
        currentMode={currentMode}
        onModeChange={setCurrentMode}
        isAiConnected={isAiConnected}
        totalAuditsCount={4892}
      />

      {/* Hero Sub-Bar: Smart India Hackathon 2026 System Summary */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 text-white border-b border-slate-800 py-3 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-3">
            <span className="flex items-center space-x-1.5 px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
              <Award className="w-3.5 h-3.5" />
              <span>SIH 2026 AI Solution</span>
            </span>
            <span className="text-slate-300 font-medium">
              Legal Metrology (Packaged Commodities) Rules 2011 • Rule 6, 7 &amp; 27 Compliance Engine
            </span>
          </div>

          <div className="flex items-center space-x-4 text-slate-400">
            <span className="flex items-center space-x-1">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Audit Time: <strong>&lt;10s</strong> vs 15m manual</span>
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Proprietary CV mm-Scale Analysis</span>
            </span>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* MODE 1: INSPECTOR MOBILE FIELD AUDIT */}
        {currentMode === 'inspector_mobile' && (
          <InspectorView
            currentAudit={currentAudit}
            onAuditSelect={setCurrentAudit}
            onRunAudit={handleRunAudit}
            isLoading={isLoadingAudit}
            onOpenNoticeModal={handleOpenNoticeForAudit}
          />
        )}

        {/* MODE 2: CENTRAL WEB PORTAL (REGULATOR COMMAND CENTER) */}
        {currentMode === 'regulator_portal' && (
          <div className="space-y-6">
            {/* Central Portal Sub-Tab Bar */}
            <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-sm flex flex-wrap gap-2">
              <button
                id="btn-subtab-analytics"
                onClick={() => setRegulatorSubTab('analytics')}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  regulatorSubTab === 'analytics'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>Regulator Analytics &amp; Enforcement Notices</span>
              </button>

              <button
                id="btn-subtab-ecom"
                onClick={() => setRegulatorSubTab('ecom')}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  regulatorSubTab === 'ecom'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Globe className="w-4 h-4" />
                <span>E-Commerce Scraper (Rule 6(10) Digital Audit)</span>
              </button>

              <button
                id="btn-subtab-emaap"
                onClick={() => setRegulatorSubTab('emaap')}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  regulatorSubTab === 'emaap'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Database className="w-4 h-4" />
                <span>e-Maap National LMPC Registry (Rule 27)</span>
              </button>
            </div>

            {/* Sub-tab view components */}
            {regulatorSubTab === 'analytics' && (
              <RegulatorAnalytics
                onViewNotice={(notice) => {
                  setActiveNotice(notice);
                  setIsNoticeModalOpen(true);
                }}
              />
            )}

            {regulatorSubTab === 'ecom' && (
              <ECommerceAuditor onOpenNoticeModal={handleOpenNoticeCustom} />
            )}

            {regulatorSubTab === 'emaap' && <EmaapRegistry />}
          </div>
        )}
      </main>

      {/* Statutory Legal Notice Modal */}
      <LegalNoticeModal
        notice={activeNotice}
        isOpen={isNoticeModalOpen}
        onClose={() => setIsNoticeModalOpen(false)}
        onConfirmIssued={(noticeId) => {
          if (activeNotice) {
            setActiveNotice({ ...activeNotice, status: 'issued' });
          }
        }}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto space-y-1">
          <p className="font-semibold text-slate-700">
            Legal Metrology AI Enforcement &amp; Compliance System • Smart India Hackathon 2026
          </p>
          <p className="text-[11px] text-slate-400">
            Ministry of Consumer Affairs, Food and Public Distribution, Government of India • In conformance with Legal Metrology Act, 2009 &amp; Packaged Commodities Rules, 2011
          </p>
        </div>
      </footer>
    </div>
  );
}
