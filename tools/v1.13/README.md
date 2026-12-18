# 1.13 patch sources

Layout Composer 1.13 was built by patching the 1.11.0 desktop bundle rather than through `tools/build.py`. These files make that step reproducible:

- `lfx.js` ... `lfx10.js`: the new panels and features (rail docks, layer styling, labels, templates, effects, settings, export window, themes).
- `patch.js`: applies the replacements to the 1.11.0 bundle and appends the helper files. Run `node patch.js <1.11.0 index.js> <output index.js>`.
- `reg.js`: makes the GeoLibre registry build from the desktop build (no Ask AI, no Map Tools on the map). Run `node reg.js <desktop index.js> <registry index.js>`.

