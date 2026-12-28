---
id: dme-rasterscope-img
name: "DME Rasterscope image"
also_known_as: ["Danish Micro Engineering SPM"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["img"]
mime_types: []
platforms: []
developers: ["Danish Micro Engineering"]
first_released: "<=2006"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# DME Rasterscope image

A height map from the Rasterscope scanning probe microscopes of the firm DME (Danish Micro Engineering). The numbers are 16 bits wide, and each row has its own power of two as a scale.

## How to recognise it

The first six bytes are the text `RSCOPE`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Gwyddion | reads; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Gwyddion: `dmefile.c`](https://github.com/christian-sahlmann/gwyddion/blob/b0a16600d36fca015c2c3aabda489ea38db0e969/modules/file/dmefile.c), in a copy of its source on GitHub: all header fields and the scale of the rows. It mentions a document by the maker, which wasn't found.
- One search of public code found no other reader.

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the name of the maker. The [maker's site](https://www.dme-spm.com/) offers no such program now. Its [copy of 2008](https://web.archive.org/web/20080509163744/http://www.dme-spm.com/freeware.html) offers only a calculator, the DME Calculator, that was part of the package for controlling the instruments.

## Related formats

None known.

## Technical specification

Low byte first. The real numbers in the header are those of Turbo Pascal, 6 bytes long: one byte for the exponent, then 39 bits for the fraction, and the sign in the top bit of the last byte. A text has a byte with its length in front.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 6 | `RSCOPE` |
| 6 | 2 | version of the format |
| 8 | 2 | version of the program |
| 10 | 2 | size of the header, at least 4048 |
| 12 | 4 | size of the data |
| 16 | 17 | time, as text |
| 33 | 149 | comment |
| 182 | 1 | kind of data |
| 306, 310 | 4 each | width, height |
| 314, 320 | 6 each | size of the area in x and y |
| 326, 332 | 6 each | offset in x and y |
| 338 | 20 | title |
| 358, 364 | 6 each | pause, speed |
| 370, 376 | 6 each | tunnel current, bias |
| 382 | 6 | loop gain |
| 388 | 2 | direction |
| 390 | 1 | kind of head |
| 682, 688, 694 | 6 each | calibration of x, y and z |
| 820, 826, 832 | 6 each | lowest, highest and mean value |
| 838, 844 | 6 each | full scale, offset of the scale |
| 850, 856, 862 | 6 each | corrections of slope in x and y, and of the offset |
| 868, 869 | 1 each | slope is known, roughness is known |
| 870, 876, 882 | 6 each | roughness Ra, rms, Ry |
| 2905 | 1 | form of display |
| 2906, 2908, 2910 | 2 each | turned, polar and azimuth angle |
| 2912 | 6 | part of the scale |
| 3252 | 1 | way of taking out the slope |
| 3291 | 6 | factor for the height |

The bytes between these fields are reserved.

**Data.** First width × height 16-bit numbers with a sign, top row first, and each row from right to left. Then one 16-bit number for each row; its lowest 4 bits are a power k. The size of the data is therefore 2 × (width + 1) × height.

Height in ångström = number × 2^k × factor at 3291 × calibration of z. The size of the area is also in ångström: the size at 314 or 320 × the calibration of that axis.

## Open questions and notes

- A note in Gwyddion's source says that the calibration of y is missing in the maker's document.

## Sources

- [Gwyddion: `dmefile.c`](https://github.com/christian-sahlmann/gwyddion/blob/b0a16600d36fca015c2c3aabda489ea38db0e969/modules/file/dmefile.c)
