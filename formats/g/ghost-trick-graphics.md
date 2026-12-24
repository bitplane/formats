---
id: ghost-trick-graphics
name: "Ghost Trick graphics"
also_known_as: ["TDS"]
kinds: ["game graphics, sprite or bitmap font", "texture", "animation"]
extensions: []
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Capcom"]
first_released: "<=2010"
date_basis: "sourced limit: the year of Ghost Trick: Phantom Detective, [Wikipedia](https://en.wikipedia.org/wiki/Ghost_Trick:_Phantom_Detective)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["extensions", "samples", "a second reader", "layout of the animations"]
---

# Ghost Trick graphics

Tiles, sprites and textures of the detective game Ghost Trick: Phantom Detective for the Nintendo DS.

## How to recognise it

A texture starts with the four bytes `sdt.`. Tiles and sprites have no mark. A tile file starts with 0x11, the number of the packing method.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroCell.c) (Windows, C) | opens tiles, sprites, animations and textures. It writes tiles and textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None beyond the source of NitroPaint.

## Samples

None recorded yet.

## Original software

- Ghost Trick: Phantom Detective, a game by Capcom

## Related formats

- [Nintendo DS cells and cell animations (NCER, NANR)](../n/nintendo-ds-ncer-nanr.md): Nintendo's own files for sprites and animations
- [Nintendo DS textures (NSBTX)](../n/nintendo-ds-nsbtx.md): explains the texture kinds 1 to 7 of the console

## Technical specification

Numbers have the low byte first.

**Tiles:** one or more packed parts, one after another, each filled up with zeros to a multiple of 4 bytes. The method is the LZ method with the number 0x11 that many games of the console use. Unpacked, the parts hold tiles of 8×8 pixels with 4 bits and no head.

**Sprites:** at the start stands a list of offsets with 2 bytes each, which count in units of 2 bytes. The first one therefore also gives the number of sprites. At each place are the number of parts (2 bytes) and 6 bytes for each part, in the form that the console itself uses.
**Textures,** which NitroPaint calls `TDS`:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `sdt.` |
| 4 | 4 | number of textures. NitroPaint only takes files with 1 |
| 8 | 1 | texture kind of the console |
| 9 | 1 | width as a power of two: 8 << n |
| 10 | 1 | height as a power of two: 8 << n |
| 11 | 1 | not used by NitroPaint |
| 12 | 4 | offset of the pixels |
| 16 | 4 | length of the pixels |
| 20 | 4 | offset of the colours |
| 24 | 4 | length of the colours |
| 28 | 4 | width |
| 32 | 4 | height |

In kind 5 (blocks of 4×4 pixels) the first two thirds of the pixel part are the pixels, and the last third holds the palette numbers. The length of the file is a multiple of 4.

## Open questions and notes

- The layout of the animations of this game isn't described here.

## Sources

- [NitroPaint: `texture.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/texture.c)
- [NitroPaint: `texture.h`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/texture.h)
- [NitroPaint: `NitroCharacter.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroCharacter.c)
- [NitroPaint: `README.md`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/README.md): list of formats
- [Wikipedia: Ghost Trick: Phantom Detective](https://en.wikipedia.org/wiki/Ghost_Trick:_Phantom_Detective): maker and year
