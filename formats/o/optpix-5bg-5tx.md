---
id: optpix-5bg-5tx
name: "OPTPiX iMageStudio files for the Nintendo DS (5BG, 5TX, 5PL, 5PC)"
also_known_as: ["NTBG", "NTTX", "NTPL", "NTPC"]
kinds: ["game graphics, sprite or bitmap font", "texture"]
extensions: ["5bg", "5tx", "5pl", "5pc"]
mime_types: []
platforms: ["Nintendo DS", "Windows"]
developers: ["Web Technology Corp."]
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
needs: ["date", "samples", "a second reader"]
---

# OPTPiX iMageStudio files for the Nintendo DS (5BG, 5TX, 5PL, 5PC)

Files that the picture editor OPTPiX iMageStudio wrote for Nintendo DS games. `.5bg` is a screen with tiles, map and colours, `.5tx` a texture, `.5pl` and `.5pc` are palettes.

## How to recognise it

| Extension | Mark |
|---|---|
| `.5bg` | `NTBG` |
| `.5tx` | `NTTX` |
| `.5pl` | `NTPL` |
| `.5pc` | `NTPC` |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/combo2d.c) (Windows, C) | opens all four. It writes `.5tx`, and `.5bg` with screens |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None beyond the source of NitroPaint.

## Samples

None recorded yet.

## Original software

- OPTPiX iMageStudio by Web Technology Corp., a Japanese firm that became part of CRI Middleware in 2021

## Related formats

- [Nintendo DS textures (NSBTX)](../n/nintendo-ds-nsbtx.md): explains the texture kinds 1 to 7 of the console
- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md)

## Technical specification

Numbers have the low byte first. The file starts with the common head of the Nitro files: mark (4 bytes), byte order (2), version (2), length of the file (4), length of the head (2), number of blocks (2). Each block has a mark (4), its length (4) and data. Offsets count from the start of the data.

**Colours, `PALT`:** number of colours (4 bytes), then 2 bytes for each colour.

**Texture, `IMGE`:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | texture kind of the console, 1 to 7 |
| 1 | 1 | width as a power of two: 8 << n |
| 2 | 1 | height as a power of two: 8 << n |
| 3 | 1 | 1 if colour 0 is transparent |
| 4 | 2 | width that is in use |
| 6 | 2 | height that is in use |
| 8 | 4 | length of the pixels |
| 12 | … | pixels |

Kind 5 (blocks of 4×4 pixels) has the palette numbers of the blocks behind the pixels, half as long as these. Kind 7 stores its colours directly and needs no `PALT`.

**Screen, `BGDT`:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | low byte: kind of screen. Bits 16 to 23: bytes of one map entry |
| 4 | 4 | length of the map |
| 8 | 2 | width of the map in tiles |
| 10 | 2 | height of the map in tiles |
| 12 | 2 | width of the tile picture in tiles |
| 14 | 2 | height of the tile picture in tiles |
| 16 | 4 | length of the tiles |
| 20 | … | map, then tiles |

Kinds of screen: 0 with 16 palettes of 16 colours, 1 with 256 colours, 3 with 256 colours that can be turned and scaled, 0x10 and 0x11 pictures without tiles in 256 colours, 0x12 a picture with direct colours. A map entry of 4 bytes or more has the tile number in its low 16 bits, mirroring in bits 26 and 27, and the palette in bits 28 to 31.

A `.5bg` can hold `OBJD` with a sprite in place of `BGDT`: bits 8 and 9 of the first number are the size and bits 10 and 11 the shape of the parts, at 16 and 18 stand the numbers of columns and rows (2 bytes each), at 20 the length of the tiles, and from 24 on 4 bytes for each part, followed by the tiles. If a block `DFPL` is there, the tiles have 4 bits, otherwise 8. This block has the palette number of each part, 1 byte each, from offset 4 of its data on.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Web Technology Corp.](https://www.webtech.co.jp/eng/): the maker
- [NitroPaint: `NitroPalette.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroPalette.c)
- [NitroPaint: `texture.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/texture.c)
- [NitroPaint: `README.md`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/README.md): list of formats
