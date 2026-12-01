import React, { useState } from 'react';
import { SolutionBlueprint, BlueprintTopologyNode } from '../config/workAndInsights';
import { ArrowRight, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';

interface BlueprintTopologyDiagramProps {
  blueprint: SolutionBlueprint;
  compact?: boolean;
}

export const BlueprintTopologyDiagram: React.FC<BlueprintTopologyDiagramProps> = ({
  blueprint,
  compact = false,
}) => {
  const [activeNodeId, setActiveNodeId] = useState<string>(blueprint.defaultActiveNodeId);

  const nodes = blueprint.topology;
  const activeNode: BlueprintTopologyNode =
    nodes.find((n) => n.id === activeNodeId) || nodes[0];

  const downstreamIds = new Set(activeNode.connectsTo);
  const upstreamIds = new Set(
    nodes.filter((n) => n.connectsTo.includes(activeNode.id)).map((n) => n.id)
  );

  const downstreamLabels = nodes
    .filter((n) => downstreamIds.has(n.id))
    .map((n) => n.label);

  return (
    <div className="rounded-xl border border-[#243551] bg-[#101B2D] text-white overflow-hidden">
      {/* Diagram Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#243551] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#38B6A5]">
          <Layers className="h-3.5 w-3.5 shrink-0" />
          <span>Interactive System Topology · {blueprint.code}</span>
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          Select any node to inspect contract &amp; controls
        </span>
      </div>

      {/* Clickable Layered Node Flow */}
      <div className={compact ? 'p-4 space-y-4' : 'p-5 space-y-5'}>
        <div
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
          role="group"
          aria-label={`${blueprint.title} architectural topology nodes`}
        >
          {nodes.map((node, index) => {
            const isActive = node.id === activeNode.id;
            const isConnected = downstreamIds.has(node.id) || upstreamIds.has(node.id);
            const relationText = isActive
              ? 'Selected'
              : upstreamIds.has(node.id)
                ? 'Upstream'
                : downstreamIds.has(node.id)
                  ? 'Downstream'
                  : '';

            return (
              <button
                key={node.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveNodeId(node.id)}
                className={`group relative text-left rounded-lg border p-3.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B6A5] ${
                  isActive
                    ? 'border-[#38B6A5] bg-[#162742] shadow-xs'
                    : isConnected
                      ? 'border-[#176B87] bg-[#13223A] hover:border-[#38B6A5]/80'
                      : 'border-[#243551] bg-[#0D1626]/70 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-slate-400">
                  <span className={isActive ? 'text-[#38B6A5] font-semibold' : ''}>
                    {node.tierLabel}
                  </span>
                  {relationText && (
                    <span
                      className={
                        isActive
                          ? 'text-[#38B6A5] font-semibold'
                          : 'text-slate-300'
                      }
                    >
                      {relationText}
                    </span>
                  )}
                </div>

                <div className="mt-1.5 font-display text-sm font-bold text-white leading-snug">
                  {node.label}
                </div>

                <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
                  <span className="truncate">{node.techTag}</span>
                  {index < nodes.length - 1 && (
                    <ArrowRight
                      className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                        isActive || isConnected
                          ? 'text-[#38B6A5]'
                          : 'text-slate-600'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Inline Technical Node Inspector */}
        <div
          className="rounded-lg border border-[#243551] bg-[#0B1424] p-4 sm:p-5 space-y-3"
          aria-live="polite"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#1E2E47] pb-2.5">
            <div className="space-y-0.5">
              <div className="font-mono text-[11px] text-[#38B6A5]">
                {activeNode.tierLabel} · {activeNode.techTag}
              </div>
              <h4 className="font-display text-base font-bold text-white">
                {activeNode.label}
              </h4>
            </div>

            {downstreamLabels.length > 0 && (
              <div className="font-mono text-[11px] text-slate-300">
                Flows to: <span className="text-[#38B6A5]">{downstreamLabels.join(' + ')}</span>
              </div>
            )}
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {activeNode.roleSummary}
          </p>

          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2 text-xs">
            <div className="rounded-md border border-[#1E2E47] bg-[#101B2D]/70 p-3 space-y-1">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#38B6A5] shrink-0" />
                <span>Data Contract</span>
              </div>
              <p className="text-slate-200 leading-relaxed">{activeNode.dataContract}</p>
            </div>

            <div className="rounded-md border border-[#1E2E47] bg-[#101B2D]/70 p-3 space-y-1">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5 text-[#38B6A5] shrink-0" />
                <span>Reliability &amp; Failure Control</span>
              </div>
              <p className="text-slate-200 leading-relaxed">{activeNode.reliabilityControl}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
