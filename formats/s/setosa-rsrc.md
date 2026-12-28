---
id: setosa-rsrc
name: "Setosa graphics (RSRC) for the Nintendo DS"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: []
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
needs: ["specification", "developer", "extension", "original software", "samples", "second reader"]
---

# Setosa graphics (RSRC) for the Nintendo DS

A container with tiles, colours and sprites for the Nintendo DS. NitroPaint calls it Setosa. What this name stands for wasn't found.

## How to recognise it

The first four bytes are `RSRC`. Then follow a number and as many offsets, each of which leads to a mark of four letters such as `CHAR` or `PLTT`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/format/setosa.c) (Windows, C) | opens and writes tiles, colours and sprites in it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None beyond the source of NitroPaint.

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the name, and GitHub for a repository, without a result.

## Related formats

- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md): Nintendo's own files for the same parts

## Technical specification

Numbers have the low byte first. After the mark come the number of blocks and the offset of each (4 bytes each). A block has a mark of 4 letters and then its data. Offsets below count from the data.

**`CHAR`, tiles:** length (4 bytes), width and height in tiles (2 each), a number of bits (2), tiles at 12. Of the bits, 0 means that the tiles follow one another in memory, 1 stands for 8 bits per pixel, 2 for pixels in rows and not in tiles, 3 for tiles that are still being worked on, 4 and 5 for the distance of the tile numbers, 6 for a picture without a fixed width.

**`CATR`:** 1 byte for each tile with its palette. NitroPaint reads it only if bit 3 is set.

**`PLTT`, colours:** length (4 bytes), then 2 bytes for each colour.

**`CELL` and `CBEX`, sprites:** number of sprites (4 bytes), how the tiles are arranged in memory (4), and a directory of the sprites. Each sprite has a surrounding rectangle (left, top, right, bottom, 2 bytes each), the number of its parts (2) and bits (2). Then come 6 bytes for each part, in the form that the console itself uses. In `CBEX` follow 2 bytes for each part with the upper bits of the tile number.

## Open questions and notes

- Still to find: what Setosa is
- Still to find: the games that used it

## Sources

- Date: no source
- [NitroPaint: `setosa.h`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/format/setosa.h)
- [NitroPaint: `NitroCharacter.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroCharacter.c)
- [NitroPaint: `NitroCell.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroCell.c)
- [NitroPaint: `NitroPalette.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroPalette.c)
