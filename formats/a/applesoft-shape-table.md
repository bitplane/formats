---
id: applesoft-shape-table
name: "Applesoft shape table"
also_known_as: []
kinds: ["vector", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Apple II"]
developers: ["Apple"]
first_released: "1977"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Applesoft shape table

Small line figures for programs in Applesoft BASIC on the Apple II. A shape is a chain of steps up, down, left and right, so the computer can turn it and make it larger. The commands for drawing shapes are in the computer's ROM, and many games used them.

## How to recognise it

No fixed beginning. It is a normal binary file (ProDOS type `BIN` or DOS type `B`) that fits the structure below.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| [CiderPress II](https://github.com/fadden/CiderPress2) (open source, C#) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CiderPress II: Applesoft Shape Table](https://github.com/fadden/CiderPress2/blob/main/FileConv/Gfx/ShapeTable-notes.md)
- Applesoft II BASIC Programming Reference Manual, chapter 9 (not read)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [Apple II sprites](../a/apple-ii-sprites.md)

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number of shapes |
| 1 | 1 | not used |
| 2 | 2 for each shape | where the shape begins, counted from the start; low byte first |

Each byte of a shape holds up to three steps:

| Bits | Meaning |
|---|---|
| 0 and 1 | direction of the first step |
| 2 | draw a point before the first step |
| 3 and 4 | direction of the second step |
| 5 | draw a point before the second step |
| 6 and 7 | direction of the third step, which never draws |

The directions are 0 up, 1 right, 2 down and 3 left. A zero byte ends the shape. The table has no colours.

## Open questions and notes

The table can have unused entries and gaps, which makes these files hard to recognise.

## Sources

- Date: <https://en.wikipedia.org/wiki/Applesoft_BASIC> (Applesoft came out in 1977)
- <https://github.com/fadden/CiderPress2/blob/main/FileConv/Gfx/ShapeTable-notes.md>
