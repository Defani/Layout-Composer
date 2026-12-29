# 1.17 patch sources

Layout Composer 1.17 is built by patching the 1.16.2 desktop bundle.

- `src117/`: the new parts (map projections, side panels, rulers, drawing, color window, pictures, item boxes, color bars, export).
- `tools/patch_g.py`: small replacements in the bundle. `tools/icons.py` makes the world and globe icons in `icons.json`.
- `base-style.css`: the 1.16.2 style sheet. The 1.17 rules are in `build.py`.
- `build.py`: put `base-1.16.2.js` (the 1.16.2 `index.js`, not in this repository) next to it, copy the repository's `plugin/` folder here and run `python build.py`. It writes `plugin/index.js`, `plugin/style.css` and `plugin/plugin.json`.

The registry build (no Ask AI) is made from the desktop build with `node ../v1.15/reg.js <desktop index.js> <registry index.js>`.
