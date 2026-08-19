"use client";

import { useState } from "react";

interface SystemNode {
  id: string;
  name: string;
  category: string;
  description: string;
  protocol: string;
}

const NODES: SystemNode[] = [
  {
    id: "admin",
    name: "Operations Web Console",
    category: "MANAGEMENT LAYER",
    description: "Fleet supervision, recurring ride scheduling, and financial auditing.",
    protocol: "HTTPS / REST · Next.js",
  },
  {
    id: "dispatch",
    name: "Realtime Dispatch Engine",
    category: "COORDINATION LAYER",
    description: "Dynamic routing, driver matching, ETA estimation, and state orchestration.",
    protocol: "WebSocket · Low-latency sync",
  },
  {
    id: "mobile",
    name: "Driver Mobile App",
    category: "FIELD CLIENT",
    description: "Turn-by-turn navigation, patient signature capture, and offline mode.",
    protocol: "iOS & Android · Native SDK",
  },
  {
    id: "telemetry",
    name: "Telemetry & State Backend",
    category: "DATA PERSISTENCE",
    description: "High-throughput event logging, vehicle GPS tracking, and compliance trails.",
    protocol: "PostgreSQL · Event Bus",
  },
];

export function SystemFlowDiagram() {
  const [activeNode, setActiveNode] = useState<string>("dispatch");

  const selectedNode = NODES.find((n) => n.id === activeNode) || NODES[1];

  return (
    <div className="rounded-sm bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border)] pb-4 mb-6">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
            System Architecture
          </span>
          <h3 className="text-[var(--text-lg)] font-medium tracking-[-0.02em] mt-0.5">
            Connected Operational Data Flow
          </h3>
        </div>
        <div className="font-mono text-[10px] text-[var(--muted)] flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
          <span>INTERACTIVE TOPOLOGY</span>
        </div>
      </div>

      {/* SVG Topology Flow Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Node Buttons & Topology Diagram */}
        <div className="md:col-span-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {NODES.map((node) => {
              const isSelected = activeNode === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNode(node.id)}
                  className={`p-4 rounded-sm border text-left transition-all duration-200 ease-[var(--ease-out)] cursor-pointer select-none ${
                    isSelected
                      ? "bg-[var(--background)] border-[var(--foreground)] shadow-sm"
                      : "bg-[var(--surface-subtle)] border-[var(--border)] hover:border-[var(--muted)]"
                  }`}
                >
                  <span className="font-mono text-[9px] text-[var(--muted)] tracking-wider block">
                    {node.category}
                  </span>
                  <p className="text-[var(--text-sm)] font-medium mt-1">
                    {node.name}
                  </p>
                  <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-[var(--muted)]">
                    <span className="truncate">{node.protocol}</span>
                    <span className="text-[var(--foreground)] font-bold">
                      {isSelected ? "●" : "○"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Abstract SVG Connection Lines */}
          <div className="mt-4 p-4 rounded-sm bg-[var(--background)] border border-[var(--border-subtle)] flex flex-col gap-2">
            <div className="flex items-center justify-between font-mono text-[9px] text-[var(--muted)]">
              <span>DATA FLOW: BIDIRECTIONAL SYNC</span>
              <span>STATE: RECONCILED</span>
            </div>
            <svg
              className="w-full h-8 text-[var(--muted)]"
              viewBox="0 0 400 32"
              fill="none"
              stroke="currentColor"
            >
              {/* Connection path */}
              <line x1="20" y1="16" x2="380" y2="16" stroke="var(--border)" strokeWidth="2" strokeDasharray="4 4" />
              <circle cx="40" cy="16" r="4" fill="var(--foreground)" />
              <circle cx="140" cy="16" r="5" fill="var(--foreground)" />
              <circle cx="260" cy="16" r="5" fill="var(--foreground)" />
              <circle cx="360" cy="16" r="4" fill="var(--foreground)" />
            </svg>
            <div className="flex items-center justify-between font-mono text-[9px] text-[var(--muted)] px-2">
              <span>ADMIN</span>
              <span>DISPATCH</span>
              <span>MOBILE</span>
              <span>DB</span>
            </div>
          </div>
        </div>

        {/* Node Inspector Detail Panel */}
        <div className="md:col-span-5 p-5 rounded-sm bg-[var(--background)] border border-[var(--border)]">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--muted)] border-b border-[var(--border-subtle)] pb-2 mb-3">
            <span>INSPECTOR</span>
            <span>NODE // {selectedNode.id.toUpperCase()}</span>
          </div>

          <h4 className="text-[var(--text-base)] font-medium">
            {selectedNode.name}
          </h4>

          <p className="mt-2 text-[var(--text-sm)] text-[var(--muted)] leading-[1.6]">
            {selectedNode.description}
          </p>

          <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] space-y-1.5 font-mono text-[10px] text-[var(--muted)]">
            <div className="flex justify-between">
              <span>Stack:</span>
              <span className="text-[var(--foreground)] font-medium">{selectedNode.protocol}</span>
            </div>
            <div className="flex justify-between">
              <span>Availability:</span>
              <span className="text-emerald-700 font-medium">Fault Tolerant</span>
            </div>
            <div className="flex justify-between">
              <span>Sync Mode:</span>
              <span className="text-[var(--foreground)] font-medium">Bidirectional</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
