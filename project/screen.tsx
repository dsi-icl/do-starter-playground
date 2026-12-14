import { geoMercator, geoPath } from "../vendor/geography.js";
import { defineElement, asset } from "@vizzy/sdk";
import { wall } from "../shared/wall";
import { routes } from "../shared/routes";
import { CITY_MAP_VIEWS } from "../shared/cities";
import type { View } from "../server/index";
export default defineElement(async (ctx) => {
  const chunks = await Promise.all(
    [0, 1].map(
      async (i) => JSON.parse(await asset("assets/europe-" + i + ".json")) as number[][][][],
    ),
  );
  const region = {
    type: "MultiPolygon",
    coordinates: chunks.flat().map((p) => p.map((r) => r.map(([x, y]) => [x / 100, y / 100]))),
  };
  return wall<View>(ctx, { city: "london", zoom: 9, seed: 1 }, (g, s, w, h) => {
    const { longitude, latitude } = CITY_MAP_VIEWS[s.city];
    const u = Math.min(w / 1100, h / 700);
    const scale = u * 48 * 2 ** ((s.zoom - 9) / 2);
    const dx = w / (ctx.layout?.columns ?? 1),
      dy = h / (ctx.layout?.rows ?? 1),
      x = dx * (ctx.col ?? 0),
      y = dy * (ctx.row ?? 0);
    const projection = geoMercator()
      .scale((scale * 180) / Math.PI)
      .center([longitude, latitude])
      .translate([w / 2, h / 2])
      .clipExtent([
        [x - 4, y - 4],
        [x + dx + 4, y + dy + 4],
      ]);
    const xy = ([a, b]: number[]) => projection([a, b]);
    g.fillStyle = "#111c25";
    g.fillRect(0, 0, w, h);
    g.beginPath();
    geoPath(projection, g)(region);
    g.fillStyle = "#202628";
    g.fill("evenodd");
    g.strokeStyle = "#50606a";
    g.lineWidth = u * 0.6;
    g.stroke();
    const labels = new Map<string, number[]>();
    let seed = s.seed;
    const selected = routes
      .map((r) => ({ r, n: (seed = (seed * 16807) % 2147483647) }))
      .sort((a, b) => a.n - b.n)
      .slice(0, 20);
    const names = new Set(selected.flatMap(({ r }) => [r.fromCity, r.toCity]));
    for (const r of routes) {
      const [x, y] = xy(r.start),
        [a, b] = xy(r.end);
      const active = selected.some((v) => v.r === r);
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo((a + x) / 2, (y + b) / 2 - Math.hypot(x - a, y - b) * 0.25, a, b);
      g.strokeStyle = active ? "#fa435b" : "#798b9c65";
      g.lineWidth = active ? u * (1 + r.weight * 0.2) : u;
      g.stroke();
      labels.set(r.fromCity, r.start);
      labels.set(r.toCity, r.end);
    }
    for (const [name, pos] of labels) {
      const [x, y] = xy(pos);
      g.fillStyle = names.has(name) ? "#fff" : "#8993a3";
      g.beginPath();
      g.arc(x, y, 4 * u, 0, 2 * Math.PI);
      g.fill();
      if (!names.has(name)) continue;
      g.font = "600 " + 10 * u + "px sans-serif";
      g.strokeStyle = "#081625";
      g.lineWidth = 5 * u;
      g.strokeText(name, x + 7 * u, y - 6 * u);
      g.fillStyle = "#edf8ff";
      g.fillText(name, x + 7 * u, y - 6 * u);
    }
    g.fillStyle = "#081625ed";
    g.fillRect(0, 0, w, 90 * u);
    g.fillStyle = "#ff7080";
    g.font = "bold " + 15 * u + "px monospace";
    g.fillText("EUROPE   /   ROUTE EXPLORER", 26 * u, 32 * u);
    g.font = "600 " + 32 * u + "px sans-serif";
    g.fillStyle = "white";
    g.fillText(s.city[0].toUpperCase() + s.city.slice(1), 26 * u, 69 * u);
    g.font = 16 * u + "px monospace";
    g.textAlign = "right";
    g.fillText(
      "20 highlighted   /   " + routes.length + " routes   ·   zoom " + s.zoom,
      w - 25 * u,
      60 * u,
    );
  });
});
