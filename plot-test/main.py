import json
import sys
import matplotlib.colors as mcolors
import matplotlib.pyplot as plt
import numpy as np


def extract_potentials(data: dict) -> list:
    if isinstance(data.get("result"), dict) and isinstance(data["result"].get("potentials"), list):
        return data["result"]["potentials"]
    if isinstance(data.get("potentials"), list):
        return data["potentials"]
    return []


def format_electrodes(electrodes: list) -> str:
    if not isinstance(electrodes, list) or len(electrodes) == 0:
        return "Electrodes: none"
    lines = ["Electrodes:"]
    for el in electrodes:
        if not isinstance(el, dict):
            continue
        name = el.get("name") or el.get("id") or "?"
        pos = el.get("position") if isinstance(el.get("position"), dict) else {}
        px = pos.get("x", "?")
        py = pos.get("y", "?")
        pot = el.get("potential", "?")
        lines.append(f"  - {name} ({px}, {py}): {pot} V")
    return "\n".join(lines)


def main() -> None:
    raw = sys.stdin.read().strip()
    if not raw:
        print("エラー: 標準入力からJSONデータが受け取れませんでした。", file=sys.stderr)
        sys.exit(1)

    try:
        data = json.loads(raw)
    except json.JSONDecodeError as e:
        print(f"エラー: JSONのパースに失敗しました: {e}", file=sys.stderr)
        sys.exit(1)

    if not isinstance(data, dict):
        print("エラー: ルートJSONはオブジェクトである必要があります。", file=sys.stderr)
        sys.exit(1)

    param = data.get("param") if isinstance(data.get("param"), dict) else {}
    world = param.get("world") if isinstance(param.get("world"), dict) else {}
    world_size = world.get("world_size") if isinstance(world.get("world_size"), dict) else {}
    electrodes = world.get("electrodes") if isinstance(world.get("electrodes"), list) else []
    result = data.get("result") if isinstance(data.get("result"), dict) else {}
    iterations = result.get("iterations", "-")

    raw_potentials = extract_potentials(data)
    if not raw_potentials:
        print("エラー: 'result.potentials' に空でない配列を指定してください。", file=sys.stderr)
        sys.exit(1)

    xs_list, ys_list, vals_list = [], [], []
    null_count = 0
    for item in raw_potentials:
        if not isinstance(item, dict):
            continue
        pos = item.get("position")
        pot = item.get("potential")
        if not isinstance(pos, dict) or "x" not in pos or "y" not in pos:
            continue
        if pot is None:
            null_count += 1
            continue
        xs_list.append(pos["x"])
        ys_list.append(pos["y"])
        vals_list.append(pot)

    xs = np.array(xs_list, dtype=float)
    ys = np.array(ys_list, dtype=float)
    vals = np.array(vals_list, dtype=float)

    valid = np.isfinite(xs) & np.isfinite(ys) & np.isfinite(vals)
    non_finite_count = int(np.sum(~valid))
    xs = xs[valid]
    ys = ys[valid]
    vals = vals[valid]

    if vals.size == 0:
        print("エラー: プロットできる有効な数値データが1件もありません。", file=sys.stderr)
        sys.exit(1)

    vmin = float(np.min(vals))
    vmax = float(np.max(vals))
    vmean = float(np.mean(vals))

    norm = mcolors.Normalize(vmin=vmin, vmax=vmax)
    cmap = plt.get_cmap("coolwarm" if (vmin < 0 and vmax > 0) else "viridis")

    fig, ax = plt.subplots(figsize=(10, 7.5))
    scatter = ax.scatter(xs, ys, c=vals, cmap=cmap, norm=norm, s=20, edgecolors="none", alpha=0.9)

    for el in electrodes:
        if not isinstance(el, dict):
            continue
        pos = el.get("position")
        if isinstance(pos, dict) and "x" in pos and "y" in pos:
            try:
                ex = float(pos["x"])
                ey = float(pos["y"])
                if np.isfinite(ex) and np.isfinite(ey):
                    ax.scatter([ex], [ey], marker="x", s=50, color="black", linewidths=1.5, zorder=5)
            except (TypeError, ValueError):
                pass

    cbar = fig.colorbar(scatter, ax=ax, pad=0.02)
    cbar.set_label("potential")

    ax.set_xlabel("x")
    ax.set_ylabel("y")
    ax.set_title("Potential Distribution (FDM)")
    ax.set_aspect("equal", adjustable="datalim")
    ax.grid(True, linestyle="--", alpha=0.4)

    box_style = dict(
        boxstyle="round,pad=0.4",
        facecolor="white",
        edgecolor="#888888",
        alpha=0.88,
    )
    corner_text_kw = dict(
        transform=ax.transAxes,
        fontsize=8.5,
        family="monospace",
        bbox=box_style,
        zorder=10,
    )

    # 左上: ソルバー・反復回数・境界条件パラメータ
    top_left_lines = [
        f"solver: {param.get('solver_method', '-')}",
        f"boundary: {param.get('boundary_rule', '-')}",
        f"tol: {param.get('tolerance', '-')}",
        f"iter: {iterations} / {param.get('max_iterations', '-')}",
    ]
    ax.text(
        0.015, 0.985, "\n".join(top_left_lines),
        ha="left", va="top", **corner_text_kw,
    )

    # 右上: ワールドサイズ・格子間隔・電極情報
    top_right_lines = [
        f"size: {world_size.get('width', '-')} x {world_size.get('height', '-')}",
        f"step: {world.get('step', '-')}",
        format_electrodes(electrodes),
    ]
    ax.text(
        0.985, 0.985, "\n".join(top_right_lines),
        ha="right", va="top", **corner_text_kw,
    )

    # 左下: 電位統計（min / max / mean）
    bottom_left_lines = [
        f"min:  {vmin:.6g}",
        f"max:  {vmax:.6g}",
        f"mean: {vmean:.6g}",
    ]
    ax.text(
        0.015, 0.015, "\n".join(bottom_left_lines),
        ha="left", va="bottom", **corner_text_kw,
    )

    # 右下: データ件数・除外件数・座標範囲
    bottom_right_lines = [
        f"valid: {vals.size} / {len(raw_potentials)} pts",
        f"skipped: null={null_count}, non-finite={non_finite_count}",
        f"x: [{float(np.min(xs)):.4g}, {float(np.max(xs)):.4g}]",
        f"y: [{float(np.min(ys)):.4g}, {float(np.max(ys)):.4g}]",
    ]
    ax.text(
        0.985, 0.015, "\n".join(bottom_right_lines),
        ha="right", va="bottom", **corner_text_kw,
    )

    plt.tight_layout()
    plt.show()


if __name__ == "__main__":
    main()
