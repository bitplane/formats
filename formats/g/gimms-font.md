---
id: gimms-font
name: "GIMMS vector font"
also_known_as: ["GIMMS.BIN"]
kinds: ["vector"]
extensions: ["bin"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "platform", "samples"]
---

# GIMMS vector font

Letters drawn with straight lines, from GIMMS, a program of the University of Edinburgh that drew maps on large computers. One file, `GIMMS.BIN`, holds several fonts. Programs for EDWIN, a set of drawing routines for the language Imp, used the same file.

## How to recognise it

The letters `GIMM` are at offset 4 of each font. The number of the font follows as four digits, such as `0005`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit) (Python) | reads the fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Graham Toal's page of vector fonts](https://gtoal.com/vectrex/vector_fonts/gimms/), with a [reader in the language Imp](https://gtoal.com/vectrex/vector_fonts/gimms/GIMMS.imp.html)
- monobit, [`gimms.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/vector/gimms.py)

## Samples

[Graham Toal's page](https://gtoal.com/vectrex/vector_fonts/gimms/)

## Original software

None recorded yet.

## Related formats

- [Hershey font](../h/hershey-font.md): another set of letters made of lines

## Technical specification

Numbers have the high byte first. The fonts follow each other without a table in front.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of this font with its header |
| 4 | 4 | `GIMM` |
| 8 | 4 | number of the font, as text |
| 12 | 16 | not used |
| 28 | 2 | scale |
| 30 | 1 | called `xx`; not used by the readers |
| 31 | 1 | called `yy`; not used by the readers |
| 32 | 256 | place of each of 128 letters, 2 bytes each; 0 = not in the font |
| 288 | | the letters |

A place counts from offset 32, the start of the table. The first letter, right after the table, therefore has the place 256.

A letter begins with four bytes: left edge, right edge, lower edge, upper edge. Then come words of 16 bits:

| Bits | Meaning |
|---|---|
| 15 | 1 = move without drawing |
| 14 to 8 | x |
| 7 | 1 = this is the last word of the letter |
| 6 to 0 | y |

Each word is a point, not a step from the point before.

## Open questions and notes

None recorded yet.

## Sources

- About the program: [Thomas C. Waugh, Interactive Compilation Using GIMMS](https://cartogis.org/docs/proceedings/archive/auto-carto-4-vol-1/pdf/interactive-compilation-using-gimms.pdf)
- Date: no source
- [gtoal.com, GIMMS](https://gtoal.com/vectrex/vector_fonts/gimms/)
- [GIMMS.imp](https://gtoal.com/vectrex/vector_fonts/gimms/GIMMS.imp.html)
- [monobit, `gimms.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/vector/gimms.py)
