import type { BackendEvent } from "@vizzy/sdk";
import { CITY_MAP_VIEWS, type City } from "../shared/cities";
export type View = { city: City; zoom: number; seed: number };
export default function backend(prev: { public?: View }, event: BackendEvent) {
  const view: View = { city: "london", zoom: 9, seed: 1, ...prev.public };
  for (const c of event.commands) {
    if (c.entry !== "controller/Project") continue;
    const action = c.input;
    if (action === "shuffle") view.seed = (view.seed * 16807) % 2147483647;
    if (typeof action === "string" && Object.hasOwn(CITY_MAP_VIEWS, action))
      view.city = action as City;
    if (typeof action === "number" && Number.isInteger(action) && action >= 7 && action <= 12)
      view.zoom = action;
  }
  return { public: view };
}
