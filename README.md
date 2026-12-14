# Starter on Vizzy

Independent source-only port of dsi-icl/do-starter-playground at f8b4690. Push feat/vizzy-port to a dedicated Vizzy workspace, link its source, then review and publish the Project screen and controller. Run bun test tests locally.

The six original city presets and 100 route segments are included. A wall backend shares city, zoom and deterministic route selection across its tiles. The controller sends changes on release. The canvas uses offline country boundaries and route labels. It does not load external map tiles, DeckGL, the website router or the original WebSocket server. State is per wall and release. Different walls can explore independently.

## Browser acceptance

Use a clean reference at f8b4690. Compare /screen?c=1&r=0 and /control with the published port on a 3×2 wall. Run Vizzy's external application contract with VIZZY_PORT_GRID set to 3,2,1,0,0,0,2,0,0,1,1,1,2,1 and these literal environment values.

- VIZZY_PORT_COMMAND is `"berlin"`
- VIZZY_PORT_EXPECT is `{"city":"berlin"}`
- VIZZY_PORT_BUTTON is `Paris`

The browser comparison covered London across all six screens and a Paris change on the upper middle tile. Both applications respond to the controller. Different default zoom and route selection make pixel comparison unreliable. The reference showed streets and coastline. The port now includes offline country outlines. Street-level detail, zoom and selection semantics still differ. The reference raised a texture-limit error in headless Chromium despite rendering the London map.

## Offline map

The assets are selected polygons intersecting the European region from world-atlas 2.0.2 countries-50m, stored in hundredths of a degree. Source data comes from [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/). The projection and path renderer use d3-geo 3.1.1. Build the vendor module in a separate developer checkout with an entry exporting geoMercator and geoPath from d3-geo and run vizzy-vendor bridge.js PATH_TO_PORT geography. See vendor/NOTICE.txt for licenses.
