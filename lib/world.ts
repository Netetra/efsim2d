export const PERMITTIVITY: number = 8.8541878188e-12; // 真空の誘電率

export type RelativePermittivity = number;

export type WorldSize = {
  height: number;
  width: number;
};

export type Point = {
  x: number;
  y: number;
};

export type Contour = Point[];

export type MaterialId = string;

export type BaseMaterial = {
  id: MaterialId;
  name: string;
  position: Point;
  contour: Contour;
};

export type Environment = {
  relative_permittivity: RelativePermittivity;
};

export type Electrode = BaseMaterial & {
  potential: number;
};

export type Insulator = BaseMaterial & {
  relative_permittivity: RelativePermittivity;
};

export type Material = Electrode | Insulator;
