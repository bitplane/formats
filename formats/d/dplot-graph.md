---
id: dplot-graph
name: "DPlot graph (GRF, GRFZ)"
also_known_as: ["DPlot file"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["grf", "grfz"]
mime_types: []
platforms: ["Windows"]
developers: ["HydeSoft Computing"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "second reader"]
---

# DPlot graph (GRF, GRFZ)

A graph from DPlot, a Windows program for plotting measured data. It holds the numbers together with titles, line styles and scales.

## How to recognise it

`.grf` is text. The first line is `DPlot v1.6` or another version. Older files do not have this line.

## Versions and variants

- `.grf`: plain text.
- `.grfz`: the same content, compressed with zlib.

## What opens it

| Program | What it does |
|---|---|
| DPlot (closed) | the original program |

## Documentation

- [DPlot file](https://www.dplot.com/help/dplotfile.htm): the makers describe the layout
- [FileSaveAs command](https://dplot.com/help/filesaveascommand.htm): list of the endings

## Samples

None recorded yet.

## Original software

- [DPlot](https://archive.org/details/tucows_300182_DPlot), January 2004, for Windows

It was not opened for this page.

## Related formats

- [Stanford Graphics](../s/stanford-graphics.md): shares the ending `.grf`

## Technical specification

| Second line | Data that follows |
|---|---|
| a number | that many curves, each with points, line style, legend and label |
| `1D` | groups of single values |
| `3D` | limits and size of a grid, then its heights |
| `3DR` | number of points, then x, y and z of each |

Then come two titles, the labels of the axes, a code for the scale and the place of the legend.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [DPlot file](https://www.dplot.com/help/dplotfile.htm)
- [FileSaveAs command](https://dplot.com/help/filesaveascommand.htm)
