---
id: quickbasic-coordinates-file
name: "QuickBasic Coordinates File (QCF)"
also_known_as: ["QCF", "QCF1", "QCF2", "QCF3"]
kinds: ["vector", "raster"]
extensions: ["qcf"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Peter Moor"]
first_released: "<=2001"
date_basis: "sourced limit: the release of the oldest known files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# QuickBasic Coordinates File (QCF)

A small text format for drawings made in QuickBasic. It lists the positions of all dots to paint, one number on a line. When the drawing is finished, it starts again in another colour.

## How to recognise it

A text file whose first line is `QCF1`, `QCF2` or `QCF3`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| QCF1 | Dots only | QCF.doc |
| QCF2 | Colour of the background | QCF.doc |
| QCF3 | Title, shift, and changes of colour between the dots | QCF.doc |

## What opens it

| Program | What it does |
|---|---|
| QCF-drawer | the author's program, in Dutch |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [QCF.doc, in the Wotsup catalogue](https://github.com/Matt-17/Wotsup.org/tree/9dfac5a8df8755660b5f7e07ede340aff6cf908e/catalog/q/qcf), by Peter Moor: all three versions. The document is inside `qcf.zip`.

## Samples

- The same ZIP file has two examples by the author (not opened).

## Original software

- The same ZIP file has the author's drawer (not opened).

## Related formats

- [BSAVE Image](../b/bsave-image.md), how QuickBasic itself saves a screen.

## Technical specification

Every value is on a line of its own.

| Line | QCF1 | QCF2 | QCF3 |
| --- | --- | --- | --- |
| 1 | `QCF1` | `QCF2` | `QCF3` |
| 2 | copyright | copyright | copyright |
| 3 | unused | background colour | background colour |
| 4 | screen mode | screen mode | screen mode |
| 5 | first position | first position | 1 = use the background colour, 0 = not |
| 6 | | | always 1; another number means a newer version |
| 7 | | | colour of title and copyright |
| 8 | | | shift |
| 9 | | | title |
| 10 | | | 9 = a random colour for every dot |
| 11, 12 | | | unused |
| 13 | | | first position |

A position is two lines: x, then y. The screen modes are those of QuickBasic, such as 7 for 320 × 200, 9 for 640 × 350, 12 for 640 × 480 and 13 for 320 × 200. The background is black unless the file sets it, and drawing starts with colour 1.

**Shift** in QCF3 adds to all positions: `@` 10, `!` 50, `A` 100, `U` 150. Anything else adds nothing.

**Colour changes** in QCF3 are single characters on a line between positions: `a` to `p` for colours 0 to 15, `!` the next colour, `?` the one before, `@` a random one. With a 9 on line 10 they have no effect.

## Open questions and notes

None recorded yet.

## Sources

- Date: the date of the example files in the author's ZIP file, January 2001.
- [QCF.doc, in the Wotsup catalogue](https://github.com/Matt-17/Wotsup.org/tree/9dfac5a8df8755660b5f7e07ede340aff6cf908e/catalog/q/qcf)
