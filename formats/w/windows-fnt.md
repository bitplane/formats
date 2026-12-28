---
id: windows-fnt
name: "Windows font (FNT, FON)"
also_known_as: ["FNT", "FON", "Windows bitmap font", "Windows vector font", "Windows raster font"]
kinds: ["game graphics, sprite or bitmap font", "vector"]
extensions: ["fnt", "fon"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=1985"
date_basis: "sourced limit: the year of Windows 1.0"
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

# Windows font (FNT, FON)

The font of the first versions of Windows. An FNT file holds one font in one size, either as pixels or as pen strokes. A FON file is a Windows library without a program in it, which holds one or more FNT fonts. Windows still comes with some, such as the ones for its command line.

## How to recognise it

- FNT: `00 01`, `00 02` or `00 03`, then the size of the file (4 bytes, low byte first).
- FON: `MZ`, as every program for DOS and Windows. The fonts are among its resources.

## Versions and variants

| Version | Header | What is different |
|---|---|---|
| 1.0 (`0100`) | 117 bytes | one picture as wide as all characters together |
| 2.0 (`0200`) | 118 bytes | each character has a picture of its own, stored in columns 8 pixels wide |
| 3.0 (`0300`) | 148 bytes | as 2.0, with 4 bytes for the place of a character. Fields for colour fonts, which Windows 3.0 did not use |

The table of characters starts right after the header.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit) | reads and writes FNT and FON |
| Fony | edits both (not checked) |
| mkwinfont, dewinfont | makes FON files and takes them apart (not checked) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Microsoft: Windows font-file format](https://web.archive.org/web/20120215123301/http://support.microsoft.com/kb/65123), article 65123: versions 2.0 and 3.0
- monobit, [`fnt.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/microsoft/windows/fnt.py) for the font and [`ne.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/microsoft/windows/ne.py) for the file around it

## Samples

From the [Windows 3.1 disc with the developer kit](https://archive.org/details/CDRM-871700), 1992:

- [`SDK/WINDEV/BIN/ATRM1111.FNT`](https://archive.org/download/CDRM-871700/WINDOWS_310.iso/SDK%2FWINDEV%2FBIN%2FATRM1111.FNT) (6,446 bytes)
- [`SDK/WINDEV/BIN/VGASYS.FNT`](https://archive.org/download/CDRM-871700/WINDOWS_310.iso/SDK%2FWINDEV%2FBIN%2FVGASYS.FNT) (5,441 bytes)
- [`SDK/WINDEV/REDIST/SMALLB.FON`](https://archive.org/download/CDRM-871700/WINDOWS_310.iso/SDK%2FWINDEV%2FREDIST%2FSMALLB.FON) (22,016 bytes)
- [`WINDOWS/FLAT/8514FIX.FON`](https://archive.org/download/CDRM-871700/WINDOWS_310.iso/WINDOWS%2FFLAT%2F8514FIX.FON) (10,976 bytes)

## Original software

- [Windows 1.0 Premiere Edition](https://archive.org/details/Win_1.0), Microsoft, 1985, the test version, images of 4 disks
- [Windows 1.0](https://archive.org/details/win1.0_202203), disk images
- [Windows 3.1 and its developer kit](https://archive.org/details/CDRM-871700), 1992, disc image

## Related formats

- [mkwinfont font description](../m/mkwinfont-fd.md): a text form from which `mkwinfont` makes these fonts
- [OS/2 bitmap font](../o/os2-gpi-font.md): the font of OS/2

## Technical specification

All numbers are low byte first. Offsets count from the start of the font, not of a FON file.

**Header**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version |
| 2 | 4 | size of the font |
| 6 | 60 | copyright |
| 66 | 2 | kind. Bit 0: strokes, not pixels. Bit 2: the pixels are in memory at a fixed place. Bit 7: made by the device |
| 68 | 2 | size in points |
| 70 | 2 | dots per inch down |
| 72 | 2 | dots per inch across |
| 74 | 2 | from the top to the baseline |
| 76 | 2 | room for accents inside the height |
| 78 | 2 | room to leave between two lines |
| 80 | 1 each | italic, underlined, struck out |
| 83 | 2 | weight, 1 to 1,000; 400 is normal |
| 85 | 1 | character set |
| 86 | 2 | width of the characters, 0 if they differ |
| 88 | 2 | height |
| 90 | 1 | bit 0: widths differ. High 4 bits: family of the typeface |
| 91 | 2 | average width |
| 93 | 2 | largest width |
| 95 | 1 | first character |
| 96 | 1 | last character |
| 97 | 1 | character to show for missing ones, counted from the first |
| 98 | 1 | character between words, counted from the first |
| 99 | 2 | bytes in a row, for version 1 |
| 101 | 4 | offset of the device's name, or 0 |
| 105 | 4 | offset of the typeface's name |
| 109 | 4 | used in memory only |
| 113 | 4 | offset of the pictures |
| 117 | 1 | not used, from version 2 on |
| 118 | 4 | flags, version 3 |
| 122 | 2 each | three spaces, version 3 |
| 128 | 4 | offset of a colour table, version 3 |
| 132 | 16 | not used, version 3 |

**Characters of versions 2 and 3.** For every character from the first to the last there is an entry, and one more for an empty character after them. An entry is the width (2 bytes) and the offset of the picture from the start of the font (2 bytes in version 2, 4 in version 3). A picture is stored in columns of 8 pixels. All rows of the first column come first, one byte for each, from the top down. Then follows the next column. The highest bit is the left pixel, and 1 is ink. So a character 12 pixels wide and 16 high has 32 bytes: 16 for its first 8 pixels and 16 for the last 4.

**Characters of version 1.** All characters stand side by side in one picture. Its rows have as many bytes as offset 99 says, and go from the top down. If the widths differ, the table has 2 bytes for each character: its first pixel column. One more entry shows where the last character ends. If the widths are the same, the reader needs no table: character n starts at n times the width.

**Strokes.** The table has 2 bytes for each character: the offset of its strokes from the start of the pictures. If the widths differ, the width follows (2 bytes). One more entry shows where the last character ends. The strokes are pairs of bytes with a sign, x and y. Each is the way from the last point to the next, and y grows downwards. The pen starts at the top left of the character. The byte `80` in place of an x lifts the pen for the next move only. Microsoft's text says that large grids use 2 bytes instead of one; the reader here does not know such fonts.

**FON file.** The word at offset 60 (4 bytes) points at a second header, `NE`. In it, offset 36 has the place of the resource table, counted from `NE`. The table starts with a shift. For each type there is its number (2), the number of items (2), 4 bytes not used, and 12 bytes for each item, the first two words being the place in the file and the size. Both have to be shifted left. The type of a font is `8008`. Type `8007` is a list of the fonts with a copy of their headers. FON files can also be built as newer 32-bit programs, `PE`.

## Open questions and notes

- Microsoft's text says that Windows 3.0 did not use the new fields of version 3, and that fonts with colours and with the three spaces were planned.

## Sources

- Date: [Windows 1.0 Premiere Edition](https://archive.org/details/Win_1.0), 1985, on archive.org
- [Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/FNT_%28Windows_Font%29), which also names Microsoft's manual for Windows 1.03 as the description of version 1 (not opened)
- [Microsoft: Windows font-file format](https://web.archive.org/web/20120215123301/http://support.microsoft.com/kb/65123)
- [`fnt.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/microsoft/windows/fnt.py)
- [`ne.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/microsoft/windows/ne.py)
