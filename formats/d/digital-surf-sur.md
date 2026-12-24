---
id: digital-surf-sur
name: "Digital Surf SUR and PRO"
also_known_as: ["SURF", "MountainsMap surface"]
kinds: ["scientific or geospatial"]
extensions: [".sur", ".pro"]
mime_types: ["application/x-surf-spm"]
platforms: []
developers: ["Digital Surf"]
first_released: "<=2005"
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

# Digital Surf SUR and PRO

Surfaces, profiles and pictures saved by MountainsMap, the measuring program of the company Digital Surf. Makers of microscopes and profilers use the format too. A file holds one or more objects, each with a header of 512 bytes and whole numbers.

## How to recognise it

The first 12 bytes are `DIGITAL SURF`, or `DSCOMPRESSED` when the numbers are packed.

## Versions and variants

| Kind of object | Contents |
|---|---|
| 1 | profile |
| 2 | surface |
| 3 | black and white picture |
| 4, 5 | series of profiles, series of surfaces |
| 6, 9 | round profile, two kinds |
| 7, 8 | profile or surface in several layers |
| 10 | grey picture |
| 12, 18 | RGB picture, series of them |
| 16 | surface with an RGB picture on it |
| 17 | profile with free x and y |
| 20, 21 | spectrum, picture with a spectrum at every point |
| 35, 36, 37 | force curve, series of them, force curves over an area |

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/digitalsurf/_api.py) | reads and writes, all kinds in the table |
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads surfaces |
| [surfalize](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/sur.py) | reads and writes surfaces |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/SUR.py) | reads. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [digitalsurf/_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/digitalsurf/_api.py), the reader and writer of RosettaSciIO, with names for all fields
- [surffile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/surffile.c), Gwyddion's reader, in a copy of its source on GitHub
- [sur.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/sur.py), the reader and writer of surfalize

## Samples

None recorded yet.

## Original software

MountainsMap, a commercial program of Digital Surf.

## Related formats

- [X3P (ISO 5436-2, ISO 25178-72)](../x/x3p.md) and [Surface Data File (SDF)](../s/surfstand-sdf.md): open formats for the same kind of measurement

## Technical specification

From the first three readers above, which agree on the header. Numbers are little-endian, texts are padded with blanks.

| Offset | Size | Contents |
|---|---|---|
| 0 | 12 | `DIGITAL SURF` or `DSCOMPRESSED` |
| 12 | 2 | 0 for PC files. RosettaSciIO names 257 as the value for Macintosh |
| 14 | 2 | number of objects in the file |
| 16 | 2 | version |
| 18 | 2 | kind of object, see the table above |
| 20 | 30 | name of the object |
| 50 | 30 | name of the operator |
| 80 | 2 | number of channels, such as 3 for an RGB picture. Gwyddion takes it for a code of the material |
| 82 | 2 | kind of instrument: 1 stylus, 2 optical, 6 atomic force, 7 tunnelling and others |
| 84 | 2 | range |
| 86 | 2 | 1 if some points were not measured |
| 88 | 2 | 1 if heights are absolute |
| 90 | 4 | resolution of the gauge, 32-bit float |
| 94 | 4 | points per spectrum, for the kinds with spectra. Often 0 |
| 98 | 2 | bits per value: 16 or 32 |
| 100, 104 | 4 each | lowest and highest value |
| 108, 112 | 4 each | points per line, number of lines |
| 116 | 4 | points in all |
| 120, 124, 128 | 4 each | steps in x, y and z, 32-bit floats |
| 132 | 3 × 16 | names of the axes |
| 180 | 3 × 16 | units of the three steps |
| 228 | 3 × 16 | units to show the axes in |
| 276 | 3 × 4 | ratios between the two units |
| 288, 290, 292 | 2 each | replica, turned over, levelled |
| 294 | 12 | not used |
| 306 | 7 × 2 | second, minute, hour, day, month, year, day of the week |
| 320 | 4 | duration |
| 324 | 4 | length of the packed values |
| 328 | 6 | not used |
| 334, 336 | 2 each | length of the comment and of the private data |
| 338 | 128 | free for makers of instruments |
| 466, 470, 474 | 4 each | origin in x, y and z, 32-bit floats |
| 478 | 34 | step, origin, name and unit of a time axis |

The comment and the private data follow the header, then the values as signed whole numbers, row after row. If some points were not measured, they hold the lowest value minus 2.

**Packed values.** A 4-byte count of parts comes first, then two 4-byte lengths for each part, plain and packed. After this list come the parts, each a zlib stream. Unpacked and put together they are the same values as in the plain kind.

**Heights.** The readers do not agree. Gwyddion and surfalize take value × step + origin. RosettaSciIO first takes away the lowest value of the header. So the heights can differ by a fixed amount.

## Open questions and notes

None recorded yet.

## Sources

- Date: [surffile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/surffile.c)
- [digitalsurf/_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/digitalsurf/_api.py)
- [sur.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/sur.py)
