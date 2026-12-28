---
id: hanzi-bitmap-font
name: "Hanzi Bitmap Font (HBF)"
also_known_as: ["HBF", "Hanzi Bitmap Format"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["hbf"]
mime_types: []
platforms: ["Unix", "DOS", "any"]
developers: ["Man-Chi Pong", "Nelson Chin", "Ross Paterson"]
first_released: "1993"
date_basis: "sourced: the history in the HBF 1.1 document gives 17 February 1993 for the first draft"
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

# Hanzi Bitmap Font (HBF)

A text file that describes a bitmap font for Chinese or another script with a great many characters. The pixels are in other files, which hold nothing but pictures of the same size. Many makers sold such files without saying what is in them. An HBF file adds the missing facts, and the font itself stays as it is. A group of Chinese software writers worked it out by e-mail in 1993.

## How to recognise it

The first line that is not a comment is `HBF_START_FONT` and the version, `1.0` or `1.1`. The last is `HBF_END_FONT`.

## Versions and variants

| Version | Year | |
|---|---|---|
| 1.0 | 1993 | `CHARS` has to be there |
| 1.1 | 1994 | `CHARS` may be left out; Japanese and Korean codes were added |

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit) | reads and writes it |
| [Microwindows](https://github.com/ghaerr/microwindows) | window system for small machines, reads it with the library that Ross Paterson wrote for such files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [HBF 1.1: file format](https://www.ibiblio.org/pub/packages/ccic/software/info/HBF-1.1/Format.html), with [bitmap files](https://www.ibiblio.org/pub/packages/ccic/software/info/HBF-1.1/BitmapFile.html), [codes](https://www.ibiblio.org/pub/packages/ccic/software/info/HBF-1.1/CodeSchemes.html) and [boxes](https://www.ibiblio.org/pub/packages/ccic/software/info/HBF-1.1/BoundingBoxes.html)
- monobit, [`hbf.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/hbf.py)
- Ross Paterson's library, [`hbf.c`](https://github.com/ghaerr/microwindows/blob/f9cd47e247425d5cb0dfee6ebd87358d56b6e10f/src/drivers/hbf.c), here in the source of Microwindows

## Samples

- [Fonts in the GB code](https://www.ibiblio.org/pub/packages/ccic/software/fonts/gb/hbf/): for example `Beijing16.hbf` and `cc48k.hbf`, with their pictures beside them
- [Fonts in the Big5 code](https://www.ibiblio.org/pub/packages/ccic/software/fonts/big5/hbf/): for example `chinese16.hbf` and `cmex24m.hbf`
- Microwindows: [`chinese16.hbf`](https://github.com/ghaerr/microwindows/blob/41ffa1454309d94358deadbb792ffd39fa7667c3/src/fonts/chinese/chinese16.hbf) (1,697 bytes) and its pictures, [`chinese.16`](https://github.com/ghaerr/microwindows/blob/41ffa1454309d94358deadbb792ffd39fa7667c3/src/fonts/chinese/chinese.16) (442,432 bytes)
- jmcce: [`han15.hbf`](https://github.com/descent/jmcce/blob/1287a844e5c1a1949efae5a67bd9058691d3d06c/fonts/han15.hbf) (2,225 bytes)

## Original software

- [cxterm 5.0, patch level 3](https://www.ibiblio.org/pub/packages/ccic/software/x-win/cxterm/cxterm5.0.p3.tar.gz): 9 August 1995, a Chinese terminal for the X Window System, source code
- [Font tools](https://www.ibiblio.org/pub/packages/ccic/software/fonts/utils/): among them `cai_hbfapi2.c`, code for reading the files

## Related formats

- [Glyph Bitmap Distribution Format (BDF)](../g/glyph-bitmap-distribution-format.md): many of its keywords were taken over

## Technical specification

The file is ASCII text with a keyword at the start of each line. Whole numbers can be decimal, hexadecimal with `0x` in front, or octal with `0` in front.

| Keyword, in this order | Values |
|---|---|
| `HBF_START_FONT` | version |
| `HBF_CODE_SCHEME` | name of the code, such as `GB2312-1980`, `Big5` or `JISX0208-1990` |
| `FONT` | name |
| `SIZE` | points, dots per inch across and down |
| `HBF_BITMAP_BOUNDING_BOX` | width and height of every picture, x and y of its lower left corner from the origin |
| `FONTBOUNDINGBOX` | the same for the cell in which it is placed. A larger cell leaves room between characters or lines |
| `STARTPROPERTIES` … `ENDPROPERTIES` | names and values. `DEFAULT_CHAR` has to be among them |
| `CHARS` | number of characters |
| `HBF_START_BYTE_2_RANGES` … `HBF_END_BYTE_2_RANGES` | one line `HBF_BYTE_2_RANGE` for each range of the second byte of a code |
| `HBF_START_BYTE_3_RANGES` … | the same for a third byte, if there is one |
| `HBF_START_CODE_RANGES` … `HBF_END_CODE_RANGES` | one line `HBF_CODE_RANGE` for each range of codes: first code, `-`, last code, file with the pictures, offset in that file |
| `HBF_END_FONT` | none |

**Files with the pictures.** They have no header. The pictures of a range start at its offset and follow each other in the order of the codes. Codes whose second byte is outside the ranges are left out. With Big5 the second byte goes from `40` to `7E` and from `A1` to `FE`, so the picture for `A4A1` comes right after the one for `A47E`.

A picture is stored in rows from the top down. Each row has (width + 7) / 8 bytes, with the fraction dropped. The highest bit is the left pixel, and 1 is ink. A picture of 24 × 24 pixels has 72 bytes.

**Two more words.** Paterson's library knows words at the end of an `HBF_CODE_RANGE` line that version 1.1 of the text does not have. Only the first letter counts:

| Word | The pictures of this range |
|---|---|
| `sideways` or `transposed` | are stored in columns from left to right. Each column has (height + 7) / 8 bytes, and the highest bit is the pixel at the top |
| `inverted` | have 0 for ink |

## Open questions and notes

None recorded yet.

## Sources

- Date: [HBF 1.1: history of the document](https://www.ibiblio.org/pub/packages/ccic/software/info/HBF-1.1/History.html): first draft on 17 February 1993, version 1.1 in September 1994
- [HBF 1.1: file format](https://www.ibiblio.org/pub/packages/ccic/software/info/HBF-1.1/Format.html)
- [bitmap files](https://www.ibiblio.org/pub/packages/ccic/software/info/HBF-1.1/BitmapFile.html)
- [codes](https://www.ibiblio.org/pub/packages/ccic/software/info/HBF-1.1/CodeSchemes.html)
- [boxes](https://www.ibiblio.org/pub/packages/ccic/software/info/HBF-1.1/BoundingBoxes.html)
- [`hbf.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/hbf.py)
- [`hbf.c`](https://github.com/ghaerr/microwindows/blob/f9cd47e247425d5cb0dfee6ebd87358d56b6e10f/src/drivers/hbf.c)
