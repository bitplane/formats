---
id: opentype-font
name: "OpenType and TrueType font"
also_known_as: ["TrueType", "OpenType", "sfnt", "TTF", "OTF", "TrueType Collection", "OpenType Collection", "TTC"]
kinds: ["vector", "raster", "game graphics, sprite or bitmap font"]
extensions: ["ttf", "otf", "ttc", "otc"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "any"]
developers: ["Apple", "Microsoft", "Adobe"]
first_released: "1991"
date_basis: "sourced: TrueType came out with System 7 of the Macintosh in May 1991, OpenType was announced in 1996"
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

# OpenType and TrueType font

The usual font format of today's computers. A file is a set of tables, each with a name of four letters: one maps characters to letter shapes, one has the widths, one the shapes themselves. The shapes are outlines, small pictures, or both.

Apple made it as TrueType. Microsoft and Adobe widened it to OpenType, with Adobe's kind of outlines as a second choice and with colour later.

## How to recognise it

| First four bytes | Meaning |
|---|---|
| `00 01 00 00` | one font, TrueType outlines |
| `OTTO` | one font, Adobe outlines (CFF) |
| `true`, `typ1` | one font, only on Apple computers |
| `ttcf` | collection of several fonts |

## Versions and variants

| Part | Outlines |
|---|---|
| `glyf`, `loca` | TrueType: straight lines and quadratic curves |
| `CFF `, `CFF2` | [Compact Font Format](../c/compact-font-format.md): cubic curves |
| `SVG ` | [SVG](../s/scalable-vector-graphics.md) drawings in colour |
| `COLR`, `CPAL` | outlines from the same font laid over each other, each with a colour, and in version 1 also colour gradients |
| `EBDT`, `EBLC` | pictures in black and white or grey |
| `CBDT`, `CBLC` | pictures in colour |
| `sbix` | pictures in colour, each a whole PNG, JPEG or TIFF file |

## What opens it

