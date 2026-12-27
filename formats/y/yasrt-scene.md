---
id: yasrt-scene
name: "YASRT scene"
also_known_as: ["Yet Another Simple Ray Tracer"]
kinds: ["3D model or scene"]
extensions: ["yst"]
mime_types: []
platforms: ["Windows", "Linux", "Unix", "BeOS", "macOS"]
developers: ["Emmanuel Viale"]
first_released: "2000"
date_basis: "sourced: the maker's history dates version 0.1 beta 1 to 25 April 2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: []
---

# YASRT scene

YASRT, Yet Another Simple Ray Tracer, is a program by Emmanuel Viale. A scene is a text file with settings, a camera, lights and simple shapes.

## How to recognise it

There is no mark. The file is made of blocks such as `settings { … }`, `camera { … }`, `light { … }` and `surface { … }`. Vectors have angle brackets without commas: `<0 0 1>`.

## Versions and variants

The language grew with the program. The [history](http://www.yasrt.org/history.html) lists what each version added, up to 0.1 beta 14 of October 2002.

## What opens it

| Program | What it does |
|---|---|
| YASRT | the program itself |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [YASRT user's documentation, 0.1 beta 12](https://paulbourke.net/dataformats/yasrt/yasrtdoc.txt), also [as a web page](https://paulbourke.net/dataformats/yasrt/)
- [YASRT manual](http://www.yasrt.org/YasrtDoc.pdf): PDF, on the maker's site

## Samples

The program comes with example scenes; the [maker's site](http://www.yasrt.org/) shows the pictures made from them.

## Original software

- [YASRT, downloads](http://www.yasrt.org/download.html): the maker's page. Version 0.1 beta 14 for Windows, Linux, Mac OS X, BeOS and several kinds of Unix, and also for small devices; beta 12 for Solaris and others. Free for personal use

It was not opened for this page.

## Related formats

- [Tachyon scene](../t/tachyon-scene.md), [Polyray scene](../p/polyray-scene.md), [RayLab scene and texture](../r/raylab-scene.md): scene files of other ray tracers

## Technical specification

Strings have double quotes. A colour is three numbers from 0 to 1. For lights they can be larger. `include "file"` reads another file. `declare "name" color r g b` stores a colour, which is then used as `#name`.

| Block | Entries |
|---|---|
| `settings` | `display` width height, `output_type`, `output_name`, `jitter`, `jpeg_quality`, `antialiasing`, `aa_distance`, `background`, `haze_color`, `haze_factor` |
| `camera` | `position`, `look_at`, `up`, `fov` in degrees, `ratio`, `aperture`, `focal_length`, `samples` |
| `light` | `position`, `color` |
| `surface` | `color`, `ambient`, `diffuse`, `brilliance`, `specular`, `roughness`, `reflection`, `refraction`, `index` |
| `sphere` | `center`, `radius` |
| `plane` | `normal`, `distance` from the origin |
| `polygon` | number of corners (more than three), then a `vertex` for each |
| `triangle` | three times `vertex` |
| `patch` or `smooth_triangle` | three times `vertex` and `normal` |
| `ring` | `center`, `normal`, `internal_radius`, `external_radius` |
| `disc` | `center`, `normal`, `radius` |
| `cone` | `base`, `cap`, `base_radius`, `cap_radius` |
| `cylinder` | `base`, `cap`, `radius` |

A `surface` applies to all shapes that follow, until the next one. Corners are listed counter-clockwise. If `up` is missing it is `<0 0 1>`, so z points up and the axes are right-handed. Without `display` the image has 320 × 240 pixels, and without `fov` the view is 45 degrees.

## Open questions and notes

- The name in full comes from [Paul Bourke's list of formats](https://paulbourke.net/dataformats/).
- The manual lists the parts of a colour as red, blue, green, but its own example says red, green, blue.
- The manual writes colours without brackets in most places and with brackets in one example.

## Sources

- [YASRT user's documentation, 0.1 beta 12](https://paulbourke.net/dataformats/yasrt/yasrtdoc.txt)
- [as a web page](https://paulbourke.net/dataformats/yasrt/)
- [YASRT, history](http://www.yasrt.org/history.html)
- [YASRT, downloads](http://www.yasrt.org/download.html)
