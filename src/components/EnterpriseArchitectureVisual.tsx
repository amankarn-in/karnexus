import React, { useState } from 'react';
import { Link } from '../context/RouterContext';
import { PRODUCTS_ENABLED } from '../config/featureFlags';
import { ArrowUpRight } from 'lucide-react';

type LayerId = 'erp' | 'crm' | 'payments' | 'logistics' | 'api';

interface ArchitectureLayer {
  id: LayerId;
  code: string;
  label: string;
  division: 'Karnexus Engineering' | 'Karnexus Products';
  summary: string;
  endpoints: string[];
  href: string;
  linkLabel: string;
}

const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'erp',
    code: 'CORE-01',
    label: 'Enterprise ERP & Odoo Core',
    division: 'Karnexus Engineering',
    summary:
      'Modular business core uniting finance, inventory, procurement, manufacturing, and multi-company governance.',
    endpoints: ['Custom ERP Models', 'Odoo Custom Addons', 'PostgreSQL Schema'],
    href: '/custom-erp-development',
    linkLabel: 'Explore ERP Engineering',
  },
  {
    id: 'crm',
    code: PRODUCTS_ENABLED ? 'PROD-01' : 'INT-01',
    label: 'CRM Integration Layer',
    division: PRODUCTS_ENABLED ? 'Karnexus Products' : 'Karnexus Engineering',
    summary:
      'Configurable connectors synchronizing leads, contacts, accounts, and deal stages with ERP operations.',
    endpoints: ['LeadSquared ↔ Odoo', 'Kylas ↔ Odoo', 'Freshsales ↔ Odoo'],
    href: PRODUCTS_ENABLED ? '/products' : '/services/system-integration',
    linkLabel: PRODUCTS_ENABLED ? 'Explore CRM Connectors' : 'Explore System Integration',
  },
  {
    id: 'payments',
    code: PRODUCTS_ENABLED ? 'PROD-02' : 'INT-02',
    label: 'Payment & Reconciliation',
    division: PRODUCTS_ENABLED ? 'Karnexus Products' : 'Karnexus Engineering',
    summary:
      'Signed webhook callbacks, checkout payment links, and structured settlement reconciliation.',
    endpoints: ['Razorpay', 'Cashfree', 'PayU'],
    href: PRODUCTS_ENABLED ? '/products' : '/services/system-integration',
    linkLabel: PRODUCTS_ENABLED ? 'View Payment Roadmap' : 'Explore Payment Integration',
  },
  {
    id: 'logistics',
    code: PRODUCTS_ENABLED ? 'PROD-03' : 'INT-03',
    label: 'Logistics & Fulfillment',
    division: PRODUCTS_ENABLED ? 'Karnexus Products' : 'Karnexus Engineering',
    summary:
      'Automated shipment dispatch, AWB generation, label attachment, and courier milestone tracking.',
    endpoints: ['Shiprocket', 'Delhivery', 'Proof-of-Delivery APIs'],
    href: PRODUCTS_ENABLED ? '/products' : '/services/system-integration',
    linkLabel: PRODUCTS_ENABLED ? 'View Logistics Roadmap' : 'Explore Logistics Integration',
  },
  {
    id: 'api',
    code: 'ENG-02',
    label: 'Python APIs & Sync Workers',
    division: 'Karnexus Engineering',
    summary:
      'High-throughput FastAPI / Django gateways, background workers, retry queues, and BI read-replicas.',
    endpoints: ['FastAPI / Django', 'Async Queues', 'Audit & Retry Logs'],
    href: '/python-development',
    linkLabel: 'Explore Software Development',
  },
];

export const EnterpriseArchitectureVisual: React.FC = () => {
  const [activeId, setActiveId] = useState<LayerId>('erp');
  const activeLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === activeId) || ARCHITECTURE_LAYERS[0];

  return (
    <div className="rounded-2xl border border-[#243551] bg-[#16243B] p-6 sm:p-7 text-white">
      {/* Header row */}
      <div className="flex items-center justify-between gap-4 border-b border-[#243551] pb-4">
        <div>
          <span className="font-mono text-[11px] font-medium tracking-wider text-[#38B6A5]">
            CONNECTED ENTERPRISE ARCHITECTURE
          </span>
          <h2 className="mt-1 font-display text-base font-bold text-white">
            Engineering Core &amp; Integration Mesh
          </h2>
        </div>
        <span className="font-mono text-[11px] text-slate-400 whitespace-nowrap">
          Interactive Blueprint
        </span>
      </div>

      {/* Node topology grid */}
      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {ARCHITECTURE_LAYERS.map((layer, index) => {
          const isSelected = layer.id === activeId;
          const isCore = index === 0;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => setActiveId(layer.id)}
              aria-pressed={isSelected}
              className={`text-left rounded-xl border p-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B6A5] ${
                isCore ? 'sm:col-span-2' : ''
              } ${
                isSelected
                  ? 'border-[#38B6A5] bg-[#101B2D]'
                  : 'border-[#243551] bg-[#101B2D]/45 hover:border-[#38B6A5]/50 hover:bg-[#101B2D]/75'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[#38B6A5] tabular-nums">
                  {layer.code}
                </span>
                <span className="text-[11px] text-slate-400 whitespace-nowrap">
                  {layer.division}
                </span>
              </div>
              <div className="mt-1 font-display text-sm font-semibold text-white">
                {layer.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active layer technical inspector */}
      <div className="mt-5 rounded-xl border border-[#243551] bg-[#101B2D] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-mono font-medium text-[#38B6A5]">
            {activeLayer.code} · {activeLayer.division}
          </span>
          <Link
            href={activeLayer.href}
            className="inline-flex items-center gap-1 font-medium text-slate-200 hover:text-[#38B6A5] transition-colors whitespace-nowrap"
          >
            <span>{activeLayer.linkLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {activeLayer.summary}
        </p>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#243551] pt-3 font-mono text-[11px] text-slate-400">
          {activeLayer.endpoints.map((ep, idx) => (
            <React.Fragment key={ep}>
              <span className="text-slate-200">{ep}</span>
              {idx < activeLayer.endpoints.length - 1 && (
                <span aria-hidden="true" className="text-[#38B6A5]">/</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
