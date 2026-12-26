---
id: nds-homebrew-grf
name: "GRF graphics file of grit and BlocksDS"
also_known_as: ["Grit RIFF"]
kinds: ["game graphics, sprite or bitmap font", "texture"]
extensions: ["grf"]
mime_types: []
platforms: ["Nintendo DS", "Game Boy Advance"]
developers: []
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
needs: ["date", "samples", "documentation"]
---

# GRF graphics file of grit and BlocksDS

A file for home-made games for the Nintendo DS and the Game Boy Advance. The converter grit writes it. It holds pixels, colours and a tile map in one file, in the form in which the console wants them.

## How to recognise it

`RIFF`, 4 bytes with the length, `GRF `. The next block is `HDRX`, or `HDR ` in older files.

## Versions and variants

- `HDR `: the older head. The current library of BlocksDS doesn't load it.
- `HDRX`: the current head, with the version 2 at its start.
- NitroPaint also knows files with the blocks `CELL` and `ANIM` for sprites and their animations. The library of BlocksDS has no such blocks.

## What opens it

| Program | What it does |
|---|---|
| [grit](https://github.com/blocksds/grit/blob/be59b920b6084ca7244188d73f7e2aeab9428d9a/libgrit/grit_xp.cpp) (C++) | writes it from ordinary pictures |
| [libnds of BlocksDS](https://github.com/blocksds/libnds/blob/0a32e336bf76f08b1e8dfd55d7fda7365d031dff/source/arm9/grf.c) (C, on the console) | loads all parts and unpacks them |
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/format/grf.c) (Windows, C) | opens and writes screens, textures and sprites, also with the older head |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libnds: `grf.h`](https://github.com/blocksds/libnds/blob/0a32e336bf76f08b1e8dfd55d7fda7365d031dff/include/nds/arm9/grf.h): head and all numbers with explanations

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nintendo DS textures (NSBTX)](../n/nintendo-ds-nsbtx.md): explains the texture kinds of the console

## Technical specification

Numbers have the low byte first. The file is a RIFF file: each block has a mark (4 bytes), the length of its data (4) and the data. The lengths are multiples of 4.

**`HDRX`:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version, 2 |
| 2 | 2 | kind of pixels: bits per pixel, or 128 for texture A5I3, 129 for A3I5, 130 for blocks of 4×4 |
| 4 | 2 | kind of map, see below |
| 6 | 2 | bits of an entry of the second map, 16 |
| 8 | 2 | number of colours |
| 10 | 1 | width of a tile |
| 11 | 1 | height of a tile |
| 12 | 1 | width of a group of tiles |
| 13 | 1 | height of a group of tiles |
| 14 | 2 | bit 0: colour 0 is transparent (textures) |
| 16 | 4 | width |
| 20 | 4 | height |

Kinds of map: 0 none, 1 with 16 palettes of 16 colours, 2 with 256 colours, 3 for screens that can be turned, with 1 byte for each entry, 4 without squares of 32×32 tiles and with 256 colours, 5 the same with 16 colours. NitroPaint takes 4 as a turned screen with entries of 2 bytes and doesn't know 5.

**Other blocks:** `GFX ` pixels or tiles, `PAL ` colours, `MAP ` tile map, `MTIL` groups of tiles, `MMAP` map of the groups, `PIDX` palette numbers of a 4×4 texture.

The data of these blocks start with 4 bytes. The low byte says how they are packed: 0 not at all, 0x10 LZ77, 0x20 Huffman, 0x30 run lengths. The other 3 bytes are the unpacked length. These are the methods that the console has built in.

## Open questions and notes

- A height of a texture needn't be a power of two.
- Offset 6 and offsets 12 and 13 come from the source of grit and libnds. NitroPaint doesn't use them.
- Still to find: documentation of the older head `HDR `

## Sources

- Date: no source
- [NitroPaint: `grf.h`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/format/grf.h)
- [libnds: `grf.h`](https://github.com/blocksds/libnds/blob/0a32e336bf76f08b1e8dfd55d7fda7365d031dff/include/nds/arm9/grf.h)
