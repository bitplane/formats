---
id: fm-towns-hel
name: "FM Towns HEL"
also_known_as: ["Herahera Animation", "へらへらアニメ"]
kinds: ["raster", "animation"]
extensions: ["hel"]
mime_types: []
platforms: ["FM Towns"]
developers: ["Herahera (へらへら)"]
first_released: "<=1993"
date_basis: "sourced limit: the years in the program's manual"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fmTownsHEL"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# FM Towns HEL

HEL (Herahera Animation) is a format for short black-and-white films on the FM Towns, a Japanese computer by Fujitsu. The free program ATOOL makes and plays them; its author signs as "Herahera".

## How to recognise it

Extension `.hel`. Files begin with `he1` and a zero byte, then `01 00 00 00`.

Names other tools give it: `FM Towns HEL bitmap`, `FM-Towns HEL Animation`, `deark: fmtowns_hel`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: `.hel` only |
| deark | decodes the picture: `.hel` only; saves each frame |
| hel2tif | separate converter |
| ATOOL (FM Towns) | the original program; makes and plays the films |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`ATOOL.DOC`](https://archive.org/download/fm-towns-free-software-collection-6/FM%20Towns%20Free%20Software%20Collection%206.iso/T_OS%2FHELANIME%2FATOOL.DOC), manual of the program, 1992–93, in Japanese: pictures of 160 × 120 in black and white, 2,400 bytes each, up to 959 pages. It doesn't describe the packed file
- [HEL (FM Towns)](https://fileformats.archiveteam.org/wiki/HEL_(FM_Towns)), Just Solve the File Format Problem: the layout of the file

## Samples

- [dexvert samples: fmTownsHEL](https://sembiance.com/fileFormatSamples/image/fmTownsHEL/)
- [`TOWNS.HEL`](https://archive.org/download/fm-towns-free-software-collection-6/FM%20Towns%20Free%20Software%20Collection%206.iso/T_OS%2FHELANIME%2FTOWNS.HEL) (16,812 bytes), [`HE2_03.HEL`](https://archive.org/download/fm-towns-free-software-collection-6/FM%20Towns%20Free%20Software%20Collection%206.iso/T_OS%2FHELANIME%2FHE2_03.HEL) (14,412 bytes) and [`OP.HEL`](https://archive.org/download/fm-towns-free-software-collection-6/FM%20Towns%20Free%20Software%20Collection%206.iso/T_OS%2FHELANIME%2FOP.HEL) (79,212 bytes) beside the program on FM Towns Free Software Collection 6
- Many more on [FM Towns Free Software Collection 8](https://archive.org/details/fm-towns-free-software-collection-8), folder `GRAPHICS/SONOTA/HERA_S2`, and on [Collection 9](https://archive.org/details/fm-towns-free-software-collection-9), folder `GRAPHICS/HEL`

## Original software

- ATOOL (Herahera Anime), a free program: folder `T_OS/HELANIME` of [FM Towns Free Software Collection 6](https://archive.org/details/fm-towns-free-software-collection-6) and folder `TOOL/HELANIME` of [FM Towns Marty Free Software Collection 1](https://archive.org/details/fm-towns-marty-1-free-software-collection). It was not opened

## Related formats

- [FM Towns MOV2 movie](../f/fm-towns-mov2.md): films in colour for the same computer

## Technical specification

From deark: little-endian. The number of frames, less one, is at offset 8. The frames start at offset 12. Each is 160 by 120 pixels of one bit, 2,400 bytes, and is applied to the picture before it.

## Open questions and notes

None recorded yet.

## Sources

- Date: [`ATOOL.DOC`](https://archive.org/download/fm-towns-free-software-collection-6/FM%20Towns%20Free%20Software%20Collection%206.iso/T_OS%2FHELANIME%2FATOOL.DOC), "1992–93"
- [HEL (FM Towns)](https://fileformats.archiveteam.org/wiki/HEL_(FM_Towns)), ArchiveTeam
- [dexvert: `src/format/image/fmTownsHEL.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fmTownsHEL.js)
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (FM Towns HEL bitmap/animation)
- [deark: `modules/misc2.c` line 3504](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c#L3504)
