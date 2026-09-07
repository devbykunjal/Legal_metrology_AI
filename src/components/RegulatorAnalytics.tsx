import React, { useState, useEffect } from 'react';
import { LegalNotice } from '../types';
import {
  BarChart3,
  TrendingUp,
  Clock,
  ShieldAlert,
  CheckCircle2,
  FileText,
  DollarSign,
  AlertOctagon,
  Eye,
} from 'lucide-react';

interface RegulatorAnalyticsProps {
  onViewNotice: (notice: LegalNotice) => void;
}

export const RegulatorAnalytics: React.FC<RegulatorAnalyticsProps> = ({ onViewNotice }) => {
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [notices, setNotices] = useState<LegalNotice[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [anResp, notResp] = await Promise.all([
          fetch('/api/analytics/regulator'),
          fetch('/api/notices'),
        ]);
        const anJson = await anResp.json();
        const notJson = await notResp.json();
        setAnalyticsData(anJson);
        setNotices(notJson);
      } catch (e) {
        console.error('Failed to load regulator data', e);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  if (isLoading || !analyticsData) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
        Loading Central Regulator Analytics...
      </div>
    );
  }

  const { summary, categoryCompliance, topViolations, stateWiseHeatmap } = analyticsData;

  return (
    <div className="space-y-6">
      {/* Top Stat Cards: Speed, Scale, Notices, Revenue */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. Audit Speed Reduction */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Inspection Speed SLA</span>
            <Clock className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black font-mono text-slate-900">
              {summary.averageAuditSpeedSeconds}s
            </span>
            <span className="text-xs font-bold text-emerald-600">
              vs 15 min manual
            </span>
          </div>
          <div className="text-[11px] text-slate-500">
            <strong className="text-emerald-700">99.1% time eliminated</strong> per product label scan
          </div>
        </div>

        {/* 2. Total Audits Completed */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Total Label Audits</span>
            <BarChart3 className="w-4 h-4 text-sky-600" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black font-mono text-slate-900">
              {summary.totalAuditsCompleted.toLocaleString()}
            </span>
            <span className="text-xs font-bold text-sky-600">
              {summary.overallComplianceRatePercent}% Compliant
            </span>
          </div>
          <div className="text-[11px] text-slate-500">
            Across physical retail &amp; e-commerce marketplaces
          </div>
        </div>

        {/* 3. Statutory Rule 32 Notices */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Rule 32 Notices Issued</span>
            <ShieldAlert className="w-4 h-4 text-amber-600" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black font-mono text-slate-900">
              {summary.noticesIssuedRule32.toLocaleString()}
            </span>
            <span className="text-xs font-bold text-amber-600">Active</span>
          </div>
          <div className="text-[11px] text-slate-500">
            Automated legal notices pre-populated with CV evidence
          </div>
        </div>

        {/* 4. Compounding Revenue */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Compounding Penalties</span>
            <DollarSign className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="flex items-baseline space-x-1">
            <span className="text-2xl font-black font-mono text-slate-900">
              ₹ 3.21 Cr
            </span>
          </div>
          <div className="text-[11px] text-slate-500">
            Under Section 48 compounding fee collections
          </div>
        </div>
      </div>

      {/* Two Columns: Category Compliance & Top Statutory Violations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Compliance */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-sm text-slate-900">
              Compliance Rate by Commodity Sector
            </h3>
            <span className="text-xs text-slate-400">Rule 6 &amp; 7 PCR 2011</span>
          </div>

          <div className="space-y-3">
            {categoryCompliance.map((cat: any, i: number) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-800">{cat.category}</span>
                  <span className="font-mono font-bold text-slate-900">{cat.rate}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      cat.rate > 80
                        ? 'bg-emerald-500'
                        : cat.rate > 65
                        ? 'bg-amber-500'
                        : 'bg-rose-500'
                    }`}
                    style={{ width: `${cat.rate}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>Audits: {cat.total}</span>
                  <span>Compliant: {cat.compliant}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Statutory Violations */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-sm text-slate-900">
              Top Non-Compliance Infractions
            </h3>
            <span className="text-xs text-slate-400">Frequency Analysis</span>
          </div>

          <div className="space-y-2.5">
            {topViolations.map((v: any, i: number) => (
              <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-800">{v.rule}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-rose-100 text-rose-800">
                    {v.percent}% of audits
                  </span>
                </div>
                <div className="text-[11px] text-slate-500">
                  Detected in {v.count} field inspection logs
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* State-Wise Heatmap & Enforcement Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-bold text-sm text-slate-900">
              State-Wise Enforcement Heatmap &amp; Inspection Density
            </h3>
            <p className="text-xs text-slate-500">
              Regional distribution of Legal Metrology enforcement drives
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-2">State / Jurisdiction</th>
                <th className="pb-2">Audits Logged</th>
                <th className="pb-2">Violation Rate</th>
                <th className="pb-2">Risk Classification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stateWiseHeatmap.map((st: any, i: number) => (
                <tr key={i} className="hover:bg-slate-50/80">
                  <td className="py-2.5 font-bold text-slate-900">{st.state}</td>
                  <td className="py-2.5 font-mono text-slate-600">{st.audits}</td>
                  <td className="py-2.5 font-mono font-bold text-slate-900">{st.violationRate}%</td>
                  <td className="py-2.5">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        st.violationRate > 30
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {st.violationRate > 30 ? 'HIGH PRIORITY DRIVE' : 'MODERATE RISK'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Live Issued Notices Repository */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-bold text-sm text-slate-900">
              Enforcement Notices Repository (Rule 32 / Section 36)
            </h3>
            <p className="text-xs text-slate-500">
              Click any notice to view, print, or dispatch via the e-Maap enforcement portal
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-slate-600">
            {notices.length} Recorded
          </span>
        </div>

        <div className="space-y-3">
          {notices.map((n) => (
            <div
              key={n.noticeId}
              onClick={() => onViewNotice(n)}
              className="p-4 rounded-xl border border-slate-200 hover:border-amber-400 bg-white hover:bg-slate-50/60 cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    {n.noticeId}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    Issued: {n.dateOfIssue}
                  </span>
                </div>
                <div className="font-bold text-sm text-slate-900">
                  {n.targetEntityName} — <span className="text-slate-600 font-normal">{n.productName}</span>
                </div>
                <div className="text-xs text-slate-500 line-clamp-1">
                  Violations: {n.violations.join('; ')}
                </div>
              </div>

              <div className="flex items-center space-x-3 self-end sm:self-auto">
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Penalty</span>
                  <span className="font-mono font-bold text-rose-600 text-xs">
                    ₹ {n.compoundingFeeInr.toLocaleString('en-IN')}
                  </span>
                </div>
                <button className="px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-semibold flex items-center space-x-1">
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Notice</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
