---
id: portable-font-resource
name: "Portable Font Resource (PFR)"
also_known_as: ["TrueDoc font"]
kinds: ["vector", "game graphics, sprite or bitmap font"]
extensions: ["pfr"]
mime_types: []
platforms: ["any"]
developers: ["Bitstream"]
first_released: "<=2002"
date_basis: "sourced limit: version 1.2 of the specification is from December 2002"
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

# Portable Font Resource (PFR)

Small fonts to send along with a web page or a television program. Bitstream made them for its TrueDoc system. Browsers of the late 1990s could show them, and the European standards for digital television chose the format for their text. A file can hold several fonts, each with outlines, pixels for small sizes, or both.

## How to recognise it

The file starts with `PFR0`, then `00 04 0D 0A 00 3A`. It ends with `$PFR$`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FreeType](https://freetype.org/) | draws the outlines and the pixels, without the hints |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bitstream: Coding of outline fonts, PFR specification, version 1.2](https://web.archive.org/web/20040720143852/http://www.bitstream.com:80/categories/developer/truedoc/pfrspec1.2.pdf) (PDF)
- FreeType: [`pfrload.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/pfr/pfrload.c) for the tables, [`pfrgload.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/pfr/pfrgload.c) for the outlines, [`pfrsbit.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/pfr/pfrsbit.c) for the pixels

## Samples

None recorded yet.

## Original software

- [Netscape Communicator 4](https://archive.org/details/Netscape_Communicator-4) (Windows): versions 4.01 and 4.61 of the browser

Only a browser of the time is linked. Bitstream's own program for making the files was not found: the titles on archive.org gave nothing, and the web archive's list for truedoc.com could not be read.

## Related formats

None known.

## Technical specification

Numbers have the high byte first. Many have 3 bytes. Places count from the start of the file if nothing else is said.

The file has these parts: header, directory of logical fonts, logical fonts, physical fonts, glyphs, end mark. A **physical** font has the characters. A **logical** font is a physical one with a size and a slant, and maybe made bolder or hollow.

**Header, 58 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PFR0` |
| 4 | 2 | 4 |
| 6 | 2 | `0D 0A` |
| 8 | 2 | 58 |
| 10 | 2 | size of the directory |
| 12 | 2 | place of the directory |
| 14 | 2 | size of the largest logical font |
| 16 | 3 | size of all logical fonts |
| 19 | 3 | place of the logical fonts |
| 22 | 2 | size of the largest physical font |
| 24 | 3 | size of all physical fonts |
| 27 | 3 | place of the physical fonts |
| 30 | 2 | size of the largest glyph |
| 32 | 3 | size of all glyphs |
| 35 | 3 | place of the glyphs |
| 38 | 3 × 1 | largest number of alignment heights, of x lines and of y lines |
| 41 | 1 | high byte of the size at 22 |
| 42 | 1 | bit 0: value of a black pixel. Bit 1: the top row of a picture comes first |
| 43 | 3 × 3 | largest sizes of the tables for pixels |
| 52 | 2 | number of physical fonts |
| 54 | 2 × 1 | largest number of stem widths, vertical and horizontal |
| 56 | 2 | largest number of characters |

The directory has the number of logical fonts (2) and for each its size (2) and place (3). The end mark is the size of the file in 3 bytes and `$PFR$`, so a font can be found that was put at the end of something else.

**Logical font**

| Size | Meaning |
|---|---|
| 4 × 3 | matrix a, b, c, d in 1/256: x' = a·x + c·y, y' = b·x + d·y, all divided by the units per em |
| 1 | flags |
| 1 or 2 | thickness, for a hollow or bolder letter |
| 3 | only if hollow with pointed corners: limit for the point, in 1/65536 |
| | extra items, if flag 64 is set |
| 2 | size of the physical font |
| 3 | its place |
| 1 | only if byte 41 of the header is not 0: high byte of the size |

| Flag | Meaning |
|---|---|
| 0 to 2 | corners: pointed, round, cut off |
| 4 | hollow: the outline is drawn as a line |
| 8 | the thickness of the line has 2 bytes |
| 16 | bolder; ignored if the letter is hollow |
| 32 | the added thickness has 2 bytes |
| 64 | extra items |

**Extra items** occur in several places. They are a number (1 byte) and then for each its size (1), its kind (1) and the data. The size does not count the first two bytes. A reader skips what it does not know.

**Physical font**

| Size | Meaning |
|---|---|
| 2 | number of the font |
| 2 | units per em of the outlines |
| 2 | units per em of the widths |
| 4 × 2 | least x and y, greatest x and y |
| 1 | flags |
| 2 | only without flag 4: width of all characters |
| | extra items, if flag 128 is set |
| 3 | size of the extra data |
| | extra data |
| 1 | number of alignment heights, as in Type 1 fonts |
| 2 each | these heights |
| 2 × 1 | blue fuzz and blue scale, as in Type 1 |
| 2 × 2 | usual width of vertical and horizontal stems |
| 2 | number of characters |
| | characters, in the order of their codes |

| Flag | Meaning |
|---|---|
| 1 | text runs down |
| 2 | codes have 2 bytes |
| 4 | each character has its own width |
| 8 | one more byte to skip in each character |
| 16 | sizes of glyphs have 2 bytes |
| 32 | places of glyphs have 3 bytes |
| 128 | extra items |

Each character has its code (1 or 2), its width (2, with flag 4), the byte to skip (with flag 8), the size of its glyph (1 or 2) and the place of the glyph (2 or 3). The place counts from the start of the glyphs.

| Kind of extra item | Content |
|---|---|
| 1 | sizes that exist as pixels |
| 2 | name of the font, ends with a zero |
| 3 | more stem widths: the low four bits of the first byte are the number of vertical ones, the high four of horizontal ones; then 2 bytes each, vertical first |
| 4 | kerning of pairs: number (1), base value (2), flags (1), then the pairs: two codes and a value that is added to the base. Flag 1: codes have 2 bytes. Flag 2: values have 2 bytes |
| 5 | kerning for all characters by size |

**Glyph with an outline.** The first byte has the flags:

| Flag | Meaning |
|---|---|
| 1 | there are y lines |
| 2 | there are x lines |
| 4 | both numbers are in one byte: x in the low four bits, y in the high four |
| 8 | extra items, with more hints |
| 128 | the glyph is put together from others, see below |

Then come the numbers of x lines and y lines, one byte each if they are not in one. The **lines** are the edges of the stems. They are stored first for x and then for y, in rising order. In front of each eight of them is a byte of bits, the lowest bit for the first line. If the bit is 1, the value has 2 bytes with sign. If it is 0, it has 1 byte and is added to the line before, or to 0 for the very first. The first y line can also be added to the last x line in this way.

After the extra items come the commands:

| Byte | Meaning |
|---|---|
| `00` | end of the glyph; the shape is closed |
| `1f` | line to a point |
| `2n` | line across to x line n |
| `3n` | line up or down to y line n |
| `4f` | start of an inner shape |
| `5f` | start of an outer shape, which runs against the clock |
| `6d` | curve that starts level and ends upright: x of the first control point, number of the x line for the second and the end, y of the second, y of the end |
| `7d` | curve that starts upright and ends level: y of the first control point, x of the second, number of the y line for the second and the end, x of the end |
| `8f` to `Ff` | curve; f is for the first control point. After that point comes a byte with the low four bits for the second and the high four for the end |

d, and the three bits after the first of a general curve, tell how often the curve should be halved to be exact. The numbers in `6d` and `7d` are steps of 1 byte with sign, counted from the point before.

f says how a point is stored: the low two bits are for x, the next two for y. x comes first.

| Value | Meaning |
|---|---|
| 0 | number of a line, 1 byte |
| 1 | the coordinate itself, 2 bytes with sign |
| 2 | step from the point before, 1 byte with sign |
| 3 | the same as the point before, nothing stored |

The start point of a glyph counts from 0, 0. Curves have two control points, and shapes that are open get a line back to their start.

**Glyph made of others.** The low six bits of the first byte are the number of parts, and flag 64 means extra items. Each part has:

| Size | Meaning |
|---|---|
| 1 | bits 0, 1 and 2, 3: form of x and y, see below; 16: x is scaled; 32: y is scaled; 64: size has 2 bytes; 128: place has 3 bytes |
| 0 to 4 | scale of x and y, each 2 bytes in 1/4096 |
| 0 to 4 | shift in x and y. Form 1: 2 bytes. Form 2: 1 byte, a step from the part before. Form 3: the same as the part before |
| 1 or 2 | size of the glyph |
| 2 or 3 | place of the glyph, from the start of the glyphs |

**Sizes with pixels.** An extra item of kind 1 has the size of all tables (3), flags (1) and the number of sizes (1). For each size:

| Size | Meaning |
|---|---|
| 1 or 2 | pixels per em across; 2 bytes with flag 1 |
| 1 or 2 | pixels per em down; flag 2 |
| 1 | flags for the table: 1 codes have 2 bytes, 2 sizes have 2, 4 places have 3 |
| 2 or 3 | size of the table; flag 4 |
| 2 or 3 | place of the table, from the end of the physical font; flag 8 |
| 1 or 2 | number of characters; flag 16 |

The table has a code, a size and a place for each character, in the order of the codes. The place counts from the start of the glyphs.

**Glyph with pixels.** The first byte is made of four pairs of bits, here from the lowest:

| Bits | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| 0, 1: x and y of the lower left corner | 4 bits each | 1 byte each | 2 bytes, in 1/256 | 3 bytes, in 1/256 |
| 2, 3: width and height | empty | 4 bits each | 1 byte each | 2 bytes each |
| 4, 5: step to the next character | as in the outline | 1 byte | 2 bytes, in 1/256 | 3 bytes, in 1/256 |
| 6, 7: pixels | not packed | runs of 4 bits | runs of 1 byte | |

The fields follow in this order, then the pixels. x, y and the step have a sign. The **bottom** row comes first, unless bit 1 at byte 42 of the header is set. Rows follow each other without a gap, so a row can start in the middle of a byte. The highest bit is the left pixel. In the packed forms the first of two numbers is a run of white and the second a run of black. In the first form both are in one byte, white in the high half. A run can go on into the next row, and a run of 0 is allowed.

## Open questions and notes

- **Number of the line in `6d` and `7d`.** The tables of the specification give it 4 bits. FreeType reads a whole byte, and only then do all commands start at a full byte.
- **Shift in a glyph made of others.** For forms 2 and 3 the specification counts from the part before. FreeType counts each part from 0.
- **Thickness.** In the specification a logical font has only one, the hollow form winning over the bolder. FreeType reads both if both flags are set.
- The high byte of the size is multiplied by 65535 in one place of the specification and by 65536 in another. FreeType uses 65536.
- The extra data is not described. FreeType found pieces in it with a size (2 bytes, counting itself) and a kind (2): 1 is the name of the family, 2 has the height above and below the baseline, 3 is the name of the style.

## Sources

- Date: [specification, version 1.2](https://web.archive.org/web/20040720143852/http://www.bitstream.com:80/categories/developer/truedoc/pfrspec1.2.pdf), each page dated 3 December 2002
- FreeType: [`pfrload.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/pfr/pfrload.c), [`pfrgload.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/pfr/pfrgload.c), [`pfrsbit.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/pfr/pfrsbit.c)
