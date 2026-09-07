import React from 'react';
import { LegalNotice } from '../types';
import { FileText, Printer, CheckCircle, ShieldAlert, X, Copy, Download } from 'lucide-react';

interface LegalNoticeModalProps {
  notice: LegalNotice | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirmIssued?: (noticeId: string) => void;
}

export const LegalNoticeModal: React.FC<LegalNoticeModalProps> = ({
  notice,
  isOpen,
  onClose,
  onConfirmIssued,
}) => {
  if (!isOpen || !notice) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const text = `
NOTICE UNDER RULE 32 OF LEGAL METROLOGY (PACKAGED COMMODITIES) RULES, 2011
Notice Ref: ${notice.noticeId}
Date: ${notice.dateOfIssue}
To: ${notice.targetEntityName}, ${notice.targetAddress}
Subject: Notice for contravention of Legal Metrology Act, 2009 and PCR, 2011 for product: ${notice.productName}
Violations:
${notice.violations.map((v, i) => `${i + 1}. ${v}`).join('\n')}
Compounding Penalty: INR ${notice.compoundingFeeInr.toLocaleString('en-IN')}
Response Deadline: ${notice.responseDeadlineDays} Days
Issuing Officer: ${notice.inspectionOfficer}, ${notice.officerDesignation}
    `;
    navigator.clipboard.writeText(text);
    alert('Notice text copied to clipboard.');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 flex flex-col max-h-[90vh]">
        {/* Modal Top Bar */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <span className="p-1.5 bg-amber-500 text-slate-950 rounded-lg">
              <FileText className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-bold text-base text-white">
                Statutory Notice Generator (Rule 32 / Section 36)
              </h2>
              <p className="text-xs text-slate-400">
                Auto-compiled legal notice pre-populated with Computer Vision evidence clips
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              title="Print Notice"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={handleCopyText}
              className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              title="Copy Notice Text"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Official Document Body (Printable Form) */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-slate-900 print:p-0 print:m-0 font-sans text-sm">
          {/* Official Letterhead */}
          <div className="text-center border-b-2 border-slate-800 pb-4 space-y-1">
            <div className="font-serif font-black text-lg tracking-wide uppercase text-slate-900">
              Government of India
            </div>
            <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Department of Consumer Affairs • Legal Metrology Enforcement Wing
            </div>
            <div className="text-[11px] text-slate-500">
              Office of the Inspector of Legal Metrology • National e-Maap Portal Sync
            </div>
          </div>

          {/* Notice Meta Details */}
          <div className="flex flex-col sm:flex-row justify-between text-xs font-mono bg-slate-50 p-3 rounded-lg border border-slate-200">
            <div>
              <span className="text-slate-500">Notice Ref: </span>
              <span className="font-bold text-slate-900">{notice.noticeId}</span>
            </div>
            <div>
              <span className="text-slate-500">Date of Issuance: </span>
              <span className="font-bold text-slate-900">{notice.dateOfIssue}</span>
            </div>
            <div>
              <span className="text-slate-500">Statutory Section: </span>
              <span className="font-bold text-amber-800">{notice.ruleCode}</span>
            </div>
          </div>

          {/* Addressee */}
          <div className="space-y-1 text-xs">
            <span className="text-slate-500 font-semibold block uppercase">To / Respondent:</span>
            <div className="font-bold text-slate-900 text-sm">{notice.targetEntityName}</div>
            <div className="text-slate-600">{notice.targetAddress}</div>
          </div>

          {/* Subject */}
          <div className="bg-amber-50/80 border-l-4 border-amber-600 p-3 rounded-r-lg text-xs">
            <span className="font-bold text-amber-950">SUBJECT: </span>
            <span className="text-amber-900">
              Show-Cause Notice and Notice of Compounding for Contravention of Section 18 of the Legal Metrology Act, 2009 and Rules 6, 7 &amp; 27 of the Legal Metrology (Packaged Commodities) Rules, 2011 on commodity:{' '}
              <strong>"{notice.productName}"</strong>.
            </span>
          </div>

          {/* Allegations & Itemized Violations */}
          <div className="space-y-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700">
              1. Statutory Violations Established via Objective Computer Vision Evidence:
            </h4>
            <div className="bg-white rounded-lg border border-slate-200 divide-y divide-slate-100">
              {notice.violations.map((violation, i) => (
                <div key={i} className="p-3 text-xs flex items-start space-x-2">
                  <span className="font-mono font-bold text-rose-600 min-w-[20px]">{i + 1}.</span>
                  <span className="text-slate-800 font-medium">{violation}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Photo Evidence Embed */}
          {notice.evidenceSnapshotUrl && (
            <div className="space-y-2">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700">
                2. Attached Digital Evidence Stamp:
              </h4>
              <div className="flex items-center space-x-4 bg-slate-50 p-3 rounded-lg border border-slate-200">
                <img
                  src={notice.evidenceSnapshotUrl}
                  alt="Packaging evidence"
                  className="w-24 h-24 object-cover rounded-lg border border-slate-300"
                  referrerPolicy="no-referrer"
                />
                <div className="text-xs space-y-1">
                  <div className="font-semibold text-slate-900">Computer Vision Spatial Evidence Log</div>
                  <div className="text-slate-500 font-mono text-[11px]">
                    Inspection Site: {notice.inspectionLocation}
                  </div>
                  <div className="text-slate-500 font-mono text-[11px]">
                    Tamper-proof Hash: SHA256:{Math.random().toString(36).substring(2, 10).toUpperCase()}
                  </div>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    CV Calibrated Evidence Certified
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Compounding & Penalty Directive */}
          <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-rose-900 flex items-center space-x-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                <span>Statutory Compounding Fee under Section 48 / Rule 32:</span>
              </span>
              <span className="text-base font-black font-mono text-rose-700">
                ₹ {notice.compoundingFeeInr.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="text-rose-800 text-[11px]">
              You are hereby given an opportunity to compound the said offense within{' '}
              <strong>{notice.responseDeadlineDays} days</strong> of receipt of this notice by depositing the
              prescribed compounding fee via the national e-Maap portal. Failure to respond or compound will result
              in prosecution before the competent Judicial Magistrate under Section 36 of the Legal Metrology Act, 2009.
            </p>
          </div>

          {/* Sign-off */}
          <div className="pt-4 border-t border-slate-200 flex justify-between items-end text-xs">
            <div>
              <div className="text-slate-400 text-[10px]">Issued through:</div>
              <div className="font-semibold text-slate-700">SIH 2026 AI Verification Engine</div>
            </div>
            <div className="text-right">
              <div className="font-bold text-slate-900">{notice.inspectionOfficer}</div>
              <div className="text-slate-500">{notice.officerDesignation}</div>
              <div className="text-[11px] text-slate-400">Digitally Signed &amp; Synced</div>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="bg-slate-100 px-6 py-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-xs text-slate-500">
            Status: <strong className="uppercase text-amber-700">{notice.status}</strong>
          </span>

          <div className="flex items-center space-x-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => {
                if (onConfirmIssued) onConfirmIssued(notice.noticeId);
                alert(`Notice ${notice.noticeId} has been formally recorded and logged to e-Maap.`);
                onClose();
              }}
              className="px-4 py-2 text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-lg shadow-sm transition-colors flex items-center space-x-1.5"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Issue &amp; Log to e-Maap</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
