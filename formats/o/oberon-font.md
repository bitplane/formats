---
id: oberon-font
name: "Oberon screen and printer font"
also_known_as: ["Scn.Fnt"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["scn.fnt", "pr3.fnt", "fnt"]
mime_types: []
platforms: ["Oberon"]
developers: ["ETH Zurich", "Jürg Gutknecht", "Niklaus Wirth"]
first_released: "<=1990"
date_basis: "sourced limit: the first date in the program that reads it"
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

# Oberon screen and printer font

Dot fonts of Oberon, a computer system written at ETH Zurich by Niklaus Wirth and Jürg Gutknecht. Names such as `Oberon10.Scn.Fnt` tell the typeface, its size, and whether it is for the screen (`Scn`) or a printer (`Pr` and a figure).

## How to recognise it

`DB`, then `00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Oberon](https://people.inf.ethz.ch/wirth/ProjectOberon/Sources/Fonts.Mod.txt) | the system's own reader. Its published version reads up to 128 characters |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/oberon.py) (Python) | reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Project Oberon: `Fonts.Mod`](https://people.inf.ethz.ch/wirth/ProjectOberon/Sources/Fonts.Mod.txt), source of the original reader
- [monobit: `oberon.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/oberon.py), source of another reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Rockbox font](../r/rockbox-font.md): another font with a list of runs instead of a full table

## Technical specification

From both sources. Numbers have two bytes, the low one first, except where the size says 1.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | `DB` |
| 1 | 1 | "abstraction", 0 |
| 2 | 1 | family |
| 3 | 1 | variant, often 32 |
| 4 | 2 | height of a line |
| 6 | 2 | smallest x |
| 8 | 2 | largest x |
| 10 | 2 | smallest y |
| 12 | 2 | largest y |
| 14 | 2 | number of runs |
| 16 | | runs, boxes, pictures |

**Runs.** Each has the first character and the last one plus 1. Only characters in a run are in the font.

**Boxes.** Five signed numbers for each character in the order of the runs: how far to move on, x and y of the lower left corner from the origin, width and height.

**Pictures**, in the same order and without gaps. Each row is filled up to whole bytes. The bottom row comes first, and the lowest bit is the left pixel.

## Open questions and notes

- What family and variant mean was not found. The published reader skips them.

## Sources

- Developers: [Wikipedia: Oberon](https://en.wikipedia.org/wiki/Oberon_(operating_system))
- [Project Oberon: `Fonts.Mod`](https://people.inf.ethz.ch/wirth/ProjectOberon/Sources/Fonts.Mod.txt)
- [monobit: `oberon.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/oberon.py)
