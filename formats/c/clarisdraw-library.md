---
id: clarisdraw-library
name: "ClarisDraw clip art library"
also_known_as: ["CLB"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["clb"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Claris"]
first_released: "<=1995"
date_basis: "sourced limit: ClarisDraw 1.0 for Windows"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# ClarisDraw clip art library

Clip art for ClarisDraw, the drawing program that came after MacDraw. One library holds a set of drawings that can be put on a page.

## How to recognise it

The file starts with 02 00 (hexadecimal), and `EXPW` stands at 4, by TrID's list.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ClarisDraw (Windows and Macintosh, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/clb-cd.trid.xml), from 134 files
- [WinWorld](https://winworldpc.com/product/clarisdraw): the versions of the program

## Samples

- [`Ordino2d.clb`](https://github.com/glepore70/pronom-research/raw/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/c/clb2/Ordino2d.clb) (16,231 bytes)
- [`Bulles.clb`](https://github.com/glepore70/pronom-research/raw/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/c/clb2/Bulles.clb) (18,172 bytes)
- [`EntrTex1.clb`](https://github.com/glepore70/pronom-research/raw/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/c/clb2/EntrTex1.clb) (18,296 bytes)
- [`Transprt.clb`](https://github.com/glepore70/pronom-research/raw/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/c/clb2/Transprt.clb) (19,958 bytes)

The last one begins as described above.

## Original software

- [ClarisDraw 1.0](https://winworldpc.com/product/clarisdraw) for Windows (December 1995) and Macintosh at WinWorld, with manuals
- [ClarisDraw](https://archive.org/details/claris-claris-draw-1994-07-english-3.5-1.44-mb) (July 1994) at the Internet Archive

## Related formats

- [ClarisDraw](../c/clarisdraw.md): the drawings
- [CorelMOSAIC library](../c/corelmosaic-library.md), [MINOS drawing and cell library](../m/minos-drawing.md): other files with the ending `.clb`

## Technical specification

Only the first 8 bytes are known.

## Open questions and notes

None recorded yet.

## Sources

- Date: [WinWorld](https://winworldpc.com/product/clarisdraw), which dates version 1.0 for Windows to December 1995
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/clb-cd.trid.xml)
