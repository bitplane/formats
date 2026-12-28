---
id: vernier-graphical-analysis
name: "Vernier Graphical Analysis and Logger Pro document"
also_known_as: ["Graphical Analysis 3 document", "Logger Pro data", "LabQuest results"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["ga3", "cmbl", "qmbl"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS"]
developers: ["Vernier"]
first_released: "<=2003"
date_basis: "sourced limit: the example file was saved by a program built in November 2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Vernier Graphical Analysis and Logger Pro document

Graphs, tables and measured data from Graphical Analysis 3 and Logger Pro, programs by Vernier for science lessons. The files are text with XML tags; one file holds the columns of numbers and the pages with the graphs that show them.

## How to recognise it

The file starts with the line `<Document>`, followed by lines like `<Version>3.2</Version>` and `<charset>windows-1252</charset>`. There is normally no XML declaration before it; files of the LabQuest handheld (`.qmbl`) do have one. A Logger Pro file can also be packed with gzip and then starts with `1F 8B`.

## Versions and variants

| Ending | Program |
|---|---|
| `.ga3` | Graphical Analysis 3 |
| `.cmbl` | Logger Pro 3; the same tags, with more of them for sensors and data collection |
| `.qmbl` | LabQuest |

## What opens it

| Program | What it does |
|---|---|
| [Logger Pro export script](https://github.com/farvanyoshi/battery-science-project/blob/d82f96057eee9ee06e9c08f76e3d82acd0c541a7/logger-pro/export/convert.py) | Python script that turns `.cmbl` files into tables and redraws the graphs as PNG, PDF and SVG. The tags that it needs for the columns and the curves also exist in the `.ga3` example |
| [OnlineLoggerPro](https://github.com/Mapioi/OnlineLoggerPro) | web page that shows the data of `.cmbl` and `.qmbl` files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description by the maker was found. The layout below was read from one [`.ga3` file](https://github.com/briancullinan2/lifes-works/blob/219049e27232d7a8328a578119ed475241bb08ad/College/Chemistry/CHM%20152L/Lab%20D%20Graph%20of%20Table%20D-1.ga3) and one [`.cmbl` file](https://github.com/Mapioi/OnlineLoggerPro/blob/38a752ddb0067c4db565c39f373196a14b57a023/example1.cmbl) and from two programs:

- [convert.py](https://github.com/farvanyoshi/battery-science-project/blob/d82f96057eee9ee06e9c08f76e3d82acd0c541a7/logger-pro/export/convert.py) and [render_graphs.py](https://github.com/farvanyoshi/battery-science-project/blob/d82f96057eee9ee06e9c08f76e3d82acd0c541a7/logger-pro/export/render_graphs.py)
- [App.js](https://github.com/Mapioi/OnlineLoggerPro/blob/38a752ddb0067c4db565c39f373196a14b57a023/src/App.js) of OnlineLoggerPro

## Samples

- [A chemistry graph](https://github.com/briancullinan2/lifes-works/blob/219049e27232d7a8328a578119ed475241bb08ad/College/Chemistry/CHM%20152L/Lab%20D%20Graph%20of%20Table%20D-1.ga3), `.ga3`, version 3.2
- [example1.cmbl](https://github.com/Mapioi/OnlineLoggerPro/blob/38a752ddb0067c4db565c39f373196a14b57a023/example1.cmbl), Logger Pro 3.14

## Original software

Graphical Analysis 3 and [Logger Pro 3](https://www.vernier.com/product/logger-pro-3/). Vernier stopped selling Logger Pro at the end of 2024.

## Related formats

None known.

## Technical specification

The text looks like XML, but it isn't always correct XML: a bare `&` can stand in a text, for example in the copyright line. A reader should repair this first. The character set is named in `<charset>`. All values are written between tags, never as attributes, and numbers in a list are separated by blanks.

## Objects

| Tag | Content |
|---|---|
| `Page` | one page, with a title, a colour and the objects on it |
| `PageGraphCartesian` | graph |
| `PageTable` | table that shows columns |
| `PageText` | text box |
| `PageHelperDataCurveFit`, `PageHelperDataIntegral` and others | boxes that belong to a graph and show a fitted curve, an area and so on |
| `DataSet` | group of columns |
| `DataColumn` | one column of numbers |
| `FunctionModel` | formula for a fitted curve, with its values |

Each object has a number in `<ID>`, and the others refer to it by that number. Objects on a page have `<Bounds>` with four numbers: left, top, right, bottom. Judging by the size of the page (10.6 by 6.8 for a screen of 1024 by 768), they are probably inches.

A colour is three hexadecimal numbers of 16 bits, red, green and blue: `0xcccc 0xcccc 0xffff`.

## Column

`DataObjectName` is the name, `ColumnUnits` the unit and `DataObjectColor` the colour. The numbers stand in `ColumnCells`, one on each line. A cell can also hold something that isn't a number. A column that is calculated from others may have a formula instead of cells (`CalcColumnSource2` in Logger Pro files).

## Graph

| Tag | Meaning |
|---|---|
| `GraphPlotTraceIDPairs` | the number of curves, then for each the number of the X column and of the Y column |
| `GraphPlotXMin`, `GraphPlotXMax`, `GraphPlotYMin`, `GraphPlotYMax` | range of the axes |
| `GraphConnectLines`, `GraphShowPoints`, `GraphBarGraph` | how the curve is drawn, 0 or 1 |
| `GraphTitle`, `GraphPlotXLabel`, `GraphPlotYLabel` | texts; if a label is empty, the name of the column is used |
| `LogXAxis`, `LogYAxis` | 1 for a logarithmic axis (Logger Pro) |

## Fitted curve

The helper box names the graph (`SubordinateToID`), the two columns, the range and the `FunctionModel`. There, `FunctionModelString` is the formula, such as `m*x+b`, and `FunctionCoefficientArray` holds the number of values and then the values.

## Open questions and notes

- The two programs were written for Logger Pro files. That they also work on a `.ga3` file was not tested.
- `.qmbl` rests on OnlineLoggerPro, which accepts it, and on TrID's signature.

## Sources

- [`.ga3` file](https://github.com/briancullinan2/lifes-works/blob/219049e27232d7a8328a578119ed475241bb08ad/College/Chemistry/CHM%20152L/Lab%20D%20Graph%20of%20Table%20D-1.ga3)
- [`.cmbl` file](https://github.com/Mapioi/OnlineLoggerPro/blob/38a752ddb0067c4db565c39f373196a14b57a023/example1.cmbl)
- [convert.py](https://github.com/farvanyoshi/battery-science-project/blob/d82f96057eee9ee06e9c08f76e3d82acd0c541a7/logger-pro/export/convert.py)
- [render_graphs.py](https://github.com/farvanyoshi/battery-science-project/blob/d82f96057eee9ee06e9c08f76e3d82acd0c541a7/logger-pro/export/render_graphs.py)
- [App.js](https://github.com/Mapioi/OnlineLoggerPro/blob/38a752ddb0067c4db565c39f373196a14b57a023/src/App.js)
