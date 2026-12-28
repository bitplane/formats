---
id: sensofar-plu
name: "Sensofar PLu"
also_known_as: ["APX"]
kinds: ["scientific or geospatial"]
extensions: ["plu", "apx"]
mime_types: []
platforms: []
developers: ["Sensofar"]
first_released: "<=2004"
date_basis: "sourced limit: the copyright year in Gwyddion's reader"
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

# Sensofar PLu

Heights, profiles, layer thicknesses or plain pictures from the optical profilers of the company Sensofar.

## How to recognise it

There is no signature. The file begins with a date as text, 128 bytes long.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [surfalize](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/plu.py) | reads and writes |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/PLU.py) | reads. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [sensofar.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/sensofar.c), Gwyddion's reader, in a copy of its source on GitHub
- [plu.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/plu.py), the reader and writer of surfalize

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org gave nothing. The maker's site has pages about its programs [SensoVIEW](https://www.sensofar.com/metrology/software/sensoview/) and SensoPRO, but no free download was found.

## Related formats

- [Sensofar PLUx](../s/sensofar-plux.md): the later format

## Technical specification

From the two readers above. Numbers are little-endian. The header has 500 bytes.

| Offset | Size | Contents |
|---|---|---|
| 0 | 128 | date as text |
| 128 | 4 | date as a number |
| 132 | 256 | comment |
| 388, 392 | 4 each | height and width in points |
| 396 | 4 | points along the profile, for profiles |
| 400 | 4 | factor for the steps in y, 32-bit float |
| 404, 408 | 4 each | size of a point in x and y, in micrometres, 32-bit floats |
| 412, 416 | 4 each | origin in x and y, 32-bit floats |
| 420, 424 | 4 each | step along the profile, origin of the heights, 32-bit floats |
| 428 | 4 | kind: 0 picture, 1 profile, 2 several profiles, 3 surface, 5 thickness, 6 custom |
| 432 to 499 | 68 | settings of the instrument; among them the version, the number of layers and the number of pictures |

For each layer the following comes after the header:

1. height and width again, 4 bytes each
2. the heights in micrometres, 32-bit floats, row after row. 1000001 means "no value"
3. lowest and highest height, 32-bit floats
4. the pictures, if there are any, as RGB with 3 bytes per point

surfalize looks for the pictures right after the heights, without the 8 bytes of step 3. Which of the two is right was not tested.

## Open questions and notes

None recorded yet.

## Sources

- Date: [sensofar.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/sensofar.c)
- [plu.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/plu.py)
