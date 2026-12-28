---
id: sensofar-plux
name: "Sensofar PLUx"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["plux"]
mime_types: []
platforms: []
developers: ["Sensofar"]
first_released: "<=2015"
date_basis: "sourced limit: Gwyddion's news list, which says when the reader was added"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Sensofar PLUx

Heights and photos from the optical profilers of Sensofar, as a ZIP archive with plain numbers and an XML description.

## How to recognise it

A ZIP archive that contains `index.xml`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [surfalize](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/plux.py) | reads |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/PLUX.py) | reads. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [sensofarx.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/sensofarx.c), Gwyddion's reader, in a copy of its source on GitHub
- [plux.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/plux.py), the reader of surfalize

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org gave nothing. The maker's site has pages about its programs [SensoVIEW](https://www.sensofar.com/metrology/software/sensoview/) and SensoPRO, but no free download was found.

## Related formats

- [Sensofar PLu](../s/sensofar-plu.md): the earlier format

## Technical specification

From the two readers above, which agree.

These elements of `index.xml` describe the values:

| Element | Meaning |
|---|---|
| `GENERAL/IMAGE_SIZE_X`, `GENERAL/IMAGE_SIZE_Y` | width and height in points |
| `GENERAL/FOV_X`, `GENERAL/FOV_Y` | size of one point in micrometres |
| `LAYER_0/FILENAME_Z` | name of the file with the heights; `LAYER_1` and so on for further layers |
| `INFO/ITEM_…` | settings, each with `NAME` and `VALUE` |

The file with the heights has 32-bit floats, low byte first, in micrometres, row after row. "Not a number" stands for points without a value. A photo is stored as RGB with 3 bytes per point.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [sensofarx.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/sensofarx.c)
- [plux.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/plux.py)
