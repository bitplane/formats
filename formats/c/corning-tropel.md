---
id: corning-tropel
name: "Corning Tropel UltraSort"
also_known_as: ["TTF"]
kinds: ["scientific or geospatial"]
extensions: ["ttf", "csv"]
mime_types: []
platforms: []
developers: ["Corning Tropel"]
first_released: "<=2019"
date_basis: "sourced limit: Gwyddion's news list, which says when the reader for the text files was added"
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

# Corning Tropel UltraSort

Height maps of wafers from the UltraSort machines of Corning Tropel. The binary form is a kind of [TIFF](../t/tiff.md) file with tags of its own and packed heights. The same maps can be exported as text.

## How to recognise it

The binary file starts like a TIFF file, but it has tags with numbers from 8001 to 8512. Its extension `.ttf` is also that of TrueType fonts, which start in another way. The text file starts with `Mapid: `.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ttffile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/ttffile.c), Gwyddion's reader for both kinds, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Tropel, without a result. The address of the maker's page on these machines no longer answers.

## Related formats

- [TIFF](../t/tiff.md): the outer form of the binary file

## Technical specification

From Gwyddion's source. No second reader was found.

**Binary file**: a TIFF directory with an extra field type 8000 for 64-bit floating point numbers. The tags that matter for the picture:

| Tag | Contents |
|---|---|
| 8004 | sensitivity |
| 8009 | pixels per millimetre |
| 8028 | name of the recipe |
| 8032 | scale |
| 8066 | number of the wafer |
| 8106 | name of the map |
| 8152, 8153 | width and height in pixels |
| 8154 | the packed heights |
| 8512 | the recipe as XML text |

The packed data start with four 32-bit numbers: 4 for the bytes of a sample, the bits of a full value, the bits of a difference (called d here) and the bits of a count. Then comes a stream of bits. It is made of 32-bit words, each with its bytes in reverse order, and is read from the highest bit down.

Each code has d bits and is a signed difference to the last height, apart from four codes:

| Code | Meaning |
|---|---|
| 2^(d-1) | points without data. A count follows, and there is one point more than the count |
| 2^(d-1) + 1 | a full value follows, with a sign |
| 2^(d-1) + 2 and 2^(d-1) - 1 | large steps down and up. They change the height, but do not give a point |

The height in micrometres is value × sensitivity / scale.

**Text file**: the lines `Mapid: `, `Size: ` with width and height such as `400x400`, the pixels per millimetre and `Units: Microns`. Then the heights follow, with commas between them. `NaN` marks a point without data.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.54 (2019)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [ttffile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/ttffile.c)
