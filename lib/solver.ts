type WorldSize = {
  height: number;
  width: number;
}

const RESULT_TYPE = {
  ep: "electric-potential"
} as const;

type ResultType = (typeof RESULT_TYPE)[keyof typeof RESULT_TYPE];

type BaseResult<T extends ResultType> = {
  type: T;
  world_size: WorldSize
};

type EpResult = BaseResult<"electric-potential"> & {
};

type Result = EpResult;

type Point = {
  voltage: number;
  mask: boolean;
};

class Grid {
  private readonly points: Point[][];

  public constructor(
    public readonly nx: number,
    public readonly ny: number,
  ) {
    if (!Number.isInteger(nx) || nx <= 0 || !Number.isInteger(ny) || ny <= 0) {
      throw new RangeError("nx and ny must be positive integers.");
    }

    this.points = Array.from(
      { length: ny },
      () => Array.from({ length: nx }, () => ({ voltage: 0, mask: false })),
    );
  }

  private assert_in_bounds(x: number, y: number): void {
    if (
      !Number.isInteger(x) || !Number.isInteger(y) ||
      x < 0 || x >= this.nx || y < 0 || y >= this.ny
    ) {
      throw new RangeError(
        `Index (${x}, ${y}) is out of bounds for grid (${this.nx}x${this.ny}).`,
      );
    }
  }

  public get(x: number, y: number): number {
    this.assert_in_bounds(x, y);
    const point = this.points[y]?.[x];
    return point.voltage;
  }

  public get_all(): number[][] {
    return this.points.map((row) => row.map((item) => item.voltage));
  }

  public set(x: number, y: number, value: number): void {
    this.assert_in_bounds(x, y);
    const row = this.points[y];
    row[x].voltage = value;
  }

  public mask(x: number, y: number): void {
    this.assert_in_bounds(x, y);
    const row = this.points[y];
    row[x].mask = true;
  }

  public is_mask(x: number, y: number): boolean {
    this.assert_in_bounds(x, y);
    const row = this.points[y];
    return row[x].mask;
  }
}
