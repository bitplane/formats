---
id: nintendo-ds-mbb
name: "Nintendo DS screen file MBB"
also_known_as: []
kinds: ["raster"]
extensions: ["mbb"]
mime_types: []
platforms: ["Nintendo DS"]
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
needs: ["original software", "developer", "date", "samples", "second reader", "specification"]
---

# Nintendo DS screen file MBB

A screen for the Nintendo DS with colours, tiles and up to four tile maps in one file. The source of NitroPaint doesn't say from which game it comes.

## How to recognise it

There is no mark. The offsets in the head have to lie inside the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/combo2d.c) (Windows, C) | opens and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None beyond the source of NitroPaint.

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the name. In the lists of Nintendo's kits for makers of games found there, no tool has it.

## Related formats

- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md): Nintendo's own files for the same parts

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | offset of the colours: 256 with 2 bytes each |
| 4 | 4 | offset of the tiles |
| 8 | 16 | offsets of four maps, 0 for none |
| 0x18 | 64 | 16 bytes for each map. At 8 its width, at 10 its height in pixels (2 bytes each) |
| 0x59 | 1 | 0x80 for tiles with 8 bits, otherwise 4 |
| 0x60 | 2 | length of the tiles in units of 32 bytes |

The head has at least 0x70 bytes. An entry of a map has 2 bytes.

## Open questions and notes

- Still to find: the game that used it

## Sources

- Date: no source
- [NitroPaint: `combo2d.h`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/combo2d.h)
- [NitroPaint: `README.md`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/README.md): list of formats
