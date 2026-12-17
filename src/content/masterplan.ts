/**
 * Schematic master plan (not to scale). Replace with the surveyed layout once
 * plotting is done. Plot statuses must reflect real bookings: update `plotStatus`.
 */

export type PlotStatus = "available" | "booked" | "sold";

export type Plot = {
  id: string;
  block: string;
  acres: number;
  x: number;
  y: number;
  w: number;
  h: number;
  facing: string;
};

/** Real booking state, keyed by plot id, e.g. { "A-03": "booked" }. Anything missing is available. */
export const plotStatus: Record<string, PlotStatus> = {};

/**
 * Row patterns per block, 6 cells of 1 acre each:
 * "1" = 1-acre plot · "2-" = 2-acre plot over two cells · "h" = cell split into two half-acre plots.
 */
const blocks = [
  { name: "A", x: 70, y: 110, rows: ["111111", "2-2-11", "hh1111", "111111"] },
  { name: "B", x: 520, y: 110, rows: ["111111", "112-2-", "1111hh", "111111"] },
  { name: "C", x: 70, y: 370, rows: ["2-1111", "111111", "hhhh11", "11112-"] },
  { name: "D", x: 520, y: 370, rows: ["111111", "hh1111", "2-2-2-", "111111"] },
];

export const CELL = { w: 410 / 6, h: 55 };

function facingFor(block: string, row: number, col: number, span: number) {
  const top = row === 0 && (block === "A" || block === "B");
  const bottom = row === 3 && (block === "C" || block === "D");
  const nearCross = (row === 3 && (block === "A" || block === "B")) || (row === 0 && (block === "C" || block === "D"));
  const nearSpine = ((block === "A" || block === "C") && col + span === 6) || ((block === "B" || block === "D") && col === 0);
  const outer = ((block === "A" || block === "C") && col === 0) || ((block === "B" || block === "D") && col + span === 6);
  if (nearSpine) return "Main spine road";
  if (nearCross) return "Central cross road";
  if (top || bottom || outer) return "Perimeter ring road";
  return "Internal orchard lane";
}

export const plots: Plot[] = blocks.flatMap((b) => {
  const out: Plot[] = [];
  let n = 1;
  b.rows.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      const t = row[c];
      const x = b.x + c * CELL.w;
      const y = b.y + r * CELL.h;
      const id = () => `${b.name}-${String(n++).padStart(2, "0")}`;
      if (t === "1") out.push({ id: id(), block: b.name, acres: 1, x, y, w: CELL.w, h: CELL.h, facing: facingFor(b.name, r, c, 1) });
      else if (t === "2") out.push({ id: id(), block: b.name, acres: 2, x, y, w: CELL.w * 2, h: CELL.h, facing: facingFor(b.name, r, c, 2) });
      else if (t === "h") {
        const facing = facingFor(b.name, r, c, 1);
        out.push({ id: id(), block: b.name, acres: 0.5, x, y, w: CELL.w / 2, h: CELL.h, facing });
        out.push({ id: id(), block: b.name, acres: 0.5, x: x + CELL.w / 2, y, w: CELL.w / 2, h: CELL.h, facing });
      }
    }
  });
  return out;
});

export const statusOf = (id: string): PlotStatus => plotStatus[id] ?? "available";

export const commons = [
  { key: "pond1", label: "Farm pond", x: 40, y: 625, w: 100, h: 80, kind: "pond" },
  { key: "stay", label: "Stay cluster", x: 150, y: 625, w: 180, h: 80, kind: "stay" },
  { key: "learn", label: "Kids' learning centre", x: 340, y: 625, w: 136, h: 80, kind: "learn" },
  { key: "pack", label: "Packhouse & cold room", x: 524, y: 625, w: 156, h: 80, kind: "building" },
  { key: "nursery", label: "Nursery", x: 690, y: 625, w: 100, h: 80, kind: "nursery" },
  { key: "staff", label: "Staff & input store", x: 800, y: 625, w: 92, h: 80, kind: "building" },
  { key: "pond2", label: "Farm pond", x: 900, y: 625, w: 72, h: 80, kind: "pond" },
] as const;

/** Indicative borewell points along roads. */
export const borewells = [
  [500, 100],
  [60, 350],
  [940, 350],
  [500, 350],
  [140, 600],
  [860, 600],
];

export const planTotals = {
  plotAcres: plots.reduce((s, p) => s + p.acres, 0),
  plotCount: plots.length,
};
