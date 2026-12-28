---
id: arc-info-generate
name: "Arc/Info generate file"
also_known_as: ["Esri ArcInfo Generate", "ungenerate file", "GEN"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["gen"]
mime_types: []
platforms: ["Unix", "Windows"]
developers: ["Esri"]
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
needs: ["date", "samples"]
---

# Arc/Info generate file

A plain text list of coordinates. Arc/Info's command GENERATE turned it into points, lines or areas of a [coverage](../a/arc-info-coverage.md), and UNGENERATE wrote one. The file doesn't say what kind of objects it holds: the user had to know.

## How to recognise it

There is no signature. A file of lines or areas has a line with a number, then lines with two or three coordinates, then a line `END`. A second `END` closes the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| QuickPlot (Delft3D) | reads lines, areas, points, circles and boxes; writes lines |
| FME | commercial converter; points, lines and text, also with heights |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Esri help: Generate](https://desktop.arcgis.com/en/arcmap/10.7/tools/coverage-toolbox/generate.htm): the kinds of objects and how the file is read
- [Esri help: Ungenerate](https://desktop.arcgis.com/en/arcmap/10.7/tools/coverage-toolbox/ungenerate.htm): what is written, islands, lettering
- [QuickPlot ai_ungen.m](https://github.com/Deltares/QUICKPLOT/blob/e811a16a5557d16b233e7c840d39832db7fd0268/src/delft3d_matlab/private/ai_ungen.m): a reader that works out the kind from the first two lines
- [FME page on generate files](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/arcgen/arcgen.htm): kinds it handles

## Samples

None recorded yet.

## Original software

- [ARC/INFO 7.0.2](https://archive.org/details/esri-arcinfo-702-for-the-decstation), Esri, for the DECstation
- [ArcInfo Workstation 8.1 and 9.1](https://archive.org/details/arcinfo-workstation-81-91), Esri, for Windows and Unix
- [ArcInfo Workstation 10.0](https://archive.org/details/arcinfo-workstation-10-0), Esri, 2010, called the last version

None of them was opened for this page.

## Related formats

- [Arc/Info export file (E00)](../a/arc-info-export-e00.md): the full exchange format of the same program
- [Arc/Info ASCII Grid](../a/arc-info-ascii-grid.md): the plain text form for grids

## Technical specification

Text lines. The numbers on a line are separated by commas or spaces and may be written with an exponent.

| Kind | Lines |
|---|---|
| points | number, X, Y; one line for each |
| lines | the number alone; then X, Y (or X, Y, Z) for each point; then `END` |
| areas with a label point | number, X, Y of the label; then X, Y for each corner; then `END` |
| areas without one | number, `AUTO`; then the corners; then `END` |
| circles | number, centre X, centre Y, radius |
| boxes | number, X and Y of the lower left corner, X and Y of the upper right corner |

A last `END` closes the file. An area that isn't closed is closed from the last point to the first.

UNGENERATE marks a hole in an area with the number −99999. Lettering is written as a line with number, level, symbol and height, then a line with the text, the points and `END`. Esri says that GENERATE can't read that form back.

QuickPlot also knows files whose first line is a word: `CLOSE`, `BOX` or `DONUT`. With `CLOSE`, every line is closed to an area.

## Open questions and notes

- GENERATE could also make curves, links and a regular net of cells. Their lines are not described in the sources read.
- Esri's help and QuickPlot differ on the mark for a hole: −99999 in the help, −999999 in a comment of the code.
- Some commits in QuickPlot's repository are marked as written with the help of GitHub Copilot.

## Sources

- Date: no source
- [Esri help: Generate](https://desktop.arcgis.com/en/arcmap/10.7/tools/coverage-toolbox/generate.htm)
- [Esri help: Ungenerate](https://desktop.arcgis.com/en/arcmap/10.7/tools/coverage-toolbox/ungenerate.htm)
- [QuickPlot ai_ungen.m](https://github.com/Deltares/QUICKPLOT/blob/e811a16a5557d16b233e7c840d39832db7fd0268/src/delft3d_matlab/private/ai_ungen.m)
- [FME page on generate files](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/arcgen/arcgen.htm)
