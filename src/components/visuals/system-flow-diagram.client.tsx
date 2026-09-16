"use client";

import { useState } from "react";

const layers = [
  { id: "operations", name: "Operations web", category: "Plan & oversee", description: "Administrative staff manage scheduling, trip records, and the day-to-day operation through a shared web workspace.", relationship: "Keeps the office connected to dispatch and the field." },
  { id: "dispatch", name: "Dispatch", category: "Coordinate", description: "Dispatch connects scheduled trips with drivers, assignments, locations, and status updates as the operation changes throughout the day.", relationship: "Connects the operating plan to the trips happening now." },
  { id: "mobile", name: "Driver mobile", category: "Work in the field", description: "Drivers use iOS and Android apps for trip details, navigation, communication, and status updates while completing their assigned trips.", relationship: "Brings the next action into the driver’s workflow." },
  { id: "backend", name: "Shared backend", category: "Keep the record", description: "Backend services connect the web and mobile experiences around shared trip, driver, and operational records.", relationship: "Gives each interface a consistent view of the operation." },
];

export function SystemFlowDiagram() {
  const [selected, setSelected] = useState("dispatch");
  const layer = layers.find(item => item.id === selected)!;
  return (
    <div className="border border-[var(--border)] bg-[var(--background)] p-6 sm:p-10">
      <p className="eyebrow mb-3">System architecture</p>
      <h2 className="text-[length:var(--text-2xl)] max-w-lg">Four layers. One connected operation.</h2>
      <p className="mt-3 text-[length:var(--text-sm)] text-[var(--muted)]">Select a layer to see how it fits into the system.</p>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-start">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3" role="group" aria-label="System layers">
          {layers.map((item,index) => (
            <button key={item.id} type="button" aria-pressed={item.id === selected} aria-controls="system-layer-detail" onClick={() => setSelected(item.id)}
              className={`text-left p-5 border rounded-sm cursor-pointer ${item.id === selected ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--border-strong)] bg-[var(--surface-subtle)]"}`}>
              <span className="flex justify-between gap-4 text-[10px] uppercase tracking-[.07em] font-mono text-[var(--accent-deep)]"><span>{item.category}</span><span aria-hidden="true">0{index+1}</span></span>
              <span className="block mt-3 text-[length:var(--text-base)] font-medium">{item.name}</span>
            </button>
          ))}
        </div>
        <div id="system-layer-detail" className="lg:col-span-5 lg:border-l border-[var(--border)] lg:pl-8 min-h-[230px]" role="region" aria-label="Selected system layer" aria-live="polite" aria-atomic="true">
          <h3 className="text-[length:var(--text-lg)]">{layer.name}</h3>
          <p className="mt-3 text-[length:var(--text-sm)] leading-[1.7] text-[var(--text-secondary)]">{layer.description}</p>
          <p className="mt-5 pt-4 border-t border-[var(--border)] text-[length:var(--text-xs)] text-[var(--muted)]">{layer.relationship}</p>
        </div>
      </div>
      <div className="mt-8 pt-5 border-t border-[var(--border)] flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-[var(--muted)]" aria-hidden="true"><span>Operations</span><span>↔</span><span>Dispatch</span><span>↔</span><span>Drivers</span><span>↔</span><span>Shared records</span></div>
    </div>
  );
}
