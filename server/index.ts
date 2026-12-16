import type { BackendEvent } from "@dsi-icl/vizzy-sdk";
import { CITY_MAP_VIEWS, type City } from "../shared/cities";
import { initial, cameraAt, type View } from "../shared/timeline";
export type { View } from "../shared/timeline";
export default function backend(prev: { public?: View }, event: BackendEvent) {
  const before = prev.public ?? initial;
  const view = { ...before };
  for (const c of event.commands) {
    if (c.entry !== "controller/Project") continue;
    const action = c.input;
    if (action === "shuffle") view.seed = (view.seed * 16807) % 2147483647;
    if (typeof action === "string" && Object.hasOwn(CITY_MAP_VIEWS, action))
      view.city = action as City;
    if (typeof action === "number" && Number.isInteger(action) && action >= 7 && action <= 12)
      view.zoom = action;
  }
  if (view.city !== before.city || view.zoom !== before.zoom)
    view.move = { from: cameraAt(before, event.now), at: event.now };
  if (view.seed !== before.seed) view.revealAt = event.now;
  return { public: view };
}
