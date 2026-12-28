---
id: cylbpc-pict
name: "PICT picture of CAM archives (CYLBPC)"
also_known_as: ["Playboy: The Mansion PICT"]
kinds: ["raster", "texture"]
extensions: ["pict"]
mime_types: []
platforms: ["Windows", "Xbox"]
developers: ["Cyberlore Studios"]
first_released: "<=2005"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "documentation"]
---

# PICT picture of CAM archives (CYLBPC)

Textures in the `.cam` archives of the game Playboy: The Mansion, which start with `CYLBPC`. They have nothing to do with the [PICT](../p/pict.md) format of the Macintosh. Only one of several kinds is known.

## How to recognise it

No signature. The first number is 1, 4 bytes, then the number of colours follows, 2 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | has a reader for one kind, but it is switched off |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [XeNTaX forum backup, "Help with a .pict File for playboy game"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Help%20with%20a%20.pict%20File%20for%20playboy%20game_1369.md): two members worked out the kind with 256 colours, and one wrote a converter for it
- [Game Extractor, `Viewer_CAM_CYLBPC_3_4_PICT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CAM_CYLBPC_3_4_PICT.java): a reader for the same kind, with a note that other kinds exist

## Samples

- [JZ13.rar](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/322_JZ13.rar), from a [thread at XeNTaX](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Help%20with%20a%20.pict%20File%20for%20playboy%20game_1369.md): a `.pict` file of the Xbox version. It was not opened for this page.

## Original software

- [Hráč 90](https://archive.org/details/hrac90dvd) (Windows): the disc of a Slovak magazine of January 2008, with the full game. It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. This is the kind with 8 bits and 256 colours:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 1 |
| 4 | 2 | number of colours, 256 |
| 6 | 4 | not known, 1 |
| 10 | 4 | not known, 8,193 |
| 14 | 2 | 0 |
| 16 | 2 | width |
| 18 | 2 | height |
| 20 | 2 | bits per pixel, 8 |
| 22 | number of colours × 4 | palette: blue, green, red, opacity |
| then | width × height | one byte per pixel |

Game Extractor fills the picture from its last pixel to its first, so the bottom row comes first and each row runs from right to left.

## Open questions and notes

- The file in the forum came from the Xbox version. Whether the reader's order of pixels is right for it isn't said.
- The first note in the forum took width and height for other values. The second member corrected it: 512 × 256 is the size of that picture.

## Sources

- Date: <https://en.wikipedia.org/wiki/Playboy:_The_Mansion>
- [XeNTaX forum backup, "Help with a .pict File for playboy game"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Help%20with%20a%20.pict%20File%20for%20playboy%20game_1369.md)
- [Game Extractor, `Viewer_CAM_CYLBPC_3_4_PICT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CAM_CYLBPC_3_4_PICT.java)
