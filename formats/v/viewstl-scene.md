---
id: viewstl-scene
name: "ViewSTL scene VSJ and VSB"
also_known_as: ["VSJ", "VSB", "Stl Viewer scene"]
kinds: ["3D model or scene"]
extensions: ["vsj", "vsb"]
mime_types: ["application/json"]
platforms: ["Web"]
developers: ["Omri Rips"]
first_released: "<=2021"
date_basis: "sourced limit: the scripts of version 1 that know both files were last changed in October 2021, by the [repository](https://github.com/omrips/viewstl)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# ViewSTL scene VSJ and VSB

ViewSTL is a website that shows 3D models in the browser, and a plugin that does the same on other pages. A scene keeps the models of one view with their places, colours and camera. VSJ is a text file that only names the model files. VSB is an archive with the models inside.

## How to recognise it

VSJ is JSON: one object with a list `models` in which every entry has a `filename`. VSB is a ZIP archive that contains `json_data.vsj`.

## Versions and variants

| Version of the plugin | What it added |
|---|---|
| 1.09 | both files |
| 1.10 | in VSB the `id` of every model is −1 and the size is already part of the mesh |
| 2.0 | cuts, display units, saved cameras, endless grid, state of an animation |

## What opens it

| Program | What it does |
|---|---|
| [ViewSTL](https://www.viewstl.com/) | The website; opens and saves both files. |
| [Stl Viewer plugin](https://github.com/omrips/viewstl) | The same for other pages, MIT licence. |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The guide to the plugin, with a chapter on scenes: [v2-usage.md](https://github.com/omrips/viewstl/blob/6981f323e9fd31c02b9743c7c4a2a17f21bdea30/docs/v2-usage.md).
- The code that reads a scene: [scene-import.js](https://github.com/omrips/viewstl/blob/6981f323e9fd31c02b9743c7c4a2a17f21bdea30/src/scene-import.js) and [scene-reader.js](https://github.com/omrips/viewstl/blob/6981f323e9fd31c02b9743c7c4a2a17f21bdea30/src/scene-reader.js).
- Version 1 of the plugin, reader and writer in one file: [stl_viewer.js](https://github.com/omrips/viewstl/blob/6981f323e9fd31c02b9743c7c4a2a17f21bdea30/legacy/v1/src/stl_viewer.js).
- The site as it runs today writes its scenes with [viewstl.js](https://www.viewstl.com/assets/5aa3d2ffd8a3/viewer/viewstl.js).

## Samples

From the tests of the program:

- [`url-scene.vsj`](https://github.com/omrips/viewstl/blob/6981f323e9fd31c02b9743c7c4a2a17f21bdea30/tests/v2/data/url-scene.vsj) (80 bytes)
- [`legacy-scene.vsb`](https://github.com/omrips/viewstl/blob/6981f323e9fd31c02b9743c7c4a2a17f21bdea30/tests/v2/data/legacy-scene.vsb) (1,355 bytes)
- [`legacy-multi.vsb`](https://github.com/omrips/viewstl/blob/6981f323e9fd31c02b9743c7c4a2a17f21bdea30/tests/v2/data/legacy-multi.vsb) (123,698 bytes)

## Original software

- [ViewSTL](https://www.viewstl.com/), the website
- [ViewSTL plugin](https://github.com/omrips/viewstl/blob/6981f323e9fd31c02b9743c7c4a2a17f21bdea30/README.md), source, MIT licence; the newest [release](https://github.com/omrips/viewstl/releases/tag/v2.0.0-rc.10) is 2.0.0-rc.10 of November 2026

## Related formats

- [STL (stereolithography)](../s/stl-stereolithography.md): the format of the models in a VSB file.
- [Wavefront OBJ model and MTL material](../w/wavefront-obj.md) and [3MF](../0-9/3d-manufacturing-format-3mf.md): other models that a VSJ file can name.

## Technical specification

### The scene

| Name | Content |
|---|---|
| models | list of models, at least one |
| bg_color | background, a colour such as `#ffffff`, or `transparent` |
| camera_state | `position`, `target` and `up`, each with `x`, `y` and `z` |
| grid | true (1 in version 1) if a grid is shown |
| infinite_grid | `spacing` and `height` |
| center_models | true if each model is moved to its middle |
| auto_rotate | true if the scene turns by itself |
| display_units | `mm` or `inch` |
| camera_bookmarks | up to 32 saved views, each with `name` and `camera` |
| canvas_height, mouse_zoom, auto_resize | settings of the page; the new reader skips them |

### A model

| Name | Content |
|---|---|
| filename | address or name of the model file |
| orig_filename, display_name | names to show |
| x, y, z | place |
| rotationx, rotationy, rotationz | angles in radians |
| scalex, scaley, scalez, or scale | size |
| units | `mm` or `inch`; without it `mm` |
| color, opacity | colour, and 0 to 1 |
| display | `flat`, `smooth`, `wireframe`, `edges`, `mesh`, `xray`, `studio` or `orientation` |
| smooth_shading, view_edges | true or false |
| section | cut: `axis` (`x`, `y` or `z`), `position` from 0 to 1, `flip` |
| animation | `delta`, `exact` or both, see below |
| animation_state | how far an animation has run |
| size_state | size before the user changed it |

With `center_models`, a point of the model is first moved so that the middle of the model lies at 0. It is then scaled, then turned about z, y and x in this order, then moved to its place.

`delta` in an animation adds to the values of the model, `exact` gives the values to reach. Both name places, angles or sizes and a time `msec`, by default 300. `delta` can have `loop`.

### VSB

| Name in the archive | Content |
|---|---|
| json_data.vsj | the scene |
| names such as 1.stl | one binary STL file for each model |

In version 2 a model with an animation keeps its size values, and its mesh is stored without them. The `filename` in the scene names the file in the archive. The number is the one that the model had in the page. The STL files keep one colour for each triangle with 5 bits for red, green and blue. Pictures on the surface are lost.

The reader of version 2 accepts files that are stored plainly or packed with Deflate, and refuses encrypted ones.

## Open questions and notes

- The list of values follows version 2. Version 1 writes a value only when it differs from the usual one.
- A VSJ file doesn't contain the models. Without them it can't be shown.
- Reader and writer come from the same maker. A search on GitHub found no other program that reads the files.

## Sources

- [v2-usage.md](https://github.com/omrips/viewstl/blob/6981f323e9fd31c02b9743c7c4a2a17f21bdea30/docs/v2-usage.md)
- [scene-import.js](https://github.com/omrips/viewstl/blob/6981f323e9fd31c02b9743c7c4a2a17f21bdea30/src/scene-import.js)
- [scene-reader.js](https://github.com/omrips/viewstl/blob/6981f323e9fd31c02b9743c7c4a2a17f21bdea30/src/scene-reader.js)
- [stl_viewer.js](https://github.com/omrips/viewstl/blob/6981f323e9fd31c02b9743c7c4a2a17f21bdea30/legacy/v1/src/stl_viewer.js)
- [viewstl.js](https://www.viewstl.com/assets/5aa3d2ffd8a3/viewer/viewstl.js)
