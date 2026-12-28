---
id: dpeg-bloodwings
name: "DPEG film (Bloodwings)"
also_known_as: []
kinds: ["animation"]
extensions: ["dpg"]
mime_types: []
platforms: ["DOS"]
developers: ["BAP Interactive"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# DPEG film (Bloodwings)

Films with 256 colours from the game Bloodwings: Pumpkinhead's Revenge (1995). There are two kinds with quite different packings. It has nothing to do with the DPG format for the Nintendo DS.

## How to recognise it

The file starts with two texts of 40 bytes each. At offset 80 stands the version: 0, 3 or 7.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/dpeg.rs`

## Samples

The [CD of the game](https://archive.org/details/bloodwings-pumpkinheads-revenge) has the films, by its list, for example `1TO2.DPG`. It was not opened for this page.

## Original software

- [Bloodwings: Pumpkinhead's Revenge](https://archive.org/details/bloodwings-pumpkinheads-revenge) (DOS, CD, 1995). It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first, unless something else is said.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 40 | text |
| 0x28 | 40 | text |
| 0x50 | 2 | version: 0, 3 or 7 |
| 0x52 | 2 | second version |
| 0x54 | 6 | unknown |
| 0x5A | 2 | width |
| 0x5C | 2 | height |
| 0x5E | 12 | unknown |
| 0x6A | 2 | frames in a second × 100 |
| 0x6C | 2 | samples in a second |
| 0x6E | 2 | sound channels. The reader takes 0 and 1 |

The frames start at 0x100.

**Version 3.** Frame:

1. flags (1 byte): 1 = there is a picture, 2 = whole picture with a palette, 4 = half size
2. size of the sound (2 bytes) and samples of 8 bits without sign
3. if flag 1 is set: a palette (768 bytes, red, green, blue up to 63) if flag 2 is set, then blocks with a size (2 bytes) and data: two for a whole picture, three for changes. A block can have the size 0
4. 4 unknown bytes

*Whole picture:* the first block holds the columns 0, 4, 8 … of all rows, then the columns 1, 5, 9 … of all rows. The second block holds the columns 2, 6, 10 … and 3, 7, 11 … in the same way. With flag 4 the first block is a picture of half the width and height, whose pixels are drawn as 2 × 2. The second block then has pixels for the odd rows alone, again doubled in width. The reader takes one pixel less in each of its rows than half the width.

*Changes:* the three blocks change squares of 4 × 4, then 2 × 2, then 1 × 1 pixels. The data are pairs of bytes: how many squares to skip, and a colour for the next one. The colour 0 leaves that square as it is. Squares go from left to right and from top to bottom, and the skipping goes on from row to row.

**Versions 0 and 7.** Frame:

1. size of the whole frame with these 4 bytes (4 bytes)
2. flags (1 byte). If size and flags are 0, the film is over
3. only with sound: size of the sound (2 bytes) and the sound
4. picture

The sound is IMA ADPCM: number of samples (2 bytes), start value (1 byte without sign, the upper half of a sample of 16 bits), step number (1 byte), then two samples in a byte, the lower half first.

With flag 2 the picture is a palette (768 bytes as above) and all pixels. With flag 4 in addition only half the width is stored, and each pixel is doubled. With flag 8 the picture is made of squares of 8 × 8 pixels. Each starts with a byte. If its upper 2 bits are 0, 1 or 2, it is the first part of a number of 2 bytes, **high byte first**, whose low 14 bits have a sign. This is the shift in pixels between the square and its source in the frame before. If the width is 320 or less, a row counts as 320 pixels here, even if the film is narrower.

| Upper 2 bits | Square |
|---|---|
| 0 | the source as it is |
| 1 | the source with some new pixels: a byte with how many are taken from the source, then a new pixel, then again a byte and so on |
| 2 | source and new pixels in turn: a byte with how many are taken from the source. Then a byte n and n + 1 new pixels, a byte n and n + 1 pixels from the source, and so on |
| 3 | by the lower 6 bits, see below |

| Lower 6 bits | Square |
|---|---|
| 0x3F | 64 pixels |
| 0x0F | 16 pixels, each drawn as 2 × 2 |
| 0x03 | 4 pixels, each drawn as 4 × 4 |
| 0x01 | a shift (2 bytes, high byte first, 14 bits with sign), then a number (2 bytes, high byte first, with sign) that is added to each pixel of the source. The result is cut to 0 to 255 |
| 0x00 | one colour |

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Bloodwings:_Pumpkinhead%27s_Revenge>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- Maker: <https://en.wikipedia.org/wiki/Bloodwings:_Pumpkinhead%27s_Revenge>
