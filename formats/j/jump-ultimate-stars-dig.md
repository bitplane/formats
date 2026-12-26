---
id: jump-ultimate-stars-dig
name: "Jump Ultimate Stars picture (DSIG)"
also_known_as: ["DIG", "DSIG"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["dig"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Ganbarion"]
first_released: "<=2006"
date_basis: "sourced limit: the year of the game, [Wikipedia](https://en.wikipedia.org/wiki/Jump_Ultimate_Stars)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Jump Ultimate Stars picture (DSIG)

Pictures of the fighting game Jump Ultimate Stars for the Nintendo DS. A file holds the palette and the pixels. A separate file can hold a tile map.

## How to recognise it

The first four bytes are `DSIG`.

## Versions and variants

The pixels can have 4 or 8 bits, and they can be stored in rows or in tiles of 8×8.

## What opens it

| Program | What it does |
|---|---|
| [JUSToolkit](https://github.com/Darkc0m/JUSToolkit/blob/5b2f02dbd7c92037d48452192bf226aecc359f97/JUSToolkit/Converters/Images/Binary2DIG.cs) (C#) | tools for this game. It reads and writes the pictures |
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/JUS/JUS/DIG.cs) (Windows, C#) | shows them. The program is no longer maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- JUSToolkit: [`Binary2DIG.cs`](https://github.com/Darkc0m/JUSToolkit/blob/5b2f02dbd7c92037d48452192bf226aecc359f97/JUSToolkit/Converters/Images/Binary2DIG.cs) for the picture and [`Binary2ALMT.cs`](https://github.com/Darkc0m/JUSToolkit/blob/5b2f02dbd7c92037d48452192bf226aecc359f97/JUSToolkit/Converters/Images/Binary2ALMT.cs) for the map
- Tinke: [`DIG.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/JUS/JUS/DIG.cs)

## Samples

None recorded yet.

## Original software

- Jump Ultimate Stars

## Related formats

- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md): the usual pictures of the console

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `DSIG` |
| 4 | 1 | kind, usually 2 |
| 5 | 1 | low half: 0 for 16 colours, else 256. High half: 1 for tiles of 8×8 pixels, else rows |
| 6 | 1 | length of the palette in lines of 16 colours |
| 7 | 1 | not known |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 32 for each line | colours of 2 bytes, 5 bits each, red lowest |
| after it | | pixels. With 4 bits the left pixel is in the low half |

**Tile map** (`ALMT` in JUSToolkit): mark (4 bytes), two unknown numbers (4 each), width and height of a tile, width and height of the map in tiles (2 each), an unknown number (4). From offset 24 follow the entries of 2 bytes in the usual form of the console: bits 0 to 9 tile number, bit 10 mirrored left to right, bit 11 mirrored top to bottom, bits 12 to 15 palette.

## Open questions and notes

- JUSToolkit takes byte 5 as a whole: 0x10 means 4 bits, all else 8 bits. It always reads tiles and doesn't use the high half.
- JUSToolkit skips zero bytes at the start of the palette. Tinke doesn't.
- Another part of Tinke ([`DSIG.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/Images/Images/DSIG.cs)) reads the same mark. It doesn't know the size of the picture and always shows 256×192 pixels.
- The game packs many files, and archives start with `ALAR`.
- Still to find: meaning of byte 7
- Still to find: an account of the tile map

## Sources

- [Tinke: `README.md`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/README.md): the game
- [Wikipedia: Jump Ultimate Stars](https://en.wikipedia.org/wiki/Jump_Ultimate_Stars): maker and year
- [`Binary2DIG.cs`](https://github.com/Darkc0m/JUSToolkit/blob/5b2f02dbd7c92037d48452192bf226aecc359f97/JUSToolkit/Converters/Images/Binary2DIG.cs)
- [`Binary2ALMT.cs`](https://github.com/Darkc0m/JUSToolkit/blob/5b2f02dbd7c92037d48452192bf226aecc359f97/JUSToolkit/Converters/Images/Binary2ALMT.cs)
- [`DIG.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/JUS/JUS/DIG.cs)
