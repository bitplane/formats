---
id: u8m-font
name: "U8/M font"
also_known_as: ["U8/M", "UTF-8 for Microcomputers"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["u8m"]
mime_types: []
platforms: ["6502 computers", "Commander X16"]
developers: ["Kreative Korp"]
first_released: "2019"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# U8/M font

A bitmap font with Unicode characters for computers with an 8-bit processor. It is built around blocks of 256 bytes, which such processors handle best. A program can look up a character of UTF-8 text with a few steps through small tables.

## How to recognise it

The file starts with `U8/M`. If it is made to be loaded at a fixed address, two bytes with that address come first.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Bits'N'Picas](https://github.com/kreativekorp/bitsnpicas) | reads and writes it |
| [monobit](https://github.com/robhagemans/monobit) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kreative Korp: U8/M font format](https://github.com/kreativekorp/u8m/blob/c25b5b488b0e236c2ca7556fb53d3ccc5d18bde4/U8MFontFormat.pdf)
- Bits'N'Picas, [`U8MFile.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/u8m/U8MFile.java) and [`U8MGlyph.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/u8m/U8MGlyph.java)
- monobit, [`u8m.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/retro/u8m.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Bits'N'Picas font (KBITS, KBITX)](../b/bits-n-picas-font.md)

## Technical specification

Numbers of two bytes have the low byte first. All offsets count from the letter `U`, not from a load address.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `U8/M` |
| 4 | 1 | length of the name |
| 5 | 118 | name in UTF-8, filled up with zeros |
| 123 | 1 | 0 |
| 124 | 2 | number of the font family |
| 126 | 1 | style bits, as on the Macintosh: 1 bold, 2 italic, 4 underlined, 8 outline, 16 shadow, 32 narrow, 64 wide |
| 127 | 1 | size in points |
| 128 | 2 | place of the glyph table, in blocks of 256 bytes |
| 130 | 2 | number of glyphs |
| 132 | 2 | place of the map table, in blocks of 256 bytes |
| 134 | 2 | number of maps |
| 136 | 4 × 2 | maps for the computer's own codes, 64 codes each |
| 144 | 32 × 2 | maps for U+0000 to U+07FF, 64 characters each |
| 208 | 16 × 2 | maps for U+0000 to U+FFFF, 4,096 characters each |
| 240 | 6 × 2 | maps for U+0000 to U+17FFFF, 262,144 characters each |
| 252 | 4 × 1 | height above the baseline, depth below it, gap, height of a line |

**Maps.** The map table has 4 bytes for each map: its offset (3 bytes, in bytes) and the number of its entries (1). An entry has 4 bytes: first value, last value, and a number (2 bytes). The number belongs to the first value, and the values after it get the numbers after it. Entries are in rising order, and no entry goes across the edge of a 256-byte block. Map 0 is always empty and stands for "nothing here".

The value looked up is a group of 6 bits of the character. In the maps for own codes and for U+0000 to U+07FF the result is a glyph. In those for U+FFFF it is another map for the lowest 6 bits, and in the last ones there are two more steps. These are the groups in which UTF-8 stores a character. Bits'N'Picas takes the first answer that is not 0, in the order of the table above.

**Glyphs.** The glyph table has 4 bytes for each: offset of the picture (3 bytes) and step to the next character (1). Glyph 0 is the one for missing characters. An offset of 0 means that there is no picture.

**Picture.** Row offset (1, with a sign), column offset (1, with a sign), height (1), width (1) and up to 252 bytes of pixels. The row offset goes from the baseline down to the top row, so it is negative for most characters. The pixels go from the top left, highest bit first, and 1 is ink. A new row goes on in the same byte. A picture with its 4 bytes must not go across the edge of a 256-byte block.

## Open questions and notes

None recorded yet.

## Sources

- Date: the first change in the [U8/M repository](https://github.com/kreativekorp/u8m) is of October 2019
- [Kreative Korp: U8/M font format](https://github.com/kreativekorp/u8m/blob/c25b5b488b0e236c2ca7556fb53d3ccc5d18bde4/U8MFontFormat.pdf)
- [`U8MFile.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/u8m/U8MFile.java)
- [`U8MGlyph.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/u8m/U8MGlyph.java)
- [`u8m.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/retro/u8m.py)
