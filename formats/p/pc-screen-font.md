---
id: pc-screen-font
name: "PC Screen Font (PSF)"
also_known_as: ["PSF", "PSF1", "PSF2", "PSFU", "Linux console font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["psf", "psfu"]
mime_types: []
platforms: ["DOS", "Linux"]
developers: ["H. Peter Anvin", "Andries Brouwer"]
first_released: "~1989"
date_basis: "sourced"
registry_ids:
  just_solve: "PC Screen Font"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["samples"]
---

# PC Screen Font (PSF)

A bitmap font for text screens. It began with a font editor for DOS and is used for the text console of Linux. All characters of a font have the same size, and a table can say which Unicode characters each picture stands for.

## How to recognise it

Version 1 starts with the bytes 36 04. Version 2 starts with 72 B5 4A 86.

## Versions and variants

| Version | Width | Characters | Unicode table |
|---|---|---|---|
| 1 | always 8 | 256 or 512 | numbers with 2 bytes |
| 2 | any | any number | UTF-8 |

## What opens it

| Program | What it does |
|---|---|
| [kbd](https://github.com/legionus/kbd/blob/0e9573ac68a5742fd9c6892c6e536e86b71f0aa2/src/libkfont/psffontop.c) | the console tools of Linux. They read and write both versions |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/psf.py) | reads and writes both versions and converts them to other font formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Font formats, by Andries Brouwer](https://www.win.tue.nl/~aeb/linux/kbd/font-formats-1.html): the specification of both versions, with their history
- kbd, [`psffontop.c`](https://github.com/legionus/kbd/blob/0e9573ac68a5742fd9c6892c6e536e86b71f0aa2/src/libkfont/psffontop.c) and [`kfont.h`](https://github.com/legionus/kbd/blob/0e9573ac68a5742fd9c6892c6e536e86b71f0aa2/src/include/kbd/kfont.h): reader, writer and constants
- [monobit, `psf.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/psf.py): a second reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

**Version 1.** The header has 4 bytes and the pictures follow at once.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 36 04 |
| 2 | 1 | mode |
| 3 | 1 | height, which is also the number of bytes for a character |

Mode is a sum: 1 for 512 characters instead of 256, 2 for a Unicode table, and 4 for a table that also has sequences. The highest value is 5.

**Version 2.** All numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 72 B5 4A 86 |
| 4 | 4 | version, 0 |
| 8 | 4 | length of the header, normally 32. The pictures start there |
| 12 | 4 | flags. 1 means that there is a Unicode table |
| 16 | 4 | number of characters |
| 20 | 4 | bytes for a character |
| 24 | 4 | height |
| 28 | 4 | width |

**Pictures.** The top row comes first. Each row is filled up to whole bytes, so a character takes height × ((width + 7) / 8) bytes, rounded down in the brackets. The highest bit is the leftmost pixel, and 1 is ink.

**Unicode table.** It follows the pictures, with one entry for each character in the same order. An entry is a list of characters that this picture stands for. After them there may be sequences: characters that only together give this picture, such as a letter and an accent.

| | Version 1 | Version 2 |
|---|---|---|
| a character | 2 bytes, the low byte first | UTF-8 |
| start of a sequence | FFFE | the byte FE |
| end of the entry | FFFF | the byte FF |

## Open questions and notes

- The specification counts modes up to 5, so 4 together with 2 isn't allowed. The kbd tools refuse higher values and take 4 alone as a sign that there is a table.

## Sources

- Date: [Font formats, by Andries Brouwer](https://www.win.tue.nl/~aeb/linux/kbd/font-formats-1.html): version 1 was made about 1989 by H. Peter Anvin for a DOS font editor. The Unicode table was added in 1994, sequences and version 2 in 1999
- [`psffontop.c`](https://github.com/legionus/kbd/blob/0e9573ac68a5742fd9c6892c6e536e86b71f0aa2/src/libkfont/psffontop.c)
- [`kfont.h`](https://github.com/legionus/kbd/blob/0e9573ac68a5742fd9c6892c6e536e86b71f0aa2/src/include/kbd/kfont.h)
- [monobit, `psf.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/psf.py)
