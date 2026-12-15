import { CITY_MAP_VIEWS, type City } from "./cities";

type Camera = { longitude: number; latitude: number; zoom: number };
export type View = {
  city: City;
  zoom: number;
  seed: number;
  move?: { from: Camera; at: number };
  revealAt?: number;
};
export const initial: View = { city: "london", zoom: 9, seed: 1 };
export function cameraAt(view: View, now: number): Camera {
  const { longitude, latitude } = CITY_MAP_VIEWS[view.city];
  const { zoom, move } = view;
  if (!move || now >= move.at + 1200) return { longitude, latitude, zoom };
  const t = Math.max(0, (now - move.at) / 1200);
  const k = t < 0.5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;
  const mix = (a: number, b: number) => a + (b - a) * k;
  return {
    longitude: mix(move.from.longitude, longitude),
    latitude: mix(move.from.latitude, latitude),
    zoom: mix(move.from.zoom, zoom),
  };
}
export function progress(view: View, now: number) {
  return view.revealAt === undefined ? 1 : Math.min(1, Math.max(0, (now - view.revealAt) / 2000));
}
