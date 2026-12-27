---
id: xerox-prepress-font
name: "Xerox PrePress font"
also_known_as: ["AC font", "SD font", "PrePress file"]
kinds: ["game graphics, sprite or bitmap font", "vector"]
extensions: ["ac", "sd", "oc", "wd", "md", "widths", "fonts"]
mime_types: []
platforms: ["Xerox Alto"]
developers: ["Xerox PARC"]
first_released: "<=1976"
date_basis: "sourced limit: the date of the oldest files in the Xerox Alto archive"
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

# Xerox PrePress font

The master form of fonts at Xerox's research centre in Palo Alto. PrePress was the program that made fonts ready for the first laser printers there. Its files begin with an index, and can hold letters as pictures, as curves, or only their widths.

## How to recognise it

The first word is `100C` in hex, as worked out from the report: a name of 12 words. The ending is `.AC` for pictures and `.SD` for curves. The manual also names `.OC`, `.WD` for widths and `.MD` for the measures that TeX needs. `Fonts.Widths` has the widths of many fonts.

## Versions and variants

| Kind | Entry type | What it holds |
|---|---|---|
| AC | 3 | letters as pictures |
| SD | 2 | letters as curves |
| `Fonts.Widths` | 4 | widths only |
| `.FONTS`, a printer's collection | 5 | as AC, but the rows of a picture follow each other without gaps |
| the same with older widths | 6 | as 5, with several sets of widths and the date until which each was valid |

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/xerox.py) (Python) | reads `.AC` with one font that is not turned |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Xerox: Font Representations and Formats](http://www.bitsavers.org/pdf/xerox/alto/printing/AltoFontFormats_Oct1980.pdf), report of 1 October 1980 by Bob Sproull, Dan Swinehart and Lyle Ramshaw, sections 4 to 7.4
- [monobit: `xerox.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/xerox.py), source of a reader for `.AC`
- [PrePress manual](https://xeroxalto.computerhistory.org/_cd8_/altodocs/.prepress.press!2.pdf), version 2.1, September 1980: what the program does, and the kinds of its files
- [Font Representations and Formats, March 1977](https://archive.org/details/bitsavers_xeroxaltoptationsandFormatsMar77_1762159), 5 March 1977: an earlier form of the same report, by Bob Sproull

## Samples

- [`.SD` files](https://xeroxalto.computerhistory.org/Indigo/PressFonts/.index.html) of Helvetica, Times Roman and many other fonts, 1976 to 1984, in the Xerox Alto file archive
- `.AC` files for [384](https://xeroxalto.computerhistory.org/Indigo/PressFonts/384/.index.html) and [880](https://xeroxalto.computerhistory.org/Indigo/PressFonts/880/.index.html) dots for each inch, in the same archive

## Original software

- [PrePress](https://xeroxalto.computerhistory.org/_cd8_/alto/.index.html) (`prepress.run`, 20 January 1982), by Bob Sproull and later Lyle Ramshaw and Kerry LaPrade. The archive has [its source](https://xeroxalto.computerhistory.org/Indigo/AltoSource/PREPRESSSOURCES.DM!2_/.index.html) too

All of it is in the [Xerox Alto file archive](https://xeroxalto.computerhistory.org/xerox_alto_file_system_archive.html) of the Computer History Museum, which shows files from the servers of Xerox PARC with PARC's permission.

It was not opened for this page.

## Related formats

- [Xerox spline font (SF)](../x/xerox-spline-font.md): the text files from which `.SD` was made
- [Xerox Alto screen font (CONVERT)](../x/xerox-alto-convert-font.md), [Xerox strike font](../x/xerox-strike-font.md), [Xerox EARS font](../x/xerox-ears-font.md): made from these for one kind of screen or printer

## Technical specification

From the report. The file is made of words of 16 bits, with the high byte first. Places in the file are counted in words from its start and take two words.

**Index.** Entries stand one after another from the start. The first word of each has its type in the highest 4 bits and its length in words in the other 12. Type 0 ends the index.

A name, type 1, 12 words:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | type and length |
| 2 | 2 | number that stands for this name |
| 4 | 1 | length of the name |
| 5 | 19 | name |

A font, types 2 to 5:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | type and length |
| 2 | 1 | number of the name |
| 3 | 1 | style, see below |
| 4 | 1 | first character |
| 5 | 1 | last character |
| 6 | 2 | size in micas. A mica is 10 microns, 1/2540 inch |
| 8 | 2 | turn, in minutes of a degree |
| 10 | 4 | place of the data |
| 14 | 4 | length of the data |
| 18 | 2 | types 3 and 5: ten times the scan lines for each inch |
| 20 | 2 | types 3 and 5: ten times the bits for each inch |

**Style** is a sum: 2 for bold or 4 for light; 1 for italic; 6 for condensed or 12 for expanded; 0 for Xerox's character set, 18 for ASCII, 36 for others. A value from 54 to 254 stands for a size for TeX instead: half of 254 less the value, in points. 255 is reserved.

**Pictures (type 3).** First a record of 8 words for each character from the first to the last:

| Size | Meaning |
|---|---|
| 4 | width, across: a word with the whole number and a word with the fraction |
| 4 | width, up, in the same way |
| 2 | x of the box around the character, from its origin |
| 2 | y of the box |
| 2 | width of the box in scan lines |
| 2 | height of the box in bits, or −1 if there is no such character |

Then a table with two words for each character. It gives the place of the picture, counted in words from the start of this table, or −1. A picture begins with a word: 6 bits for the number of words in a scan line and 10 bits for the number of scan lines. A scan line runs from the bottom of the letter to its top, with the highest bit first, and the lines go from left to right.

**Curves (type 2).** A record of six numbers for each character: width across and up, then left, bottom, right and top of its box. 1.0 is the size of the font. A width of 0 in the first word and −1 in the second marks a missing character. A table of places follows as above, and then the commands, each beginning with a word:

| Command | What follows |
|---|---|
| 1 | move to x, y |
| 2 | line to x, y |
| 3 | curve: x′, y′, x″/2, y″/2, x‴/6, y‴/6 |
| −1 | new object; not in use |
| −2 | end of the character |

A curve begins where the last command ended. With t from 0 to 1, x is the start plus x′·t plus (x″/2)·t² plus (x‴/6)·t³, and y in the same way. Here a number has two words: a sign, an exponent of 8 bits and 23 bits of fraction, as on the PDP-10.

**Widths (type 4).** Four words with a box for the whole font. Then a word whose highest bit is 1 if all characters have the same width across, and the next bit the same for up. Then the widths across, one for all or one for each character, and those for up. −32768 marks a missing character. If the size in the index is 0, widths are in thousandths of the size, else in micas.

**Pictures without gaps (type 5).** As type 3, but a picture begins with the height, negative, and the width less 1, one word each. Then its bits follow each other without a break between scan lines, up to a full word.

## Open questions and notes

- The first bytes follow from the layout and the custom that a name comes first. No file was opened.
- monobit's author notes that the character set in the style was wrong in all files seen.
- The report does not say how the exponent is counted. It refers to papers on the PDP-10.

## Sources

- [Xerox: Font Representations and Formats](http://www.bitsavers.org/pdf/xerox/alto/printing/AltoFontFormats_Oct1980.pdf)
- [monobit: `xerox.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/xerox.py)
- [PrePress manual](https://xeroxalto.computerhistory.org/_cd8_/altodocs/.prepress.press!2.pdf)
- [Font Representations and Formats, March 1977](https://archive.org/details/bitsavers_xeroxaltoptationsandFormatsMar77_1762159)
- [Xerox Alto file archive](https://xeroxalto.computerhistory.org/xerox_alto_file_system_archive.html)
