---
id: xerox-strike-font
name: "Xerox strike font"
also_known_as: ["PlainStrike", "KernedStrike", "BITBLT font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["strike", "ks", "strikex", "ksx"]
mime_types: []
platforms: ["Xerox Alto"]
developers: ["Xerox PARC"]
first_released: "<=1980"
date_basis: "sourced limit: the date of a report that describes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Xerox strike font

Screen letters for the Xerox Alto, a research computer of the 1970s. All letters stand side by side in one long, low picture, the strike. A program copies a letter to the screen with `BITBLT`, the Alto's way to move a piece of a picture.

## How to recognise it

No fixed text at the start. The highest bit of the file is always 1.

## Versions and variants

| Kind | File ending | What is different |
|---|---|---|
| PlainStrike | `.strike` | letters cannot reach over their neighbours |
| KernedStrike | `.ks` | a table of widths lets letters overlap |
| PlainStrikeIndex, KernedStrikeIndex | `.strikex`, `.ksx` | several strikes and a table that tells which one has a character. The report says that nobody is known to have used them |

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/xerox.py) (Python) | reads PlainStrike and KernedStrike, not the two with an index |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Xerox: Font Representations and Formats](http://www.bitsavers.org/pdf/xerox/alto/printing/AltoFontFormats_Oct1980.pdf), report of 1 October 1980 by Bob Sproull, Dan Swinehart and Lyle Ramshaw, section 7.2
- [monobit: `xerox.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/xerox.py), source of a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Xerox Alto screen font (CONVERT)](../x/xerox-alto-convert-font.md): screen fonts for the Alto's other way to draw
- [Xerox PrePress font](../x/xerox-prepress-font.md): the master fonts these were made from

## Technical specification

From the report and the source of monobit. The file is made of words of 16 bits, with the high byte first.

**Header**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | from the highest bit: always 1; 1 for a kind with an index; 1 if all characters have the same width; 1 for a kerned kind; 12 bits not used |
| 2 | 2 | lowest character code |
| 4 | 2 | highest character code |
| 6 | 2 | largest width |

**Box**, only in kerned kinds: four words with the x offset, y offset, width and height of a box that all characters fit in.

**Strike**

| Size | Meaning |
|---|---|
| 2 | length of the strike in words |
| 2 | rows above the baseline |
| 2 | rows below the baseline |
| 2 | always 0 |
| 2 | words in a row of the picture |
| | the picture, the top row first; the highest bit is the left pixel |
| | columns: a word for each character from the lowest to the highest, and two more |

A character goes from its own column up to the column of the next one, without that. The last one is a picture for characters that are missing. In PlainStrike this also gives the width, and a character without any columns is missing.

**Widths**, only in kerned kinds: a word for each character and one for the replacement. The high byte is the offset to the left, to which the x offset of the box is added, and the low byte is the width. `FFFF` marks a missing character.

**Index.** After the header, and the box if there is one, come three words: the largest height above and below the baseline, and the number of strikes. A table has a word for each character and one more for the replacement. Its highest bit marks a missing character, the next 7 bits give the strike and the low byte the character in it. The strikes follow, then the widths if there are any.

## Open questions and notes

None recorded yet.

## Sources

- [Xerox: Font Representations and Formats](http://www.bitsavers.org/pdf/xerox/alto/printing/AltoFontFormats_Oct1980.pdf)
- [monobit: `xerox.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/xerox.py)
