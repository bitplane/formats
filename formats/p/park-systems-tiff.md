---
id: park-systems-tiff
name: "Park Systems TIFF"
also_known_as: ["PSIA", "XE", "SmartScan"]
kinds: ["scientific or geospatial"]
extensions: ["tiff", "tif"]
mime_types: []
platforms: []
developers: ["PSIA", "Park Systems"]
first_released: "<=2006"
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

# Park Systems TIFF

Scans from atomic force microscopes of the company Park Systems, formerly PSIA. It is a TIFF file: the normal picture is only a coloured view, and the measured heights are in private tags.

## How to recognise it

A TIFF file with tag 50432, whose value is 0E031301 hex.

## Versions and variants

Tag 50433 gives the version: 01000001 or 01000002 hex. The second kind has a longer header and allows more kinds of numbers.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [AtomicJ](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/park) | reads |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/PS.py) | reads. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [psia.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/psia.c), Gwyddion's reader, in a copy of its source on GitHub
- [The readers of AtomicJ](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/park)

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org gave nothing. The web archive's list for parkafm.com has no program, and the list for psia.co.kr could not be read. The maker's live site, [parksystems.com](https://www.parksystems.com/), offers no download on its front page.

## Related formats

- [TIFF](../t/tiff.md): the container
- [PS-PPT](../p/park-ps-ppt.md): a later format for force curves

## Technical specification

From Gwyddion's source. Numbers in the private tags are little-endian.

| Tag | Contents |
|---|---|
| 50432 | mark, 0E031301 hex |
| 50433 | version |
| 50434 | the values |
| 50435 | the header |
| 50436 | comment |
| 50437 | line profile |
| 50438, 50439 | header and values of curves |

The header has these fields, in this order. Texts have 2 bytes per character.

1. kind, 4 bytes: 0 picture, 1 line profile, 2 curves
2. name of the channel (32 characters) and mode of the microscope (8 characters)
3. strength of the low-pass filter, 64-bit float
4. automatic flattening, AC track, width, height: 4 bytes each
5. angle, 64-bit float; sine scan, 4 bytes; overscan, 64-bit float
6. forward, scan up, x and y exchanged: 4 bytes each
7. width and height in micrometres, position in x and y, scan rate and set point: 64-bit floats
8. unit of the set point (8 characters)
9. voltages of tip and sample, factor of the data ("gain"), z scale and z offset: 64-bit floats
10. unit of the values (8 characters)
11. lowest, highest and mean value, packing, logarithmic, square pixels: 4 bytes each

In version 2 more fields follow. One tells the kind of number: 0 for 16-bit and 1 for 32-bit whole numbers, 2 for 32-bit floats. Version 1 always has 16-bit numbers.

The bottom row comes first. A height is (value × z scale + z offset) × gain, in the unit of the header. All three readers use the same formula. A z scale of 0 is taken as 1.

## Open questions and notes

None recorded yet.

## Sources

- Date: [psia.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/psia.c)
- [The readers of AtomicJ](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/park)
