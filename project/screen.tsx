import { defineElement, subscribe, asset, serverNow } from "@dsi-icl/vizzy-sdk";
import {
  Deck,
  WebMercatorViewport,
  LineLayer,
  ScatterplotLayer,
  GeoJsonLayer,
} from "../vendor/deck.js";
import { routes } from "../shared/routes";
import { cameraAt, initial, progress, type View } from "../shared/timeline";
const LINE_REVEAL_STEPS = 96;
type ArcSegment = (typeof routes)[number];
type CurvedSegment = { id: string; source: number[]; target: number[]; weight: number; t: number };
type SiteMarker = { id: string; position: number[]; weight: number };

export default defineElement(async (ctx) => {
  const polygons = await (await asset("assets/europe.json")).json<number[][][][]>();
  const coast = new GeoJsonLayer({
    id: "land",
    data: {
      type: "FeatureCollection",
      features: polygons.map((p) => ({
        type: "Feature",
        properties: {},
        geometry: {
          type: "Polygon",
          coordinates: p.map((r) => r.map(([x, y]) => [x / 100, y / 100])),
        },
      })),
    },
    getFillColor: [33, 37, 41],
    getLineColor: [74, 84, 93],
    lineWidthMinPixels: 1,
  });
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;background:#111c25";
  const deck = new Deck({
    canvas,
    controller: false,
    useDevicePixels: false,
    deviceProps: { type: "webgl", webgl: { preserveDrawingBuffer: true } },
    layers: [],
  });
  let current: View = initial;
  let cached: { seed: number; points: SiteMarker[]; lines: CurvedSegment[] } | undefined;
  let animation = 0;
  function update(view: View) {
    const now = serverNow();
    const base = cameraAt(view, now);
    const w = ctx.layout?.screenWidth ?? 1920,
      h = ctx.layout?.screenHeight ?? 1080;
    const viewport = new WebMercatorViewport({ ...base, width: w, height: h });
    const [cx, cy] = viewport.project([base.longitude, base.latitude]);
    const [longitude, latitude] = viewport.unproject([
      cx + ((ctx.col ?? 0) + 0.5 - (ctx.layout?.columns ?? 1) / 2) * w,
      cy + ((ctx.row ?? 0) + 0.5 - (ctx.layout?.rows ?? 1) / 2) * h,
    ]);
    function geometry(view: View) {
      let seed = view.seed;
      const selected =
        view.seed === 1
          ? routes
          : routes
              .map((r) => ({ r, n: (seed = (seed * 16807) % 2147483647) }))
              .sort((a, b) => a.n - b.n)
              .slice(0, 24)
              .map((v) => v.r);
      const points = buildSiteMarkers(selected);
      const lines = buildCurvedSegments(selected);
      return { seed: view.seed, points, lines };
    }
    if (cached?.seed !== view.seed) cached = geometry(view);
    const { points, lines } = cached;
    const reveal = progress(view, now);
    deck.setProps({
      viewState: {
        longitude,
        latitude,
        zoom: base.zoom + Math.log2(Math.max(1, innerWidth) / w),
        pitch: 0,
        bearing: 0,
      },
      layers: [
        coast,
        new ScatterplotLayer({
          id: "site-markers",
          data: points,
          getPosition: (d: SiteMarker) => d.position,
          getRadius: (d: SiteMarker) => 7 + d.weight * 1.4,
          radiusUnits: "pixels",
          radiusMinPixels: 7,
          radiusMaxPixels: 28,
          stroked: true,
          lineWidthMinPixels: 2.5,
          getLineColor: [255, 250, 210, 255],
          getFillColor: [255, 255, 255, 255],
        }),
        new LineLayer({
          id: "segments-lines",
          data: reveal === 1 ? lines : lines.filter((line) => line.t <= reveal),
          getSourcePosition: (d: CurvedSegment) => d.source,
          getTargetPosition: (d: CurvedSegment) => d.target,
          getWidth: (d: CurvedSegment) => 3 + d.weight * 0.3,
          widthUnits: "pixels",
          getColor: (d: CurvedSegment) => [
            255,
            Math.round(72 + 152 * d.t),
            Math.round(72 + 30 * d.t),
            242,
          ],
        }),
      ],
    });
  }
  function draw() {
    cancelAnimationFrame(animation);
    try {
      update(current);
      const now = serverNow();
      if ((current.move && now < current.move.at + 1200) || progress(current, now) < 1)
        animation = requestAnimationFrame(draw);
    } catch (e) {
      console.warn("Keeping last map", String(e));
    }
  }
  subscribe<View>("*", (snapshot) => {
    if (!snapshot || JSON.stringify(current) === JSON.stringify(snapshot)) return;
    current = snapshot;
    draw();
  });
  addEventListener("resize", draw);
  animation = requestAnimationFrame(draw);
  return canvas;
});
function buildCurvedSegments(segments: ArcSegment[]) {
  const curved: CurvedSegment[] = [];

  for (const segment of segments) {
    const points = createCurvePoints(segment.start, segment.end, LINE_REVEAL_STEPS, segment.weight);

    for (let i = 0; i < points.length - 1; i++) {
      const denominator = Math.max(1, points.length - 2);
      curved.push({
        id: `${segment.id}-${i}`,
        source: points[i],
        target: points[i + 1],
        weight: segment.weight,
        t: i / denominator,
      });
    }
  }

  return curved;
}

function buildSiteMarkers(segments: ArcSegment[]): SiteMarker[] {
  // One marker at each endpoint communicates connection density hotspots.
  const markers: SiteMarker[] = [];

  for (const segment of segments) {
    markers.push({
      id: `${segment.id}-start`,
      position: segment.start,
      weight: segment.weight,
    });
    markers.push({
      id: `${segment.id}-end`,
      position: segment.end,
      weight: segment.weight,
    });
  }

  return markers;
}

function createCurvePoints(
  start: [number, number],
  end: [number, number],
  steps: number,
  weight: number,
): Array<[number, number]> {
  const sx = start[0];
  const sy = start[1];
  const ex = end[0];
  const ey = end[1];

  const dx = ex - sx;
  const dy = ey - sy;
  const length = Math.max(1e-6, Math.sqrt(dx * dx + dy * dy));

  const mx = (sx + ex) / 2;
  const my = (sy + ey) / 2;

  const px = -dy / length;
  const py = dx / length;

  // Stronger bowing for long-distance links keeps arcs visually distinct at wide zoom.
  const weightFactor = 0.18 + Math.min(0.22, weight * 0.025);
  const distanceFactor = Math.pow(length, 0.9);
  const curvature = Math.min(3.4, distanceFactor * weightFactor);

  const cx = mx + px * curvature;
  const cy = my + py * curvature;

  const points: Array<[number, number]> = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const omt = 1 - t;

    const x = omt * omt * sx + 2 * omt * t * cx + t * t * ex;
    const y = omt * omt * sy + 2 * omt * t * cy + t * t * ey;

    points.push([x, y]);
  }

  return points;
}
