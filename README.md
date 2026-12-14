# Starter on Vizzy

Independent source-only port of dsi-icl/do-starter-playground at f8b4690. Push feat/vizzy-port to a dedicated Vizzy workspace, link its source, then review and publish the Project screen and controller. Run bun test tests locally.

The six original city presets and 100 route segments are included. A wall backend shares city, zoom and deterministic route selection across its tiles. The controller sends changes on release. The canvas uses an offline geographic grid and route labels. It does not load external map tiles, DeckGL, the website router or the original WebSocket server. State is per wall and release. Different walls can explore independently.
