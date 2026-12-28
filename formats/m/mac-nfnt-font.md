---
id: mac-nfnt-font
name: "Macintosh bitmap font (FONT and NFNT)"
also_known_as: ["NFNT resource", "FONT resource", "FontRec"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["f"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Apple"]
first_released: "<=1984"
date_basis: "sourced limit: the year of the first system of the Macintosh, for the older type FONT"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["macOSFont"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Macintosh bitmap font (FONT and NFNT)

The dot fonts of the classic Macintosh, such as Chicago, Geneva and New York. They are not files of their own, but pieces ("resources") of the type `FONT`, or later `NFNT`, in the system file, in programs and in [font suitcases](../m/mac-font-suitcase.md). All letters stand side by side in one long, low picture.

## How to recognise it

Inside a suitcase by its type, `FONT` or `NFNT`. The data mostly begins with `90 00`, or `B0 00` if all letters have the same width.

## Versions and variants

| Kind | What is different |
|---|---|
| `FONT` | the number of the resource is 128 × the number of the typeface, plus the size in points. Number 128 × typeface has no letters, only the name |
| `NFNT` | any number. A resource `FOND` tells typeface, size and style |
| with colour | 2, 4 or 8 bits for each pixel, and perhaps a resource `fctb` with the colours |
| Lisa | [the Lisa](../l/lisa-font-library.md) had the same font, which can be packed |
| Apple IIgs | [its fonts](../a/apple-iigs-bitmap-font.md) have the same tables with the low byte first |
| Palm OS | [its fonts](../p/palm-os-font.md) began as the same thing |

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/nfnt.py) (Python) | reads and writes it, bare or in a suitcase |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Inside Macintosh: Text: The Bitmapped Font Resource](https://developer.apple.com/library/archive/documentation/mac/Text/Text-250.html) and [The Font Type Element](https://developer.apple.com/library/archive/documentation/mac/Text/Text-251.html), by Apple, as of 1996
- [monobit: `nfnt.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/nfnt.py), source of a reader

## Samples

None recorded yet.

## Original software

- [Macintosh System Software 1.0](https://archive.org/details/MacintoshSystemSoftware1.0AppleComputerInc.1984) (Apple, 1984)
- [System 1.1 with Finder 1.1g](https://archive.org/details/mac-os-system-1.1-finder-1.1g-macintosh-system-disk-apr-1984-3.5-400k) (April 1984)
- [System 6.0.8](https://archive.org/details/apple-macintosh-system-608-l-us-systemdisk-hd) (1992)

None of them was opened for this page.

## Related formats

- [Macintosh font suitcase](../m/mac-font-suitcase.md): the file around it
- [Macintosh Japanese bitmap font (fbit and HFNT)](../m/mac-fbit-font.md): larger fonts for Japanese

## Technical specification

From Apple's book and the source of monobit. Numbers have two bytes, the high one first.

| Offset | Meaning |
|---|---|
| 0 | kind of font, see below |
| 2 | first character |
| 4 | last character |
| 6 | largest width |
| 8 | largest kern: how far letters reach to the left of the pen, negative |
| 10 | descent as a negative number. If it is positive, it is the high part of the field at 16 |
| 12 | width of a box that all letters fit in |
| 14 | its height: the rows of the picture |
| 16 | place of the table of widths, counted in words from this field |
| 18 | rows above the baseline |
| 20 | rows below it |
| 22 | rows between lines |
| 24 | words in each row of the picture |
| 26 | picture, then the tables |

**Kind of font.** Bit 12 is 1. Bit 13: all letters have the same width. Bit 14: not to be changed to the depth of the screen. Bit 9: has colours. Bit 8: made by the system itself. Bit 7: has an `fctb`. Bits 2 and 3: bits for each pixel, 1, 2, 4 or 8. Bit 1: has a table of exact widths. Bit 0: has a table of heights.

**Picture.** Rows from the top. The highest bit is the left pixel.

**Columns.** A number for each character from the first to the last, one for the sign that stands for missing characters, and one more. It is the column where the letter begins. The next number is where it ends, so a letter that takes no columns has no picture.

**Widths.** A word for each character and the missing sign, then `FFFF`. The high byte plus the kern at offset 8 tells where the picture begins from the pen. The low byte is how far the pen moves on. `FFFF` stands for a character that is not in the font.

**Exact widths** (if bit 1 is set): a word for each character, the width × 256.

**Heights** (if bit 0 is set): for each character a byte with its first row that is not empty and a byte with the number of rows.

## Open questions and notes

None recorded yet.

## Sources

- Date: [archive.org](https://archive.org/details/MacintoshSystemSoftware1.0AppleComputerInc.1984) gives 1984 for the first system of the Macintosh
- [Inside Macintosh: Text: The Bitmapped Font Resource](https://developer.apple.com/library/archive/documentation/mac/Text/Text-250.html)
- [The Font Type Element](https://developer.apple.com/library/archive/documentation/mac/Text/Text-251.html)
- [monobit: `nfnt.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/nfnt.py)
