import React, { useState, useEffect } from 'react';
import { EmaapRegistration } from '../types';
import { EMAAP_DATABASE } from '../data/mockData';
import { Database, Search, ShieldCheck, ShieldAlert, CheckCircle, AlertCircle, Building2, MapPin } from 'lucide-react';

export const EmaapRegistry: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [entries, setEntries] = useState<EmaapRegistration[]>(Object.values(EMAAP_DATABASE));
  const [selectedEntry, setSelectedEntry] = useState<EmaapRegistration | null>(null);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setEntries(Object.values(EMAAP_DATABASE));
      return;
    }
    const q = searchQuery.toLowerCase();
    const filtered = Object.values(EMAAP_DATABASE).filter(
      (item) =>
        item.companyName.toLowerCase().includes(q) ||
        item.registrationNumber.toLowerCase().includes(q) ||
        item.state.toLowerCase().includes(q) ||
        item.commodityCategories.some((c) => c.toLowerCase().includes(q))
    );
    setEntries(filtered);
  }, [searchQuery]);

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center space-x-2">
              <span className="p-1.5 bg-emerald-100 text-emerald-800 rounded-lg">
                <Database className="w-5 h-5" />
              </span>
              <h2 className="font-bold text-slate-900 text-lg">
                e-Maap National LMPC Registry (Rule 27)
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Statutory verification of Legal Metrology Packaged Commodities manufacturer, packer &amp; importer licenses
            </p>
          </div>

          <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-emerald-50 text-emerald-900 rounded-xl border border-emerald-200 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Central Portal Synced</span>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <input
            type="text"
            id="input-emaap-search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Company Name, Registration No (e.g. LMPC/MH/...), or State..."
            className="w-full pl-9 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-900"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        </div>
      </div>

      {/* Directory Table / Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {entries.map((item) => {
          const isValid = item.status === 'valid';
          const isSuspended = item.status === 'suspended';

          return (
            <div
              key={item.registrationNumber}
              className={`bg-white rounded-2xl border p-5 space-y-3 transition-all ${
                isValid
                  ? 'border-slate-200 hover:border-emerald-300'
                  : 'border-rose-200 bg-rose-50/20'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-slate-500">
                      {item.registrationNumber}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                        isValid
                          ? 'bg-emerald-100 text-emerald-800'
                          : isSuspended
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-slate-900">{item.companyName}</h3>
                </div>

                <Building2 className="w-5 h-5 text-slate-400" />
              </div>

              <div className="text-xs text-slate-600 flex items-start space-x-1.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{item.registeredAddress}</span>
              </div>

              <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1">
                {item.commodityCategories.map((cat, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[10px] font-medium"
                  >
                    {cat}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-1">
                <span>Issued: {item.issueDate}</span>
                <span>Valid Till: {item.validUntil}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
