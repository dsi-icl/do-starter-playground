# Starter on Vizzy

Independent source-only port of dsi-icl/do-starter-playground at f8b4690. Push feat/vizzy-port to a dedicated Vizzy workspace, link its source, then review and publish the Project screen and controller. Run bun test tests locally.

The six original city presets and 100 route segments are included. A wall backend shares city, zoom and deterministic route selection across its tiles. The controller sends changes on release. The canvas uses offline country boundaries and curved routes. It does not load external map tiles, the website router or the original WebSocket server. State is per wall and release. Different walls can explore independently.

## Local preview

In a sibling Vite host with @vizzy/sdk 0.5.0 installed, add this plugin to the existing Vite configuration. Adjust the checkout path relative to the Vite root.

```ts
import { vizzy } from '@vizzy/sdk/vite';

// Add to plugins
vizzy({ root: '../do-starter-vizzy' })
```

Open the Vite base URL. Use `vizzy()` when Vite already starts at the workspace root. Set `shell: false` to keep an existing homepage and use `/__vizzy/`. Backend simulation is discovered from `server/index.ts`. Select **Controllers → Two** to exercise two clients sharing one simulated wall. Open the wall and controller links in separate windows to test the same wall. Both URLs must use the same `w` value. These are local previews. Studio loads the published entries from its project API and handles authentication outside the SDK frame.

For a standalone preview with Bun installed and the Vizzy checkout alongside this repository in `../vizzy-integration`, run from this repository root. Adjust the checkout path if needed.

```sh
bun ../vizzy-integration/packages/sdk/playground.ts project/screen.tsx --simulate
```

Open the printed URL for the CLI or use the Vite preview above. Choose 3 × 2 and select Paris on the controller. All six panels should move together.

The SDK playground supplies the wall layout and one or two controller frames. This repository supplies [the screen](project/screen.tsx), [controller UI](project/controller.tsx) and [simulated backend entry](server/index.ts). See `packages/sdk/README.md` in the Vizzy checkout under **Workspace layout** for the full filesystem conventions and **Local preview** for the packaged CLI.

## Browser acceptance

Use a clean reference at f8b4690. Compare /screen?c=1&r=0 and /control with the published port on a 3×2 wall. Run Vizzy's external application contract with VIZZY_PORT_GRID set to 3,2,1,0,0,0,2,0,0,1,1,1,2,1 and these literal environment values.

- VIZZY_PORT_COMMAND is `"berlin"`
- VIZZY_PORT_EXPECT is `{"city":"berlin"}`
- VIZZY_PORT_BUTTON is `Paris`

The browser comparison covered London across all six screens and a Paris change on the upper middle tile. Both applications respond to the controller. All routes start visible. Shuffle chooses 24 routes. The reference showed streets and coastline. The port now includes offline country outlines. Street-level detail remains unavailable. Camera changes interpolate over 1.2 seconds and shuffled lines reveal over two seconds. Both sample the SDK clock from a backend timestamp, including after a late join or a mid-move change of destination. The reference raised a texture-limit error in headless Chromium despite rendering the London map.

## Offline map

The assets are selected polygons intersecting the European region from world-atlas 2.0.2 countries-50m, stored in hundredths of a degree. Source data comes from [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/). The renderer uses Deck.gl 9.4.0 with the original WebMercatorViewport, LineLayer and ScatterplotLayer geometry. GeoJsonLayer draws country shapes while MapLibre workers and the external tile style remain unavailable in the sandbox. The earlier D3 experiment is preserved on test/starter-d3. Build the vendor module in a separate developer checkout with @deck.gl/core and @deck.gl/layers, exporting Deck, WebMercatorViewport, LineLayer, ScatterplotLayer and GeoJsonLayer from a bridge. Run vizzy-vendor bridge.js PATH_TO_PORT deck. See vendor/NOTICE.txt for licenses.
