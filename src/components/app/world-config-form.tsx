import { Box, HStack, Input, InputGroup, NativeSelect, VStack } from "@chakra-ui/react";
import type { BoundaryRule, FDMParam, Param, SolverMethod } from "@lib/simulator";
import { produce, type Draft } from "immer";
import { NumberInput } from "@src/components/app";
import { useParam } from "@src/hooks/param";
import { useLoading } from "@src/hooks/loading";

export const SOLVER_METHODS = [
  "FDM",
  "FEM"
] as const satisfies readonly SolverMethod[]

export const BOUNDARY_RULES = [
  "dirichlet",
  "neumann"
] as const satisfies readonly BoundaryRule[]

export function is_solver_method(value: string): value is SolverMethod {
  return (SOLVER_METHODS as readonly string[]).includes(value);
}

export function is_boundary_rule(value: string): value is BoundaryRule {
  return (BOUNDARY_RULES as readonly string[]).includes(value);
}

export function WorldConfigForm() {
  const { param, setParam } = useParam();
  const { isLoading } = useLoading();
  return (
    <Box>
      <HStack mx="4" my="2">
        <NativeSelect.Root disabled={isLoading}>
          <NativeSelect.Field
            value={param.solver_method}
            onChange={(e) => {
              setParam(produce(param, (draft: Draft<Param>) => {
                const raw = e.currentTarget.value;
                if (is_solver_method(raw)) {
                  draft.solver_method = raw;
                }
              }))
            }}
          >
            {SOLVER_METHODS.map((v) => <option key={"solver_methods-" + v} value={v}>{v}</option>)}
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>
        <NativeSelect.Root disabled={isLoading}>
          <NativeSelect.Field
            value={param.boundary_rule}
            onChange={(e) => {
              setParam(produce(param, (draft: Draft<Param>) => {
                const raw = e.currentTarget.value;
                if (is_boundary_rule(raw)) {
                  draft.boundary_rule = raw;
                }
              }))
            }}
          >
            {BOUNDARY_RULES.map((v) => <option key={"boundary_rules" + v} value={v}>{v}</option>)}
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>
      </HStack>
      <VStack>
        <HStack mx="4" my="1">
          <InputGroup startAddon="高さ" endAddon="mm">
            <NumberInput
              value={param.world.world_size.height}
              disabled={isLoading}
              onChange={(n) => {
                setParam(
                  produce(param, (draft: Draft<Param>) => {
                    draft.world.world_size.height = Math.abs(n);
                  })
                );
              }}
            />
          </InputGroup>
          <InputGroup startAddon="幅" endAddon="mm">
            <NumberInput
              value={param.world.world_size.width}
              disabled={isLoading}
              onChange={(n) => {
                setParam(
                  produce(param, (draft: Draft<Param>) => {
                    draft.world.world_size.width = Math.abs(n);
                  })
                );
              }}
            />
          </InputGroup>
        </HStack>
        <HStack mx="4" my="1">
          {
            param.solver_method == "FDM" && <InputGroup startAddon="加速係数">
              <NumberInput
                value={param.omega_sor}
                disabled={isLoading}
                onChange={(n) => {
                  setParam(
                    produce(param, (draft: Draft<FDMParam>) => {
                      draft.omega_sor = Math.min(1.999, Math.max(Math.abs(n), 1));
                    })
                  );
                }}
              />
            </InputGroup>
          }
          <InputGroup startAddon="分解能" endAddon="mm">
            <NumberInput
              value={param.world.step}
              disabled={isLoading}
              onChange={(n) => {
                setParam(
                  produce(param, (draft: Draft<Param>) => {
                    draft.world.step = n;
                  })
                );
              }}
            />
          </InputGroup>
        </HStack>
        <HStack mx="4" my="1">
          <InputGroup startAddon="最大計算回数">
            <Input
              value={param.max_iterations}
              type="number"
              disabled={isLoading}
              onChange={(e) => {
                const n = e.target.value === "" ? 0 : e.target.valueAsNumber;
                if (isNaN(n) || n < 0) { return; }
                setParam(produce(param, (draft: Draft<Param>) => {
                  draft.max_iterations = Math.floor(n);
                }))
                e.target.value = String(n);
              }}
            />
          </InputGroup>
          <InputGroup startAddon="許容誤差">
            <NumberInput
              value={param.tolerance}
              disabled={isLoading}
              onChange={(n) => {
                setParam(
                  produce(param, (draft: Draft<Param>) => {
                    draft.tolerance = n;
                  })
                );
              }}
            />
          </InputGroup>
        </HStack>
      </VStack>
    </Box>);
}
