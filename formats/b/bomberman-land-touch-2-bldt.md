---
id: bomberman-land-touch-2-bldt
name: "Bomberman Land Touch! 2 graphics (BLDT)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Hudson Soft"]
first_released: "<=2007"
date_basis: "sourced limit: the year of Bomberman Land Touch! 2, [Wikipedia](https://en.wikipedia.org/wiki/Bomberman_Land_Touch!_2)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["extensions", "samples", "a second reader", "unknown fields"]
---

# Bomberman Land Touch! 2 graphics (BLDT)

Tiles, colours, tile maps and sprites of the game Bomberman Land Touch! 2 for the Nintendo DS.

## How to recognise it

The first four bytes are `BLDT`. They don't say which of the four kinds of contents follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/format/bldt.c) (Windows, C) | opens and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None beyond the source of NitroPaint.

## Samples

None recorded yet.

## Original software

- Bomberman Land Touch! 2, a game by Hudson Soft

## Related formats

- [Hudson graphics for the Nintendo DS](../h/hudson-nintendo-ds-graphics.md)

## Technical specification

Numbers have the low byte first. After the mark come 4 bytes: the low 22 bits are the unpacked length, and the highest bit is set if the rest is packed with the LZSS method that the console has built in. The offsets below count in the unpacked contents.

- **Tiles:** length (4 bytes), width and height in tiles (1 each), a mark for the number of bits (1), one unknown byte, tiles of 8×8 pixels at 8.
- **Colours:** length (4 bytes), colours with 2 bytes each at 16.
- **Tile map:** length (4 bytes), width at 8 and height at 10 (2 each), entries with 2 bytes each at 16, in squares of 32×32 tiles.
- **Sprites:** the list of sprites starts at 20, with 8 bytes for each: number of its first part (2) and number of parts (1). The number at offset 12 leads to the parts, with 12 bytes each: x, y, tile number and bits (2 each). Bits 0 and 1 are the shape, 2 and 3 the size.

## Open questions and notes

None recorded yet.

## Sources

- [NitroPaint: `bldt.h`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/format/bldt.h)
- [Wikipedia: Bomberman Land Touch! 2](https://en.wikipedia.org/wiki/Bomberman_Land_Touch!_2): maker and year
