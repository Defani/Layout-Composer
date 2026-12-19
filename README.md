# Layout Composer

**Cartographic layout designer for [GeoLibre](https://plugins.geolibre.app)**. Design publication-ready maps in a Word-style workspace: map frames, coordinate grids, legends, matplotlib-style color bars, attribute tables and Plotly charts from your layers, Mermaid diagrams, LaTeX formulas, symbols and icon catalogs, GeoPDF export and QGIS template exchange: without leaving GeoLibre.

![Version](https://img.shields.io/badge/version-1.15.1-0d99ff)
![License: MIT](https://img.shields.io/badge/license-MIT-green)
![GeoLibre plugin](https://img.shields.io/badge/GeoLibre-plugin-4e8a2e)
![Category: Cartography](https://img.shields.io/badge/category-Cartography-6a3d9a)
![ES module](https://img.shields.io/badge/JavaScript-ES%20module-f7df1e?logo=javascript&logoColor=black)
![MapLibre GL JS](https://img.shields.io/badge/MapLibre%20GL%20JS-host%20engine-396CB2?logo=maplibre&logoColor=white)
![MathJax](https://img.shields.io/badge/MathJax-3.2.2-1B3E6F)
![jsPDF](https://img.shields.io/badge/jsPDF-2.5.1-c0392b)
![svg2pdf.js](https://img.shields.io/badge/svg2pdf.js-2.2.4-8e44ad)
![Plotly.js](https://img.shields.io/badge/Plotly.js-2.35.2-3F4F75?logo=plotly&logoColor=white)
![Mermaid](https://img.shields.io/badge/Mermaid-11.4.1-FF3670?logo=mermaid&logoColor=white)
![Maki](https://img.shields.io/badge/icons-Maki%20CC0-1f78b4)
![Temaki](https://img.shields.io/badge/icons-Temaki%20CC0-1f78b4)
![Material Symbols](https://img.shields.io/badge/icons-Material%20Symbols%20Apache--2.0-4285F4?logo=google&logoColor=white)
![Google Fonts](https://img.shields.io/badge/fonts-Google%20Fonts%20(2000%2B)-4285F4?logo=googlefonts&logoColor=white)
![QGIS templates](https://img.shields.io/badge/QGIS-.qpt%20import%20%2F%20export-589632?logo=qgis&logoColor=white)

Author: **Defani Arman Alfitriansyah** · Repository: <https://github.com/Defani/Layout-Composer>

![Layout Composer editor](docs/img/v115-overview.jpg)

*The editor with the national park zonation sample on a portrait A4 thematic sheet, coloured with the built-in SK 399 zonation style. The slope map of Kabupaten Kuningan made with the plugin is in [`examples/`](examples/).*

---

## What's new in 1.15

1.15 adds Data View and Layout View, puts the map scale in the status bar, makes items follow the page size, rebuilds the legend and tells you when a new version is out. It also includes the 1.14 work, which was never published on its own. The full list is in [CHANGELOG.md](CHANGELOG.md).

### 1.15.1
- **Class list under Categories:** every class with its own fill and outline colour, as in QGIS. Click a swatch to change it.
- **No fill** and **no outline** for every class or for one class, and one outline width for all.
- **Zoom to layer** in the layer ⋯ menu.

![Layout Composer 1.15: portrait A4 thematic sheet with the SK 399 zonation colours](docs/img/v115-overview.jpg)

### Workspace
- **Data View | Layout View:** a switch above Contents, and on the GeoLibre map while the composer is closed. Data View is the GeoLibre map; Layout View is the composer. The switch follows the light or dark look of GeoLibre and of the composer.
- **Map scale in the status bar,** as in ArcGIS Pro. It shows the scale of the selected map frame; type a scale, pick a round one, or lock it.
- **Steady Contents panel:** it no longer flickers while you move items.
- The right dock button *Props* is now *Page*. The Map Tools dock on the GeoLibre map was removed.

### Update notice
- When a newer release is published on GitHub, a notice opens in the middle of the layout with the version and what is new. **Update plugin** opens *Settings › Manage plugins › Upgradeable* in GeoLibre, where the official Update button installs it. *Later* hides it until the next start; *Skip this version* hides it for that version.
- *Settings › General › Updates* has a **Check for updates** button and shows the installed version.

### Page
- Change the paper size or orientation and the items follow the page: map frames, shapes, tables and charts stretch, while legends, text, north arrows and scale bars keep their proportions. Turn it off with *Scale items with the page*.
- More paper sizes, print formats and social media formats.

### Legend and symbology
- Patch shapes as in QGIS, spacing controls, and a vertical or horizontal arrangement.
- *Only show classes visible in the map frame* lists just what is inside the frame.
- Continuous rasters are listed as classes with their actual values.
- The legend follows colour changes made in the composer and in GeoLibre.
- **Zonasi Taman Nasional 1:50.000** in the symbology library, with the SK 399 zone colours (Inti, Rimba, Perlindungan Bahari, Pemanfaatan, Tradisional, Rehabilitasi, Religi Budaya dan Sejarah, Khusus). Class values match without regard to case or punctuation, so "Religi Budaya dan Sejarah" matches "Religi, Budaya dan Sejarah".

### Maps and text
- Grid labels on circular inset maps.
- Basemaps from the GeoLibre catalogue, in a GeoLibre-style picker.
- `{created}` inserts the date the layout was created.

| Data View | Layout View, dark |
|---|---|
| ![Data View: the GeoLibre map with the view switch](docs/img/v115-data-view.jpg) | ![Dark theme](docs/img/v115-dark.jpg) |

| Symbology library | Legend panel |
|---|---|
| ![SK 399 zonation style applied to a layer](docs/img/v115-layer-symbology.jpg) | ![Legend panel](docs/img/v115-legend.jpg) |

| Page and paper size | Basemap picker |
|---|---|
| ![Page panel with Scale items with the page](docs/img/v115-page.jpg) | ![Basemaps from the GeoLibre catalogue](docs/img/v115-basemaps.jpg) |

| Settings with Check for updates | Export |
|---|---|
| ![Settings: General](docs/img/v115-settings.jpg) | ![Export with live preview](docs/img/v115-export.jpg) |

> The GeoLibre registry build leaves out Ask AI. The desktop build in `plugin/` has everything.

---

## What's new in 1.13

1.13 reorganises the workspace and adds a template library, QGIS-style layer styling, labels, effects, themes and a full-window export. It also includes the 1.12 work, which was never published on its own. The full list is in [CHANGELOG.md](CHANGELOG.md).

![Layout Composer workspace](docs/img/v115-ribbon-frame.jpg)

### A tidier workspace
- **Four ribbon tabs:** Add, Draw, Style and View. A contextual tab (Frame, Table, Picture) appears when you select that kind of item. Each command lives in one place only.
- **Draw tab** with Figma-like tools: rectangle (R), ellipse (O), line (L), pen (P), arrow (Shift+L) and pencil (Shift+P).
- **View tab:** show or hide rulers, canvas grid, guides, margins and the layout grid; snapping; zoom; and the side panels (Contents, right dock, Focus mode).
- **Right dock** in three groups: *Item* (Props, Legend), *Page* (Templates) and *Style* (Layer, Effects, Icons). Each side panel has a ‹ › handle in the middle of its edge to open and close it.
- **Contents panel** grouped into *Map frames*, *Cartographic elements* (legend, north arrow, scale bar, colour bar) and *Map elements* (text, pictures, shapes). Every layer shows its symbol patch.
- **Zoom** moved to the status bar. All icons are outline icons.

| Draw tab | View tab |
|---|---|
| ![Draw tab](docs/img/v115-ribbon-draw.jpg) | ![View tab](docs/img/v115-ribbon-view.jpg) |

### Templates: 122 built in, plus your own
- **Thematic standard (10):** thematic map sheets for A4, A3, A2, A1 and A0, landscape and portrait. Each has a DMS grid with a zebra frame, a double neatline, a title block with a logo, a north arrow, a graphic and numeric scale, the projection, a legend, a location diagram and a data-source block. Text and line sizes scale with the paper.
- **City posters (24):** black and white street-map posters in four layouts (framed, circle with coordinates and a rule, title band, title on top), in light and dark, at A4, A3 and 50×70 cm. The coordinates come from the map's centre.
- **Map styles (80):** 20 styles (Classic, Swiss, Vintage, Blueprint, Night lights, Soft fade, Ink & paper, Nature, Ocean, Desert, Pastel, Editorial, Bold infographic, Dark modern, Topographic, Glass, Neon, Atlas sheet, Monochrome, Warm report), each in four layouts (Poster, Side panel, Title band, Square).
- **Your own templates:** save the current layout with a name, a group and a folder.
- All template text is placeholder (lorem ipsum), and logos are picture placeholders: select one and use **Change** to put your own image in.
- Templates are grouped by category, with a search box and grey wireframe thumbnails. Applying a template is one undo step.

| Templates | City poster | Thematic sheet |
|---|---|---|
| ![Templates panel](docs/img/v115-templates.jpg) | ![City poster](docs/img/v115-city-poster.jpg) | ![Thematic sheet](docs/img/v115-overview.jpg) |

### Layer styling, as in QGIS
Click a layer in Contents, or right-click it, or use its ⋯ menu, and the **Layer styling** dock opens with four tabs:
- **Symbology:** categorised, graduated or single symbol, 122 palettes, a colour wheel, and *Load style…* for the standard symbology library.
- **Custom:** build your own gradient or palette and keep it in *My palettes*.
- **Labels:** field, upper case, size, colour, halo, placement (around a point or along a line), offset, minimum zoom and overlap.
- **Effects:** glow, inner glow, inner gradient, shadows and more, per layer.

Colours and labels are written into the layer's style in GeoLibre, so the main map changes too. Layer names can be renamed for the layout (double-click, or ⋯ → Rename); the legend follows. Items in Contents can be renamed the same way, and template items get readable names (Title, Panel box, Rule line).

| Symbology | Labels | Layer effects | Layer menu |
|---|---|---|---|
| ![Symbology](docs/img/v115-layer-symbology.jpg) | ![Labels](docs/img/v115-layer-labels.jpg) | ![Layer effects](docs/img/v115-layer-effects.jpg) | ![Custom palettes and gradients](docs/img/v115-layer-custom.jpg) |

### Effects, legend and icons
- **Effects** catalogue for any item: soft fade, circle or vignette edges, drop shadow, glass, light, and tone (grayscale, sepia, brightness, contrast, tint). Map frames can be circle insets without a background.
- **Legend** panel: arrangement, columns, spacing, patch shape (square, triangle, circle or a custom symbol), fonts, background and border.
- **Icons** panel: add SVG or picture files or a whole folder, recolour SVG icons, and swap the selected icon.
- Pictures: TIFF is decoded, and EPS shows its embedded preview.

| Effects | Page |
|---|---|
| ![Effects](docs/img/v115-effects.jpg) | ![Page settings](docs/img/v115-page.jpg) |

### Settings, themes and export
- **Settings** (gear, top left) opens a full window: General, Canvas & grid, Guides & margins (colour, thickness, dashed; margins default to 0.2 mm), Selection, Export, Libraries, Appearance and Shortcuts.
- **Themes:** Auto (follows GeoLibre), Light, Gray, Soft dark and Dark, plus icon size and export button style.
- **Export** is the blue button at the top right. It opens a full window with the settings on the left (format, DPI, background, file name, destination folder) and a live preview on the right.
- Closing and reopening Layout Composer brings back the layout you were working on.

| Settings | Export |
|---|---|
| ![Settings](docs/img/v115-settings.jpg) | ![Export](docs/img/v115-export.jpg) |

| Dark | Soft dark | Gray |
|---|---|---|
| ![Dark theme](docs/img/v115-dark.jpg) | ![Soft dark theme](docs/img/v115-softdark.jpg) | ![Gray theme](docs/img/v115-gray.jpg) |

> The GeoLibre registry build leaves out Ask AI and the Map Tools on GeoLibre's map, as in 1.11. The desktop build in `plugin/` has everything.

---

## Contents

- [What's new in 1.15](#whats-new-in-115)
- [What's new in 1.13](#whats-new-in-113)
- [Features](#features)
- [Screenshots](#screenshots)
- [Install](#install)
- [Quick start](#quick-start)
- [Architecture](#architecture)
- [Export pipeline](#export-pipeline)
- [Layout data model](#layout-data-model)
- [Example map](#example-map)
- [Keyboard shortcuts](#keyboard-shortcuts)
- [Development](#development)
- [Licenses and third-party notices](#licenses-and-third-party-notices)
- [Changelog](CHANGELOG.md)

---

## Features

| Area | What you get |
|---|---|
| **Workspace (new in 1.11)** | A **ribbon like Microsoft Word**: the *Insert* tab holds every element as large buttons; the *Format* tab shows the selection's settings in two-row groups with captions: no side panel needed, no scrollbar. Contextual tabs *Table Design / Table Layout* for tables and *Map Frame / Grid* for map frames. Layers open as a drop-down over the canvas (drag to reorder); the full property panel and Ask AI stay closed until opened, so the page gets the whole width. Page orientation, border, grid, guides, snap and the selection-frame look (color, solid / dashed / dotted, width) sit in the status bar. Canva / Figma-style drawing with a live size badge, proportional corner resize (text scales its lettering), and a Hand tool that moves the content of map frames. On the desktop app, *Save* and *Export* open a **Save as** dialog to pick the folder. |
| **Text like Word** | Font, size, grow / shrink, change case, clear formatting, bold, italic, six underline styles, strikethrough, sub / superscript, effects, highlight and font colors; **bullets and numbering** (1. · 1) · (1) · a. · a) · A. · i. · I. · 1.1) with a hanging indent, indent, sort, alignment incl. justify, line / paragraph spacing, shading, borders and a quick **Styles** gallery. Text boxes hug their text. A **Symbol dialog** with 28 Unicode subsets (incl. a *Map & GIS* set), symbol fonts, character codes, recent symbols and special characters. |
| **Charts (Plotly)** | Bundled **Plotly.js**: donut, pie, column, bar, line, area, dots, lollipop, bubble, funnel, funnel area, treemap, sunburst, icicle, rose, radar, waterfall, histogram, box, violin and heat strip; Plotly, White, Minimal, Seaborn, ggplot2 and Dark styles; data from a layer (count, area, length, sum or average per class, in the layer's class colors) or typed rows; exported as vector SVG. |
| **Diagrams & HTML** | **Mermaid** diagrams (flowchart, sequence, Gantt, pie, mind map, timeline, class, state…) with templates and themes, drawn as plain SVG. **HTML blocks** with your own HTML + CSS (sanitised, CSS scoped to the box), redrawn as SVG for export. |
| **Tables like Word** | Header / total row, first / last column, banded rows / columns, 8 table styles, border style, width, pen color and which borders, shading; a cell editor that inserts or deletes rows and columns at the chosen cell; AutoFit, distribute columns, 3 × 3 alignment, cell margins. |
| **Map Series (atlas)** | One layout, one page per feature of an index layer: the map frame zooms to each feature (or keeps its scale), text uses `{series_name}`, `{series_page}`, `{series_count}`, `{series:FIELD}`; page navigation in the ribbon and status bar; export the whole series as one multi-page PDF or one image per page. |
| **Category Colors** | Colour a GeoLibre layer by class from its own data: Distinct 200 (non-gradient), official SK 399 class colours, Plotly, Tableau, ColorBrewer; opacity 100 % by default, outline, per-class edits; saved with the project and followed by the legends. |
| **Map Tools** | A **Map Tools** submenu of the Layout Composer menu (and a ribbon over the map) with the workflows of *ArcGIS Pro Map Fundamentals*: coordinates in DD · DMS · DDM · UTM · **MGRS** (typed or pasted in any format, conversion window, right-click copy with a custom template, cursor readout); go to coordinate, zoom to scale or layer; points, lines and polygons from coordinate lists, CSV / spreadsheet rows, WKT or GeoJSON: into a new or an **existing** layer; move or delete selected features; **map chips** as PNG + world file; image footprints and images covering a point. |
| **Pictures** | From a file or **from a link**; **Remove background** with remove.bg (your own API key); fit, fill, stretch, opacity, border, filters and masks. |
| **Page** | Size catalog grouped by type: ISO A0–A6, ISO B0–B5, Letter/Legal/Tabloid/ANSI/Arch, F4, Indonesian minimum sizes per map scale, posters, photo prints, presentation (16:9, 4:3, 16:10, 4K) and social media (Instagram post/portrait/story, TikTok/Reels, Facebook, X, LinkedIn, YouTube, Pinterest, WhatsApp). Units mm · cm · in · pt · px (px at a chosen pixels-per-inch), orientation, single/double neatline, margins, canvas grid, ruler guides, smart snapping. |
| **Map frames** | Live MapLibre map per frame, WYSIWYG at print scale, pan/zoom content (double-click), set or lock scale 1:n, rotation, zoom to layer, per-frame basemap (same as GeoLibre, streets, light, bright, satellite, topographic, none), **GeoLibre capture** mode that includes raster/COG layers.; **frame shapes**: rectangle, rounded, circle/ellipse, triangle, diamond, pentagon, hexagon, octagon, star, heart, shield, arch, or **any image as a mask** (PNG/SVG silhouette).; **layers per frame**: each frame shows its own set of GeoLibre layers (e.g. an inset with only the boundary), and linked legends follow. |
| **Coordinate grids** | DMS · DM · DD · UTM (m or km, auto zone), lines/crosses/dots, zebra or inside/outside ticks, labels inside/outside, BT/LS or E/W–N/S. |
| **Inset / key maps** | Extent box, location point or crosshair of another frame. |
| **Legend** | Built from GeoLibre symbology (`match`, `step`, `interpolate`), single-band rasters/COG as colormap ramps, **XYZ / WMS tile layers with a thumbnail of the actual tile**, editable labels/colors/order, manual entries, multi-column, LaTeX labels. |
| **Attribute tables** | Built from a layer's features: **summary by class** (area in ha or km², length in km, count, sum or average of a field, with count and percent columns and a total row) or a **feature list** with chosen columns; filter (`=`, `≠`, `>`, `<`, contains), sort, top N with "Other", decimals and number format (`1,234.56` or `1.234,56`). Area and length are measured on the ellipsoid. Values update when the data changes. |
| **Charts** | Pie, donut (total in the centre), column and bar charts with the same data options; colors from the layer's GeoLibre symbology, a palette or one color; labels as percent, value or class; legend beside the chart; axis ticks that never overlap. |
| **Color bar** | matplotlib-style: 39 colormaps + custom colors, reverse, continuous or classed, horizontal/vertical, **pointed or square extensions** (min/max/both), even/rounded/custom ticks with tick count, decimals, prefix/suffix, LaTeX title, reads min/max/colormap from GeoLibre raster (`rasterState.rescale`) or graduated layers.; **values from a raster**: min/max and colormap (incl. `_r` reversed) read from the layer's stretch or statistics, with round tick values. |
| **Scale bars** | 11 styles incl. **dual units**: by default the SK 399 / topographic layout: round paper centimetres on top, kilometres below at the same ticks, every 0 aligned on the left, equal segments (first segment split on request): numeric 1:n. |
| **North arrows** | 26 styles plus **your own PNG / SVG** (kept in a reusable library), follow map rotation, letter U/N with adjustable size. |
| **Canva-style editing** | One click adds any item at the centre of the view (no box to draw); double-click or Enter edits text right on the page; text presets (heading, subheading, body, caption, map label, callout); text effects (shadow, lift, hollow, outline, highlight, neon, echo) and underline/strike/overline; flip horizontal/vertical for every item; image filters (brightness, contrast, saturation, grayscale, sepia, hue, blur + presets Mono, Vivid, Warm, Faded, Dramatic) and masks (circle, hexagon, star, heart, blob). |
| **Text & LaTeX** | Text boxes with variables (`{title}`, `{date}`, `{scale}`…), `$…$` math anywhere (text, legend, color bar title, markers), formula item with 104-symbol catalog, structure templates and recent formulas (MathJax 3, vector output). Quick text bar: font (incl. installed fonts), size, bold, italic, color, alignment, superscript/subscript.; **fonts**: a searchable font picker with every **Google Font** (about 2,000 families, filter by sans, serif, display, script, mono, previewed in their own face) plus the fonts installed on your computer. Google Fonts are embedded in PNG, JPG, PDF and SVG exports.; **typography**: weight 100 to 900 (the weights each Google font really has), size, color and opacity, italic, small caps, underline, strikethrough, case, line height, letter spacing, paragraph gap, padding, left / centre / right / **justified** alignment, vertical alignment, and **auto size** (fixed box, auto height, or auto width). |
| **Drawing** | Polyline, polygon, Bézier pen (click = corner, drag = curve), freehand (simplified + smoothed), arrow line; 33 shapes; fills: solid, gradient, hatch patterns (/ \ × − \| + ·); 6 dash styles. |
| **Symbols** | Point markers with labels (12 symbols); **icon catalog** with Maki (215) and Temaki (557) icons grouped by type (water, terrain, vegetation, transport, public services, health, education, religion, tourism, sports, utilities, hazards…) and **Google Material Symbols (3,912 icons in 17 categories: maps, travel, transit, home, business…)** in outlined, rounded or sharp style, regular or filled. The catalog searches as you type and loads icons in batches, and placed icons are stored in the layout so they work offline. |
| **Effects** | Drop shadow and frosted glass (blurs the map behind; reproduced in exports) on any item. |
| **Editing** | Minimal desktop-style workspace: every tool sits in the top bar (main menu and layout picker on the left; tools, map elements and insert menus in the centre; zoom, save and export on the right), outline icons that follow the light or dark theme, a full-height Layers panel, and an align, distribute and order bar at the top of the properties panel. Item properties grouped into Content, Style, Grid and Arrange tabs (or All); top-bar insert menus (Text, Draw, Shape, Image, Symbols, Scale bar), floating contextual toolbar for text and shapes, map navigation in the map panel (zoom in/out, fit layers, zoom to layer, previous/next extent), Move-content tool, collapsible left/right docks, item search, Figma-style selection (handles, rotation knob, size badge), hover outlines, multi-select, groups, align/distribute, lock/hide, rename, context menu, undo/redo, copy/paste, layers list. Round color wheel with brightness, hex, eyedropper, palette and recent colors. Light theme and soft neutral dark theme that follow GeoLibre.; **precise position and size** in mm, cm, in, pt or px, with a QGIS-style 9-point reference point, lock aspect ratio and ±90° rotation buttons. |
| **Grid design** | Canvas grid with spacing, major lines every N, lines or dots, color and opacity; **layout grid** like Figma (columns and rows with gutters and margin, shown on screen only, items snap to the edges); ruler guides plus guides at an exact position, guide color; adjustable snap distance and arrow-key nudge steps. |
| **Layouts & templates** | Several layouts per project, autosave, save/open `.layout.json`, **save your own templates** and start new layouts from them (maps re-framed on the current GeoLibre view). |
| **QGIS templates** | **Export as `.qpt`**: labels, map frames (extent, rotation, CRS EPSG:3857, DMS/DD/UTM grid with zebra frame), pictures, shapes, scale bars and legends become native QGIS items linked to their map; items QGIS has no equivalent for (color bars, charts, tables, north arrows, LaTeX, icons, drawings) are embedded as SVG pictures, so the page looks the same. **Import `.qpt`** from QGIS 3: page size, labels, maps (extents in EPSG:3857, EPSG:4326, WGS 84 / UTM and DGN95 / UTM), pictures, shapes, scale bars, legends, polylines and polygons. Checked by loading and rendering exported files in QGIS 3.44. |
| **Export** | PNG/JPG (75–600 dpi, page/white/transparent background), raster PDF, **vector PDF**, **GeoPDF** (every map frame georeferenced, WGS 84), SVG.; export settings open in their own window and a progress bar fills from left to right while maps render. |

## Screenshots

All screenshots are taken in GeoLibre Desktop with Layout Composer 1.15.

| | |
|---|---|
| ![Data View in GeoLibre dark mode](docs/img/v115-data-view-dark.jpg) | ![Text ribbon and properties](docs/img/v115-text-toolbar.jpg) |
| **Data View in GeoLibre dark mode** | **Text ribbon and properties** |
| ![Map frame grid: DMS graticule, zebra frame, labels](docs/img/v115-grid.jpg) | ![Basemaps from the GeoLibre catalogue](docs/img/v115-basemaps.jpg) |
| **Map frame grid: DMS graticule, zebra frame, labels** | **Basemaps from the GeoLibre catalogue** |
| ![Legend panel: entries, patches, layout](docs/img/v115-legend.jpg) | ![Custom palettes and gradients](docs/img/v115-layer-custom.jpg) |
| **Legend panel: entries, patches, layout** | **Custom palettes and gradients** |
| ![Context menu](docs/img/v115-context-menu.jpg) | ![Color wheel](docs/img/v115-color-wheel.jpg) |
| **Context menu** | **Color wheel** |
| ![26 north arrows](docs/img/v115-north-arrows.jpg) | ![Shape library](docs/img/v115-shapes.jpg) |
| **26 north arrows** | **Shape library** |
| ![Draw tools](docs/img/v115-ribbon-draw.jpg) | ![Scale bar styles](docs/img/v115-scale-bars.jpg) |
| **Draw tools** | **Scale bar styles** |
| ![Point markers](docs/img/v115-symbols.jpg) | ![Maki / Temaki icon catalog](docs/img/v115-icon-catalog.jpg) |
| **Point markers** | **Maki / Temaki icon catalog** |
| ![Page size catalog](docs/img/v115-page.jpg) | ![Export: PNG, JPG, PDF, vector PDF, GeoPDF, SVG](docs/img/v115-export.jpg) |
| **Page size catalog** | **Export: PNG, JPG, PDF, vector PDF, GeoPDF, SVG** |
| ![Layouts and user templates](docs/img/v115-templates.jpg) | ![Item effects](docs/img/v115-effects.jpg) |
| **Layouts and user templates** | **Item effects** |

## Install

1. Download `layout-composer-1.11.0.zip` from [Releases](https://github.com/Defani/Layout-Composer/releases) (or build it with `python tools/build.py --release`).
2. GeoLibre Desktop: copy the zip into `%APPDATA%\org.geolibre.desktop\plugins` (Windows) and restart GeoLibre: or install it from **Manage Plugins** in Settings once it is in the registry.
3. Enable **Layout Composer** in the **Plugins** menu. A **Layout Composer** menu with the plugin's icon appears in GeoLibre's menu bar: *Open Layout Composer* to design a print map, *Back to the Map* to return, plus Map Tools, the Map Tools ribbon and the tour.

## Quick start

1. Set the page in the status bar (Portrait / Landscape) or in the *Page* tab of the property panel (size catalog).
2. On the **Insert** tab click **Map**, then drag a box on the page (or click once for the default size). The **Map Frame** and **Grid** tabs appear: set the scale, basemap, frame and the coordinate grid there. Use the **Hand** to move what is inside the frame.
3. Add **Legend, Color bar, North, Scale bar, Text, LaTeX, Table, Symbol, HTML, Mermaid, Data (tables and charts), Draw, Shape, Image, Symbols** from the **Insert** tab. The **Format** tab shows the settings of whatever is selected; **All properties** (Arrange group) opens the full side panel.
4. Click the **Export** icon at the top right. A window opens with the format (PNG, JPG, PDF, Vector PDF, GeoPDF, SVG), resolution, background and file name; a bar shows the progress from left to right. To continue in QGIS, use **Export as QGIS template (.qpt)** in the main menu.

## Architecture

```mermaid
flowchart LR
  subgraph Host["GeoLibre (host app)"]
    GL[MapLibre map + layers]
    API["Plugin API<br/>getMap · listLayers · getProjectSnapshot<br/>getLayerFeatures · registerToolbarMenu"]
  end
  subgraph Plugin["Layout Composer (one ES module)"]
    Core[Core state<br/>layouts · undo · autosave]
    UI[Editor UI<br/>tool rail · canvas · rulers · panels]
    Items[Item renderers, drawn as SVG in mm<br/>map · legend · color bar · scale · north · text · LaTeX · shapes · paths · markers · icons · tables]
    Maps[Live map frames<br/>copied MapLibre style]
    Cat[Catalogs<br/>Maki · Temaki · Material Symbols · Google Fonts · paper sizes · colormaps]
    Data[Data items<br/>attribute tables · charts<br/>area and length on the ellipsoid]
    Exp[Export<br/>PNG · JPG · PDF · Vector PDF · GeoPDF · SVG]
    QPT[QGIS templates<br/>.qpt import and export]
  end
  GL --> API --> Core
  Core <--> UI
  UI --> Items
  Items --> Maps
  Cat --> UI
  Items --> Exp
  API --> Data --> Items
  Core <--> QPT
  MJ[(MathJax 3)] -.lazy.-> Items
  PDF[(jsPDF + svg2pdf.js)] -.lazy.-> Exp
  ICN[(Maki / Temaki / Material Symbols SVG via jsDelivr)] -.on use.-> Items
  GF[(Google Fonts CSS2 + Fontsource list)] -.on use.-> UI
```

Every item is drawn as an SVG fragment in page millimetres. The same SVG is used on screen and in every export, so the preview matches the output. Map frames additionally host a live MapLibre instance laid out at the frame's 96-dpi size and CSS-scaled to the canvas zoom, so labels and line widths keep their printed proportions.

## Export pipeline

```mermaid
sequenceDiagram
  participant U as User
  participant E as Export menu
  participant M as Map frames
  participant S as Page SVG
  participant O as Output
  U->>E: format, dpi, background, file name
  E->>M: render each live frame off-screen (pixelRatio = dpi/96)
  M-->>E: PNG data URLs
  E->>S: compose page (decor + items + effects + map images)
  alt PNG / JPG / PDF / GeoPDF
    S->>O: rasterize at dpi (canvas)
    O->>O: PDF via jsPDF · GeoPDF adds /VP /Measure /GEO per frame
  else Vector PDF
    S->>O: svg2pdf.js (text, lines, symbols stay vector)
  else SVG
    S->>O: download SVG (maps embedded at 200 dpi)
  end
```

## QGIS template exchange

```mermaid
flowchart LR
  subgraph LC["Layout Composer item"]
    T[text]
    M[map frame + grid]
    P[image]
    SH[rect · ellipse · triangle]
    SB[scale bar]
    LG[legend]
    O[color bar · chart · table · north arrow · LaTeX · icon · drawing]
  end
  subgraph Q["QGIS 3 layout item"]
    QL[QgsLayoutItemLabel]
    QM[QgsLayoutItemMap<br/>EPSG:3857 extent + map grid]
    QP[QgsLayoutItemPicture]
    QS[QgsLayoutItemShape]
    QB[QgsLayoutItemScaleBar]
    QG[QgsLayoutItemLegend]
  end
  T <--> QL
  M <--> QM
  P <--> QP
  SH <--> QS
  SB <--> QB
  LG <--> QG
  O -- embedded SVG picture --> QP
```

Scale bars and legends are linked to their map through `templateUuid`, as QGIS expects in templates. Embedded SVG pictures are rewritten for QtSvg, the SVG engine QGIS uses (no nested `<svg>`, no `dominant-baseline`, one `<text>` per line).

## Layout data model

```mermaid
classDiagram
  class Library { active; layouts }
  class Layout { id; name; page; items[]; vars }
  class Page { size; unit; width_mm; height_mm; orientation; border; margin; grid; guides }
  class Item { id; type; name; x; y; w; h; rot; opacity; locked; hidden; group; fx; props }
  class MapProps { source live|snapshot; view center zoom bearing; scaleLock; basemap; hiddenLayers; frameShape; grid; overview }
  class DataProps { layer; group; valueMode; valueField; filter; sort; topN; decimals; locale }
  class Effects { shadow; glass }
  Library "1" --> "*" Layout
  Layout "1" --> "1" Page
  Layout "1" --> "*" Item
  Item --> Effects
  Item <|-- MapProps
  Item <|-- DataProps
```

## Example map

A slope map of Kabupaten Kuningan made with Layout Composer from real data (five slope classes with their area in hectares): map face with a DMS grid on the left, margin information on the right (title, numeric scale, dual-unit scale bar, north arrow, legend with areas, coordinate system and sources, key map, author). The layout file is in [`examples/`](examples/kelerengan-kuningan.layout.json).

![Slope map of Kabupaten Kuningan exported from Layout Composer](docs/img/kelerengan-kuningan.png)

## Keyboard shortcuts

| Keys | Action |
|---|---|
| `V` / `H` (or `C`) | Select / Hand: move map content, pan the page outside a map (or hold `Space`) |
| Shift + 1 / Shift + 2 | Fit page / zoom to selection |
| Scroll (Shift + scroll: sideways), Ctrl + `+` / `−` / `0` / `1`, numpad `+` / `−` | Zoom canvas / fit page / 100 % |
| Middle mouse drag · right click | Pan the page · select and open the context menu |
| While drawing an item: Shift · Alt · Esc | Keep proportions · draw from the centre · cancel |
| Arrows (Shift ×10, Alt ×0.1) | Nudge 1 mm |
| Ctrl + Z / Y | Undo / redo |
| Ctrl + C / V / D | Copy / paste / duplicate |
| Ctrl + G, Ctrl + Shift + G | Group / ungroup |
| Delete | Delete |
| Double-click map | Pan/zoom map content (Esc to finish) |
| Pen: Enter, double-click, Backspace, Esc | Finish, finish, remove point, cancel |
| Alt while dragging · Shift while dragging | No snapping · lock direction / proportions / 15° rotation |

## Development

```text
src/            sources (JavaScript and style.css), bundled and minified into plugin/
  01-core.js        state, history, storage, variables
  02-symbols.js     north arrows, shapes, scale bar styles
  03-geo.js         Web Mercator, UTM, grids
  04-items.js       item types and SVG renderers
  04b-colorbar.js   matplotlib-style color bar + colormaps
  04c-latex.js      MathJax formulas, symbol catalog
  04d…04h           fills/paths, dual scale bar, effects/markers, icon catalog data/UI (04g2: Material Symbols)
  04i-data.js       attribute tables and charts (aggregation, ellipsoidal area and length)
  04k-plotly.js     Plotly charts (21 kinds, styles, cached SVG)
  05-maps.js        MapLibre frames, legend from styles, capture
  06-ui.js, 06b, 06c   editor shell, interactions, draw tools, templates
  06d, 06e          Canva-style adding and inline editing; Google Fonts and the font picker
  07-props.js, 07b, 07c  property panels, color wheel + ribbon (Insert / Format tabs), page sizes
  07b2…07b8         ribbon groups: text (Word), tables, symbols dialog, map frame / grid, HTML + Mermaid, pictures + remove.bg, charts
  07d-dataprops.js  panels for tables, charts and layers per map frame
  08-export.js      PNG/JPG/PDF/vector PDF/GeoPDF/SVG
  08b-qpt.js        QGIS .qpt template import and export
  08c-mapseries.js  Map Series (atlas): pages per feature, variables, multi-page export
  09-plugin.js      GeoLibre plugin entry
  10b-palette.js    Category Colors: Distinct 200 / SK 399 / ColorBrewer palettes applied to a layer
  10-maptools.js    Map Tools ribbon and menu: MGRS/UTM/DMS coordinates, features from coordinates and tables, map chips
plugin/         plugin.json, LICENSE, NOTICE.md; index.js and style.css are built
vendor/         jsPDF, svg2pdf.js, MathJax, Mermaid and Plotly.js as released, embedded in the bundle
tools/          build.py (bundle, minify, zip), build_catalog.py (groups Maki/Temaki icons by type), build_material.py (Material Symbols by category), screenshots.py (README images)
test/           HTML test harnesses (MapLibre + mock GeoLibre API)
examples/       sample layouts
```

```bash
sh build.sh
```

Builds a single minified ES module (`plugin/index.js`, esbuild) and `plugin/style.css`, then zips them as `layout-composer.zip`; `--release` also writes `dist/layout-composer-<version>.zip` with its SHA-256. Put the esbuild binary on `PATH`, in `tools/bin/`, or set `ESBUILD`. The plugin loads no code from other hosts: jsPDF, svg2pdf.js, MathJax, Mermaid and Plotly.js are embedded and started from a Blob URL the first time they are needed. To test without GeoLibre, serve the folder (`python -m http.server`) and open `test/index.html`.

## Licenses and third-party notices

**This plugin:** MIT License © 2026 Defani Arman Alfitriansyah: see [LICENSE](LICENSE).

| Component | Used for | Source | License |
|---|---|---|---|
| MapLibre GL JS | Map rendering (provided by the GeoLibre host, not bundled) | [maplibre.org](https://maplibre.org) | BSD-3-Clause |
| MathJax 3.2.2 | Renders LaTeX as SVG (bundled, started on first use) | [mathjax.org](https://www.mathjax.org) | Apache-2.0 |
| jsPDF 2.5.1 | PDF / GeoPDF output (bundled, started on export) | [github.com/parallax/jsPDF](https://github.com/parallax/jsPDF) | MIT |
| svg2pdf.js 2.2.4 | Vector PDF (bundled, started on export) | [github.com/yWorks/svg2pdf.js](https://github.com/yWorks/svg2pdf.js) | MIT |
| Plotly.js 2.35.2 (plotly.js-dist-min) | Charts (bundled, started on first chart) | [github.com/plotly/plotly.js](https://github.com/plotly/plotly.js) | MIT |
| Mermaid 11.4.1 | Diagrams (bundled, started on first diagram) | [github.com/mermaid-js/mermaid](https://github.com/mermaid-js/mermaid) | MIT |
| remove.bg API | *Remove background* on pictures (online, only when clicked, with your own API key) | [remove.bg/api](https://www.remove.bg/api) | remove.bg terms of service |
| Maki 8.2.0 icons | Icon catalog | [github.com/mapbox/maki](https://github.com/mapbox/maki) | CC0-1.0 |
| Temaki 5.13.0 icons | Icon catalog | [github.com/rapideditor/temaki](https://github.com/rapideditor/temaki) | CC0-1.0 |
| Material Symbols (@material-symbols/svg-400 0.47.4) | Icon catalog, Google tab (loaded from jsDelivr on use) | [fonts.google.com/icons](https://fonts.google.com/icons), [github.com/google/material-design-icons](https://github.com/google/material-design-icons) | Apache-2.0 |
| Google Fonts | Fonts (loaded from fonts.googleapis.com on use; embedded in exports) | [fonts.google.com](https://fonts.google.com); family list from the [Fontsource API](https://fontsource.org) | Each family's own open license (SIL OFL 1.1, Apache-2.0 or UFL) |
| UI icons, north arrows, shapes, scale bars, markers | Editor and layout items | Original inline SVG drawn for this project | MIT (this project) |
| GeoPDF writer | ISO 32000 `/VP /Measure /GEO` | Ported from GIS Consultant Studio (same author) | MIT |
| Viridis, Plasma, Inferno, Magma, Cividis | Colormaps | Matplotlib (van der Walt & Smith; Nuñez et al.) | CC0 |
| Turbo | Colormap | Google AI (Anton Mikhailov) | Apache-2.0 |
| Spectral, RdYlGn, RdYlBu, RdBu, BrBG, YlGn, YlOrRd, Blues, Greens, Oranges, Reds, Purples, Greys | Colormaps | ColorBrewer: Cynthia Brewer | Apache-2.0 |
| Coolwarm, Jet, Terrain, Gray | Colormaps | Matplotlib (Coolwarm: K. Moreland) | Matplotlib license (BSD-style) |
| Basemap styles in map frames | Optional per-frame basemaps | OpenFreeMap styles; data © OpenStreetMap contributors | Styles BSD-3-Clause / data ODbL-1.0 |
| Satellite / topographic raster basemaps | Optional per-frame basemaps | Esri World Imagery / World Topo Map tile services | Esri terms of use: attribute the provider when publishing |
| Installed fonts | Text | System fonts and fonts installed on your computer (none bundled) | Their own licenses |

Map content you add (GeoLibre layers, logos, data) keeps its own license; credit your data sources in the layout.
