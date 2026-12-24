---
id: kings-bounty-graphics
name: "King's Bounty graphics"
also_known_as: ["King's Bounty 4", "King's Bounty 16", "King's Bounty 256"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["4", "16", "256"]
mime_types: []
platforms: ["DOS"]
developers: ["New World Computing"]
first_released: "<=1990"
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

# King's Bounty graphics

Pictures of King's Bounty (1990), a strategy game for DOS. One file holds one or more pictures, for example all the pieces of the landscape or the moving figures of one army. The ending gives the number of colours: `.4` for CGA, `.16` for EGA and `.256` for VGA. The files are packed inside the archives `416.CC` (4 and 16 colours, and also `endpic.256`) and `256.CC`.

## How to recognise it

There is no signature. An unpacked file starts with the number of pictures and a list of offsets; the first offset is 2 + 4 × that number or a little more.

## Versions and variants

| Ending | Bits per pixel | Clear parts |
|---|---|---|
| `.4` | 2 | a mask of 1 bit per pixel |
| `.16` | 4 | a mask of 1 bit per pixel |
| `.256` | 8 | one colour, named by a pixel |

## What opens it

| Program | What it does |
|---|---|
| [openKB](https://sourceforge.net/projects/openkb/) (a new engine for the game) | loads all three kinds |
| [OpenBounty](https://github.com/dannyheskett/openbounty) (another one) | its extractor saves the `.256` pictures as PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ModdingWiki: [King's Bounty Graphics Format](https://moddingwiki.shikadi.net/wiki/King%27s_Bounty_Graphics_Format) and [CC Format](https://moddingwiki.shikadi.net/wiki/CC_Format) (the archive and its packing), by the openKB project
- Source: openKB's [`dos-img.c`](https://sourceforge.net/p/openkb/code/ci/c2e5ee63be753774599a77bbd91aa711b1b53024/tree/src/lib/dos-img.c) and OpenBounty's [`extract_vga.c`](https://github.com/dannyheskett/openbounty/blob/aace551ca625e0c723adff0cb13b22ca2f806dee/tools/extract_vga.c) and [`extract_lzw.c`](https://github.com/dannyheskett/openbounty/blob/aace551ca625e0c723adff0cb13b22ca2f806dee/tools/extract_lzw.c)

## Samples

None recorded yet.

## Original software

King's Bounty by New World Computing.

## Related formats

- [Might and Magic II pictures](../m/might-and-magic-2-graphics.md), with the same sets of pictures

## Technical specification

Numbers are little-endian.

**In the archive.** The file starts with its unpacked size (4 bytes). LZW codes of 9 to 12 bits follow, lowest bit first. Code 100 (hex) clears the table and 101 is the end, so the first new entry has the number 102. The codes grow by one bit as soon as the table has 200, 400 and 800 (hex) entries. With 1000 entries the table is full and stays as it is until it is cleared. After a clear the codes have 9 bits again, and the first code only gives its byte and makes no entry.

**Unpacked file**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of pictures |
| 2 | 4 each | for each picture: offset of the picture (2 bytes), offset of its mask (2 bytes, or 0) |

A picture is its width (2 bytes), its height (2 bytes) and the pixels, row by row, without planes in any of the kinds. In a byte, the high bits are the left pixel.

**Clear parts**

- With 4 and 16 colours the mask has one bit per pixel and no width or height of its own. A set bit is clear. The wiki says that masks are filled up with zeros to a multiple of 8 bytes.
- With 256 colours the second offset points at a pixel that has the clear colour. openKB simply takes the first pixel of the picture. OpenBounty found pictures where the named colour is wrong, and takes the most common colour of the border instead. If the offset is 0, it reads the byte after the pixels.

**Colours.** `.4` and `.16` use those of the graphics card. The palette for `.256` is in the file `MCGA.DRV` at offset 32D (hex): 256 colours, a byte each for red, green and blue, 0 to 63.

## Open questions and notes

- openKB lists the graphics of the versions for the Commodore 64, Apple II and Amiga as unknown.

## Sources

- Date: <https://en.wikipedia.org/wiki/King%27s_Bounty>
- [openKB wiki: Formats](https://sourceforge.net/p/openkb/wiki/Formats)
- [King's Bounty Graphics Format](https://moddingwiki.shikadi.net/wiki/King%27s_Bounty_Graphics_Format)
- [CC Format](https://moddingwiki.shikadi.net/wiki/CC_Format)
- [`dos-img.c`](https://sourceforge.net/p/openkb/code/ci/c2e5ee63be753774599a77bbd91aa711b1b53024/tree/src/lib/dos-img.c)
- [`extract_vga.c`](https://github.com/dannyheskett/openbounty/blob/aace551ca625e0c723adff0cb13b22ca2f806dee/tools/extract_vga.c)
- [`extract_lzw.c`](https://github.com/dannyheskett/openbounty/blob/aace551ca625e0c723adff0cb13b22ca2f806dee/tools/extract_lzw.c)
