import { z } from "zod";
import type { FDMParam, FEMParam, Param, WorldParam } from "@lib/simulator";
import type {
  Contour,
  Electrode,
  Environment,
  Insulator,
  Material,
  MaterialId,
  Point,
  RelativePermittivity,
  WorldSize
} from "@lib/world";

export const RelativePermittivitySchema =
  z.number() satisfies z.ZodType<RelativePermittivity>;

export const WorldSizeSchema = z.object({
  height: z.number(),
  width: z.number(),
}) satisfies z.ZodType<WorldSize>;

export const PointSchema = z.object({
  x: z.number(),
  y: z.number(),
}) satisfies z.ZodType<Point>;

export const ContourSchema = z.array(PointSchema) satisfies z.ZodType<Contour>;

export const MaterialIdSchema = z.string() satisfies z.ZodType<MaterialId>;

export const EnvironmentSchema = z.object({
  relative_permittivity: RelativePermittivitySchema,
}) satisfies z.ZodType<Environment>;

const base_material = {
  id: MaterialIdSchema,
  name: z.string(),
  position: PointSchema,
  contour: ContourSchema,
};

export const ElectrodeSchema = z.object({
  ...base_material,
  potential: z.number(),
}) satisfies z.ZodType<Electrode>;

export const InsulatorSchema = z.object({
  ...base_material,
  relative_permittivity: RelativePermittivitySchema,
}) satisfies z.ZodType<Insulator>;

export const MaterialSchema = z.union([
  ElectrodeSchema,
  InsulatorSchema,
]) satisfies z.ZodType<Material>;

export const SolverMethodSchema = z.enum(["FDM", "FEM"]);
export const BoundaryRuleSchema = z.enum(["dirichlet", "neumann"]);

export const WorldParamSchema = z.object({
  world_size: WorldSizeSchema,
  step: z.number(),
  environment: EnvironmentSchema,
  electrodes: z.array(ElectrodeSchema),
  insulators: z.array(InsulatorSchema),
}) satisfies z.ZodType<WorldParam>;

const base_param = {
  boundary_rule: BoundaryRuleSchema,
  world: WorldParamSchema,
  tolerance: z.number(),
  max_iterations: z.number().int(),
};

export const FDMParamSchema = z.object({
  ...base_param,
  solver_method: z.literal("FDM"),
  omega_sor: z.number(),
}) satisfies z.ZodType<FDMParam>;

export const FEMParamSchema = z.object({
  ...base_param,
  solver_method: z.literal("FEM"),
}) satisfies z.ZodType<FEMParam>;

export const ParamSchema = z.discriminatedUnion("solver_method", [
  FDMParamSchema,
  FEMParamSchema,
]) satisfies z.ZodType<Param>;
