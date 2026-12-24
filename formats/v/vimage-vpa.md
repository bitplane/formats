---
id: vimage-vpa
name: "Vimage Vector Plot Assembler (VPA)"
also_known_as: ["VPA", "Vector Plot Assembler"]
kinds: ["vector"]
extensions: ["vpa"]
mime_types: []
platforms: ["Windows"]
developers: ["Rolf Böhm"]
first_released: "<=2013"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples"]
---

# Vimage Vector Plot Assembler (VPA)

A text file with drawing commands for Vimage, a program by the map maker Rolf Böhm for shaded relief and other pictures for maps. Vimage carries out the commands on an open image. They draw lines, areas and signs, and also paint with brushes.

## How to recognise it

Plain text with one command per line, such as `LINE` or `POLYLINE`, followed by its values. There is no signature.

## Versions and variants

The handbook describes one version.

## What opens it

| Program | What it does |
|---|---|
| Vimage | the program itself, for Windows |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Vimage handbook, 5th edition](https://www.boehmwanderkarten.de/vimage/vimage_buch_aufl_5.pdf): all commands with their values, in appendix C. In German.

## Samples

None recorded yet.

## Original software

- Vimage, by [Böhm Wanderkarten](https://www.boehmwanderkarten.de/).

## Related formats

- [Vimage image (FIX)](../v/vimage-fix.md), the image format of the same program.
- [SVG](../s/scalable-vector-graphics.md): the command `PATH` takes the path text of SVG.

## Technical specification

Each line holds one command: its name, then the values, parted by blanks. Numbers have a decimal point. A point or a list of numbers is written with commas and without blanks. Text stands in double quotes; `<n>` in it stands for the character with the number n. A single point as a value means "empty" and is the same as −9999.

| Group | Commands |
| --- | --- |
| Points and lines | `PIXEL`, `FATPIXEL`, `POINT`, `LINE`, `BEZIER`, `QBEZIER`, `ARC`, `POLYLINE` |
| Shapes | `CIRCLE`, `ELLIPSE`, `RECT`, `POLYGON` (never filled), `PATH` |
| Filling | `FILL` |
| Signs and text | `PIXELSIGN`, `PIXELTEXT`, `POINTSIGN` |
| Brushes | `BRUSH`, `COPYBRUSH`, `FILTERBRUSH` |
| Crossings of roads | `CROSSOPEN`, `CROSSSET`, `CROSSCLEAR`, `CROSSCLOSE`, `CROSSABORT` |
| Images | `IMAGENEW`, `IMAGESET` |
| Control | `INIT`, `SET`, `SHOW`, `STOP`, `REM` (comment) |

`SET` changes one of the settings that hold for all later commands:

| Setting | Meaning |
| --- | --- |
| `BRUSHMODE`, `BRUSHOPACITY`, `BRUSHSIZE`, `BRUSHSTRENGTH` | The brush |
| `COORDMODE` | Coordinates: 0 in pixels, 1 on the ground, 2 on the map |
| `PENSIZE` | Width of lines |
| `STRAIN` | Tension of curves |
| `TEXTMODE`, `TEXTSHIFT`, `TEXTSIZE`, `TEXTVALUE` | Text |

## Open questions and notes

- The handbook seems to have exchanged the descriptions of `TEXTSHIFT` and `TEXTSIZE`.

## Sources

- [Vimage handbook, 5th edition](https://www.boehmwanderkarten.de/vimage/vimage_buch_aufl_5.pdf)
