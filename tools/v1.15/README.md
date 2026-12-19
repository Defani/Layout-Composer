# 1.15 patch sources

Layout Composer 1.15 is built, like 1.13, by patching the 1.11.0 desktop bundle rather than through `tools/build.py`. These files make that step reproducible:

- `lfx.js` ... `lfx13.js`: the panels and features added since 1.11 (1.13 workspace, 1.14 legend, basemaps, page sizes and effects work, and 1.15 view switch, status-bar scale, page scaling and the steady Contents panel).
- `patch.js`: applies the replacements to the 1.11.0 bundle and appends the helper files. Run `node patch.js <1.11.0 index.js> <output index.js>`. The output is `plugin/index.js`.
- `reg.js`: makes the GeoLibre registry build from the desktop build (no Ask AI). Run `node reg.js <desktop index.js> <registry index.js>`.
