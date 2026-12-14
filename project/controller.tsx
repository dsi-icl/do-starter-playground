import { defineElement, h, dispatch, publicState } from "@vizzy/sdk";
import { CITY_MAP_VIEWS } from "../shared/cities";
import type { View } from "../server/index";
export default defineElement(() => {
  const label = document.createElement("p");
  const zoom = document.createElement("input");
  zoom.type = "range";
  zoom.min = "7";
  zoom.max = "12";
  zoom.value = "9";
  function send(value: unknown) {
    label.textContent = "Sending…";
    void dispatch(value, crypto.randomUUID())
      .then(() => (label.textContent = "Queued"))
      .catch(() => (label.textContent = "Waiting for wall"));
  }
  zoom.onchange = () => send(Number(zoom.value));
  async function update() {
    try {
      const s = await publicState<View>();
      if (s) {
        label.textContent = s.city + " · zoom " + s.zoom;
        if (!zoom.matches(":active")) zoom.value = String(s.zoom);
      }
    } catch {}
    setTimeout(update, 2000);
  }
  void update();
  return (
    <main style="font:18px system-ui;color:white;background:#081625;min-height:100vh;padding:24px">
      <h2>Route explorer</h2>
      {Object.keys(CITY_MAP_VIEWS).map((city) => (
        <button
          style="background:#154664;color:white;border:none;margin:4px;padding:14px;text-transform:capitalize;font:inherit;border-radius:8px"
          onClick={() => send(city)}
        >
          {city}
        </button>
      ))}
      <p>Zoom {zoom}</p>
      <button
        style="background:#ffb765;padding:14px;border-radius:8px;font:inherit"
        onClick={() => send("shuffle")}
      >
        Shuffle selection
      </button>
      {label}
    </main>
  );
});
