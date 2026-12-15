import type { MaterialId } from "@lib/world";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { MATERIAL_ID_LENGTH } from "./config";

export type RGBAColor = [number, number, number];

export function get_color(
  colors: RGBAColor[],
  min: number,
  max: number,
  value: number,
): RGBAColor {
  if (colors.length === 0) return [0, 0, 0];
  if (colors.length === 1) return [...colors[0]] as RGBAColor;

  const span = max - min;
  if (span <= 0 || Number.isNaN(value) || Number.isNaN(min) || Number.isNaN(max)) {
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
  const div = document.createElement('div');
  const root = createRoot(div);
  flushSync(() => {
    root.render(element);
  });
  const html = div.innerHTML;
  root.unmount();
  return html;
}

export function createId(): MaterialId {
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const array = new Uint32Array(MATERIAL_ID_LENGTH);
  crypto.getRandomValues(array);
  let id = '';
  for (let i = 0; i < array.length; i++) {
    id += charset[array[i] % charset.length];
  }
  return id;
};

export function rem_to_px(rem: number | string): number {
  const numeric_rem = typeof rem === "string" ? parseFloat(rem) : rem;
  if (Number.isNaN(numeric_rem)) return 0;
  if (typeof window === "undefined") {
    return numeric_rem * 16;
  }
  const root_font_size = parseFloat(
    getComputedStyle(document.documentElement).fontSize
  );
  return numeric_rem * (root_font_size || 16);
}
