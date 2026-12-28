---
id: dos-code-page-information
name: "DOS code page fonts (CPI)"
also_known_as: ["CPI", "Code Page Information", "DRFONT", "FONT.NT"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["cpi", "cpx", "cp"]
mime_types: []
platforms: ["DOS", "Windows", "Linux"]
developers: ["IBM", "Microsoft", "Digital Research"]
first_released: "<=1987"
date_basis: "sourced limit: the oldest files known"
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

# DOS code page fonts (CPI)

The fonts that DOS loads into the screen card or a printer to show other alphabets. One file, such as `EGA.CPI`, holds several code pages. Each of these usually has all 256 characters in three sizes.

## How to recognise it

| First 8 bytes | Kind |
|---|---|
| `FF`, `FONT` and three spaces | DOS and Windows 95 to Me |
| `FF`, `FONT.NT` | Windows NT and later |
| `7F`, `DRFONT` and a space | DR DOS |

## Versions and variants

- **FONT**: offsets count from the start of the file. Files should stay below 64 KB, because old versions of DOS cannot read more.
- **FONT.NT**: offsets count from the start of the entry in which they stand.
- **DRFONT**: each picture is stored only once, and a table for each code page says which picture belongs to which character.
- **CPX**: a CPI file of FreeDOS, packed with the program packer UPX.
- **CP**: one code page alone, without the header of the file. It is used on Linux.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit) | reads and writes it |
| [PSF Tools](https://www.seasip.info/Unix/PSF/) | takes fonts out and puts them in (not checked) |
| Deark | reads it (not checked) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [John Elliott: CPI file format](https://www.seasip.info/DOS/CPI/cpi.html): all kinds, with the mistakes that real files make
- [Andries Brouwer: font formats](https://www.win.tue.nl/~aeb/linux/kbd/font-formats-3.html)
- monobit, [`cpi.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/microsoft/cpi.py)

## Samples

None recorded yet.

## Original software

- [IBM PC-DOS 3.30](https://archive.org/details/ibm-330-1), 1987, two disks
- [IBM DOS 3.30, German](https://archive.org/details/ibm_dos_3.3_de_525), 1987
- [Microsoft DOS 5.0, Spanish](https://archive.org/details/microsoft-ms-dos-5.0-spanish), 1991
- [Microsoft DOS 5.0 by Mitac](https://archive.org/details/mitac-ms-dos-version-5.0), 1992
- [FreeDOS beta 8](https://archive.org/details/freedos-beta-8), 2002

## Related formats

- [PC Screen Font (PSF)](../p/pc-screen-font.md): the font of the Linux console
- [FONTX2](../f/fontx2-font.md): the same task on Japanese DOS

## Technical specification

All numbers are low byte first.

**Header, 23 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | first byte and name, as above |
| 8 | 8 | 0 |
| 16 | 2 | number of pointers, always 1 |
| 18 | 1 | kind of pointer, always 1 |
| 19 | 4 | offset of the list, usually 23 |

In a DRFONT file these follow: the number of sizes N (1 byte), the bytes of a character in each size (1 byte each), and the offset of the pictures of each size (4 bytes each). With four sizes the list starts at 44.

**List.** The number of code pages (2 bytes), then the first entry.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of this entry, 28. Some files say 26 |
| 2 | 4 | offset of the next entry. It means nothing in the last one |
| 6 | 2 | 1 screen, 2 printer |
| 8 | 8 | name of the device, such as `EGA` or `LCD`, filled up with spaces |
| 16 | 2 | number of the code page |
| 18 | 6 | 0 |
| 24 | 4 | offset of the fonts |

**Fonts of a code page.** Kind (2 bytes: 1 for FONT, 2 for DRFONT; 0 is to be read as 1), number of fonts (2), size of what follows (2). In a DRFONT file the size leaves out the table at the end.

**Each font on a screen** has 6 bytes: height, width, two bytes for the shape of the pixels that are always 0, and the number of characters (2 bytes). In FONT and FONT.NT files the pictures follow at once. A row has (width + 7) / 8 bytes, rows go from the top down, the highest bit is the left pixel, and 1 is ink. In all known files the width is 8 and there are 256 characters.

**DRFONT.** The 6 bytes of all fonts stand together. Then follow 256 numbers of 2 bytes, one table for all sizes. To find a picture, multiply the number by the bytes of a character and add the offset of the size.

**Printer.** Kind (2 bytes: 1 sends the font to the printer, 2 chooses one that the printer has) and size of the commands (2 bytes). Then one command for kind 2 or two for kind 1, each with its length in front of it (1 byte), and after them the data for the printer.

Most files end with a copyright text.

## Open questions and notes

- John Elliott describes one file in which offsets above 64 KB are stored as segment and offset, and another, `EGA.ICE`, in which all are.
- Some printer files of early DR DOS say 1 for screen. The name of the device then shows the truth, for example `4201` and four spaces.
- The 6-row font of DR DOS says that it is 8 pixels wide but uses only 6.

## Sources

- Date: [Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/CPI) gives 1987 as the latest year in which it can have begun, and names files of MS-DOS 3.30
- [Just Solve: DRFONT](http://fileformats.archiveteam.org/wiki/DRFONT)
- [John Elliott: CPI file format](https://www.seasip.info/DOS/CPI/cpi.html)
- [Andries Brouwer: font formats](https://www.win.tue.nl/~aeb/linux/kbd/font-formats-3.html)
- [`cpi.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/microsoft/cpi.py)
