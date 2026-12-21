import type { Position } from "deck.gl";
import { LineLayer } from "@deck.gl/layers";
import type { LineStyle } from ".";
import type { SimulationParam } from "@lib/api";

type GridLine = {
  from: Position;
  to: Position;
  style: LineStyle;
};

function axis_lines(
  hw: number,
  hh: number,
  x_style: LineStyle,
  y_style: LineStyle,
): GridLine[] {
  return [
    { from: [-hw, 0], to: [hw, 0], style: x_style },
    { from: [0, -hh], to: [0, hh], style: y_style },
  ];
}

function boarder_lines(hw: number, hh: number, style: LineStyle) {
  const p0: Position = [-hw, -hh];
  const p1: Position = [hw, -hh];
  const p2: Position = [hw, hh];
  const p3: Position = [-hw, hh];
  return [
    { from: p0, to: p1, style: style },
    { from: p1, to: p2, style: style },
    { from: p2, to: p3, style: style },
    { from: p3, to: p0, style: style },
  ];
}

function grid_lines(
  hw: number,
  hh: number,
  minor_style: LineStyle,
  majar_style: LineStyle,
  splits: number,
) {
  const lines: GridLine[] = [];
  // eslint-disable-next-line no-constant-condition
  for (let i = 1; true; i++) {
    const gx = splits * i;
    if (gx > hw) break;
    const grid_style = i % 10 === 0 ? majar_style : minor_style;
    lines.push({ from: [gx, hh], to: [gx, -hh], style: grid_style });
    lines.push({ from: [-gx, hh], to: [-gx, -hh], style: grid_style });
  }
  // eslint-disable-next-line no-constant-condition
  for (let i = 1; true; i++) {
    const gy = splits * i;
    if (gy > hh) break;
    const grid_style = i % 10 === 0 ? majar_style : minor_style;
    lines.push({ from: [hw, gy], to: [-hw, gy], style: grid_style });
    lines.push({ from: [hw, -gy], to: [-hw, -gy], style: grid_style });
  }
  return lines;
}

export interface Props {
  param: SimulationParam;
  splits: number;
}

export function GridLayer({ param, splits }: Props): LineLayer {
  const x_axis_style: LineStyle = { color: [255, 0, 0, 75], width: 2 };
  const y_axis_style: LineStyle = { color: [0, 255, 0, 75], width: 2 };
  const boarder_style: LineStyle = { color: [100, 100, 100], width: 3 };
  const majar_style: LineStyle = { color: [75, 75, 75, 100], width: 3 };
  const minor_style: LineStyle = { color: [50, 50, 50, 75], width: 1 };
  const hw = param.world.width / 2 + param.step / 2;
  const hh = param.world.height / 2 + param.step / 2;
  const lines: GridLine[] = [
    ...axis_lines(hw, hh, x_axis_style, y_axis_style),
    ...boarder_lines(hw, hh, boarder_style),
    ...grid_lines(hw, hh, minor_style, majar_style, splits),
  ];
  return new LineLayer({
    id: "grid-layer",
    data: lines,
    getSourcePosition: (d) => d.from,
    getTargetPosition: (d) => d.to,
    getColor: (d) => d.style.color,
    getWidth: (d) => d.style.width,
    coordinateSystem: "cartesian",
    pickable: false,
  });
}
