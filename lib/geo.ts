import pins from "./map-pins.json";

export type Pt = [number, number];
export const worldMap = pins.world as unknown as { width: number; height: number; pins: Record<string, Pt> };
export const indiaMap = pins.india as unknown as { width: number; height: number; pins: Record<string, Pt> };

/** Quadratic arc between two points, bowed upward proportional to distance. */
export function arcPath([x1, y1]: Pt, [x2, y2]: Pt, lift = 0.32) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const d = Math.hypot(x2 - x1, y2 - y1);
  return `M ${x1} ${y1} Q ${mx} ${my - d * lift} ${x2} ${y2}`;
}

export const pct = (v: number, total: number) => `${(v / total) * 100}%`;
