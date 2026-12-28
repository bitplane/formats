---
id: portable-compiled-format
name: "Portable Compiled Format (PCF)"
also_known_as: ["PCF"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pcf"]
mime_types: []
platforms: ["X Window System", "Unix"]
developers: ["X Consortium"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Portable Compiled Format (PCF)

The binary bitmap font of the X Window System. It is made from a BDF file. It took the place of the older SNF, which only worked on the kind of computer it was made on. A PCF file says for each part in which order its bytes and bits are, so it can be used everywhere.

## How to recognise it

The first four bytes are `01 66 63 70`: a 1 and the letters `fcp`. Many files are packed with gzip and end in `.pcf.gz`; these start with `1F 8B`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FontForge](https://fontforge.org/) | reads and writes it |
| [monobit](https://github.com/robhagemans/monobit) | reads and writes it |
| libXfont | the X server's own reader |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FontForge: the X11 PCF bitmap font file format](https://fontforge.org/docs/techref/pcf-format.html)
- monobit, [`pcf.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/pcf.py)
- libXfont, [`pcfread.c`](https://github.com/qtmlabs/libXfont/blob/ef471591e6c3e185fef907c34b7aa8cf6ab204fe/src/bitmap/pcfread.c)

## Samples

- [X11R5 and GNU, November 1991](https://archive.org/details/gnux11r5cdrom): the folder `CONTRIB/XVWFNTSD/75DPI/` has files such as `LUBB08.PCF`

## Original software

- [X11R5 and GNU, November 1991](https://archive.org/details/gnux11r5cdrom) (Walnut Creek): the source of the X Window System, release 5
- [X11R5 and GNU, January 1992](https://archive.org/details/X11R5_GNU_CD-ROM_Walnut_Creek_January_1992) (Walnut Creek)
- [X11R6, July 1994](https://archive.org/details/X11R6_CD-ROM_Walnut_Creek_July_1994) (Walnut Creek): release 6
- [X11R6, October 1995](https://archive.org/details/X11R6_CD-ROM_Walnut_Creek_October_1995) (Walnut Creek)

## Related formats

- [Glyph Bitmap Distribution Format (BDF)](../g/glyph-bitmap-distribution-format.md): the text form it is made from
- [Server Normal Format (SNF)](../s/server-normal-format.md): the format before it

## Technical specification

The file has a header, a list of tables, and the tables. The header, the list and the first field of every table are low byte first, always.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `01`, `fcp` |
| 4 | 4 | number of tables |
| 8 | 16 each | for every table: type, format, size in bytes, offset from the start of the file (4 bytes each) |

| Type | Table |
|---|---|
| 1 | properties |
| 2 | accelerators: facts about the whole font |
| 4 | metrics: the size and place of each glyph |
| 8 | bitmaps |
| 16 | ink metrics: the same, measured to the outermost set pixels |
| 32 | encodings: from code to glyph |
| 64 | widths in thousandths of the size |
| 128 | names of the glyphs |
| 256 | accelerators again, in a newer form that is used first if it is there |

**Format.** Each table starts with its format again, 4 bytes, low byte first. Its lowest bits say how the rest of the table is stored:

| Bits | Meaning |
|---|---|
| 0–1 | rows of a bitmap are filled up to 1, 2, 4 or 8 bytes (0, 1, 2, 3) |
| 2 | set: numbers have the high byte first |
| 3 | set: the high bit is the left pixel |
| 4–5 | bits are kept in units of 1, 2 or 4 bytes (0, 1, 2) |
| 8 | set in metrics: short form. Set in accelerators: with ink sizes |

**Metrics.** Six numbers of 2 bytes with a sign: left edge, right edge, width to the next character, rows above the baseline, rows below it, attributes. The number of glyphs stands before them with 4 bytes. In the short form the number of glyphs has 2 bytes. Each glyph has only the first five values with one byte each, and 128 has to be taken off.

**Bitmaps.** Number of glyphs (4), an offset for each glyph (4 each, counted from the start of the pixel data), four sizes (4 each) and then the pixel data. The sizes are those the data would have with rows filled up to 1, 2, 4 or 8 bytes; the one named in the format is true. A glyph has right edge minus left edge pixels in a row, and rows above plus rows below. The rows go from the top down. If the bit order and the byte order differ, the bytes in each unit have to be turned round.

**Encodings.** Lowest and highest second byte of the code, lowest and highest first byte, code to use for missing characters (2 bytes each), then a glyph number (2 bytes) for each code. `FFFF` means none. The place is:

(first byte − lowest first byte) × (highest second byte − lowest second byte + 1) + second byte − lowest second byte

For codes with one byte, the first byte is 0.

**Properties.** Number (4), then 9 bytes for each: place of the name in the text (4), 1 if the value is a text (1), value or place of the text (4). Then up to 3 bytes to fill up to a multiple of 4, the size of the text (4) and the text, with a zero after each piece.

**Accelerators.** Eight flags of one byte, height above and below the baseline, largest overlap (4 bytes each), smallest metrics, largest metrics, and with bit 8 both again for the ink. The metrics are always in the long form here.

**Widths** are a number (4) and 4 bytes for each glyph. **Names** are a number (4), a place for each glyph (4), the size of the text (4) and the text.

## Open questions and notes

- monobit takes the range of the first byte for the second and the other way round when it reads fonts with two-byte codes. FontForge's text and libXfont agree on the order given here.
- In FontForge's text the sample for the bitmap table says that bit 2 means low byte first. The list at the start of the same text says high byte first, and the readers agree with the list.

## Sources

- Date: [Wikipedia on SNF](https://en.wikipedia.org/wiki/Server_Normal_Format) and [Just Solve](http://fileformats.archiveteam.org/wiki/SNF): X11 went over to PCF in 1991
- [Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/PCF)
- [FontForge: the X11 PCF bitmap font file format](https://fontforge.org/docs/techref/pcf-format.html)
- [`pcf.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/pcf.py)
- [`pcfread.c`](https://github.com/qtmlabs/libXfont/blob/ef471591e6c3e185fef907c34b7aa8cf6ab204fe/src/bitmap/pcfread.c)
