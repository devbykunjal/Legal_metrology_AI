import React, { useState } from 'react';
import { ECommerceAuditResult, LegalNotice } from '../types';
import { SAMPLE_ECOMMERCE_AUDITS } from '../data/mockData';
import {
  Globe,
  Search,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ExternalLink,
  ShieldAlert,
  ArrowRight,
  TrendingDown,
  ShoppingBag,
} from 'lucide-react';

interface ECommerceAuditorProps {
  onOpenNoticeModal: (auditNoticeData: Partial<LegalNotice>) => void;
}

export const ECommerceAuditor: React.FC<ECommerceAuditorProps> = ({ onOpenNoticeModal }) => {
  const [urlInput, setUrlInput] = useState<string>('https://www.amazon.in/dp/B09XYZ89LM');
  const [selectedMarketplace, setSelectedMarketplace] = useState<string>('Amazon');
  const [currentResult, setCurrentResult] = useState<ECommerceAuditResult>(SAMPLE_ECOMMERCE_AUDITS[0]);
  const [isScanning, setIsScanning] = useState<boolean>(false);

  const handleScan = async () => {
    setIsScanning(true);
    try {
      const resp = await fetch('/api/audit/ecommerce', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: urlInput,
          marketplace: selectedMarketplace,
        }),
      });
      const data = await resp.json();
      if (data.audit) {
        setCurrentResult(data.audit);
      }
    } catch (err) {
      console.error('Failed to run ecom audit:', err);
    } finally {
      setIsScanning(false);
    }
  };

  const handleSampleClick = (sample: ECommerceAuditResult) => {
    setUrlInput(sample.productUrl);
    setSelectedMarketplace(sample.marketplace);
    setCurrentResult(sample);
  };

  const handleCreateNotice = () => {
    onOpenNoticeModal({
      targetEntityName: `${currentResult.marketplace} India & Seller Partners`,
      targetAddress: 'Online E-Commerce Marketplace Platform',
      productName: currentResult.productTitle,
      violations: currentResult.deceptivePracticeFlags,
      compoundingFeeInr: 25000,
      ruleCode: 'Rule 6(10) / Rule 32 of PCR 2011',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header & Crawler Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center space-x-2">
              <span className="p-1.5 bg-sky-100 text-sky-800 rounded-lg">
                <Globe className="w-5 h-5" />
              </span>
              <h2 className="font-bold text-slate-900 text-lg">
                E-Commerce Scraper &amp; Rule 6(10) Digital Audit
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Automated crawler auditing Amazon, Flipkart, Blinkit for missing Country of Origin, deceptive MRP, and Unit Sale Price
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-400">Target Marketplace:</span>
            {['Amazon', 'Flipkart', 'Blinkit'].map((m) => (
              <button
                key={m}
                onClick={() => setSelectedMarketplace(m)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  selectedMarketplace === m
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* URL Input & Crawler Action */}
        <div className="flex flex-col sm:flex-row gap-2 pt-2">
          <div className="relative flex-1">
            <input
              type="text"
              id="input-ecommerce-url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Paste product listing URL (e.g. amazon.in/dp/...)"
              className="w-full pl-9 pr-4 py-2.5 text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white text-slate-800"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>

          <button
            id="btn-crawl-ecommerce"
            onClick={handleScan}
            disabled={isScanning}
            className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center justify-center space-x-1.5"
          >
            <span>{isScanning ? 'Scraping & Auditing...' : 'Audit Listing Now'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Sample Listing Shortcuts */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs">
          <span className="text-slate-400 font-semibold">Test Listings:</span>
          {SAMPLE_ECOMMERCE_AUDITS.map((sample, i) => (
            <button
              key={i}
              onClick={() => handleSampleClick(sample)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                currentResult.auditId === sample.auditId
                  ? 'bg-sky-100 text-sky-900 font-bold'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {sample.marketplace}: {sample.productTitle.split(' ')[0]} ({sample.overallCompliance})
            </button>
          ))}
        </div>
      </div>

      {/* Audit Outcome Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden space-y-6">
        {/* Listing Title & Verdict Header */}
        <div className="bg-slate-900 text-white p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center space-x-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider ${
                    currentResult.overallCompliance === 'compliant'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-rose-500 text-white'
                  }`}
                >
                  {currentResult.overallCompliance === 'compliant'
                    ? 'Rule 6(10) E-Commerce Compliant'
                    : 'Rule 6(10) Digital Violations Found'}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  Marketplace: {currentResult.marketplace}
                </span>
              </div>
              <h3 className="font-bold text-base text-white mt-1">
                {currentResult.productTitle}
              </h3>
              <div className="flex items-center space-x-3 text-xs text-slate-400 mt-1">
                <span>Listed Price: ₹{currentResult.listedPriceInr}</span>
                <span>•</span>
                <span>MRP: ₹{currentResult.mrpInr}</span>
                <span>•</span>
                <span className="text-amber-400">Discount: {currentResult.discountPercentage}%</span>
              </div>
            </div>

            {currentResult.overallCompliance !== 'compliant' && (
              <button
                id="btn-issue-notice-ecom"
                onClick={handleCreateNotice}
                className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center space-x-2 self-start sm:self-auto"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Issue E-Commerce Notice</span>
              </button>
            )}
          </div>
        </div>

        {/* Rule 6(10) Verification Grid */}
        <div className="p-5 pt-0 space-y-5">
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Mandatory Declarations on Digital Platforms (Rule 6(10)):
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {/* 1. Country of Origin */}
            <div
              className={`p-3.5 rounded-xl border ${
                currentResult.rule6_10_checks.countryOfOriginDisplayed
                  ? 'border-emerald-200 bg-emerald-50/40'
                  : 'border-rose-200 bg-rose-50/40'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-bold text-slate-900 block">
                    1. Country of Origin Display &amp; Filter
                  </span>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    Mandatory under Rule 6(10) amendment for consumer origin transparency
                  </p>
                </div>
                {currentResult.rule6_10_checks.countryOfOriginDisplayed ? (
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600" />
                )}
              </div>
              <div className="mt-2 font-mono text-[11px] font-bold">
                Status:{' '}
                {currentResult.rule6_10_checks.countryOfOriginDisplayed
                  ? `Declared as "${currentResult.rule6_10_checks.countryOfOriginValue}"`
                  : 'MISSING on listing page'}
              </div>
            </div>

            {/* 2. Unit Sale Price (USP) */}
            <div
              className={`p-3.5 rounded-xl border ${
                currentResult.rule6_10_checks.unitSalePriceDisplayed
                  ? 'border-emerald-200 bg-emerald-50/40'
                  : 'border-rose-200 bg-rose-50/40'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-bold text-slate-900 block">
                    2. Unit Sale Price (USP)
                  </span>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    Must state per gram, per ml, or per piece price right next to total MRP
                  </p>
                </div>
                {currentResult.rule6_10_checks.unitSalePriceDisplayed ? (
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600" />
                )}
              </div>
              <div className="mt-2 font-mono text-[11px] font-bold">
                Status:{' '}
                {currentResult.rule6_10_checks.unitSalePriceDisplayed
                  ? `Declared (${currentResult.rule6_10_checks.unitSalePriceValue})`
                  : 'MISSING - Non-compliant with PCR 2011'}
              </div>
            </div>

            {/* 3. Manufacturer / Importer Complete Details */}
            <div
              className={`p-3.5 rounded-xl border ${
                currentResult.rule6_10_checks.importerDetailsProvided
                  ? 'border-emerald-200 bg-emerald-50/40'
                  : 'border-rose-200 bg-rose-50/40'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-bold text-slate-900 block">
                    3. Registered Importer / Packer Details
                  </span>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    Legal postal address and consumer grievance contact of Indian entity
                  </p>
                </div>
                {currentResult.rule6_10_checks.importerDetailsProvided ? (
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600" />
                )}
              </div>
              <div className="mt-2 font-mono text-[11px] font-bold">
                Status:{' '}
                {currentResult.rule6_10_checks.importerDetailsProvided
                  ? 'Fully Specified'
                  : 'DEFICIENT - Only generic seller alias shown'}
              </div>
            </div>

            {/* 4. Best Before / Perishable Expiry */}
            <div
              className={`p-3.5 rounded-xl border ${
                currentResult.rule6_10_checks.expiryDateVisible
                  ? 'border-emerald-200 bg-emerald-50/40'
                  : 'border-rose-200 bg-rose-50/40'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-bold text-slate-900 block">
                    4. Shelf Life &amp; Expiry Disclosure
                  </span>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    Mandatory for all food, supplements, cosmetics, and ingestible goods
                  </p>
                </div>
                {currentResult.rule6_10_checks.expiryDateVisible ? (
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600" />
                )}
              </div>
              <div className="mt-2 font-mono text-[11px] font-bold">
                Status:{' '}
                {currentResult.rule6_10_checks.expiryDateVisible
                  ? 'Visible on Listing'
                  : 'OMITTED prior to consumer purchase'}
              </div>
            </div>
          </div>

          {/* Deceptive Practices Flags */}
          {currentResult.deceptivePracticeFlags.length > 0 && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 text-xs space-y-2">
              <span className="font-bold text-rose-900 flex items-center space-x-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span>Deceptive E-Commerce Practices Detected:</span>
              </span>
              <ul className="list-disc list-inside text-rose-800 space-y-1">
                {currentResult.deceptivePracticeFlags.map((flag, idx) => (
                  <li key={idx} className="font-medium">
                    {flag}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
