import { defineElement } from "@vizzy/sdk";
import { wall } from "../shared/wall";
import { routes } from "../shared/routes";
import { CITY_MAP_VIEWS } from "../shared/cities";
import type { View } from "../server/index";
export default defineElement((ctx) =>
  wall<View>(ctx, { city: "london", zoom: 9, seed: 1 }, (g, s, w, h) => {
    const { longitude, latitude } = CITY_MAP_VIEWS[s.city];
    const u = Math.min(w / 1100, h / 700);
    const scale = u * 48 * 2 ** ((s.zoom - 9) / 2);
    const north = (lat: number) => (Math.asinh(Math.tan((lat * Math.PI) / 180)) * 180) / Math.PI;
    const xy = ([a, b]: number[]) =>
      [w / 2 + (a - longitude) * scale, h / 2 + (north(latitude) - north(b)) * scale] as const;
    g.fillStyle = "#090b0f";
    g.fillRect(0, 0, w, h);
    g.strokeStyle = "#1d222a";
    g.lineWidth = u;
    g.beginPath();
    for (let x = -30; x < 60; x += 2) {
      g.moveTo(...xy([x, 20]));
      g.lineTo(...xy([x, 80]));
    }
    for (let y = 20; y < 80; y += 2) {
      g.moveTo(...xy([-30, y]));
      g.lineTo(...xy([60, y]));
    }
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
  }),
);
