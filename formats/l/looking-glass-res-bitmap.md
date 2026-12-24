---
id: looking-glass-res-bitmap
name: "Looking Glass resource bitmap"
also_known_as: ["LG RES image", "System Shock bitmap"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["res", "image"]
mime_types: []
platforms: ["MS-DOS", "Windows"]
developers: ["Looking Glass Studios"]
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
needs: ["date", "samples", "original software"]
---

# Looking Glass resource bitmap

The 8-bit pictures inside the `.res` files of Looking Glass games such as System Shock and British Open Championship Golf. They are plain or packed with runs, and a picture can carry its own palette.

## How to recognise it

A picture has a header of 28 bytes. The byte at offset 4 is 2 for plain and 4 for packed pixels. Two numbers of 2 bytes, at 12 and at 8, are the same if no space is left at the end of the rows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [HackEd](https://github.com/inkyblackness/hacked) | editor for the files of System Shock; shows and writes the pictures |
| [Shockolate](https://github.com/Interrupt/systemshock) | a version of System Shock's own source for today's computers; loads the files |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [HackEd, `Header.go`](https://github.com/inkyblackness/hacked/blob/e61a1307a9284ad07112491b2778d4613d187d6e/ss1/content/bitmap/Header.go): the header
- [HackEd, `Bitmap.go`](https://github.com/inkyblackness/hacked/blob/e61a1307a9284ad07112491b2778d4613d187d6e/ss1/content/bitmap/Bitmap.go): plain and packed pixels, and the private palette
- [HackEd, `Decompress.go`](https://github.com/inkyblackness/hacked/blob/e61a1307a9284ad07112491b2778d4613d187d6e/ss1/serial/rle/Decompress.go): the packing
- [Game Extractor, `Viewer_RES_LG_IMAGE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RES_LG_IMAGE.java): another reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers are stored with the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | not known |
| 4 | 1 | 2 = plain, 4 = packed |
| 5 | 1 | not known |
| 6 | 2 | flags; bit 0: colour 0 is clear |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | bytes per row |
| 14 | 1 | width as a power of two |
| 15 | 1 | height as a power of two |
| 16 | 8 | four numbers: a box, or in the first two the point where the picture is anchored |
| 24 | 4 | place of a private palette, or 0 |
| 28 | | pixels, one byte each, top row first |

If there is a private palette, it follows the pixels: the bytes `00 00 00 01`, then 256 colours of red, green and blue. Otherwise the palette is another entry of the file.

**Packing.** The rows are packed as one long run of pixels. Read a byte:

| Byte | Meaning |
|---|---|
| 0x00 | two bytes follow: a count, and the value to repeat |
| 0x01 to 0x7F | this many plain bytes follow |
| 0x80 | a number of 2 bytes follows, see below |
| 0x81 to 0xFF | leave out as many pixels as the low 7 bits say |

| Number after 0x80 | Meaning |
|---|---|
| 0 | end of the picture |
| 0x0001 to 0x7FFF | leave out this many pixels |
| 0x8000 to 0xBFFF | as many plain bytes follow as the low 14 bits say |
| 0xC000 to 0xC0FF | not defined |
| from 0xC100 | one byte follows; repeat it as often as the low 14 bits say |

Pixels that are left out keep the value of the picture before. In animations this stores only what changes. In a single picture they are 0.

## Open questions and notes

- Game Extractor takes the byte at offset 5 for the number of a palette.
- Game Extractor finds the palette of British Open Championship Golf in the entry before the picture, as 256 colours of 16 bits (RGB565).

## Sources

- Date: no source
- [HackEd, `Header.go`](https://github.com/inkyblackness/hacked/blob/e61a1307a9284ad07112491b2778d4613d187d6e/ss1/content/bitmap/Header.go)
- [HackEd, `Bitmap.go`](https://github.com/inkyblackness/hacked/blob/e61a1307a9284ad07112491b2778d4613d187d6e/ss1/content/bitmap/Bitmap.go)
- [HackEd, `Decompress.go`](https://github.com/inkyblackness/hacked/blob/e61a1307a9284ad07112491b2778d4613d187d6e/ss1/serial/rle/Decompress.go)
- [Game Extractor, `Viewer_RES_LG_IMAGE.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RES_LG_IMAGE.java)
