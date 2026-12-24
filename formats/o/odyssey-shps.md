---
id: odyssey-shps
name: "Odyssey: The Legend of Nemesis SHPS shapes"
also_known_as: ["SHPS", "NPIC"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["rsrc"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Paranoid Productions"]
first_released: "1996"
date_basis: "year of the game according to a comment in the decoder"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Odyssey: The Legend of Nemesis SHPS shapes

Sets of frames of 32 × 32 pixels in the Macintosh role-playing game Odyssey: The Legend of Nemesis. A set has its own colour table and a mask, and the packing is that of Pathways into Darkness. The game's engine comes from Minotaur, a game by Bungie.

## How to recognise it

A resource of the type `SHPS`. The header has 2,108 bytes, and the two 16-bit numbers at 18 are height and width, 32 each. There is no signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| resource_dasm | tools for Macintosh resources (C++); `render_sprite` with `--SHPS` saves the frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [resource_dasm, `Odyssey-NPIC-SHPS.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Odyssey-NPIC-SHPS.cc): decoder for both resource types
- [resource_dasm, `Bungie.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/DataCodecs/Bungie.cc): the packing

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Pathways into Darkness .256 pictures](../p/pathways-into-darkness-256.md): the same packing
- [PICT](../p/pict.md): the contents of `NPIC`

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of frames |
| 2 | 4 | size of the unpacked pixels |
| 6 | 4 | size of the unpacked mask |
| 10 | 4 | offset of the pixels |
| 14 | 4 | offset of the mask |
| 18 | 2 | height of a frame |
| 20 | 2 | width of a frame |
| 22 | 34 | unknown |
| 56 | 2 | number of colours in use |
| 58 | 2,048 | 256 colours with 16 bits each for number, red, green and blue |
| 2,106 | 2 | unknown |

Pixels and mask are packed as in [Pathways into Darkness .256](../p/pathways-into-darkness-256.md#technical-specification). Unpacked, the frames follow one another, row by row, with one byte per pixel. The mask has one bit per pixel, 4 bytes per row, and 1 means that the pixel shows.

**NPIC** is a normal Macintosh picture (`PICT`) whose bytes were scrambled. The decoder undoes that.

## Open questions and notes

- The order of the bits in the mask isn't certain. A comment in the decoder says that the highest bit is the leftmost pixel, but the code takes it for the rightmost.

## Sources

- Date: [resource_dasm, `Odyssey-NPIC-SHPS.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Odyssey-NPIC-SHPS.cc): a comment names the maker, the year and the engine
- [resource_dasm, `README.md`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md): resource types
- [resource_dasm, `Bungie.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/DataCodecs/Bungie.cc)
