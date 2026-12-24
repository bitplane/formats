---
id: psion-series-3-font
name: "Psion Series 3 font"
also_known_as: ["Psion font", "Psion fast font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fon"]
mime_types: []
platforms: ["Psion Series 3"]
developers: ["Psion"]
first_released: "<=1994"
date_basis: "sourced limit: the date of the description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "original software", "software that opens it"]
---

# Psion Series 3 font

Dot fonts for the Psion Series 3, a pocket computer of the 1990s. Programs in its language OPL load them with the command `GLOADFONT`. A second kind, the fast font, is laid out so that letters up to 8 pixels wide are drawn more quickly.

## How to recognise it

`46 4F 4E E3 30 30` (`FON` and three bytes) for the common kind, `46 4E 31 C5 10 10` (`FN1` and three bytes) for the fast one

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Psion Series 3 | programs load them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Psionics Files: FONT.FMT](http://www.davros.org/psion/psionics/font.fmt), a description by the collectors of these papers, 13 September 1994

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From that paper. Numbers have two bytes, the low one first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | mark, see above |
| 6 | 2 | checksum (CRC with x^16 + x^12 + x^5 + 1) of widths and picture |
| 8 | 2 | length of the file from offset 10 on |
| 10 | 2 | first character |
| 12 | 2 | last character |
| 14 | 2 | height in rows |
| 16 | 2 | rows below the baseline |
| 18 | 2 | rows above it |
| 20 | 2 | width of the figures |
| 22 | 2 | largest width |
| 24 | 2 | flags |
| 26 | 16 | name, filled up with spaces |
| 42 | 2 | perhaps the length of the widths |
| 44 | 18 | not known. Offset 50 seems to have the height, 52 the bytes for each row and 56 the height × 8 |
| 62 | | widths, then the picture |

**Flags.** 0: ASCII. 1: code page 850 for the upper half. 2: bold. 3: italic. 4: with serifs. 5: letters of the same width.

**Widths, common kind.** One number for each character and one more: twice the column in the picture where the character begins. The last number is twice the width of the picture. An odd number means that the character is missing.

**Widths, fast kind.** 256 bytes with the width of each character, 0 to 8.

**Picture.** All characters stand side by side in one picture, rows from the top. The lowest bit is the left pixel. In a fast font each character has its own byte in the row, and it is at the left of these 8 pixels.

## Open questions and notes

None recorded yet.

## Sources

- [Psionics Files: FONT.FMT](http://www.davros.org/psion/psionics/font.fmt)
