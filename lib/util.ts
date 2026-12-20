import type { Material, Point } from "./world";

export type Coord = {
  row: number;
  col: number;
};

export function is_on_segment(p: Point, a: Point, b: Point): boolean {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = dx * dx + dy * dy;
  if (p.x === a.x && p.y === a.y) return true;
  if (p.x === b.x && p.y === b.y) return true;
  const cross = (p.x - a.x) * dy - (p.y - a.y) * dx;
  if (cross !== 0) return false;
  const dot = (p.x - a.x) * dx + (p.y - a.y) * dy;
  return dot >= 0 && dot <= len;
}

export function is_inside_material(point: Point, material: Material): boolean {
  const { position, contour } = material;
  const n = contour.length;
  if (n < 4) return false;
  let inside = false;
  for (let i = 1; i < n; i++) {
    const a = { x: contour[i].x + position.x, y: contour[i].y + position.y };
    const b = {
      x: contour[i - 1].x + position.x,
      y: contour[i - 1].y + position.y,
    };
    if (is_on_segment(point, a, b)) return true;
    const intersects =
      a.y > point.y !== b.y > point.y &&
      point.x < ((b.x - a.x) * (point.y - a.y)) / (b.y - a.y) + a.x;
    if (intersects) {
      inside = !inside;
    }
  }
  return inside;
}

export function minmax<T>(
  objects: T[],
  cb: (v: T) => number,
): { min: number; max: number } {
  let min: number = +Infinity;
  let max: number = -Infinity;
  const array = objects.map((p) => cb(p));
  for (let i = 0; i < array.length; i++) {
    const v = array[i];
    if (v > max) max = v;
    if (v < min) min = v;
  }
  return { min, max };
}

export function split_chunk<T>(arr: T[], n: number) {
  if (n <= 0) throw new RangeError("n must be > 0");
  const base = Math.floor(arr.length / n);
  const remainder = arr.length % n;
  const result = [];
  let offset = 0;
  for (let i = 0; i < n; i++) {
    const len = base + (i < remainder ? 1 : 0);
    result.push(arr.slice(offset, offset + len));
    offset += len;
  }
  return result;
}
