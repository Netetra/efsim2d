import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";

export type RGBAColor = [number, number, number];

export function get_color(
  colors: RGBAColor[],
  abs_max: number,
  value: number,
): RGBAColor {
  if (abs_max <= 0 || Number.isNaN(value)) {
    const midIdx = Math.floor(colors.length / 2);
    return colors[midIdx] ? ([...colors[midIdx]] as RGBAColor) : [0, 0, 0];
  }
  const v = 0.5 + Math.min(1, Math.max(-1, value / abs_max)) * 0.5;
  if (colors.length === 0) return [0, 0, 0];
  if (colors.length === 1) return [...colors[0]] as RGBAColor;

  const clamped = Math.min(1, Math.max(0, v));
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

