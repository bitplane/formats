---
id: rockbox-font
name: "Rockbox font"
also_known_as: ["RB12", "RB11"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["music players with Rockbox"]
developers: ["Rockbox"]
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
needs: ["date", "samples"]
---

# Rockbox font

Bitmap fonts for Rockbox, a free replacement for the software of portable music players. The code goes back to the Microwindows project.

## How to recognise it

The first four bytes are `RB12`, or `RB11` in the older kind.

## Versions and variants

| Kind | What is different | Source |
|---|---|---|
| `RB11` | a header with name and copyright; pixels in rows, in words of 16 bits | [convbdf.c](https://github.com/Rockbox/rockbox/blob/8d61df1bdd8449384a832f38d0a227358f653ed8/tools/convbdf.c) |
| `RB12`, 1 bit | short header; pixels in columns | as above |
| `RB12`, 4 bits | with soft edges | [convttf.c](https://github.com/Rockbox/rockbox/blob/8d61df1bdd8449384a832f38d0a227358f653ed8/tools/convttf.c) |

## What opens it

| Program | What it does |
|---|---|
| [Rockbox](https://www.rockbox.org/) | shows text with these fonts. Its tools convbdf and convttf make them from BDF and TrueType fonts |
| [Bits'n'Picas](https://github.com/kreativekorp/bitsnpicas) (Java) | its list of formats has both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Rockbox wiki: FontFormat](https://www.rockbox.org/wiki/FontFormat)
- Rockbox: [`font.h`](https://github.com/Rockbox/rockbox/blob/8d61df1bdd8449384a832f38d0a227358f653ed8/firmware/export/font.h), [`font.c`](https://github.com/Rockbox/rockbox/blob/8d61df1bdd8449384a832f38d0a227358f653ed8/firmware/font.c), [`convbdf.c`](https://github.com/Rockbox/rockbox/blob/8d61df1bdd8449384a832f38d0a227358f653ed8/tools/convbdf.c) and [`convttf.c`](https://github.com/Rockbox/rockbox/blob/8d61df1bdd8449384a832f38d0a227358f653ed8/tools/convttf.c)

## Samples

None recorded yet.

## Original software

- [Rockbox](https://www.rockbox.org/) (free software)

## Related formats

None known.

## Technical specification

From Rockbox's source. Numbers have the low byte first.

**Header of `RB12`**, 36 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `RB12` |
| 4 | 2 | greatest width |
| 6 | 2 | height of all characters |
| 8 | 2 | height above the base line |
| 10 | 2 | 0 for 1 bit, 1 for 4 bits a pixel |
| 12 | 4 | number of the first character |
| 16 | 4 | number of the character for those that are missing |
| 20 | 4 | number of characters |
| 24 | 4 | *n*, bytes of pixel data |
| 28 | 4 | entries in the table of offsets, or 0 |
| 32 | 4 | entries in the table of widths, or 0 |

The pixel data follows, then the offsets, then a byte for the width of each character. If *n* is below 65,499 (`FFDB`), the offsets have 2 bytes and begin at an even place. Else they have 4 bytes and begin at a multiple of 4. They count from the start of the pixel data. A character that the font does not have gets the offset of the one for missing characters.

Without a table of widths, all characters have the greatest width. Without a table of offsets, all characters take the same space, rounded up to an even number of bytes.

**1 bit.** A character is cut into bands of 8 rows, from the top. Each band has a byte for each column, from the left. The lowest bit is the highest pixel, 1 is ink. The last band has unused bits if the height is no multiple of 8.

**4 bits.** Row by row from the top, two pixels in a byte, the left one in the low 4 bits. A row does not begin at a new byte. 0 is full ink and 15 is no ink.

**`RB11`** has 64 bytes for the name and 256 for the copyright after the first four bytes, and then the same numbers as from offset 4 above. The pixels of a character are stored in rows from the top, each row in words of 16 bits with the highest bit on the left. Here *n* counts words. The offsets have 4 bytes and count words too, and begin at a multiple of 4.

## Open questions and notes

- The wiki page of Rockbox says that depth 1 means "anti-aliased" but not how the pixels are stored. This comes from convttf.

## Sources

- Date: no source
- [Rockbox wiki: FontFormat](https://www.rockbox.org/wiki/FontFormat)
- [`font.h`](https://github.com/Rockbox/rockbox/blob/8d61df1bdd8449384a832f38d0a227358f653ed8/firmware/export/font.h)
- [`font.c`](https://github.com/Rockbox/rockbox/blob/8d61df1bdd8449384a832f38d0a227358f653ed8/firmware/font.c)
- [`convbdf.c`](https://github.com/Rockbox/rockbox/blob/8d61df1bdd8449384a832f38d0a227358f653ed8/tools/convbdf.c)
- [`convttf.c`](https://github.com/Rockbox/rockbox/blob/8d61df1bdd8449384a832f38d0a227358f653ed8/tools/convttf.c)
