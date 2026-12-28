---
id: wyko-opd
name: "Wyko OPD"
also_known_as: ["Veeco Vision OPD", "Wyko ASCII"]
kinds: ["scientific or geospatial"]
extensions: ["opd", "asc"]
mime_types: []
platforms: []
developers: ["Wyko", "Veeco"]
first_released: "<=2008"
date_basis: "sourced limit: Gwyddion's news list, which says when the reader was added"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software", "documentation"]
---

# Wyko OPD

Height pictures from Wyko microscopes, which measure a surface with the stripes that light makes on it. The program for them is called Vision. There is a binary form and a text form.

## How to recognise it

The binary form has `01 00` and then `Directory`. The text form starts with `Wyko ASCII Data File Format` and three numbers.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads both forms |
| [surfalize](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/opd.py) | reads the binary form |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/OPD.py) | reads the binary form. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [opdfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/opdfile.c), Gwyddion's reader, in a copy of its source on GitHub
- [opd.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/opd.py), the reader of surfalize

## Samples

- [`test_1.opd`](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/tests/test_files/test_1.opd) and [`test_2.opd`](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/tests/test_files/test_2.opd) (1,067,668 bytes each), from the tests of surfalize

## Original software

Not found. archive.org was searched for Wyko and Veeco. The copies of the makers' sites that were looked at ([Wyko, January 1999](https://web.archive.org/web/19990117100638/http://www.wyko.com:80/), [Veeco, December 2008](https://web.archive.org/web/20081221105746/http://www.veeco.com:80/)) show no download on the first page.

## Related formats

- [Dektak OPDx](../d/dektak-opdx.md): a later format of the same makers

## Technical specification

From the readers above, which agree unless noted. Numbers are little-endian.

**Binary form**: 2 bytes, then a list of entries of 24 bytes:

| Offset | Size | Contents |
|---|---|---|
| 0 | 16 | name |
| 16 | 2 | type |
| 18 | 4 | size of the data |
| 22 | 2 | flags |

The first entry is called `Directory`. Its size is the size of the whole list, with itself. The data of the other entries follows the list in the same order and without gaps.

| Type | Contents |
|---|---|
| 1 | the list itself |
| 3 | picture |
| 5 | text |
| 6 | 16-bit whole number |
| 7 | 32-bit floating point number |
| 8 | 64-bit floating point number |
| 12 | 32-bit whole number |
| 15 | other data. If it appears, places after it can be wrong |

**A picture** has the width, the height and the number of bytes per pixel, 2 bytes each. The pixels follow column by column from the left, and each column starts at the bottom.

| Bytes per pixel | Values | Bad points |
|---|---|---|
| 1 | unsigned | |
| 2 | signed | 32766 and higher |
| 4 | floating point | 1e38 and higher |

The heights are in the entry `RAW_DATA`, `RAW DATA`, `OPD`, `Raw` or `SAMPLE_DATA`, and photos in `Image` or `Intensity`. Height in nanometres = value × `Wavelength` / `Mult`. `Pixel_size` is the width of a pixel in millimetres, and `Aspect` times that is its height.

**Text form**: the three numbers of the first line are the form of the table, whether the values are real units, and whether they are floating point. Lines with tabs follow: `X Size` and `Y Size` with a value, the settings with name, type, size and value, and the pictures. In form 0 each line holds one column of the picture, from the bottom up. In forms 1 and 2 each line has x, y and the value of one point. `Bad` marks a bad point.

## Open questions and notes

surfalize takes only 32767 as a bad 16-bit value; the other two take 32766 and higher.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [opdfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/opdfile.c)
- [opd.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/opd.py)
