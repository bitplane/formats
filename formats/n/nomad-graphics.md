---
id: nomad-graphics
name: "Nomad graphics"
also_known_as: ["DEL", "PLN", "Nomad delta image", "Nomad planet texture"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation", "texture"]
extensions: ["del", "pln", "lbm"]
mime_types: []
platforms: ["DOS"]
developers: ["Papyrus Design Group", "Intense! Interactive"]
first_released: "<=1993"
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

# Nomad graphics

The pictures of Nomad, a DOS game from 1993 about trade and talk in space. The aliens are made of `.DEL` pictures that are laid over each other. The surface of each planet is a `.PLN` picture. The full screens end in `.LBM`, but they aren't [ILBM](../i/ilbm.md) files. The game also uses [stamps](../s/stp-stamp-image.md).

## How to recognise it

No signature. A `.PLN` file is 20,002 bytes long and starts with C8 00. A `.DEL` or `.LBM` file starts with its width and height as 2-byte numbers.

## Versions and variants

| Ending | Content |
|---|---|
| `.DEL` | a piece of an alien, packed |
| `.PLN` | the surface of a planet, 200 × 100, not packed |
| `.LBM` | a full picture, not packed |

## What opens it

| Program | What it does |
|---|---|
| [Nomad Resource Explorer](https://github.com/colinbourassa/nomad-resource-explorer) | shows them all, and the animations |
| [Camoto (gamegraphics.js)](https://github.com/camoto-project/gamegraphicsjs) | reads and writes `.DEL` and `.PLN`, on the command line |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Nomad reverse engineering](https://colinbourassa.github.io/software/nomad), by Colin Bourassa, for all three
- [ModdingWiki: DEL Format](https://moddingwiki.shikadi.net/wiki/DEL_Format)
- Nomad Resource Explorer: [`imageconverter.cpp`](https://github.com/colinbourassa/nomad-resource-explorer/blob/3fa43867f13c810a6d74222c0b8c85f58db073a0/src/imageconverter.cpp)
- Camoto: [`img-del.js`](https://github.com/camoto-project/gamegraphicsjs/blob/a8452a9663efb49513f9cac443be4f1356250fcc/formats/img-del.js) and [`img-pln.js`](https://github.com/camoto-project/gamegraphicsjs/blob/a8452a9663efb49513f9cac443be4f1356250fcc/formats/img-pln.js)

## Samples

None recorded yet.

## Original software

Nomad, also called Project Nomad, published by GameTek.

## Related formats

- [STP and ROL (Papyrus stamps)](../s/stp-stamp-image.md): the stamps of the same game

## Technical specification

Numbers are little-endian. All pixels are indexes into a palette of 256 colours, whose format is on the page about [stamps](../s/stp-stamp-image.md).

**`.PLN`.** The width in 2 bytes, then the pixels row by row. The height comes from the size of the file. The colours are 128 to 191. A planet can have several palettes: `WORLD20a.pln` goes with `WORLD20a.pal` to `WORLD20m.pal`.

**`.LBM`.** The width and height, 2 bytes each, then the pixels row by row.

**`.DEL`.** The width and height, 2 bytes each, then commands. The low two bits of a command say what it is, and the high six bits are a count.

| Low bits | Meaning |
|---|---|
| 00 | a run of count pixels stored as differences, see below |
| 01 | the next byte is repeated count times |
| 10 | count pixels are clear; if the count is 0, the next byte is the count |
| 11 | one plain byte follows |

A run of differences starts with a plain byte. Each pixel after it takes 4 bits, high half first: 0 to 7 is added to the last pixel, and 8 to 15 stands for -8 to -1. If half a byte is left over at the end it isn't used.

The clear parts let the picture below show through. `.ANM` files in the same archive say which pictures make up each frame.

## Open questions and notes

- In the archive most files are packed once more. For the full pictures the width and height stand before the packed data.

## Sources

- Date: [Wikipedia: Nomad](https://en.wikipedia.org/wiki/Nomad_%28video_game%29)
- [Nomad reverse engineering](https://colinbourassa.github.io/software/nomad)
- [ModdingWiki: DEL Format](https://moddingwiki.shikadi.net/wiki/DEL_Format)
- [`imageconverter.cpp`](https://github.com/colinbourassa/nomad-resource-explorer/blob/3fa43867f13c810a6d74222c0b8c85f58db073a0/src/imageconverter.cpp)
- [`img-del.js`](https://github.com/camoto-project/gamegraphicsjs/blob/a8452a9663efb49513f9cac443be4f1356250fcc/formats/img-del.js)
- [`img-pln.js`](https://github.com/camoto-project/gamegraphicsjs/blob/a8452a9663efb49513f9cac443be4f1356250fcc/formats/img-pln.js)
