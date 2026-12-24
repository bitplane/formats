---
id: dosstart-font
name: "DosStart font"
also_known_as: ["DSF"]
kinds: ["vector", "game graphics, sprite or bitmap font"]
extensions: ["dsf"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Daniel L. Nice"]
first_released: "<=2001"
date_basis: "sourced limit: version 1.9 of the program"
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

# DosStart font

Fonts of DosStart, a free graphic desktop for DOS by Daniel L. Nice. The file is plain text. Letters are either drawn with short pen commands, like those of a Logo turtle, or as dots.

## How to recognise it

The first line is `DosStartFont`.

## Versions and variants

| Kind | What it holds |
|---|---|
| 0 | letters made of lines |
| 1 | letters made of dots |

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/dosstart.py) (Python) | reads and writes both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `dosstart.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/dosstart.py), source of a reader

## Samples

None recorded yet.

## Original software

- [Daniel L. Nice: DosStart](http://web.archive.org/web/20020203031901/http://www.icdc.com/~dnice/dosstart.html), the program's page in the web archive

## Related formats

- [Hershey font](../h/hershey-font.md): letters made of lines, also as text

## Technical specification

From the source of monobit.

1. `DosStartFont`
2. name of the font
3. the kind, 0 or 1, a comma, and the rows above the baseline
4. from here on a line for each character, beginning with the space (32)

A line has the shape, a comma, and how far to move on in pixels.

**Dots (kind 1).** Three digits for the width, three for the height, then a letter for each pixel: `H` is on and `G` is off. Rows go from the top, pixels from the left, without breaks. If there are too few letters, monobit adds empty rows at the top.

**Lines (kind 0).** A row of commands. Each is a letter for the direction and a number of steps, or 1 if there is no number:

| Letter | Direction |
|---|---|
| `U`, `D`, `L`, `R` | up, down, left, right |
| `E`, `F`, `G`, `H` | up right, down right, down left, up left |

`B` before a command moves without drawing. `N` before a command draws, and then goes back to where the line began. The last move leads to the start of the next character.

## Open questions and notes

None recorded yet.

## Sources

- Date, what the program was: [Daniel L. Nice: DosStart](http://web.archive.org/web/20020203031901/http://www.icdc.com/~dnice/dosstart.html)
- [monobit: `dosstart.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/dosstart.py)
