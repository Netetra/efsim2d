import { Box, HStack, Input, InputGroup, NativeSelect, VStack } from "@chakra-ui/react";
import type { BoundaryRule, Param, SolverMethod } from "@lib/simulator";
import { useParam } from "@src/hooks/param";
import { produce, type Draft } from "immer";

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
  return (
    <Box>
      <HStack mx="4" my="2">
        <NativeSelect.Root>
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
            {SOLVER_METHODS.map((v) => <option value={v}>{v}</option>)}
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>
        <NativeSelect.Root>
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
            {BOUNDARY_RULES.map((v) => <option value={v}>{v}</option>)}
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>
      </HStack>
      <VStack>
        <HStack mx="4" my="1">
          <InputGroup startAddon="高さ" endAddon="mm">
            <Input
              value={param.world.world_size.height}
              type="number"
              onChange={(e) => {
                const n = e.target.value === "" ? 0 : e.target.valueAsNumber;
                if (isNaN(n) || n < 0) { return; }
                setParam(produce(param, (draft: Draft<Param>) => {
                  draft.world.world_size.height = n;
                }))
                e.target.value = String(n);
              }}
            />
          </InputGroup>
          <InputGroup startAddon="幅" endAddon="mm">
            <Input
              value={param.world.world_size.width}
              type="number"
              onChange={(e) => {
                const n = e.target.value === "" ? 0 : e.target.valueAsNumber;
                if (isNaN(n) || n < 0) { return; }
                setParam(produce(param, (draft: Draft<Param>) => {
                  draft.world.world_size.width = n;
                }))
                e.target.value = String(n);
              }}
            />
          </InputGroup>
        </HStack>
        <HStack mx="4" my="1">
          <InputGroup startAddon="分解能" endAddon="mm">
            <Input
              value={param.world.step}
              type="number"
              onChange={(e) => {
                const n = e.target.value === "" ? 0 : e.target.valueAsNumber;
                if (isNaN(n) || n < 0) { return; }
                setParam(produce(param, (draft: Draft<Param>) => {
                  draft.world.step = n;
                }))
                e.target.value = String(n);
              }}
            />
          </InputGroup>
        </HStack>
        <HStack mx="4" my="1">
          <InputGroup startAddon="最大計算回数">
            <Input
              value={param.max_iterations}
              type="number"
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
            <Input
              value={param.tolerance}
              type="number"
              onChange={(e) => {
                const n = e.target.value === "" ? 0 : e.target.valueAsNumber;
                if (isNaN(n) || n < 0) { return; }
                setParam(produce(param, (draft: Draft<Param>) => {
                  draft.tolerance = n;
                }))
                e.target.value = String(n);
              }}
            />
          </InputGroup>
        </HStack>
      </VStack>
    </Box>);
}
