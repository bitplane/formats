---
id: railroad-tycoon-ii-imb
name: "Railroad Tycoon II picture"
also_known_as: ["IMB", "LAD"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["imb"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["PopTop Software"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Railroad Tycoon II picture

Pictures from the game Railroad Tycoon II. A file holds one or more sprites, and each can be put together from several smaller pieces.

## How to recognise it

There is no signature. The files have the extension `.imb` and lie in the game's archives, `.pak` or `.pk2`.

## Versions and variants

None found.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) (open source) | shows them, if it finds the palette in the same archive |
| [rrt2-decomp](https://github.com/pedryvo/rrt2-decomp) (open source, made with the help of AI: its commits name Claude as co-author) | a remake of the game that reads its pictures; has a tool, `rt2-sprite`, for them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None from the maker found. Two others have worked out the files:

- [rrt2-decomp: LAD](https://github.com/pedryvo/rrt2-decomp/blob/ac6bdc3eb9d4ab41352d0e7a2af07cdb1bdf090b/docs/formats/lad.md) (in Portuguese): pictures and palettes, worked out from the game's program and checked against all its files
- [Game Extractor: `Viewer_PAK_IMB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_IMB.java)

## Samples

None recorded yet.

## Original software

- [Railroad Tycoon II Demo](https://archive.org/details/SETUPEX) (Windows, 1998)
- [Railroad Tycoon II: Platinum Edition](https://archive.org/details/rt-2-platinum) (Windows, 2001)
- [Railroad Tycoon II](https://store.steampowered.com/app/7620/) at Steam

## Related formats

The palettes are in files of their own, described below.

## Technical specification

All numbers are little-endian. The file starts with the number of sprites (4 bytes).

### Sprite

| Size | Meaning |
|---|---|
| 4 | type: 3, or less often 1; meaning not known |
| 4 | number of the palette |
| 52 | thirteen numbers, each 0, 1 or -1; meaning not known |
| 4 | left over from the maker's memory, no meaning |
| 4 | number of groups |

Each group starts with the length of its list of frames (4 bytes) and its number of pictures (2 bytes). If the length is 2 or more, the list follows: one byte for each step of an animation, with the number of the picture to show. Game Extractor has the list only when there is more than one picture, and does not know its meaning.

### Picture

| Size | Meaning |
|---|---|
| 1 | flags; bit 1 means that it uses the sprite's palette |
| 4 | zero |
| 4 | packing: 3 for packed rows, 2 for plain bytes |
| 4, 4 | horizontal and vertical place |
| 4, 4 | width and height |
| 4 | no meaning |
| 4 | length of the data |
| | data |

The places are measured from a point that all pictures of the sprite share. To show them together, a reader has to find the smallest and largest of them to get the size of the whole sprite. Pixels are palette numbers, and 0 is transparent.

### Compression

Each row is packed by itself. It starts with its length in bytes, which includes the length and the zero at the end. The length is one byte, or two, big-endian, if the top bit of the first is set; that bit is not part of the number. An empty row is the single byte 1. Then come control bytes:

| Control byte | Meaning |
|---|---|
| 0 | end of the row |
| 1 to 127 | copy that many bytes |
| 128 to 191 | the readers disagree, see below |
| 192 to 255 | skip pixels; the lowest 6 bits are the count |

Skipped pixels stay transparent.

For 128 to 191, rrt2-decomp copies that many bytes, like the smaller values. It also found that the game's own code for drawing text darkens the background for 128 to 159 and draws a run with transparency for 160 to 191. Game Extractor skips pixels for 128 to 159, with the count in the lowest 3 bits, and copies bytes for 160 to 191, with the count in the lowest 5 bits. If those bits are 0, the count is the next byte. It also ends the picture at the byte 192.

### Palette file

Palette 12 is in the file `PALT0012.PAL` of the same archive. It starts with the number of palettes (4 bytes) and 35 bytes. Each of the 35 is the number of a palette in the file, or 255 for none; when the game uses which is not known. Then come 256 colours per palette, 2 bytes each: the lowest 5 bits are blue, the next 5 green and the next 5 red.

## Open questions and notes

- Game Extractor and rrt2-decomp agree on the order and size of the fields. rrt2-decomp describes more of them, and reads every such file of the game to the last byte, so it is followed here.
- Which sprites use control bytes 128 to 191 is not known.

## Sources

- Date: [Wikipedia: Railroad Tycoon II](https://en.wikipedia.org/wiki/Railroad_Tycoon_II) (year of the game, maker, systems)
- [Game Extractor: `Viewer_PAK_IMB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_IMB.java)
- [rrt2-decomp: LAD](https://github.com/pedryvo/rrt2-decomp/blob/ac6bdc3eb9d4ab41352d0e7a2af07cdb1bdf090b/docs/formats/lad.md)
- [rrt2-decomp: windows](https://github.com/pedryvo/rrt2-decomp/blob/ac6bdc3eb9d4ab41352d0e7a2af07cdb1bdf090b/docs/formats/ui.md): says that `.imb` files are always of this kind
- [Game Extractor: `Plugin_PAK.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_PAK.java)
- [Game Extractor: `ImageFormatReader.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/helper/ImageFormatReader.java)
