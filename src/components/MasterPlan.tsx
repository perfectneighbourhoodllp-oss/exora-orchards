"use client";

import { useMemo, useRef, useState } from "react";
import { borewells, commons, planTotals, plots, statusOf, type Plot } from "@/content/masterplan";
import { waHref } from "@/content/site";
import { openEnquiry } from "./EnquiryDock";
import { IconWhatsApp } from "./Icons";

const sizeLabel = (a: number) => (a === 0.5 ? "½ acre" : a === 1 ? "1 acre" : `${a} acres`);
const statusLabel = { available: "Available", booked: "Booked", sold: "Sold" } as const;
type SizeFilter = "all" | 0.5 | 1 | 2;

export function MasterPlan() {
  const [selected, setSelected] = useState<Plot | null>(null);
  const [size, setSize] = useState<SizeFilter>("all");
  const panelRef = useRef<HTMLElement>(null);

  // On phones the details panel sits under the map; bring it into view after a tap.
  const choose = (p: Plot) => {
    setSelected(p);
    if (window.innerWidth < 1024) requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  };

  const counts = useMemo(() => {
    const avail = plots.filter((p) => statusOf(p.id) === "available");
    return { plots: avail.length, acres: avail.reduce((s, p) => s + p.acres, 0) };
  }, []);

  const matches = (p: Plot) => size === "all" || p.acres === size;

  return (
    <div className="plan">
      <div className="plan__toolbar">
        <div className="seg plan__filter" role="group" aria-label="Filter plots by size">
          {(["all", 0.5, 1, 2] as SizeFilter[]).map((s) => (
            <button key={String(s)} type="button" aria-pressed={size === s} onClick={() => setSize(s)}>
              {s === "all" ? "All plots" : sizeLabel(s)}
            </button>
          ))}
        </div>
        <ul className="plan__legend" aria-label="Legend">
          <li><span className="sw sw--available" /> Available</li>
          <li><span className="sw sw--booked" /> Booked</li>
          <li><span className="sw sw--sold" /> Sold</li>
          <li><span className="sw sw--well" /> Borewell</li>
        </ul>
      </div>

      <div className="plan__body">
        <p className="plan__hint">Swipe sideways to see the whole farm, then tap a plot.</p>
        <div className="plan__canvas" role="region" aria-label="Master plan map. Use Tab to move between plots.">
          <svg viewBox="0 0 1000 785" className="plan__svg">
            <defs>
              <pattern id="trees" width="11" height="11" patternUnits="userSpaceOnUse">
                <circle cx="5.5" cy="5.5" r="1.6" fill="#3A6A45" opacity="0.35" />
              </pattern>
              <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="8" stroke="#7A1A2E" strokeWidth="2" opacity="0.35" />
              </pattern>
            </defs>

            {/* Land and fence */}
            <path d="M30 60 975 35 990 725 15 738Z" fill="#EFE6D3" stroke="#C9A24A" strokeWidth="3" strokeDasharray="10 6" />

            {/* Roads */}
            <g fill="none" stroke="#D8C7A8" strokeLinecap="round">
              <rect x="52" y="92" width="896" height="516" rx="10" strokeWidth="12" />
              <line x1="500" y1="92" x2="500" y2="770" strokeWidth="26" />
              <line x1="52" y1="350" x2="948" y2="350" strokeWidth="26" />
            </g>
            <line x1="500" y1="92" x2="500" y2="770" stroke="#fff" strokeWidth="1.5" strokeDasharray="8 8" opacity="0.8" />
            <line x1="52" y1="350" x2="948" y2="350" stroke="#fff" strokeWidth="1.5" strokeDasharray="8 8" opacity="0.8" />

            {/* Block labels */}
            {[
              ["A", 275, 104],
              ["B", 725, 104],
              ["C", 275, 616],
              ["D", 725, 616],
            ].map(([b, x, y]) => (
              <text key={b} x={x} y={y} className="plan__block">BLOCK {b}</text>
            ))}

            {/* Plots */}
            {plots.map((p) => {
              const st = statusOf(p.id);
              const on = selected?.id === p.id;
              return (
                <g
                  key={p.id}
                  className={`plot plot--${st}${on ? " is-selected" : ""}${matches(p) ? "" : " is-dim"}`}
                  tabIndex={matches(p) ? 0 : -1}
                  role="button"
                  aria-pressed={on}
                  aria-label={`Plot ${p.id}, ${sizeLabel(p.acres)}, ${statusLabel[st]}, facing ${p.facing}`}
                  onClick={() => choose(p)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      choose(p);
                    }
                  }}
                >
                  <rect x={p.x + 1.5} y={p.y + 1.5} width={p.w - 3} height={p.h - 3} rx="3" className="plot__base" />
                  <rect x={p.x + 1.5} y={p.y + 1.5} width={p.w - 3} height={p.h - 3} rx="3" fill={st === "sold" ? "url(#hatch)" : "url(#trees)"} pointerEvents="none" />
                  <text x={p.x + p.w / 2} y={p.y + p.h / 2 + 4} className="plot__id" pointerEvents="none">
                    {p.acres === 0.5 ? p.id.slice(2) : p.id}
                  </text>
                </g>
              );
            })}

            {/* Common facilities */}
            {commons.map((c) => (
              <g key={c.key} className="common">
                {c.kind === "pond" ? (
                  <ellipse cx={c.x + c.w / 2} cy={c.y + c.h / 2 - 6} rx={c.w / 2 - 6} ry={c.h / 2 - 16} fill="#9CC7D6" stroke="#5E9BB0" strokeWidth="2" />
                ) : c.kind === "learn" ? (
                  <>
                    <rect x={c.x} y={c.y} width={c.w} height={c.h - 18} rx="8" fill="#F3E7C9" stroke="#C9A24A" />
                    <rect x={c.x + c.w / 2 - 26} y={c.y + 12} width="52" height="28" rx="4" fill="#C98A3C" />
                    <path d={`M${c.x + c.w / 2 - 30} ${c.y + 14} l30 -10 30 10Z`} fill="#8E4F24" />
                  </>
                ) : c.kind === "stay" ? (
                  <>
                    <rect x={c.x} y={c.y} width={c.w} height={c.h - 18} rx="8" fill="#E7EFD9" stroke="#9DB98B" />
                    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                      <rect key={i} x={c.x + 10 + i * 22} y={c.y + 10 + (i % 2) * 22} width="16" height="13" rx="2" fill="#B8643C" />
                    ))}
                  </>
                ) : c.kind === "nursery" ? (
                  <rect x={c.x} y={c.y} width={c.w} height={c.h - 18} rx="8" fill="#D9E7CF" stroke="#7FA36E" strokeDasharray="4 3" />
                ) : (
                  <rect x={c.x} y={c.y} width={c.w} height={c.h - 18} rx="6" fill="#D9CDB8" stroke="#A8957A" />
                )}
                <text x={c.x + c.w / 2} y={c.y + c.h - 2} className="common__label">{c.label}</text>
              </g>
            ))}

            {/* Borewells */}
            {borewells.map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="7" fill="#fff" stroke="#3E86A6" strokeWidth="2" />
                <circle cx={x} cy={y} r="3" fill="#3E86A6" />
              </g>
            ))}

            {/* Gate and approach */}
            <rect x="478" y="722" width="44" height="12" rx="3" fill="#7A1A2E" />
            <text x="532" y="733" className="plan__note" style={{ textAnchor: "start" }}>Main gate</text>
            <text x="500" y="781" className="plan__note">↓ Approach road · NH-44 · Penukonda</text>

            {/* North arrow */}
            <g transform="translate(948 16)">
              <path d="M0 22 8 0 16 22 8 17Z" fill="#5E1222" />
              <text x="8" y="34" className="plan__note">N</text>
            </g>
          </svg>
        </div>

        <aside ref={panelRef} className="plan__panel" aria-live="polite">
          {selected ? (
            <>
              <span className="eyebrow">Plot {selected.id}</span>
              <h3>{sizeLabel(selected.acres)} in Block {selected.block}</h3>
              <dl className="plan__facts">
                <div><dt>Status</dt><dd><span className={`pill pill--${statusOf(selected.id)}`}>{statusLabel[statusOf(selected.id)]}</span></dd></div>
                <div><dt>Size</dt><dd>{sizeLabel(selected.acres)} · ~{Math.round(selected.acres * 300)} trees</dd></div>
                <div><dt>Access</dt><dd>{selected.facing}</dd></div>
                <div><dt>Price</dt><dd>Shared on request</dd></div>
              </dl>
              {statusOf(selected.id) === "available" ? (
                <div className="plan__actions">
                  <button type="button" className="btn btn--block" onClick={() => openEnquiry({ plot: selected.id })}>
                    Enquire about {selected.id}
                  </button>
                  <a className="btn btn--ghost btn--block" href={waHref(`Hi, I'm interested in plot ${selected.id} (${sizeLabel(selected.acres)}) at Exora Orchards.`)} target="_blank" rel="noopener noreferrer">
                    <IconWhatsApp /> Ask on WhatsApp
                  </a>
                </div>
              ) : (
                <p className="muted">This plot is no longer available. Pick a green plot, or ask us about the waitlist.</p>
              )}
            </>
          ) : (
            <>
              <span className="eyebrow">Choose your plot</span>
              <h3>Tap any plot to see its details</h3>
              <dl className="plan__facts">
                <div><dt>Available</dt><dd>{counts.plots} plots · {counts.acres} acres</dd></div>
                <div><dt>Plot sizes</dt><dd>½ acre, 1 acre and 2 acres</dd></div>
                <div><dt>In plots</dt><dd>{planTotals.plotAcres} acres of the 100</dd></div>
                <div><dt>Blocks</dt><dd>A, B, C, D, each with its own supervisor</dd></div>
              </dl>
              <p className="footnote">Every plot is managed as part of one orchard; income is pooled, so location within the farm doesn't change your share.</p>
            </>
          )}
        </aside>
      </div>

      <p className="footnote">
        Schematic master plan, not to scale. Plot numbers, sizes, roads and facility positions are indicative and will be finalised after the survey. Availability is updated as plots are booked.
      </p>
    </div>
  );
}
