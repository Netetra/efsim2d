export type Eps0 = number;
export type Epsr = number;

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

export type Ambient = BaseMaterial & {
  epsr: Epsr;
};

export type Electrode = BaseMaterial & {
  potential: number;
};

export type Material = Ambient | Electrode;
