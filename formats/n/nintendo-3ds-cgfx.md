---
id: nintendo-3ds-cgfx
name: "CGFX graphics container (Nintendo 3DS)"
also_known_as: ["BCRES", "BCMDL", "BCTEX"]
kinds: ["texture", "3D model or scene"]
extensions: ["bcres", "cgfx", "bcmdl", "bctex"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Nintendo"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# CGFX graphics container (Nintendo 3DS)

Nintendo's own container for the graphics of a game on the 3DS. It can hold models, textures, materials and animations, each kind with its own list. This page describes the textures. CTPK is the smaller file for textures alone.

## How to recognise it

Begins with the text `CGFX`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu](https://github.com/IcySon55/Kuriimu/blob/ebfbf8de50755cc32a7e1ea4aee394628d49d3d2/src/image/image_nintendo/CGFX.cs) (Windows) | shows, exports and replaces the textures |
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/BCH/BCH.cs) (Windows) | shows models and textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [3dbrew, CGFX](https://www.3dbrew.org/wiki/CGFX): the container, models and textures
- Kuriimu, [`CGFX.cs`](https://github.com/IcySon55/Kuriimu/blob/ebfbf8de50755cc32a7e1ea4aee394628d49d3d2/src/image/image_nintendo/CGFX.cs) and [`CgfxSupport.cs`](https://github.com/IcySon55/Kuriimu/blob/ebfbf8de50755cc32a7e1ea4aee394628d49d3d2/src/image/image_nintendo/CgfxSupport.cs): the textures. The later Kuriimu2 only names the format

## Samples

None recorded yet.

## Original software

- [Mario Kart 7](https://archive.org/details/mario-kart-7-usa-en-fr-es-rev-1-decrypted.-3ds) (Nintendo, Nintendo 3DS), American. Changed copy: decrypted; no unchanged copy was found
- [Animal Crossing: New Leaf](https://archive.org/details/3-ds-0493-animal-crossing-new-leaf-usa.-3ds) (Nintendo, Nintendo 3DS), American
- [Fire Emblem Awakening](https://archive.org/details/fire-emblem-awakening-legit-cia) (Nintendo 3DS)

The sources name no game, so it isn't known whether these have such files. None of them was opened for this page.

## Related formats

- [Nintendo 3DS CTPK](../n/nintendo-3ds-ctpk.md): textures alone

## Technical specification

Numbers have 4 bytes, low byte first, except where said. A place is mostly counted from the field that holds it.

The header: `CGFX`, byte order (2 bytes), size of the header (2 bytes), version, size of the file, number of blocks.

The first block begins with `DATA` and its size. Then come 16 pairs, a number of entries and the place of a list. The first pair is for models, the second for textures.

A list begins with `DICT`, its size and the number of entries, and a root of 16 bytes. Each entry has 16 bytes: a number of a bit, left and right neighbour (2 bytes each), the place of the name and the place of the object. The first three make a search tree for the names.

A texture:

| Offset | Meaning |
|---|---|
| 0x00 | kind |
| 0x04 | `TXOB` |
| 0x08 | version |
| 0x0C | place of the name |
| 0x10 | number and place of extra data by the user |
| 0x18 | height |
| 0x1C | width |
| 0x20 | format and type in the numbers of OpenGL |
| 0x28 | number of mipmaps, with the picture itself |
| 0x34 | format |
| 0x3C | height, width again |
| 0x44 | size of the pixels |
| 0x48 | place of the pixels |

The formats are: 0 is 32 bits, 1 is 24 bits, 2 is 16 bits with 5 for a colour and 1 of alpha, 3 is 16 bits with 5, 6 and 5, 4 is 16 bits with 4 for each part, 5 is grey and alpha with 8 bits each, 6 is two channels of 8 bits, 7 is 8 bits of grey, 8 is 8 bits of alpha, 9 is grey and alpha with 4 bits each, 10 is 4 bits of grey, 11 is 4 bits of alpha, 12 is ETC1, 13 is ETC1 with alpha. The pixels are in tiles of 8 × 8, one row of tiles after the other. The next mipmap has half the width and height and follows at once. With extra data by the user the fields from 0x3C on come later.

## Open questions and notes

- 3dbrew isn't sure of the formats 11 and 13. Kuriimu has them as alpha and as ETC1 with alpha.

## Sources

- Date: no source
- [3dbrew, CGFX](https://www.3dbrew.org/wiki/CGFX)
- [`CGFX.cs`](https://github.com/IcySon55/Kuriimu/blob/ebfbf8de50755cc32a7e1ea4aee394628d49d3d2/src/image/image_nintendo/CGFX.cs)
- [`CgfxSupport.cs`](https://github.com/IcySon55/Kuriimu/blob/ebfbf8de50755cc32a7e1ea4aee394628d49d3d2/src/image/image_nintendo/CgfxSupport.cs)
