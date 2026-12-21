import { Box, HStack } from "@chakra-ui/react";
import type { BoundaryRule, SolverMethod } from "@lib/api";
import { Select } from "./Select";
import { NumericField } from "./NumericField";
import { use } from "react";
import { ParameterContext, StateContext } from "@src/contexts";

const SOLVER_METHODS = ["FDM"] as const satisfies readonly SolverMethod[];

const BOUNDARY_RULES = ["dirichlet"] as const satisfies readonly BoundaryRule[];

export function ParameterForm() {
  const { state } = use(StateContext)!;
  const { param, setParam } = use(ParameterContext)!;
  const disabled = state === "calculating";
  return (
    <Box>
      <HStack mx="4" mb="2">
        <Select
          disabled={disabled}
          defaultValue={param.solver_method}
          values={SOLVER_METHODS}
          onChange={(v) => {
            setParam((p) => {
              p.solver_method = v;
            });
          }}
        />
        <Select
          disabled={disabled}
          defaultValue={param.boundary_rule}
          values={BOUNDARY_RULES}
          onChange={(v) => {
            setParam((p) => {
              p.boundary_rule = v;
            });
          }}
        />
      </HStack>
      <HStack mx="4" mb="2">
        <NumericField
          disabled={disabled}
          value={param.world.height}
          onChange={(v) => {
            setParam((p) => {
              p.world.height = Math.abs(v);
            });
          }}
          field_name="高さ"
          unit="mm"
        />
        <NumericField
          disabled={disabled}
          value={param.world.width}
          onChange={(v) => {
            setParam((p) => {
              p.world.width = Math.abs(v);
            });
          }}
          field_name="幅"
          unit="mm"
        />
      </HStack>
      <HStack mx="4" mb="2">
        <NumericField
          disabled={disabled}
          value={param.omega_sor}
          onChange={(v) => {
            setParam((p) => {
              p.omega_sor = Math.max(1, Math.min(Math.abs(v), 2));
            });
          }}
          field_name="加速係数"
        />
        <NumericField
          disabled={disabled}
          value={param.step}
          onChange={(v) => {
            setParam((p) => {
              p.step = Math.abs(v);
            });
          }}
          field_name="格子間隔"
          unit="mm"
        />
      </HStack>
      <HStack mx="4" mb="2">
        <NumericField
          disabled={disabled}
          value={param.max_iterations}
          onChange={(v) => {
            setParam((p) => {
              p.max_iterations = Math.abs(v);
            });
          }}
          field_name="最大計算回数"
        />
        <NumericField
          disabled={disabled}
          value={param.tolerance}
          onChange={(v) => {
            setParam((p) => {
              p.tolerance = Math.abs(v);
            });
          }}
          field_name="許容誤差"
        />
      </HStack>
    </Box>
  );
}
