# Changelog

## 1.17.0 (2026-12-29)

This release also contains the 1.16 work, which was not published separately.

### Map engine
- Flat world maps in a real map projection (Equal Earth and others), and a switch between the projections in the map panel.
- **Map extent by coordinates**, with a coordinate system (issue #4).
- **Layers off for one map**, for a plain inset (issue #3).
- Data View and Layout View switch in the status bar, on the GeoLibre map as well.

### Drawing and color
- Draw tab: shapes, pen, pencil, paths, arc, text on a path, union, subtract, intersect, exclude, points, flatten, outline and mask.
- One color window for everything: solid, linear, radial, angular, diamond, image and hatch, with opacity and stops. It works on shapes, on the background and border of every item, on text and on the paper.
- Image crop, exposure, contrast, saturation, temperature, tint, highlights and shadows. The colors of an SVG picture can be changed one by one.

### Color bar
- 18 shapes. Limits, interval, number format and size adapt to the bar, and colors and range are read from the layer.

### Page and panels
- Each setting has one place. The ribbon holds tools, the side panel holds settings.
- Focus has an exit button, and Esc leaves it.
- Rulers with finer numbers, movable guides, thin square sliders, square corners.
- Map check: common design rules with a one-click fix, and a color vision preview.

### Export
- Size in pixels, quality, 256-color PNG, an estimated file size, and a warning when an image is too large (issue #5).
- The export window waits for the save dialog: "Saved" appears after the file is written, "Not saved" when the dialog is cancelled.
- Vector PDF now draws shadows, hatches, picture adjustments, gradient text and web fonts.

### Fixes
- A rounded map frame clips the map with the same radius.
- Legend limits show only the decimals they need.
- A table follows the rounded corners of its border, and a scale bar stays inside its background.
- No repeated grid labels where a line runs along the frame.
- The toolbar above a selected item no longer hides under the ruler.
- Color bar labels stay after a layout is reopened.

### Removed
- Map Series.

## 1.15.1 (2026-12-19)

### Symbology
- **Class list under Categories, as in QGIS.** After you pick a field and a palette, every class is listed with its feature count. Click a fill swatch to change that class's colour; the GeoLibre map and the legend follow. Works the same after applying a style from the symbology library. *Reset* goes back to the palette colours.
- **Fill:** *No fill* for every class, or the no-fill button on one class.
- **Outline:** a width for every class, *None* for every class, or a colour or the no-outline button on one class.
- Changing opacity, outline or reverse keeps the colours you set by hand, and keeps a style loaded from the library instead of reapplying the last palette.

### Contents
- **Zoom to layer** in the layer ⋯ menu: fits the map frame to that layer. One undo step.
## 1.15.0 (2026-12-19)

Data View and Layout View, the map scale in the status bar, items that follow the page size, a rebuilt legend and an update notice. This release also contains the 1.14 work, which was not published separately.

### Workspace
- **Data View | Layout View** switch above Contents, and on the GeoLibre map while the composer is closed. Data View is the GeoLibre map; Layout View is the composer.
- **Map scale in the status bar**, as in ArcGIS Pro: the scale of the selected map frame (or the first one), typed in or picked from round scales, with a lock. It was removed from the ribbon and the item panel, so it appears once.
- The Contents panel no longer flickers while items are moved: it is rebuilt only when its content changes, and its scroll position is kept.
- The switch and the status bar scale follow the composer theme; the switch on the GeoLibre map follows GeoLibre's light or dark mode.
- The right dock button *Props* is now *Page*, also in *Settings › Open on start*.
- The Map Tools dock on the GeoLibre map was removed. The plugin menu holds Open, Back to the Map and Take the Tour.
- The "autosave failed" message was removed.
- Outline icons for the paragraph, north arrow and image buttons, and for the shape and marker galleries.

### Update notice
- A notice in the middle of the layout when a newer release is published on GitHub (checked at most every 6 hours), with the version and the release notes. **Update plugin** closes the composer and opens *Settings › Manage plugins › Upgradeable* in GeoLibre with Layout Composer in the search box, where the official Update button installs it; when that list is empty it shows *All*. *Later* hides the notice until the next start, *Skip this version* hides it for that version.
- *Settings › General › Updates*: **Check for updates** and the installed version.

### Page
- Changing the paper size or orientation scales the items with the page. Map frames, shapes, tables and charts stretch to the new page; legends, text, north arrows and scale bars keep their proportions and their font sizes follow. Turn it off with *Scale items with the page*. One undo step.
- More paper sizes and print formats, and social media formats.

### Legend
- Patch shapes as in QGIS: rectangle, square, rounded, circle, triangle, diamond, hexagon, star, pin, dot and more.
- Spacing controls, and a vertical or horizontal arrangement.
- *Only show classes visible in the map frame*: the legend lists just what is inside the frame.
- Continuous rasters are listed as classes with the actual data values instead of a colour bar.
- The *Other* class is shown when a layer has one.
- The legend follows colour changes made in the composer and in GeoLibre.

### Symbology
- **Zonasi Taman Nasional 1:50.000** in the symbology library with the SK 399 zone colours: Inti #FF0000, Rimba #E7E200, Perlindungan Bahari #005CE6, Pemanfaatan #94C800, Tradisional #993300, Rehabilitasi #00FFFF, Religi Budaya dan Sejarah #6600CC, Khusus #969696. It reads the REMARK or ZONA field.
- Class values match without regard to case or punctuation ("Religi Budaya dan Sejarah" matches "Religi, Budaya dan Sejarah").
- An imported symbology set with the same id as a built-in one is listed once.

### Maps
- Grid labels on circular inset maps.
- Basemaps come from the GeoLibre catalogue only, in a GeoLibre-style picker. The old custom basemaps were removed.
- Fixed: catalogue basemaps rendered blank in a map frame when the GeoLibre map had no glyphs.
- Fixed: clicking an active effect again turns it off; the legend no longer disappears and items no longer move when effects change.

### Text
- `{created}` token: the date the layout was created.

### Fixes
- The context menu showed the text "nullnull".
- Icons in the icon catalog were white on a light background when GeoLibre and the composer used different themes.
- Institution names were removed from labels, presets and paper sizes; they now refer to SK 399.

### Build
- `tools/v1.15/` holds the patch sources. `node patch.js <1.11.0 index.js> <output index.js>` makes the desktop build; `node reg.js <desktop index.js> <registry index.js>` makes the registry build (no Ask AI).

## 1.13.0 (2026-12-18)

A reorganised workspace, a template library, QGIS-style layer styling and labels, effects, themes and a full-window export. This release also contains the 1.12 work, which was not published separately.

### Workspace
- Ribbon tabs are now **Add, Draw, Style and View**, with contextual tabs (Frame, Table, Picture) for the selected item. Map Tools and duplicate buttons were removed from the ribbon and the top bar, so each command appears once.
- **Draw** tab: select, rectangle (R), ellipse (O), line (L), pen (P), arrow (Shift+L), pencil (Shift+P), and content tools.
- **View** tab: rulers, canvas grid, guides, margins, layout grid, snapping, zoom, panels (Contents, right dock, Focus) and Settings.
- Right dock in groups: Item (Props, Legend), Page (Templates), Style (Layer, Effects, Icons). Props has Item, Page and Variables tabs; the Page tab holds the paper sizes, orientation, custom size, paper colour, and margins, grid and guides.
- ‹ › handles in the middle of both side panels.
- Contents grouped into Map frames, Cartographic elements and Map elements, with symbol patches under each layer.
- Zoom moved to the status bar. Outline icons throughout; no coloured backgrounds on active items.

### Templates
- 122 built-in templates: 10 thematic standard sheets (A4 to A0, landscape and portrait), 24 city posters (4 layouts, light and dark, A4, A3, 50×70 cm), 80 map styles (20 styles × 4 layouts), and the earlier presets.
- Custom templates with a name, group and folder.
- Category chips, search, and grey wireframe thumbnails.
- Placeholder text (lorem ipsum) and picture placeholders for logos that can be replaced with **Change**.
- Applying a template is a single undo step.

### Layer styling and labels
- Layer styling dock with Symbology, Custom, Labels and Effects tabs. It opens from a click on a layer, its ⋯ menu, or a right-click.
- 122 palettes, categorised, graduated and single modes, a colour wheel, and a custom gradient and palette editor (My palettes).
- The standard symbology library is under *Load style…*.
- Labels: field, upper case, size, colour, halo, placement, offset, minimum zoom, overlap. Colours and labels are written to the GeoLibre layer style.
- Rename a layer for the layout (double-click or ⋯ → Rename); linked legends follow.
- Template items get readable names (Title, Panel box, Rule line, the first words of a text).

### Effects, legend, icons, pictures
- Effects catalogue for items and per layer: soft fade and vignette edges, circle insets without a background, shadows, glass, glow, inner glow, inner gradient, tone (grayscale, sepia, brightness, contrast, hue, tint).
- Legend panel: arrangement, columns, spacing, patch shapes (square, triangle, circle, custom symbol), fonts, background, border.
- Icons panel: add files or a folder, recolour SVG, swap the selected icon.
- TIFF pictures are decoded; EPS shows its embedded TIFF or EPSI preview.

### Settings, themes, export
- Full-window Settings: General, Canvas & grid, Guides & margins, Selection, Export, Libraries, Appearance, Shortcuts.
- Margin lines default to 0.2 mm, with colour, thickness and dashed options.
- Themes: Auto, Light, Gray, Soft dark, Dark; icon size; export button style.
- Export button at the top right opens a full window with settings and a live preview, and can remember a destination folder.
- Reopening Layout Composer opens the last layout instead of a new one.

### Fixes
- Applying a template could take several Ctrl+Z presses to undo; it is now one step.
- Labels did not show when the host does not create a label layer from the style; a fallback label layer is added.
- Page panel: tidier paper grid, no duplicated page-size section, the 16:9 slide size shows as landscape.
- Layout variables rows no longer clip their values.
- Style gallery samples and tree arrows are readable in Dark and Soft dark.
- The ribbon fits on 1280 px wide screens.

## 1.11.0 (2026-10-22)
A Word-style workspace with far more room for the page, many new items and a long list of fixes.

### Guided tour for new users
- **Layout View tour** (12 steps) on first use: a spotlight with a dimmed screen walks through Insert, adding a map frame, Format, the page and handles, Select / Hand, Layers, Map Tools, zoom, page settings, export and saving. Back / Next / Skip, ← → Enter and Esc.
- **Map Tools tour** (4 steps) for the ribbon over the map on first use.
- Replay any time: **?** in the top bar, *Take the tour* in the main menu and in the Layout Composer menu; plus a **Keyboard shortcuts** sheet in the main menu.

### Map Series (atlas)
- One layout, **one page per feature of an index layer** (e.g. every district): the chosen map frame zooms to each feature (best fit with a margin, optionally to a round scale) or keeps its scale and centres on it.
- Text variables `{series_name}`, `{series_page}`, `{series_count}` and `{series:FIELD}` (any column of the index layer).
- Page navigation in the Map Frame tab and the status bar (◀ name · 3/32 ▶, Page Up / Page Down).
- **Export Series**: one multi-page PDF, or one PNG / JPG per page (on the desktop app, pick the folder once).

### Category Colors (layer symbology)
- Colour a GeoLibre layer by the classes of a field, read from its own data: **Distinct 200** (200 non-gradient colours, neighbours always far apart), **SK 399** official class colours (SK 399/2024 classes and forest-area codes matched by name), Plotly, Tableau 10 and ColorBrewer Set1 / Set2 / Set3 / Paired / Dark2 / Pastel1.
- Opacity 100 % by default, outline colour and width, a colour for other values, shuffle, and any class colour changed by hand; applied through GeoLibre's *Import style* (saved with the project) and followed by the layout legends.

### Map Tools (Data View)
A **Map Tools ribbon docked across the top of the map** (tabs Map · Create · Edit · Share, large buttons in captioned groups, collapsible, shown / hidden from the Layout Composer menu), the same tools as a **Map Tools** tab in the composer and a **Map Tools** submenu of the Layout Composer menu, with the workflows of *ArcGIS Pro Map Fundamentals*:
- **Coordinates**: DD, DMS, DDM, UTM and MGRS everywhere: typed or pasted in any of them (also `LS/BT`); a conversion window; settings for the default format, MGRS precision and the copied text template; **right-click on the map copies the coordinate**; optional cursor readout.
- **Navigate**: go to a coordinate (with a marker), zoom to a scale, zoom to a layer.
- **Create features**: points, lines / polylines (optionally geodesic) and polygons from coordinate lists; import points from CSV / TSV or rows pasted from a spreadsheet (X/Y, one coordinate column, or UTM columns; other columns kept as attributes); import lines / polygons from WKT, GeoJSON or plain lists: into a new layer or **added to an existing layer**.
- **Edit**: move selected features by distance and bearing or to a coordinate; delete selected features.
- **Map chips** around a point or from a selected polygon, saved as PNG with a `.pgw` world file (EPSG:3857).
- **Imagery**: footprints of raster / image layers as a map-catalog layer, and the images covering a point.

### Workspace
- **Ribbon with tabs like Microsoft Word.** *Insert* holds every element (Map, Inset, Legend, Color bar, North, Scale bar, Text, LaTeX, Table, Symbol, HTML, Mermaid, Data, Draw, Shape, Image, Symbols) as large buttons in captioned groups. *Format* shows the settings of the selection in two-row groups with a caption under each, with no scrollbar. Selecting an item switches to *Format*.
- **Contextual tabs**: *Table Design* and *Table Layout* for tables, *Map Frame* and *Grid* for map frames.
- **Every Format tab runs to the end of the bar**: groups made for each item type (text box and character, legend, symbols and fonts, scale bar and labels, north arrow style, letter, font and presets, color bar colors / values / bar, formula templates, marker symbol and label, icon, shape pattern and gradient, picture adjustments, HTML and diagram templates) plus, on every item, **Position & Size** (X, Y, W, H, rotation), **Effects** (opacity, shadow, glass), **Arrange** (order, flip), **Align to Page** and **Item** (duplicate, lock, delete, all properties). Several selected items get Align, Distribute, Size, Arrange and Group.
- **More room for the page**: no side rail; Select / Hand sit in the top bar; *Layers* is a drop-down list floating over the canvas (drag rows to reorder); the property panel and Ask AI are closed until opened; slimmer bars.
- Portrait / Landscape / Border, canvas grid, guides, snap and the new **Selection** frame options (color, solid / dashed / dotted, width) sit in the status bar.
- The zoom slider was removed; zoom with the buttons, `Ctrl` `+` `−` `0` `1`, the numpad or the wheel.
- In GeoLibre the plugin adds **one menu, like a native one, headed by the Layout Composer icon**: Open Layout Composer, Back to the Map, the Map Tools submenu, the Map Tools ribbon and the tour, every entry with its own icon (no button on the map).

### Text
- **Format tab like Word / Google Docs**: font, size list, grow / shrink, change case (Sentence, lower, UPPER, Capitalize, tOGGLE), clear formatting, bold, italic, six underline styles, strikethrough, sub / superscript, text effects, highlight colors, font color; bullets (12 symbols) and numbering (1. 1) (1) a. a) A. A) i. i) I. 1.1) with a hanging indent, indent, sort A–Z / Z–A, alignment incl. justify, line and paragraph spacing, shading and borders; a quick **Styles** gallery (Normal, No Spacing, Title, Subtitle, Heading 1–3, Caption, Quote, Map Title, Source note).
- New text boxes **hug their text** (height follows the lines). Side handles change the width only; top / bottom free the frame.
- **Typing works like Canva**: the box, its frame and handles follow every key: a heading box grows from its left edge, centre or right edge with the alignment, a paragraph box keeps its width, wraps and grows downwards. Dragging a side handle sets the line length and the text wraps to it.
- A **mini toolbar** floats above the selected item: lock, duplicate, delete and more.
- Spaces at the end of a line no longer push centred or right-aligned lines sideways.
- **Symbol dialog** like Word: 28 Unicode subsets (thousands of characters, including a *Map & GIS* set), symbol fonts, character code, recently used symbols and a *Special Characters* tab.

