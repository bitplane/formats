---
id: hudson-nintendo-ds-graphics
name: "Hudson graphics for the Nintendo DS"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Hudson Soft"]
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
needs: ["extension", "original software", "date", "samples", "second reader"]
---

# Hudson graphics for the Nintendo DS

Tiles, colours, tile maps and sprites in Nintendo DS games of Hudson Soft.

## How to recognise it

There is no mark. The lengths in the head have to fit the length of the file.

## Versions and variants

Tiles and tile maps occur with a longer and with a shorter head.

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroCharacter.c) (Windows, C) | opens and writes all of them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None beyond the source of NitroPaint.

## Samples

None recorded yet.

## Original software

No game is linked: the source of NitroPaint, on which this page rests, doesn't say which games have these files.

## Related formats

- [Bomberman Land Touch! 2 graphics (BLDT)](../b/bomberman-land-touch-2-bldt.md): another format from a Hudson game
- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md)

## Technical specification

Numbers have the low byte first.

**Tiles, longer head:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | not known |
| 1 | 2 | length of the tiles and 4 |
| 3 | 1 | 0 |
| 4 | 1 | 0 for 4 bits, 1 for 8 bits |
| 5 | 2 | number of tiles |
| 7 | 1 | not used by NitroPaint |
| 8 | … | tiles |

**Tiles, shorter head:** 0 for 4 bits or 1 for 8 bits (1 byte), number of tiles (2), 0 (1), tiles at 4.

**Colours:** length of the colours (2 bytes), number of colours (2), colours with 2 bytes each.

**Tile map, longer head:** length of the file less 4 at offset 1 (2 bytes), width at 6 and height at 7 in tiles (1 byte each), entries at 8. **Shorter head:** length at 0 (2 bytes), width at 2, height at 3, entries at 4. The entries are stored in squares of 32×32 tiles.

**Sprites:** number of sprites (4 bytes), the offset of each, counted from byte 4, and for each sprite the number of its parts (2) and 10 bytes for each part: 6 bytes in the form that the console itself uses, x and y (2 each).

## Open questions and notes

- Still to find: the games that used it

## Sources

- Date: no source
- [NitroPaint: `NitroPalette.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroPalette.c)
- [NitroPaint: `NitroScreen.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroScreen.c)
- [NitroPaint: `NitroCell.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroCell.c)
- [NitroPaint: `README.md`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/README.md): list of formats
