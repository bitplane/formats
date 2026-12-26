---
id: tetris-ds-graphics
name: "Tetris DS graphics"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["cz", "bdz", "blz", "clz", "chr", "plz", "slz", "objs"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Nintendo SPD"]
first_released: "<=2006"
date_basis: "sourced limit: the year of the game, [Wikipedia](https://en.wikipedia.org/wiki/Tetris_DS)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "second reader", "specification"]
---

# Tetris DS graphics

Colours, tiles, tile maps and sprites of the game Tetris DS.

## How to recognise it

Only the extension helps. Most files are packed, and the first byte then names the packing method of the console.

## Versions and variants

| Ending | Contents |
|---|---|
| `.plz` | colours |
| `.cz` | pixels in rows, 8 bits each |
| `.bdz`, `.blz` | tiles with 8 bits for each pixel |
| `.clz`, `.chr` | tiles with 4 bits for each pixel |
| `.slz` | tile map |
| `.objs` | sprites made of parts, with their colours |

## What opens it

| Program | What it does |
|---|---|
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TETRIS%20DS/TETRIS%20DS/Main.cs) (Windows, C#) | shows all of them. The program is no longer maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Tinke: [`CZ.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TETRIS%20DS/TETRIS%20DS/CZ.cs), [`PLZ.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TETRIS%20DS/TETRIS%20DS/PLZ.cs), [`SLZ.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TETRIS%20DS/TETRIS%20DS/SLZ.cs) and [`OBJS.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TETRIS%20DS/TETRIS%20DS/OBJS.cs)

## Samples

None recorded yet.

## Original software

- Tetris DS

## Related formats

- [Nintendo DS bare graphics files (NTFT, NBFC, NBFS)](../n/nintendo-ds-ntft.md): other graphics files of the console without a head

## Technical specification

Numbers have the low byte first. All files are packed with a method that the console has built in. In some files 8 more bytes stand before the packed data. The unpacked files have no head.

- Colours have 2 bytes with 5 bits each, red lowest. Tinke takes a palette of more than 32 bytes as one with 256 colours.
- Tiles have 8×8 pixels. With 4 bits the left pixel is in the low half of the byte.
- A map entry has 2 bytes: bits 0 to 9 tile number, bit 10 mirrored left to right, bit 11 mirrored top to bottom, bits 12 to 15 palette.

**`.objs`**: number of sprites, number of parts and an unknown number (4 bytes each). Then for each sprite an unknown number and its number of parts (2 bytes each). The parts of all sprites follow, 12 bytes each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | x, with sign |
| 2 | 2 | y, with sign |
| 4 | 4 | bits 0 and 1 shape, bits 2 and 3 size, as the console counts them |
| 8 | 4 | place of the tiles |

The rest of the file is colours.

## Open questions and notes

- The files don't hold a width. Tinke shows `.cz` with 64 pixels in a row, 8-bit tiles with 256, and maps with 256×256.
- Still to find: meaning of the 8 bytes before some packed files

## Sources

- [Tinke: `README.md`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/README.md): the game
- [Wikipedia: Tetris DS](https://en.wikipedia.org/wiki/Tetris_DS): maker and year
- [`CZ.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TETRIS%20DS/TETRIS%20DS/CZ.cs)
- [`PLZ.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TETRIS%20DS/TETRIS%20DS/PLZ.cs)
- [`SLZ.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TETRIS%20DS/TETRIS%20DS/SLZ.cs)
- [`OBJS.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/TETRIS%20DS/TETRIS%20DS/OBJS.cs)
