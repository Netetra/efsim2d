import json
import sys

import matplotlib.pyplot as plt
import numpy as np


def load():
    text = sys.stdin.read()
    return np.array(json.loads(text), dtype=float)


def find_electrodes(phi, tol=1e-6):
    mask = np.zeros(phi.shape, dtype=bool)
    avg = 0.25 * (phi[:-2, 1:-1] + phi[2:, 1:-1] + phi[1:-1, :-2] + phi[1:-1, 2:])
    inner = phi[1:-1, 1:-1]
    mask[1:-1, 1:-1] = np.abs(inner - avg) > tol * max(1.0, np.abs(phi).max())
    return mask


def main():
    phi = load()
    if phi.ndim != 2:
        sys.exit("入力は n×m の二重リストにしてください")
    n, m = phi.shape
    print(
        f"shape: {n} x {m}, min={phi.min():.4g}, max={phi.max():.4g}", file=sys.stderr
    )

    # mask = find_electrodes(phi)

    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 5.5))

    im = ax1.imshow(phi, origin="upper", cmap="inferno")
    ax1.contour(phi, levels=15, colors="white", linewidths=0.6)
    # ey, ex = np.where(mask)
    # ax1.scatter(ex, ey, s=12, c="cyan", marker="s", label="electrode")
    ax1.set_title("Potential (row, col)")
    ax1.legend(loc="upper right")
    fig.colorbar(im, ax=ax1, label="V")

    gy, gx = np.gradient(phi)
    Ex, Ey = -gx, -gy
    ax2.contourf(phi, levels=20, cmap="viridis")
    step = max(1, min(n, m) // 20)
    yy, xx = np.mgrid[0:n:step, 0:m:step]
    ax2.quiver(
        xx, yy, Ex[::step, ::step], Ey[::step, ::step], color="white", scale=None
    )
    ax2.invert_yaxis()
    ax2.set_title("Electric field (h = 1)")

    plt.tight_layout()
    plt.show()


if __name__ == "__main__":
    main()
