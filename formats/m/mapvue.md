---
id: mapvue
name: "MapVue"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["map"]
mime_types: []
platforms: []
developers: ["ADE Phase Shift"]
first_released: "<=2009"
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

# MapVue

Maps of the shape of a surface, measured with the stripes that light makes on it. Gwyddion lists the format under the name MapVue.

## How to recognise it

The first two bytes hold 1111 for a map of heights or 2222 for a map of brightness, in decimal. A tag, such as 2, 3 or 51, follows in the next two bytes. The extension is `.map`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads. It estimates the scale of 16-bit maps |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [mapvue.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/mapvue.c), Gwyddion's reader, in a copy of its source on GitHub

The reader refers to a description of the format, but does not say where it is.
- [ADE MicroXAM-100 Optical Profilometer](https://archive.org/details/manualzilla-id-5974323), a laboratory's manual that names MapVue as the program that works on the measured pictures

## Samples

None recorded yet.

## Original software

Not found. archive.org and the web were searched on 28 December 2026; there are only manuals and papers that name the program. The web archive did not answer for the site of the maker, phase-shift.com.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are little-endian. Decimal numbers are 32-bit floating point.

After the first two bytes comes a row of tagged groups. Each starts with the number of the tag in 2 bytes. Most groups then have a mark and their length: `AA CC` and 2 bytes, or `BB CC` and 4 bytes. Tag 301 ends the row, and the pixels follow.

| Tag | Contents |
|---|---|
| 2 | first column, first row, width, height, 2 bytes each. No mark and no length. The pixels then have 16 bits |
| 3 | the same with 4 bytes each. The pixels then have 32 bits |
| 51, 52, 53 | texts of 256 bytes, with time and date |
| 101 | wedge and wavelength |
| 155 | marks that show the place and the scale |
| 201 | scale of the data |
| 550 | shape of a pixel |
| 551 | magnification, shape of a pixel, scale in y |
| 851, 852, 853 | names for the texts |
| 901 | comment, 256 bytes |
| 951 | centre and radius |

There are more tags for the display and the machine.

**Pixels**: signed whole numbers, row by row. The highest possible number (32767 or 2147483647) marks a point without a value.

## Open questions and notes

None recorded yet.

## Sources

- Maker: [manual of the MicroXAM-100](https://archive.org/details/manualzilla-id-5974323)
- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [mapvue.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/mapvue.c)
