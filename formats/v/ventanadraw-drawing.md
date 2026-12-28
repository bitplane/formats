---
id: ventanadraw-drawing
name: "VentanaDraw drawing"
also_known_as: ["ComputerEasy Draw", "Drô", "VDR"]
kinds: ["vector"]
extensions: ["vdr"]
mime_types: []
platforms: ["Windows"]
developers: ["Computer Easy International"]
first_released: "<=1991"
date_basis: "sourced limit: Dr\u00f4 1.5"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# VentanaDraw drawing

Drawings of a cheap Windows program that had three names: VentanaDraw, Drô and ComputerEasy Draw. You build a drawing from ready shapes and can put bitmaps in it.

## How to recognise it

The file starts with `VR`, 03 and 00 (hexadecimal; the byte at 3 isn't named), and has 00 at 4, by TrID's list.

## Versions and variants

VentanaDraw 1.2 was tested by PC Magazine in October 1991.

## What opens it

| Program | What it does |
|---|---|
| VentanaDraw, Drô, ComputerEasy Draw (Windows, closed) | the program itself; it can export Windows metafiles |

## Documentation

No description was found.

- [TrID's definition](https://mark0.net/soft-trid-deflist-v.html), `vdr.trid.xml` in its pack of definitions, from 21 files
- [WinWorld](https://winworldpc.com/product/dro): what the program is, and its names

## Samples

None recorded yet.

## Original software

- [Drô 1.5](https://winworldpc.com/product/dro) (1991) at WinWorld. The package also has clip art and an animation program, ANIMaxx

It was not opened for this page. The Internet Archive had none under these names.

## Related formats

None known.

## Technical specification

Only the first bytes are known. What the program can draw: ready shapes, text, masks and bitmaps.

## Open questions and notes

None recorded yet.

## Sources

- Date: [WinWorld](https://winworldpc.com/product/dro), which dates version 1.5 to 1991
- [TrID's definition](https://mark0.net/soft-trid-deflist-v.html), `vdr.trid.xml` in its pack of definitions
- [PC Magazine, 29 October 1991: test of VentanaDraw 1.2](https://archive.org/details/PC-Mag-1991-10-29)
