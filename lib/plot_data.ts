import { Grid } from "@lib/solver";

const nx = 100;
const ny = 100;
const grid = new Grid(nx, ny);

const point1 = { x: 10, y: 10, r: 3, v: 100 };
const point2 = { x: 90, y: 90, r: 10, v: 300 };
const point3 = { x: 50, y: 50, r: 5, v: 200 };

function box_select(x: number, y: number, r: number, v: number) {
  const startX = x - Math.floor(r / 2);
  const startY = y - Math.floor(r / 2);

  for (let dy = 0; dy < r; dy++) {
    for (let dx = 0; dx < r; dx++) {
      const nnx = startX + dx;
      const nny = startY + dy;
      if (nny < 0 || nny >= ny) continue;
      if (nnx < 0 || nnx >= nx) continue;
      grid.set(nnx, nny, v);
      grid.mask(nnx, nny);
    }
  }
}

box_select(point1.x, point1.y, point1.r, point1.v);
box_select(point2.x, point2.y, point2.r, point2.v);
box_select(point3.x, point3.y, point3.r, point3.v);

// 境界線を0vに固定
for (let j = 0; j < nx; j++) {
  for (let i = 0; i < ny; i++) {
    const isBorder = i === 0 || i === ny - 1 || j === 0 || j === nx - 1;
    if (!isBorder) continue;
    grid.mask(i, j);
  }
}

for (let k = 0; k <= 1000; k++) {
  let max_diff = 0;
  for (let y = 0; y < ny; y++) {
    for (let x = 0; x < nx; x++) {
      if (grid.is_mask(x, y)) continue;
      const new_voltage = (1 / 4) * (
        grid.get(x + 1, y) +
        grid.get(x - 1, y) +
        grid.get(x, y + 1) +
        grid.get(x, y - 1)
      );
      const diff = Math.abs(new_voltage - grid.get(x, y));
      if (max_diff < diff) max_diff = diff;
      grid.set(x, y, new_voltage);
    }
  }
  if (max_diff < 1e-6) break;
}

console.log(grid.get_all());
