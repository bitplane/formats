---
id: gwyddion-gwy
name: "Gwyddion native data (GWY)"
also_known_as: ["GWY"]
kinds: ["scientific or geospatial"]
extensions: [".gwy"]
mime_types: ["application/x-gwyddion-spm"]
platforms: []
developers: ["David Nečas and Petr Klapetek"]
first_released: "<=2003"
date_basis: "sourced limit: the copyright years in Gwyddion's own reader start in 2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Gwyddion native data (GWY)

The own format of Gwyddion, a free program for height pictures from scanning probe microscopes. One file holds everything the program had open: pictures, masks, graphs, settings and notes, as a tree of named parts.

## How to recognise it

The first four bytes are `GWYP`. In files from Gwyddion, the text `GwyContainer` and a zero byte follow. The extension is `.gwy`.

## Versions and variants

- `GWYO`: an older form, which Gwyddion's guide calls mostly extinct. Its parts have a 32-bit type number instead of a letter
- `GWYP`: the normal form
- `GWYQ`: Gwyddion's reader knows this mark as version 3

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/) | reads and writes |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/GWY.py) | reads. Part of its code was written with an AI assistant |
| [surfalize](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/gwy.py) | reads the height picture |
| [AFMReader](https://github.com/AFM-SPM/AFMReader/blob/0bface03ce384b58550af3267ee84b320034a665/AFMReader/gwy.py) | reads |
| [AtomicJ](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/gwyddionGwy) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Format of Gwyddion files](https://gwyddion.net/documentation/user-guide-en/gwyfile-format.html), the description by Gwyddion's makers
- [gwyfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/gwyfile.c), the reader and writer in Gwyddion's source, in a copy on GitHub

## Samples

None recorded yet.

## Original software

[Gwyddion](https://gwyddion.net/)

## Related formats

- [Gwyddion Simple Field (GSF)](../g/gwyddion-simple-field.md): the simple format of the same program
- [Gwyddion dumb dump](../g/gwyddion-dumb-dump.md): a plain dump of the same data

## Technical specification

From the makers' description, compared with the readers above. All numbers are little-endian.

After the four bytes of the signature comes one object. **An object** is stored as:

1. its type name, ended by a zero byte
2. its size in bytes, 32 bits, without the name and without the size itself
3. its parts, one after another, until the size is used up. The order is free and there is no padding

**A part** is stored as:

1. its name in UTF-8, ended by a zero byte
2. one letter for the type
3. the data

| Letter | Type | Size |
|---|---|---|
| `b` | true or false | 1 byte |
| `c` | character | 1 byte |
| `i` | whole number | 4 bytes |
| `q` | whole number | 8 bytes |
| `d` | floating point | 8 bytes |
| `s` | text in UTF-8, ended by a zero byte | varies |
| `o` | object, as above | varies |

A capital letter (`C`, `I`, `Q`, `D`, `S`, `O`) means a list: a 32-bit count, then the values. There is no list of true or false values, and empty lists are not stored.

**The names** in the outer `GwyContainer` look like paths. For picture number 0:

| Name | Contents |
|---|---|
| `/0/data` | the picture, an object `GwyDataField` |
| `/0/data/title` | its title |
| `/0/mask` | a mask of the same size |
| `/0/show` | another picture to show in its place |
| `/0/base/palette` | name of the colour scale |
| `/0/base/min`, `/0/base/max` | range of values shown |
| `/0/meta` | notes, as an object with text parts |
| `/0/data/log` | list of the steps done |

The numbers of the pictures can have gaps.

**A `GwyDataField`** has these parts:

| Name | Type | Contents |
|---|---|---|
| `xres`, `yres` | `i` | width and height in pixels |
| `xreal`, `yreal` | `d` | width and height in real units |
| `xoff`, `yoff` | `d` | place of the top left corner. Often left out when 0 |
| `si_unit_xy`, `si_unit_z` | `o` | units, objects `GwySIUnit` with the text part `unitstr` |
| `data` | `D` | the values, row by row from the top |

Infinite numbers and "not a number" are not allowed.

## Open questions and notes

None recorded yet.

## Sources

- [Format of Gwyddion files](https://gwyddion.net/documentation/user-guide-en/gwyfile-format.html)
- [gwyfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/gwyfile.c)
