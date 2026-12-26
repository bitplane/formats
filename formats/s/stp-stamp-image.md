---
id: stp-stamp-image
name: "STP and ROL (Papyrus stamps)"
also_known_as: ["Stamp", "Stamp roll", "Papyrus stamp image"]
kinds: ["raster", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["stp", "rol"]
mime_types: []
platforms: ["DOS"]
developers: ["Papyrus Design Group"]
first_released: "<=1991"
date_basis: "sourced limit: the year of the game"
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

# STP and ROL (Papyrus stamps)

A small picture with clear parts, used by the games of Papyrus Design Group: J.R.R. Tolkien's Riders of Rohan (1991) and Nomad (1993). The makers call it a stamp. It is laid over a background, such as a thing the player carries, an explosion or a star. A stamp roll, `.ROL`, holds several stamps in one file.

## How to recognise it

No signature. A stamp of Nomad starts with its width and height as 2-byte numbers. One of Riders of Rohan has the number 1 before them. A roll starts with rising 4-byte offsets, and the first one is four times the number of stamps.

## Versions and variants

| Version | Game | Start of the pixels |
|---|---|---|
| 1 | Riders of Rohan | 10; the file starts with the 2-byte number 1 |
| 2 | Nomad | 8; no version number |

All stamps in one roll are of the same version.

## What opens it

| Program | What it does |
|---|---|
| [Camoto (gamegraphics.js)](https://github.com/camoto-project/gamegraphicsjs) | reads and writes both, on the command line |
| [Nomad Resource Explorer](https://github.com/colinbourassa/nomad-resource-explorer) | shows those of Nomad |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Nomad reverse engineering](https://colinbourassa.github.io/software/nomad), by Colin Bourassa: stamps, rolls, palettes and the archive that holds them
- ModdingWiki: [STP Format](https://moddingwiki.shikadi.net/wiki/STP_Format), [ROL Format](https://moddingwiki.shikadi.net/wiki/ROL_Format_%28image_archive%29) and [Papyrus Palette Format](https://moddingwiki.shikadi.net/wiki/Papyrus_Palette_Format)
- Camoto: [`img-stp.js`](https://github.com/camoto-project/gamegraphicsjs/blob/a8452a9663efb49513f9cac443be4f1356250fcc/formats/img-stp.js) and [`img-rol.js`](https://github.com/camoto-project/gamegraphicsjs/blob/a8452a9663efb49513f9cac443be4f1356250fcc/formats/img-rol.js)
- Nomad Resource Explorer: [`imageconverter.cpp`](https://github.com/colinbourassa/nomad-resource-explorer/blob/3fa43867f13c810a6d74222c0b8c85f58db073a0/src/imageconverter.cpp)

## Samples

None recorded yet.

## Original software

J.R.R. Tolkien's Riders of Rohan and Nomad, two DOS games.

## Related formats

- [Nomad graphics](../n/nomad-graphics.md): the other pictures of Nomad

## Technical specification

Numbers are little-endian. Version 2:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | how far the picture is moved to the left when it is drawn |
| 6 | 2 | how far it is moved up |
| 8 | | the pixels |

Version 1 has the 2-byte number 1 first, and all else two bytes later.

The pixels are indexes into a palette of 256 colours, packed in runs that may cross from one row to the next:

| First byte | Meaning |
|---|---|
| highest bit set | the low 7 bits are a number of clear pixels |
| highest two bits 01 | the next byte is repeated; the low 6 bits say how many times |
| highest two bits 00 | that many plain bytes follow |

**Roll.** 4-byte offsets from the start of the file, one for each stamp, and then the stamps. No count is stored: the first offset divided by four gives it.

**Palette, `.PAL`.** A zero byte, the number of the first colour, and the number of colours, where 0 means 256. Then red, green and blue for each colour, 0 to 63.

## Open questions and notes

- In the games these files are inside `.DAT` archives, where they are packed once more. The page by Colin Bourassa describes this packing.
- All the descriptions trace back to the work of the same person, or were made with his help.

## Sources

- Date: [Wikipedia: J. R. R. Tolkien's Riders of Rohan](https://en.wikipedia.org/wiki/J.R.R._Tolkien%27s_Riders_of_Rohan)
- [Nomad reverse engineering](https://colinbourassa.github.io/software/nomad)
- [STP Format](https://moddingwiki.shikadi.net/wiki/STP_Format)
- [ROL Format](https://moddingwiki.shikadi.net/wiki/ROL_Format_%28image_archive%29)
- [Papyrus Palette Format](https://moddingwiki.shikadi.net/wiki/Papyrus_Palette_Format)
- [`img-stp.js`](https://github.com/camoto-project/gamegraphicsjs/blob/a8452a9663efb49513f9cac443be4f1356250fcc/formats/img-stp.js)
- [`img-rol.js`](https://github.com/camoto-project/gamegraphicsjs/blob/a8452a9663efb49513f9cac443be4f1356250fcc/formats/img-rol.js)
- [`imageconverter.cpp`](https://github.com/colinbourassa/nomad-resource-explorer/blob/3fa43867f13c810a6d74222c0b8c85f58db073a0/src/imageconverter.cpp)
