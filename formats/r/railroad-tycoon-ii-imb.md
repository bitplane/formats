---
id: railroad-tycoon-ii-imb
name: "Railroad Tycoon II picture"
also_known_as: ["IMB"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["imb"]
mime_types: []
platforms: ["Windows", "Mac OS"]
developers: ["PopTop Software"]
first_released: "1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation", "original software"]
---

# Railroad Tycoon II picture

Pictures from the game Railroad Tycoon II. A file holds one or more sprites, and each can be put together from several smaller pieces.

## How to recognise it

There is no signature. The files have the extension `.imb` and lie in the game's `.pak` archives.

## Versions and variants

None found.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) (open source) | shows them, if it finds the palette in the same archive |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. [Game Extractor's source](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_IMB.java) is the only description.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

The palettes are in files of their own, described below.

## Technical specification

All numbers are little-endian. The file starts with the number of sprites (4 bytes).

### Sprite

| Size | Meaning |
|---|---|
| 4 | type; not used by the reader |
| 4 | number of the palette |
| 52 | zero |
| 4 | not known |
| 4 | number of blocks |

Each block starts with the size of its extra data (4 bytes) and its number of pieces (2 bytes). If there is more than one piece, the extra data follows. Its meaning is not known.

### Piece

| Size | Meaning |
|---|---|
| 1, 4, 4 | not known |
| 4, 4 | horizontal and vertical place |
| 4, 4 | width and height |
| 4 | not known |
| 4 | length of the data |
| | data |

The places are measured from a point that all pieces share. A reader has to find the smallest and largest of them to get the size of the whole sprite. Pixels are palette numbers, and 0 is transparent.

### Compression

Each row is packed by itself. If the first byte of a row has its top bit set, it and the byte after it are skipped, and their meaning is not known. Then come control bytes:

| Control byte | Meaning |
|---|---|
| 0 | end of the row |
| 1 to 127 | copy that many bytes |
| 128 to 159 | skip pixels; the lowest 3 bits are the count, or 0 if the count is in the next byte |
| 160 to 191 | copy bytes; the lowest 5 bits are the count, or 0 if the count is in the next byte |
| 192 to 255 | skip pixels; the lowest 6 bits are the count, and 0 ends the picture |

Skipped pixels stay transparent.

### Palette file

Palette 12 is in the file `PALT0012.PAL` of the same archive. It starts with the number of palettes (4 bytes) and 35 bytes that are not understood. Then come 256 colours per palette, 2 bytes each: the lowest 5 bits are blue, the next 5 green and the next 5 red.

## Open questions and notes

- Only one reader is known, so its reading has not been checked against another.

## Sources

- Date: [Wikipedia: Railroad Tycoon II](https://en.wikipedia.org/wiki/Railroad_Tycoon_II) (year of the game, maker, systems)
- [Game Extractor: `Viewer_PAK_IMB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_IMB.java)
- [Game Extractor: `Plugin_PAK.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_PAK.java)
- [Game Extractor: `ImageFormatReader.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/helper/ImageFormatReader.java)
