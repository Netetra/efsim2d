import type { SimulationError } from "@lib/error";

export type AppError = {
  kind: string;
  msg: string;
  data?: unknown;
};

export const ReadFileError: AppError = {
  kind: "read_file_error",
  msg: "ファイル読み込みに失敗",
};

export const ContourImportError: AppError = {
  kind: "contour_import_error",
  msg: "無効な形状 閉じていないか線が交差しています",
};

export const ParameterImportError: AppError = {
  kind: "parameter_import_error",
  msg: "無効な形式のパラメータ",
};

export type Error = AppError | SimulationError;

type Success<T> = { ok: true; data: T };
type Fail = { ok: false; data: Error };

export type Result<T> = Success<T> | Fail;
