---
id: xerox-alto-convert-font
name: "Xerox Alto screen font (CONVERT)"
also_known_as: ["AL font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["al"]
mime_types: []
platforms: ["Xerox Alto"]
developers: ["Xerox PARC"]
first_released: "<=1975"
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

# Xerox Alto screen font (CONVERT)

Screen letters for the Xerox Alto, a research computer of the 1970s. The format is made for `CONVERT`, an instruction of the Alto that puts one letter on the screen.

## How to recognise it

No mark at the start. The file name ends in `.AL`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/xerox.py) (Python) | reads it and turns it into other font formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Xerox: Font Representations and Formats](http://www.bitsavers.org/pdf/xerox/alto/printing/AltoFontFormats_Oct1980.pdf), report of 1 October 1980 by Bob Sproull, Dan Swinehart and Lyle Ramshaw, section 7.1
- [monobit: `xerox.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/xerox.py), source of a reader
- [PrePress manual](https://xeroxalto.computerhistory.org/_cd8_/altodocs/.prepress.press!2.pdf), September 1980: `MakeAL` and `ReadAL`, section 14

## Samples

- [Hundreds of `.al` files](https://xeroxalto.computerhistory.org/Indigo/AltoFonts/.index.html) in the Xerox Alto file archive

## Original software

- [PrePress](https://xeroxalto.computerhistory.org/_cd8_/alto/.index.html) (`prepress.run`, 20 January 1982) reads and writes the files. The archive has [its source](https://xeroxalto.computerhistory.org/Indigo/AltoSource/PREPRESSSOURCES.DM!2_/.index.html) too

All of it is in the [Xerox Alto file archive](https://xeroxalto.computerhistory.org/xerox_alto_file_system_archive.html) of the Computer History Museum, which shows files from the servers of Xerox PARC with PARC's permission.

It was not opened for this page.

## Related formats

- [Xerox strike font](../x/xerox-strike-font.md): screen fonts for the Alto's other way to draw
- [Xerox PrePress font](../x/xerox-prepress-font.md): the master fonts these were made from

## Technical specification

From the report and the source of monobit. The file is made of words of 16 bits, with the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | height of the font in rows |
| 2 | 1 | highest bit: 1 if letters differ in width. Other 7 bits: rows above the baseline, or 0 in older files |
| 3 | 1 | width of the widest character |
| 4 | | table of pointers, one word for each character |

**Pointers.** Each counts words from its own place in the file. The first 255 or 256 are for the character codes. Any after them are for the extra pieces of wide characters. The table has no length. monobit reads until it comes to the first place that a pointer named.

**Characters.** The pointer leads to two words that stand after the picture of the character:

| Offset from there | Size | Meaning |
|---|---|---|
| 0 | 2 | if odd: twice the width in pixels, plus 1. If even: twice the number of the next piece |
| 2 | 1 | empty rows at the top that were left out |
| 3 | 1 | number of rows in the picture |

The picture comes right before these two words: one word for each row, the top row first, and the highest bit is the left pixel. Empty rows at the bottom are left out too.

**Wide characters.** One piece is 16 pixels wide at most. A wider character goes on in the next piece, and only the last piece has an odd first word.

**Missing characters** all point to one empty character, with no rows and a first word of 1.

## Open questions and notes

- The report says that the first 377 (octal, 255) entries are for the character codes. monobit takes 256.

## Sources

- [Xerox: Font Representations and Formats](http://www.bitsavers.org/pdf/xerox/alto/printing/AltoFontFormats_Oct1980.pdf)
- [monobit: `xerox.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/xerox.py)
- [PrePress manual](https://xeroxalto.computerhistory.org/_cd8_/altodocs/.prepress.press!2.pdf)
- [Xerox Alto file archive](https://xeroxalto.computerhistory.org/xerox_alto_file_system_archive.html)
