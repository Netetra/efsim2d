export type WorldSize = {
  height: number;
  width: number;
}

export type Position = {
  x: number;
  y: number;
}

export type Contour = Position[];

type Electrode = {
  position: Position;
  contour: Contour;
  potential: number;
};

export type Param = {
  world_size: WorldSize;
  step: number
};

export type Point = {
  position: Position;
  potential: number;
}

export type Result = {
  world_size: WorldSize;
  step: number
  points: Point[];
}

export function fdm_solver({ world_size, step }: Param) {
  const nx = Math.floor(world_size.width / step);
  const ny = Math.floor(world_size.height / step);
  const x_offset = step * nx / 2;
  const y_offset = step * ny / 2;
  let points: Point[] = []
  for (let i = 0; i < ny; i++) {
    for (let j = 0; j < nx; j++) {
      points.push({
        position: { x: j * step - x_offset, y: i * step - y_offset },
        potential: j * i,
      });
    }
  }
  // 計算
  return {
    world_size,
    step,
    points,
  };
}

