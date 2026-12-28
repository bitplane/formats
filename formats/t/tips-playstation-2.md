---
id: tips-playstation-2
name: "TIPS (PlayStation 2)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["tips"]
mime_types: []
platforms: ["PlayStation 2"]
developers: []
first_released: ">=2000"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# TIPS (PlayStation 2)

Pictures of characters in a PlayStation 2 game. One large picture holds small blocks; lists of rectangles say how to put a body, eyes and mouths together from them.

## How to recognise it

The bytes 0F C5 BD 43 at offset 4, and the ending `tips`. Files with the same ending can also hold other things than pictures.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Scarlet (C#) | shows each part as a picture; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Scarlet's TIPS reader](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TIPS.cs): header, picture entries and rectangles, with many fields marked as unknown.

## Samples

None recorded yet.

## Original software

Not found. The reader doesn't name the game. Its name for the format was looked for in the titles of archive.org.

## Related formats

- [DMPBM (Nintendo 3DS)](../d/dmpbm-nintendo-3ds.md), another game format known from the same program.

## Technical specification

From Scarlet's source. Numbers have the low byte first.

**Header, 64 bytes**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0x00 | 4 | Not known; 0x40 in the author's note |
| 0x04 | 4 | 0F C5 BD 43 |
| 0x08 | 4 | Offset, called frame data; the reader doesn't use it |
| 0x0C | 4 | Offset of the pixels |
| 0x10 | 2 | Width of the large picture |
| 0x12 | 2 | Height of the large picture |
| 0x14 | 2 | Number of picture entries |
| 0x16 | 1 | Width of a block |
| 0x17 | 1 | Height of a block |
| 0x18 | 40 | Not known |

**Picture entries, 64 bytes each, from 0x40**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0x00 | 8 | The first eight bytes of the header again |
| 0x08 | 2 | Width; 0 means no picture |
| 0x0A | 2 | Height; 0 means no picture |
| 0x0C | 2 | X position on the base picture |
| 0x0E | 2 | Y position on the base picture |
| 0x10 | 4 | Offset of the rectangles, from the start of the file |
| 0x14 | 4 | Number of rectangles |
| 0x18 | 8 | Not known |
| 0x20 | 4 | Group of the part, such as base, eyes or mouth |
| 0x24 | 4 | Perhaps a second number of that kind |
| 0x28 | 24 | Not known |

**Rectangles, 8 bytes each:** target x, target y, source x, source y (one byte each, counted in blocks), then the width in blocks (4 bytes). The height is always one block.

**Pixels.** Four bytes each: red, green, blue, opacity. Opacity goes from 0 to 0x80; 0x80 is solid. The value is multiplied by 255/128 and cut at 255. The pixels are not packed.

To make a picture, copy each rectangle from the large picture to its target place.

## Open questions and notes

- The author calls the handling of parts makeshift. Laying a part on its base by the two positions is only in a piece of code that is switched off.
- A search of public code found no other reader.

## Sources

- [Scarlet's TIPS reader](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TIPS.cs)
