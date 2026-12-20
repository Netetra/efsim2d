export const PERMITTIVITY: number = 8.8541878188e-12; // 真空の誘電率

export type RelativePermittivity = number;

export type Point = {
  x: number;
  y: number;
};

export type Contour = Point[];

export type MaterialId = string;

export type MaterialType = "electrode" | "insulator";

export type BaseMaterial<T extends MaterialType> = {
  id: MaterialId;
  type: T;
  name: string;
  position: Point;
  contour: Contour;
};

export type Environment = {
  relative_permittivity: RelativePermittivity;
};

export type Electrode = BaseMaterial<"electrode"> & {
  potential: number;
};

export type Insulator = BaseMaterial<"insulator"> & {
  relative_permittivity: RelativePermittivity;
};

export type Material = Electrode | Insulator;

export type World = {
  height: number;
  width: number;
  environment: Environment;
  electrodes: Electrode[];
  insulators: Insulator[];
};
