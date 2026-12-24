---
id: wasteland-graphics
name: "Wasteland graphics"
also_known_as: ["Wasteland PIC", "ALLHTDS", "ALLPICS", "END.CPA", "CURS", "WLF", "COLORF.FNT"]
kinds: ["raster", "game graphics, sprite or bitmap font", "icon or cursor", "animation"]
extensions: ["pic", "cpa", "wlf", "fnt"]
mime_types: []
platforms: ["DOS"]
developers: ["Interplay Productions"]
first_released: "<=1988"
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

# Wasteland graphics

The pictures of Wasteland, a role-playing game from 1988, in its DOS version. There is a title picture, sets of tiles for the maps, moving portraits, an animated ending, sprites, cursors and a colour font. All use the 16 standard EGA colours. Three tricks come back in several files: each row is stored as its difference from the row above, data is packed with Huffman codes, and packed blocks are marked with `msq`.

## How to recognise it

Packed files have `msq` at offset 4, followed by a byte that is 0 or 1. The other files have no signature and are known by name and size: `TITLE.PIC` is 18,432 bytes long.

## Versions and variants

| File | Content |
|---|---|
| `TITLE.PIC` | the title, 288 × 128 |
| `ALLHTDS1`, `ALLHTDS2` | nine sets of tiles, 16 × 16 |
| `ALLPICS1`, `ALLPICS2` | portraits of 96 × 84 with animation |
| `END.CPA` | the ending, 288 × 128 with animation |
| `IC0_9.WLF`, `MASKS.WLF` | 10 sprites of 16 × 16, and their masks |
| `CURS` | 8 cursors of 16 × 16 |
| `COLORF.FNT` | 172 characters of 8 × 8 |

## What opens it

| Program | What it does |
|---|---|
| [wastelib](https://github.com/kayahr/wastelib) | a JavaScript library that reads all of them |
| [wlandsuite](https://github.com/kayahr/wlandsuite) | Java tools by the same author that turn them into PNG and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- wastelib, by Klaus Reimer: [tiles](https://kayahr.github.io/wastelib/documents/Formats.ALLHTDS_Format.html), [portraits](https://kayahr.github.io/wastelib/documents/Formats.ALLPICS_Format.html), [ending](https://kayahr.github.io/wastelib/documents/Formats.END.CPA_Format.html), [sprites](https://kayahr.github.io/wastelib/documents/Formats.Sprites_Format.html), [cursors](https://kayahr.github.io/wastelib/documents/Formats.CURS_Format.html), [font](https://kayahr.github.io/wastelib/documents/Formats.COLORF.FNT_Format.html), and the [Huffman coding](https://kayahr.github.io/wastelib/documents/Formats.Huffman_Encoding.html)
- [ModdingWiki: Wasteland PIC Format](https://moddingwiki.shikadi.net/wiki/Wasteland_PIC_Format), for the title

## Samples

None recorded yet.

## Original software

Wasteland for DOS, published by Electronic Arts.

## Related formats

None known.

## Technical specification

Numbers are little-endian.

**Rows as differences.** In the title, the tiles, the portraits and the ending each byte is combined by exclusive or with the byte above it. To undo this, go from the second row down and combine each byte with the finished one above. After that a byte has two pixels, the left one in the high half.

**Packed block.**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size when unpacked |
| 4 | 3 | `msq` |
| 7 | 1 | number of the disk, 0 or 1 |
| 8 | | Huffman tree and data |

The bits are read from the highest one. In the tree a 1 is an end, and 8 bits with its value follow. A 0 is a fork: the branch for 0 follows, then one bit that has no meaning, then the branch for 1. The data starts at the bit after the tree. The next block starts at the next full byte.

**Title.** 288 × 128, 144 bytes for a row, not packed.

**Tiles.** Packed blocks up to the end of the file, one for each set. A tile has 128 bytes, and the differences start again in each. The file has no list of the sets; the game has it in `WL.EXE`.

**Portraits.** Two packed blocks for each. The first is the picture, 48 bytes for a row. The second has the animation, without differences:

- a 2-byte size, and that many bytes of scripts. A script is a list of pairs, a delay and the number of an update, and ends with FF hexadecimal;
- a 2-byte size, and that many bytes of updates. Each is a list of changes and ends with FFFF. A change is a 2-byte number and some bytes. The low 12 bits of the number are the position in the picture, in bytes. The high 4 bits plus 1 is the number of bytes, which are combined with the picture by exclusive or.

**Ending.** A packed block with the picture, 144 bytes for a row. Then a second block, which has 08 67 01 in place of `msq`. In it is a 2-byte size and then the updates: a 2-byte delay and a list of changes that ends with FFFF. A change is a 2-byte position and 4 bytes that replace 8 pixels. The position counts groups of 8 pixels on a screen 40 groups wide. FFFF in place of a delay ends the list.

**Sprites.** 128 bytes for each: four whole planes of 32 bytes, for blue, green, red and bright. `MASKS.WLF` has 32 bytes for each sprite, and a 1 there is a clear pixel.

**Cursors.** 256 bytes for each, in four parts of 64 bytes for blue, green, red and bright. Each row of a part has 4 bytes: the mask for the right half, the mask for the left half, the pixels of the right half, and those of the left half. A 1 in the mask is a visible pixel.

**Font.** 32 bytes for each character: four planes of 8 bytes, in the same order of colours.

## Open questions and notes

- The delay of a portrait seems to be in steps of the PC's clock, 18.2 in a second. wastelib suggests this.
- wastelib builds on older notes from the Wasteland Deconstruction Wiki.

## Sources

- Date: [Wikipedia: Wasteland](https://en.wikipedia.org/wiki/Wasteland_%28video_game%29)
- [tiles](https://kayahr.github.io/wastelib/documents/Formats.ALLHTDS_Format.html)
- [portraits](https://kayahr.github.io/wastelib/documents/Formats.ALLPICS_Format.html)
- [ending](https://kayahr.github.io/wastelib/documents/Formats.END.CPA_Format.html)
- [sprites](https://kayahr.github.io/wastelib/documents/Formats.Sprites_Format.html)
- [cursors](https://kayahr.github.io/wastelib/documents/Formats.CURS_Format.html)
- [font](https://kayahr.github.io/wastelib/documents/Formats.COLORF.FNT_Format.html)
- [Huffman coding](https://kayahr.github.io/wastelib/documents/Formats.Huffman_Encoding.html)
- [ModdingWiki: Wasteland PIC Format](https://moddingwiki.shikadi.net/wiki/Wasteland_PIC_Format)
