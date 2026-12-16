import { publicState, type ScreenContext } from "@dsi-icl/vizzy-sdk";
export function wall<T>(
  ctx: ScreenContext,
  initial: T,
  render: (g: CanvasRenderingContext2D, s: T, w: number, h: number) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;background:#091424";
  const g = canvas.getContext("2d")!;
  let state = initial;
  function paint() {
    const x = innerWidth,
      y = innerHeight,
      d = Math.min(2, devicePixelRatio || 1);
    if (!x || !y) return;
    canvas.width = x * d;
    canvas.height = y * d;
    const w = x * (ctx.layout?.columns ?? 1),
      h = y * (ctx.layout?.rows ?? 1);
    g.scale(d, d);
    g.translate(-(ctx.col ?? 0) * x, -(ctx.row ?? 0) * y);
    g.fillStyle = "#081625";
    g.fillRect(0, 0, w, h);
    render(g, state, w, h);
  }
  async function refresh() {
    try {
      const next = await publicState<T>();
      if (next) {
        state = next;
        paint();
      }
    } catch {
      /* retain last frame during takeover */
    }
    setTimeout(refresh, 1600);
  }
  addEventListener("resize", paint);
  paint();
  void refresh();
  return canvas;
}
