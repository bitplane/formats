---
id: aegis-draw
name: "Aegis Draw (Amiga)"
also_known_as: ["Aegis Draw Plus", "Aegis Draw 2000"]
kinds: ["vector"]
extensions: ["draw1", "drawing"]
mime_types: []
platforms: ["Amiga"]
developers: ["Aegis Development"]
first_released: "1985"
date_basis: "estimate, with a sourced limit of <=1986"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# Aegis Draw (Amiga)

Drawings from Aegis Draw, an early computer-aided drawing program for the Amiga. The files are plain text, and the maker published the full layout in 1986.

## How to recognise it

The file starts with a number written as text, which tells what kind of file it is:

| Text | File | Source |
|---|---|---|
| `32086` | drawing | 1986 book |
| `40186` | part (a reusable piece) | 1986 book |
| `81086` | drawing | TrID, 15 files |
| `81186` | part | TrID, 101 files |
| `42586` | plotter definition | both |
| `111786` | program settings | TrID |
| `31091` | drawing, Aegis Draw 2000 version 2 | TrID |

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Aegis Draw | by 1986 | Numbers 32086 and 40186 | [Inside Aegis Draw](https://archive.org/details/Inside_Aegis_Draw_1986_Aegis_Development_first_edition) |
| Later version, perhaps Draw Plus | not found | Numbers 81086 and 81186; which program wrote them was not confirmed | [TrID](https://mark0.net/soft-trid-e.html) |
| Aegis Draw 2000, 2.x | not found | Number 31091 | [TrID](https://mark0.net/soft-trid-e.html) |

## What opens it

| Program | What it does |
|---|---|
| Aegis Draw (closed, Amiga) | the original program |

No other reader was found, though the published layout is simple.

## Documentation

- [Inside Aegis Draw](https://archive.org/details/Inside_Aegis_Draw_1986_Aegis_Development_first_edition), 1986, Appendix C: the file format, element by element. The page scan and its text are on archive.org

## Samples

None recorded yet.

## Original software

- [Aegis Draw Plus 2.0](https://archive.org/details/Aegis_DRAW_Plus_v2.0_1985_Aegis) and [2.01](https://archive.org/details/Aegis_DRAW_Plus_v2.01_1985_Aegis) (Amiga, full program) at the Internet Archive, which gives the year 1985
- [Aegis Draw demo](https://m68k.aminet.net/gfx/misc/AegisDrawDemo.readme) on Aminet; saving is turned off

## Related formats

None recorded yet.

## Technical specification

From Appendix C of *Inside Aegis Draw*. The file is ASCII text made of whole numbers, decimal numbers and quoted strings, separated by spaces or line ends. Inside a string, a backslash means the next character is taken as it is.

A drawing holds: the number 32086, the origin (x, y), width and height, flags (0), a scale (units per inch on the plotter), a name, a list of part definitions, then a list of elements. Each list ends with −1.

Every element starts with its type, its size, a bounding box, colour, layer (0 to 249), pattern, line weight and flags (1 filled, 2 smoothed, 8 freehand). Then:

| Type | Element | Data |
|---|---|---|
| 1 | polygon | for each point, 1 and x, y; then 0 |
| 2 | circle | centre, radius |
| 3 | text | origin, character size, angle, string |
| 4 | dimension | two points, character size |
| 5 | part | name, position, scale, angle, flags |
| 6 | arc | centre, radius, start and end angle |

Angles are in radians, counter-clockwise from the right. A part file is 40186 followed by one part definition: a count, a name, a bounding box and a list of elements.

## Open questions and notes

- The numbers were read from a machine-read scan, so `32086` and `40186` should be checked against the page picture.
- The extension `.draw1` comes from an older list without a source, `.drawing` from TrID. Most of TrID's samples have none.

## Sources

- Date: <https://archive.org/details/Aegis_DRAW_Plus_v2.0_1985_Aegis>
- [Inside Aegis Draw, 1986](https://archive.org/details/Inside_Aegis_Draw_1986_Aegis_Development_first_edition), read through its text copy
- [Aminet: AegisDrawDemo](https://m68k.aminet.net/gfx/misc/AegisDrawDemo.readme)
- [TrID definitions](https://mark0.net/soft-trid-e.html): the `Aegis Draw` entries
- [Aegis Draw Plus 2.0](https://archive.org/details/Aegis_DRAW_Plus_v2.0_1985_Aegis)
- [Aegis Draw Plus 2.01](https://archive.org/details/Aegis_DRAW_Plus_v2.01_1985_Aegis)
