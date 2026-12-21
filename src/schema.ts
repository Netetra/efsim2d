import { z } from "zod";
import type { SimulationParam } from "@lib/api";
import type { Contour } from "@lib/world";

export const PointSchema = z.object({
  x: z.number(),
  y: z.number(),
});

export const ContourSchema = z.array(PointSchema);

export const RelativePermittivitySchema = z.number();

export const EnvironmentSchema = z.object({
  relative_permittivity: RelativePermittivitySchema,
});

const base_material = {
  id: z.string(),
  name: z.string(),
  position: PointSchema,
  contour: ContourSchema,
};

export const ElectrodeSchema = z.object({
  ...base_material,
  type: z.literal("electrode"),
  potential: z.number(),
});

export const InsulatorSchema = z.object({
  ...base_material,
  type: z.literal("insulator"),
  relative_permittivity: RelativePermittivitySchema,
});

export const MaterialSchema = z.discriminatedUnion("type", [
  ElectrodeSchema,
  InsulatorSchema,
]);

export const WorldSchema = z.object({
  height: z.number().positive(),
  width: z.number().positive(),
  environment: EnvironmentSchema,
  electrodes: z.array(ElectrodeSchema),
  insulators: z.array(InsulatorSchema),
});

export const SolverMethodSchema = z.enum(["FDM"]);
export const BoundaryRuleSchema = z.enum(["dirichlet"]);

const base_param = {
  boundary_rule: BoundaryRuleSchema,
  world: WorldSchema,
  tolerance: z.number().positive(),
  max_iterations: z.number().int().positive(),
};

export const FDMParamSchema = z.object({
  ...base_param,
  solver_method: z.literal("FDM"),
  omega_sor: z.number(),
  step: z.number().positive(),
});

export const ParamSchema = z.discriminatedUnion("solver_method", [
  FDMParamSchema,
]);

type _Check =
  z.infer<typeof ParamSchema> extends SimulationParam ? true : never;
const _check: _Check = true;
void _check;

export function parse_param(json: unknown): SimulationParam {
  return ParamSchema.parse(json);
}

export function parse_contour(json: unknown): Contour {
  return ContourSchema.parse(json);
}
