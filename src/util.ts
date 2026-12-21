import type { Contour, MaterialId, Point } from "@lib/world";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { parse_contour } from "./schema";

export type RGBAColor = [number, number, number];

const COLORS: RGBAColor[] = [
  [0, 0, 127],
  [0, 0, 240],
  [0, 99, 255],
  [0, 212, 255],
  [70, 255, 184],
  [184, 255, 70],
  [255, 212, 0],
  [255, 99, 0],
  [240, 0, 0],
  [127, 0, 0],
];

export function get_color(
  min: number,
  max: number,
  value: number,
  colors: RGBAColor[] = COLORS,
): RGBAColor {
  if (colors.length === 0) return [0, 0, 0];
  if (colors.length === 1) return [...colors[0]] as RGBAColor;

  const span = max - min;
  if (
    span <= 0 ||
    Number.isNaN(value) ||
    Number.isNaN(min) ||
    Number.isNaN(max)
  ) {
    const midIdx = Math.floor(colors.length / 2);
    return [...colors[midIdx]] as RGBAColor;
  }

  const normalized = (value - min) / span;
  const clamped = Math.min(1, Math.max(0, normalized));
  const scaled = clamped * (colors.length - 1);
  const lowerIdx = Math.floor(scaled);
  const upperIdx = Math.min(colors.length - 1, lowerIdx + 1);
  const localT = scaled - lowerIdx;

  const c0 = colors[lowerIdx];
  const c1 = colors[upperIdx];

  return [
    Math.round(c0[0] + (c1[0] - c0[0]) * localT),
    Math.round(c0[1] + (c1[1] - c0[1]) * localT),
    Math.round(c0[2] + (c1[2] - c0[2]) * localT),
  ];
}

export function render_html(element: React.ReactElement): string {
  const div = document.createElement("div");
  const root = createRoot(div);
  flushSync(() => {
    root.render(element);
  });
  const html = div.innerHTML;
  root.unmount();
  return html;
}

export function create_id(length: number = 10): MaterialId {
  const charset =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const array = new Uint32Array(length);
  crypto.getRandomValues(array);
  let id = "";
  for (let i = 0; i < array.length; i++) {
    id += charset[array[i] % charset.length];
  }
  return id;
}

export function gen_dataurl(iconElement: React.ReactElement): string {
  const svg_string = renderToStaticMarkup(iconElement);
  const svg_with_xmlns = svg_string.includes("xmlns=")
    ? svg_string
    : svg_string.replace("<svg", '<svg xmlns="http://w3.org"');
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg_with_xmlns)}`;
}

function side_sign_exact(p: Point, q: Point, r: Point) {
  const cross = (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
  if (cross === 0) return 0;
  return cross > 0 ? 1 : -1;
}

function on_segment_exact(p: Point, q: Point, r: Point) {
  return (
    q.x <= Math.max(p.x, r.x) &&
    q.x >= Math.min(p.x, r.x) &&
    q.y <= Math.max(p.y, r.y) &&
    q.y >= Math.min(p.y, r.y)
  );
}

function segment_intersect(p1: Point, p2: Point, q1: Point, q2: Point) {
  const o1 = side_sign_exact(p1, p2, q1);
  const o2 = side_sign_exact(p1, p2, q2);
  const o3 = side_sign_exact(q1, q2, p1);
  const o4 = side_sign_exact(q1, q2, p2);
  if (o1 !== o2 && o3 !== o4) {
    return true;
  }
  if (o1 === 0 && on_segment_exact(p1, q1, p2)) return true;
  if (o2 === 0 && on_segment_exact(p1, q2, p2)) return true;
  if (o3 === 0 && on_segment_exact(q1, p1, q2)) return true;
  if (o4 === 0 && on_segment_exact(q1, p2, q2)) return true;
  return false;
}

export function to_contour(json: unknown): Contour | null {
  let contour: Contour;
  try {
    contour = parse_contour(json);
  } catch {
    return null;
  }
  if (contour.length < 3 + 1) {
    return null;
  }
  const first = contour[0];
  const last = contour[contour.length - 1];
  if (first === last) {
    return null;
  }
  const edges = [];
  for (let i = 0; i < contour.length - 1; i++) {
    const a = contour[i];
    const b = contour[i + 1];
    edges.push([a, b]);
  }
  const n = edges.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (Math.abs(i - j) === 1) continue;
      if (i === 0 && j === n - 1) continue;
      const [p1, p2] = edges[i];
      const [q1, q2] = edges[j];
      if (segment_intersect(p1, p2, q1, q2)) {
        return null;
      }
    }
  }
  return contour;
}