| Program | What it does |
|---|---|
| [FreeType](https://freetype.org/) | reads the tables and draws the letters |
| Windows, macOS | use such fonts for all text |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Microsoft: the OpenType specification](https://learn.microsoft.com/en-us/typography/opentype/spec/otff), with a page for each table
- FreeType: [`ttgload.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/truetype/ttgload.c) reads the outlines, [`ftoutln.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/base/ftoutln.c) follows them

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [OpenType Bitmap Font (OTB)](../o/opentype-bitmap-font.md): font with pictures only
- [Compact Font Format (CFF)](../c/compact-font-format.md): the other kind of outline
- [Web Open Font Format (WOFF)](../w/web-open-font-format.md) and [Web Open Font Format 2 (WOFF2)](../w/web-open-font-format-2.md): the same tables, packed for the web
- [Embedded OpenType (EOT)](../e/embedded-opentype.md): an older way to do so
- [Type 42 font](../t/type-42-font.md): the same file packed into PostScript

## Technical specification

Numbers have the high byte first.

**Start of a font**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | kind, see above |
| 4 | 2 | number of tables |
| 6 | 6 | three numbers that help to search the list; they follow from the number of tables |
| 12 | 16 each | list of tables, sorted by name |

An entry of the list has the name (4 letters), a checksum, the offset of the table from the start of the file, and its length, 4 bytes each. Each table starts at a multiple of 4 bytes, filled up with zeros that the length does not count. The checksum is the sum of the table as numbers of 4 bytes. For the table `head` it is worked out with the field at offset 8 of that table set to 0.

**Collection.** `ttcf`, a version (2 + 2 bytes, 1.0 or 2.0), the number of fonts (4) and for each font the offset of its start (4). Version 2.0 has three more numbers of 4 bytes for a signature. Offsets of tables count from the start of the whole file, so fonts can share tables.

**Letters.** Letter shapes ("glyphs") have numbers from 0. Number 0 is shown for characters that the font does not have.

`cmap` goes from character to glyph. It starts with a version (2) and a count (2). Then for each part come platform (2), encoding (2) and offset from the start of `cmap` (4). The two important kinds of part are:

- Kind 4, for 16-bit characters. After the kind, length, language and twice the number of ranges, with 2 bytes each, come 6 bytes to help searching. Then there are four lists of 2-byte numbers: last character of each range, first character (after 2 empty bytes), a number to add, and an offset. The last range ends at FFFF. If the offset is 0, the glyph is the character plus the number to add, modulo 65536. Otherwise the offset leads, counted in bytes from its own place, to the glyph of the first character of the range; one takes the entry for the character there and, unless it is 0, adds the number.
- Kind 12, for all characters. After the kind (2) and 2 empty bytes come length, language and number of ranges, 4 bytes each. Each range has first character, last character and first glyph, 4 bytes each.

`head` has at offset 18 the number of units in the height of the font ("em", 16 to 16384), and at offset 50 the size of the entries in `loca`: 0 for 2 bytes, 1 for 4.

`hmtx` has for each glyph the step to the next one (2) and the space at its left (2, with sign). The number of such pairs is in the table `hhea`. If there are fewer pairs than glyphs, the rest use the last step, and only their left spaces follow.

**TrueType outlines.** `loca` has the start of each glyph in `glyf`, and one entry more for the end of the last. Entries of 2 bytes hold half the offset. A glyph with no length is empty.

A glyph starts with the number of its contours and the smallest x, smallest y, largest x and largest y, 2 bytes each with sign. If the number is 0 or more, there follow:

1. for each contour, the number of its last point (2 bytes), counted from 0 through the whole glyph;
2. the length of the instructions (2), and the instructions, a small program that fits the letter to the pixels;
3. a byte of flags for each point;
4. all x, then all y, each as the difference to the point before. The first counts from 0.

| Bit | Meaning |
|---|---|
| 0 | the point is on the line; otherwise it is a control point |
| 1 | x has 1 byte without sign, and bit 4 set means plus |
| 2 | y has 1 byte without sign, and bit 5 set means plus |
| 3 | the next byte says how many more points have the same flags |
| 4 | if bit 1 is clear: x is as before and nothing is stored. If neither is set, x has 2 bytes with sign |
| 5 | the same for y and bit 2 |
| 6 | contours may overlap |

y goes up. Between two points on the line there is a straight line, or a quadratic curve if one control point lies between them. Between two neighbouring control points one has to add a point on the line, exactly in the middle. Each contour is closed. If it starts with a control point, FreeType begins at the last point, or in the middle between the two if that is a control point too.

If the number of contours is negative (-1), the glyph is put together from others. Each part has flags (2), a glyph number (2) and two arguments:

| Bit | Meaning |
|---|---|
| 0 | the arguments have 2 bytes each, otherwise 1 |
| 1 | they are a shift in x and y, with sign. Otherwise they are the numbers of two points to be laid on each other, first of the glyph so far, then of the new part |
| 3 | one factor for the size follows |
| 5 | another part follows |
| 6 | two factors follow, for x and y |
| 7 | four numbers follow: x to x, x to y, y to x, y to y |
| 8 | instructions follow after the last part: length (2) and bytes |
| 9 | the widths are those of this part |

Factors have 2 bytes with sign, 16384 being 1.

**Pictures.** `sbix` holds for each size a list of offsets, one per glyph and one more. A picture has x and y of its lower left corner (2 + 2), four letters for the kind (`png `, `jpg `, `tiff`, or `dupe`) and the file itself. The tables `EBLC` and `EBDT` are described at [OpenType Bitmap Font (OTB)](../o/opentype-bitmap-font.md).

## Open questions and notes

- Only the most used parts are described here. The specification has more kinds of `cmap`, and tables for kerning, joining and moving letters, and for fonts with changeable weight.

## Sources

- [Microsoft: the OpenType specification](https://learn.microsoft.com/en-us/typography/opentype/spec/otff), and the pages [glyf](https://learn.microsoft.com/en-us/typography/opentype/spec/glyf), [loca](https://learn.microsoft.com/en-us/typography/opentype/spec/loca), [head](https://learn.microsoft.com/en-us/typography/opentype/spec/head), [hmtx](https://learn.microsoft.com/en-us/typography/opentype/spec/hmtx), [cmap](https://learn.microsoft.com/en-us/typography/opentype/spec/cmap), [sbix](https://learn.microsoft.com/en-us/typography/opentype/spec/sbix), [CBDT](https://learn.microsoft.com/en-us/typography/opentype/spec/cbdt), [COLR](https://learn.microsoft.com/en-us/typography/opentype/spec/colr) and [SVG](https://learn.microsoft.com/en-us/typography/opentype/spec/svg)
- FreeType: [`ttgload.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/truetype/ttgload.c) and [`ftoutln.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/base/ftoutln.c)
- Date: <https://en.wikipedia.org/wiki/TrueType>, <https://en.wikipedia.org/wiki/OpenType>
