import type { SimulationResult } from "@lib/api";
import { render_html } from "@src/util";
import type { PickingInfo } from "deck.gl";

export function potential_tooltip(
  result: SimulationResult,
  info: PickingInfo,
): string {
  if (!info.coordinate) return "";
  const [x, y] = info.coordinate;
  const is_electric_potential = info.layer?.id === "electric-potential-layer";
  const element = (
    <div>
      <p style={{ textAlign: "right", margin: 0 }}>{`X: ${x} Y: ${y}`}</p>
      {is_electric_potential && (
        <p
          style={{ textAlign: "right", margin: 0 }}
        >{`${result.potentials[info.index]}V`}</p>
      )}
    </div>
  );
  const html = render_html(element);
  return html;
}
