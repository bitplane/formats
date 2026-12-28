---
id: hp-pcl-soft-font
name: "HP PCL soft font"
also_known_as: ["LaserJet soft font", "PCL bitmap font"]
kinds: ["game graphics, sprite or bitmap font", "vector"]
extensions: ["sfp", "sfl", "sft", "pjf", "m8", "pcl"]
mime_types: []
platforms: []
developers: ["Hewlett-Packard"]
first_released: "1984"
date_basis: "sourced: the first LaserJet, which brought fonts to PCL"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "versions"]
---

# HP PCL soft font

Fonts that a computer sends to a LaserJet printer or one that understands the same language, PCL. The file is a row of printer commands: one for the font and one for each character.

## How to recognise it

`1B 29 73`, the escape character and `)s`. Then a number in plain figures and `W`.

## Versions and variants

The painting program Deluxe Paint II Enhanced for DOS also uses such files for its fonts, with the extensions `.m8` and `.pcl`. They are of the plain LaserJet kind, with a description of 64 bytes.

| Number | Kind of font |
|---|---|
| 0 | LaserJet, dots |
| 5, 9, 12 | DeskJet, DeskJet Plus, DeskJet 500 |
| 6, 7 | PaintJet, PaintJet XL |
| 10, 11 | outlines, [Intellifont](../i/intellifont.md) |
| 15 | outlines, TrueType |
| 16 | universal |
| 20 | dots, with the resolution in the file |

This number is the third byte of the font's description.

## What opens it

| Program | What it does |
|---|---|
| HP LaserJet | loads them |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/pcl.py) (Python) | reads and writes dot fonts whose characters are stored as for the LaserJet |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `pcl.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/pcl.py), source of a reader and writer, with quotes from HP's guide for makers of printers

- BitmapFontEditor, [`DPFont.pas`](https://github.com/RetroNick2020/BitmapFontEditor/blob/a80dddc970e45e356ad82cbe035a4c8338eac47d/DPFont.pas), reader and writer for the fonts of Deluxe Paint

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PCL raster / Printer Command Language](../p/pcl-raster-printer-command-language.md): pictures in the same language
- [Intellifont](../i/intellifont.md): outlines that can be inside

## Technical specification

From the source of monobit. Numbers have the high byte first.

**Font.** `1B` hex, `)s`, the length in plain figures, `W`, and then:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | length of the description, 64 for the first kind |
| 2 | 1 | kind of font, see above |
| 3 | 1 | which codes can be printed: 0 for 32 to 127, 1 also 160 to 255, 2 nearly all |
| 4 | 1 | style, high byte |
| 5 | 1 | 0 |
| 6 | 2 | rows from the top of the cell to the baseline |
| 8 | 2 | width of the cell |
| 10 | 2 | height of the cell |
| 12 | 1 | 0 upright page, 1 wide page, 2 and 3 the same upside down |
| 13 | 1 | 0 all letters have the same width, 1 they differ |
| 14 | 2 | character set |
| 16 | 2 | width of a character in quarter dots |
| 18 | 2 | height in quarter dots |
| 20 | 2 | height of small letters in quarter dots |
| 22 | 1 | how wide the font is, −5 to 3 |
| 23 | 1 | style, low byte |
| 24 | 1 | how bold, −7 to 7 |
| 25 | 2 | typeface, low byte first |
| 27 | 1 | kind of serifs |
| 28 | 1 | quality |
| 29 | 1 | raised or lowered |
| 30 | 2 | position and thickness of the underline |
| 32 | 2 | distance between lines in quarter dots |
| 34 | 2 | average width in quarter dots |
| 36 | 2 | first character |
| 38 | 2 | last character |
| 40 | 2 | finer parts of width and height |
| 42 | 2 | height of capitals |
| 44 | 4 | 0 |
| 48 | 16 | name |
| 64 | | copyright, if there is any. For kind 20 first the dots per inch across and down, 2 bytes each |

**Characters.** First `1B` hex, `*c`, the code in plain figures and `E`. Then `1B` hex, `(s`, the length and `W`, and:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind of printer, 4 for the LaserJet |
| 1 | 1 | 0, or not 0 if the data goes on from the block before |
| 2 | 1 | length of the rest of the header, 14 |
| 3 | 1 | 1 plain, 2 packed |
| 4 | 1 | direction, as above |
| 5 | 1 | 0 |
| 6 | 2 | distance from the pen to the left edge, signed |
| 8 | 2 | distance up to the top edge, signed |
| 10 | 2 | width in dots |
| 12 | 2 | height |
| 14 | 2 | how far to move on, in quarter dots |
| 16 | | rows from the top, each filled up to whole bytes. The highest bit is the left dot |

## Open questions and notes

- How packed characters work is not in this source.
- Not checked: lists of file endings name `.sfb` as an HP LaserJet font, `.sfs` as an outline font for PCL 5, `.r8p` as an upright LaserJet font, and `.usl` as a LaserJet font for pages on their side.

## Sources

- Date: [Wikipedia: Printer Command Language](https://en.wikipedia.org/wiki/Printer_Command_Language)
- [monobit: `pcl.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/pcl.py)
