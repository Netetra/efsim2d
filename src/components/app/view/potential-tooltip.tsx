import type { PotentialPoint } from "@lib/api";
import { render_html } from "@src/util";

export function potential_tooltip(potential_point: PotentialPoint): string {
  const position = potential_point.position;
  const potential = potential_point.potential;
  const element = (
    <div>
      <p
        style={{ textAlign: "right", margin: 0 }}
      >{`X: ${position.x} Y: ${position.y}`}</p>
      <p style={{ textAlign: "right", margin: 0 }}>{`${potential}V`}</p>
    </div>
  );
  const html = render_html(element);
  return html;
}
