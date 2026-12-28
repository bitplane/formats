---
id: dmpbm-nintendo-3ds
name: "DMPBM (Nintendo 3DS)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["dmpbm"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Atlus"]
first_released: ">=2011"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# DMPBM (Nintendo 3DS)

Pictures of Nintendo 3DS games by Atlus: a 14-byte header, then pixels in the order of the console's graphics chip.

## How to recognise it

The five letters `DMPBM` at the start, then a byte from 0 to 4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Scarlet (C#) | shows the pictures; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Scarlet's DMPBM reader](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/DMPBM.cs): the header, the five pixel formats and the author's doubts about the palette.

## Samples

None recorded yet.

## Original software

- [Devil Survivor Overclocked](https://archive.org/details/LNA-CTR-AMTE-USA_Rev1) (Nintendo 3DS, American edition, revision 1). It was not opened for this page.

## Related formats

- [TIPS (PlayStation 2)](../t/tips-playstation-2.md), another game format known from the same program.

## Technical specification

From Scarlet's source. Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 5 | `DMPBM` |
| 5 | 1 | Pixel format |
| 6 | 4 | Width |
| 10 | 4 | Height |
| 14 | 512 | Only in format 4: palette of 256 16-bit colours |
| then | rest | Pixels |

| Pixel format | Bits | Meaning |
| --- | --- | --- |
| 0 | 8 | Opacity only |
| 1 | 16 | From the highest bit: red 5, green 5, blue 5, opacity 1 |
| 2 | 16 | From the highest bit: red, green, blue, opacity, 4 each |
| 3 | 32 | From the highest bit: red, green, blue, opacity, 8 each; so opacity is the first byte |
| 4 | 8 | Number in the palette |

Pixels are in blocks of 8×8, as the 3DS uses them. The finished picture has to be turned upside down.

## Open questions and notes

- The author of the reader marks format 4 as not checked. The palette is read as 5 bits each with red lowest and opacity highest, with a question mark in the source.
- In a [forum question from 2021](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/DMPBM%20Image%20Files%20%28Devil%20Survivor%20Games%20on%203ds%29_24429.md) people say that some of these files are packed with LZ77 and that Scarlet doesn't read every file. No description of that packing was found.

## Sources

- [Scarlet's DMPBM reader](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/DMPBM.cs)