### Items
- **Plotly charts** (bundled Plotly.js): 21 kinds: donut, pie, column, bar, line, area, dots, lollipop, bubble, funnel, funnel area, treemap, sunburst, icicle, rose, radar, waterfall, histogram, box, violin, heat strip: with Plotly, White, Minimal, Seaborn, ggplot2 and Dark styles; data from a GeoLibre layer (count, area, length, sum, average per class, with the layer's class colors) or typed rows. Earlier charts keep their classic look until switched.
- **Mermaid diagrams** (bundled Mermaid): flowchart, sequence, Gantt, pie, mind map, timeline, class, state and more, with templates and themes.
- **HTML blocks**: your own HTML and CSS (scripts, event handlers and outside files removed; CSS kept inside the box); exported as plain SVG.
- **Tables like Word**: style options (header / total row, first / last column, banded rows / columns), 8 table styles, border style / width / pen color / which borders, shading; a cell editor to insert or delete rows and columns at the chosen cell; AutoFit, distribute columns, 3×3 alignment, cell margins.
- **Pictures**: insert from a file or **from a link**; **Remove background** with remove.bg (your own API key); fit / fill / stretch, opacity, border.
- **Scale bar like SK 399 maps**: paper centimetres on top, kilometres below, every 0 aligned on the left, equal segments by default with an optional split first segment.
- **North arrows**: use your own PNG / SVG (kept in a reusable library) and set the size of the letter.
- **Map frames**: a mini catalog of every keyless GeoLibre basemap; new frames come with their coordinate grid; grid interval in degrees / minutes / seconds columns or metres for a measured (UTM) grid.
- **Color bars** follow the source raster's range and colormap automatically.

### Editing
- Drawing an item works like Canva / Figma: a live box with its size while dragging, Shift keeps the proportions, Alt draws from the centre, Esc cancels, a plain click drops a default-size item centred on the click.
- Corners resize in proportion (text scales its lettering); sides change one dimension only.
- The **Hand** tool moves the content of a map frame (wheel zooms it, right-drag rotates); outside a frame it pans the page.
- Layers and legend blocks are reordered by dragging with the pointer (works in the desktop app); legend group headings move their whole block, and the order survives *Sync*.
- On the desktop app, saving and exporting open a **Save as** dialog to pick the folder; the web build downloads as before.

### Fixes
- The drag-to-draw box was wiped on every mouse move, so items appeared without a preview.
- Grid and labels drew at the wrong size after the zoom changed (the wrong SVG was updated inside map frames).
- Double outlines on selected items (hover line next to the selection frame; auto-sized text out of step with its frame).
- Drop-downs on the ribbon showed a zigzag pattern and clipped their text; ribbon buttons overlapped.
- A drag or draw could stay stuck to the pointer after the window lost focus.
- Exporting a page with an HTML block failed (tainted canvas).
- Double-clicking an empty part of the page did not add a text box in the desktop app.
- Esc while typing in a text box threw an error; it now leaves the box keeping the text.
- While typing, the text sat at the top of the box and jumped to the middle afterwards, and the selection handles and size label covered it; each edit also widened the box a little.
- The Underline and Strikethrough buttons in the side panel had no effect.
- Map frames followed GeoLibre's globe view (a ball under a flat grid); frames are now always flat Web Mercator.
- The scale field in the side panel cut off long scales.

## 1.10.1 (2026-10-21)
- Map frame neatline drawn above the live map in the frame's color and width; `mapFrame` commands for hosts.
