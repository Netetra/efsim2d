export type SimulationError = {
  kind: string;
  msg: string;
  data?: unknown;
};

export const UnknownError = (e?: unknown): SimulationError => ({
  kind: "unknownError",
  msg: "不明なエラー",
  data: e,
});

export const UnsupportedSolverError: SimulationError = {
  kind: "unsupported_solver_error",
  msg: "サポートされてないソルバー",
};

export const WorldSizeError: SimulationError = {
  kind: "world_size_error",
  msg: "無効な計算領域サイズ",
};

type Success<T> = { ok: true; data: T };
type Fail = { ok: false; data: SimulationError };

export type Result<T> = Success<T> | Fail;
