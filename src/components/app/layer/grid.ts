import type { Position } from "deck.gl";
import { LineLayer } from "@deck.gl/layers";
import type { WorldSize } from "@lib/world";
import type { LineStyle } from "@src/components/app/layer";
import type { WorldParam } from "@lib/simulator";

type GridLine = {
  from: Position;
  to: Position;
  style: LineStyle;
};

function axis_lines(
  world_size: WorldSize,
  simulation_step: number,
  x_style: LineStyle,
  y_style: LineStyle,
): GridLine[] {
  const hw = (world_size.width / 2) + (simulation_step / 2);
  const hh = (world_size.height / 2) + (simulation_step / 2);
  return [
    { from: [-hw, 0], to: [hw, 0], style: x_style },
    { from: [0, -hh], to: [0, hh], style: y_style },
  ];
}

function boarder_lines(
  world_size: WorldSize,
  simulation_step: number,
  style: LineStyle
) {
  const hw = (world_size.width / 2) + (simulation_step / 2);
  const hh = (world_size.height / 2) + (simulation_step / 2);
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
  world_size: WorldSize,
  grid_step: number,
  simulation_step: number,
  minor_style: LineStyle,
  majar_style: LineStyle,
) {
  const hw = (world_size.width / 2) + (simulation_step / 2);
  const hh = (world_size.height / 2) + (simulation_step / 2);
  const lines: GridLine[] = [];
  // eslint-disable-next-line no-constant-condition
  for (let i = 1; true; i++) {
    const gx = grid_step * i;
    if (gx > hw) break;
    const grid_style = (i % 10) === 0 ? majar_style : minor_style;
    lines.push({ from: [gx, hh], to: [gx, -hh], style: grid_style });
    lines.push({ from: [-gx, hh], to: [-gx, -hh], style: grid_style });
  }
  // eslint-disable-next-line no-constant-condition
  for (let i = 1; true; i++) {
    const gy = grid_step * i;
    if (gy > hh) break;
    const grid_style = (i % 10) === 0 ? majar_style : minor_style;
    lines.push({ from: [hw, gy], to: [-hw, gy], style: grid_style });
    lines.push({ from: [hw, -gy], to: [-hw, -gy], style: grid_style });
  }
  return lines;
}

export type GridLayerConfig = {
  x_axis_style: LineStyle;
  y_axis_style: LineStyle;
  boarder_style: LineStyle;
  grid_style: {
    majar: LineStyle;
    minor: LineStyle;
  };
};

export function grid_layer(
  grid_enabled: boolean,
  world: WorldParam,
  grid_step: number,
  config: GridLayerConfig,
): LineLayer {
  const lines: GridLine[] = [
    ...axis_lines(world.world_size, world.step, config.x_axis_style, config.y_axis_style),
    ...boarder_lines(world.world_size, world.step, config.boarder_style),
    ...grid_lines(
      world.world_size,
      grid_step,
      world.step,
      config.grid_style.minor,
      config.grid_style.majar,
    ),
  ];
  return new LineLayer({
    id: "grid-layer",
    data: grid_enabled ? lines : [],
    getSourcePosition: (d) => d.from,
    getTargetPosition: (d) => d.to,
    getColor: (d) => d.style.color,
    getWidth: (d) => d.style.width,
    coordinateSystem: "cartesian",
    pickable: false,
  });
}
