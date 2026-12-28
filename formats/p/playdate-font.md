---
id: playdate-font
name: "Playdate font (PFT, FNT)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pft", "fnt"]
mime_types: []
platforms: ["Playdate"]
developers: ["Panic"]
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
needs: ["date", "samples", "specification"]
---

# Playdate font (PFT, FNT)

Fonts for the Playdate, a small console with a black and white screen. The author writes a text file, `.fnt`, that comes with a PNG picture of the letters. The compiler of the development kit turns both into one binary file, `.pft`, for the console.

## How to recognise it

A `.pft` file starts with `Playdate FNT`. A `.fnt` file is text and has no mark.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [pd-emu](https://github.com/scratchminer/pd-emu) | tools for the files of the console, turns `.pft` into `.fnt` |
| [Cranked](https://github.com/TheLogicMaster/Cranked) | emulator, reads `.pft` |
| [Playdate Caps](https://play.date/caps/) | Panic's editor on the web, makes `.fnt` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- playdate-reverse-engineering: [pft](https://github.com/cranksters/playdate-reverse-engineering/blob/e7be3ff0141b7cd3b9f008737eda1f0539aca45c/formats/pft.md) and [fnt](https://github.com/cranksters/playdate-reverse-engineering/blob/e7be3ff0141b7cd3b9f008737eda1f0539aca45c/formats/fnt.md)
- pd-emu, [`pft.py`](https://github.com/scratchminer/pd-emu/blob/c2eda94439dfce01b22978841c3a0a1ba09877bf/loaders/pft.py), with the layout as a comment at the end
- Cranked, [`Rom.cpp`](https://github.com/TheLogicMaster/Cranked/blob/6d29957733641e43cd789b1b1a31f17a0852ac54/core/Rom.cpp), `readFont` and `readFontData`

## Samples

None recorded yet.

## Original software

- [Playdate SDK](https://play.date/dev/): the maker's page, with the kit for Windows, macOS and Linux
- [Playdate SDK 2.5.0](https://archive.org/details/playdate-sdk-2.5.0) (Panic, Windows)
- [Playdate SDK 2.0.0](https://archive.org/details/playdate-sdk-2.0.0) (Panic, July 2023, Windows)
- [Playdate SDK 1.13.2](https://archive.org/details/playdate-sdk-1.13.2) (Panic)
- [Playdate SDK 1.12.3](https://archive.org/details/playdate-sdk-1.12.3) (Panic)

## Related formats

- [Playdate compiled image](../p/playdate-compiled-image.md): the pictures of the letters are stored in the same kind of cell

## Technical specification

### Compiled font (PFT)

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | `Playdate FNT` |
| 12 | 4 | flags: 80000000 packed, 1 has characters above U+1FFFF |

If the font is packed, four numbers of 4 bytes follow: the size when unpacked, the greatest width and height of a letter, and 0. All after them is one zlib stream.

The data starts with this:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | width of the letters |
| 1 | 1 | height |
| 2 | 2 | space between letters |
| 4 | 64 | one bit for each page |
| 68 | 4 each | places, one for each page that exists |

A page is 256 characters, so the page of a character is its code divided by 256. Bits are counted from the lowest bit of the first byte.

The places count from the end of their list. The first page starts right there, so its place is not stored. The list has the places of the second page to the last, and then the end of the last.

| Offset in a page | Size | Meaning |
|---|---|---|
| 0 | 3 | seen as 0 |
| 3 | 1 | number of letters |
| 4 | 32 | one bit for each of the 256 characters |
| 36 | 2 each | places of the letters that exist |
| | 0 or 2 | filled up to a multiple of 4 |
| | | letters |

This list works like the one of the pages: it starts with the second letter, ends with the end of the last, and counts from the first letter.

A letter:

| Size | Meaning |
|---|---|
| 1 | step to the next letter |
| 1 | number of short kerning pairs |
| 2 | number of long kerning pairs |
| 2 each | short pairs: low byte of the other character, and the change in pixels with sign |
| 0 to 3 | filled up to a multiple of 4 |
| 4 each | long pairs: the other character in 3 bytes, and the change |
| | the picture, a cell as in a [compiled image](../p/playdate-compiled-image.md) |

### Source of a font (FNT)

A text in UTF-8. Every line is one of these:

| Line | Meaning |
|---|---|
| `A   8` | a letter and its width. The order is that of the picture, from left to right and top to bottom. A blank is written `space` |
| `To   -2` | two letters and the change of their distance |
| `tracking=1` | space between letters; 1 if the line is missing |
| `-- …` | a remark. The editor keeps its own data in one that starts with `--metrics=` |
| `width=`, `height=` | size of a cell, if the picture is in the file |
| `datalen=`, `data=` | length of the picture and the picture, a PNG in Base64 |

If the picture is not in the file, it is a PNG next to it. Its name has the cell size in it: `name-table-9-12.png` belongs to `name.fnt` and has cells of 9 × 12 pixels.

## Open questions and notes

- **What the description leaves out.** playdate-reverse-engineering has neither the list of places in a page nor the fourth number of a packed font. It does not say from where the places count. Both programs agree on all this.
- **Long pairs.** The description and pd-emu have the character in the first 3 bytes and the change in the last. Cranked reads the change from the first byte and the character from the other three.
- **Short pairs.** The description thinks that the other character is on the same page, and Cranked reads it so. pd-emu takes the byte as the whole code.
- 64 bytes of page bits reach up to U+1FFFF. None of the three knows how a font with higher characters goes on.

## Sources

- Date: no source
- playdate-reverse-engineering: [pft](https://github.com/cranksters/playdate-reverse-engineering/blob/e7be3ff0141b7cd3b9f008737eda1f0539aca45c/formats/pft.md), [fnt](https://github.com/cranksters/playdate-reverse-engineering/blob/e7be3ff0141b7cd3b9f008737eda1f0539aca45c/formats/fnt.md)
- [`pft.py`](https://github.com/scratchminer/pd-emu/blob/c2eda94439dfce01b22978841c3a0a1ba09877bf/loaders/pft.py)
- [`Rom.cpp`](https://github.com/TheLogicMaster/Cranked/blob/6d29957733641e43cd789b1b1a31f17a0852ac54/core/Rom.cpp)
