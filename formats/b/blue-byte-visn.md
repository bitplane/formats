---
id: blue-byte-visn
name: "Blue Byte VISN image"
also_known_as: ["Incubation texture", "Vision picture"]
kinds: ["raster", "texture", "game graphics, sprite or bitmap font"]
extensions: ["lib", "visn"]
mime_types: []
platforms: ["Windows"]
developers: ["Blue Byte"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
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

# Blue Byte VISN image

Texture pages and cutscene pictures of the game Incubation by Blue Byte. The packing resembles JPEG: blocks of 8 × 8, a cosine transform and the usual tables, but with its own way to store the numbers. The result has 16-bit colours.

## How to recognise it

A picture starts with `VISN`. In the game many pictures lie one after another in a file `texture.lib` without a header of its own, so that file starts with `VISN` too.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| Mode 0 | One pair of colour blocks for 16 × 16 pixels | IncubationRemake |
| Mode 2 | One pair of colour blocks for 8 × 8 pixels; the only mode in the game's files | IncubationRemake |

## What opens it

| Program | What it does |
|---|---|
| IncubationRemake | a Python tool reads single pictures and whole libraries |
| Incubation HD Renderer | reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Notes on the format in IncubationRemake](https://github.com/n0madic/IncubationRemake/blob/b8f93062267ad1c906c494b658b2a59c5bc7da7d/docs/50-visn-textures.md): everything below, compared with the game's own code. The repository has instruction files for coding assistants (`AGENTS.md`, `CLAUDE.md`).
- [Reader of IncubationRemake](https://github.com/n0madic/IncubationRemake/blob/b8f93062267ad1c906c494b658b2a59c5bc7da7d/tools/inclib/visn.py).
- [Notes on the format in Incubation HD Renderer](https://github.com/Sonatix/Incubation-HD-Renderer/blob/60781e5b28f3478356d6c46a1c8ebb4a88b5057b/VISN-FORMAT.md): the older description, on which the other builds. Its notes say that the reverse engineering was done with the help of Claude, and its commits are marked so.
- [Blue Byte VISN in the RE wiki](https://rewiki.miraheze.org/wiki/Blue_Byte_VISN) (not checked: the site refuses automated readers).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md), from which the transform and the tables come.

## Technical specification

Numbers have the low byte first.

| Offset | Bytes | Meaning |
| --- | --- | --- |
| 0 | 4 | `VISN` |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 1 | quality, 1 to 100 |
| 9 | 1 | mode: 0 or 2 |
| 10 | | packed bits |

All pictures of the game are 256 × 256 with quality 93 and mode 2.

**Bits.** The packed data is read in 16-bit words, low byte first, and the bits of a word from the highest down.

**Two code tables** come first, one for colour blocks and one for brightness blocks. Each has 12 bits for the number of symbols (129 in every file), and then the length of each symbol's code. The lengths are packed with a fixed code of 17 symbols, whose own lengths are 2, 2, 3, 4, 8, 8, 9, 9, 8, 8, 8, 8, 8, 5, 4, 3, 4:

- Symbols 0 to 15 are added to the length before, and only the lowest 4 bits are kept. The first is added to 0.
- Symbol 16 is followed by 5 bits with a number. That many lengths are 0. The length to which the next symbol is added stays as it was. The number 0 doesn't occur.

Codes are given out as in JPEG: short ones first, and in the order of the symbols within a length. Length 0 means that a symbol isn't used, and a table may be empty. Codes can have up to 15 bits.

**Blocks.** The picture is cut into squares, row by row from the top left. In mode 2 a square has 8 × 8 pixels and three blocks: Cb, Cr, Y. In mode 0 it has 16 × 16 pixels and six blocks: Cb, Cr and four of Y. The number of squares comes from width and height divided by 16 without a rest, and is doubled in mode 2, so sizes that aren't multiples of 16 lose their edge.

Each block has:

1. 6 bits: how many numbers follow after the first one, 0 to 63.
2. 12 bits: the first number (DC) plus 2048. It isn't scaled, and doesn't depend on the block before.
3. That many symbols, for places 1, 2, 3 … in JPEG's zigzag order. The other places are 0.

Symbols 0 to 116 stand for the value itself: symbol minus 58. For symbols 117 to 128, symbol minus 116 is a number of bits (1 to 12) that follow, and these bits are a signed number. Zeros are stored like other values: there are no runs and no end mark.

**Scaling.** The tables are the example tables of the JPEG standard, scaled by the quality as in the IJG library: factor = (100 − q) × 2 above 50, else 5000 / q; entry = (table × factor + 50) / 100, at least 1 and at most 255. Each entry is multiplied by the factors of the fast AAN transform (scaled by 16384). A stored value times this entry, shifted right by 14 bits, gives the number for the transform. The game's table of AAN factors has a mistake in its last place: 124, where 1247 would be right. A decoder that wants the same result must keep it.

**Transform.** The fast integer form of the IJG library, with 8 fraction bits. The columns come first, then the rows, and the result is shifted right by 3. Unlike in JPEG, 128 isn't added at the end, because the first number of a block already includes it.

**Colours.** Y, Cb and Cr are limited to 0 to 256 and converted as in JPEG: red = Y + 1.402 (Cr − 128), green = Y − 0.34414 (Cb − 128) − 0.71414 (Cr − 128), blue = Y + 1.772 (Cb − 128). Each result is scaled to the 16-bit colour by × 31 / 255 or × 63 / 255, rounded down. Results above 383 give 0, a side effect of the game's tables. No picture of the game reaches this.

**Lists of pictures.** `texture.dir` is a list as text. `texture.din` holds the same: `DBIN`, a 4-byte number of entries, and 25 bytes for each: number (4), name (13), offset in `texture.lib` (4), size (4).

## Open questions and notes

- Where `.visn` as an ending comes from isn't known. The two projects describe only `texture.lib`.
- Other `.lib` files of the game hold sprites in other formats.

## Sources

- Date: [Incubation in Wikipedia](https://en.wikipedia.org/wiki/Incubation:_Time_Is_Running_Out), October 1997.
- [Notes on the format in IncubationRemake](https://github.com/n0madic/IncubationRemake/blob/b8f93062267ad1c906c494b658b2a59c5bc7da7d/docs/50-visn-textures.md)
- [Reader of IncubationRemake](https://github.com/n0madic/IncubationRemake/blob/b8f93062267ad1c906c494b658b2a59c5bc7da7d/tools/inclib/visn.py)
- [Notes on the format in Incubation HD Renderer](https://github.com/Sonatix/Incubation-HD-Renderer/blob/60781e5b28f3478356d6c46a1c8ebb4a88b5057b/VISN-FORMAT.md)
- [Blue Byte VISN in the RE wiki](https://rewiki.miraheze.org/wiki/Blue_Byte_VISN)
