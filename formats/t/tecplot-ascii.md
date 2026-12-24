---
id: tecplot-ascii
name: "Tecplot text file"
also_known_as: ["Tecplot ASCII data", "TP file"]
kinds: ["scientific or geospatial", "vector"]
extensions: ["dat", "tec", "tp", "plt"]
mime_types: []
platforms: []
developers: ["Tecplot"]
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
needs: ["date", "platform", "official document"]
---

# Tecplot text file

Values at points, for curves, surfaces and 3D bodies, written as text for the plotting program Tecplot. Labels and simple shapes can stand in the same file.

## How to recognise it

No signature. The first lines mostly start with `TITLE` or `VARIABLES`, and a line with `ZONE` follows.

## Versions and variants

- Points in order (a line, a grid or a block)
- Finite elements: points and a list that joins them
- Tecplot also has two binary forms, PLT and SZPLT, which this page doesn't cover

## What opens it

| Program | What it does |
|---|---|
| [meshio](https://github.com/nschloe/meshio) | library and converter (Python), reads and writes the first zone, finite elements only |
| [pyTecIO](https://github.com/awaldm/pyTecIO) | reads it (Python) |
| [tecplotlib](https://github.com/detorto/tecplotlib) | library (C++), reads files with one point in a line, also packed with gzip |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Paul Bourke, [TP - TecPlot ascii format](https://paulbourke.net/dataformats/tp/), a summary of the user manual
- Tecplot, [Tecplot data file types](https://tecplot.com/2016/09/16/tecplot-data-file-types-dat-plt-szplt/): what the three forms are for
- meshio, [`_tecplot.py`](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/tecplot/_tecplot.py): reader and writer
- tecplotlib, [`TecplotParser.cpp`](https://github.com/detorto/tecplotlib/blob/9635bacc495c1971d7ab003688eb60e835dd89c3/src/TecplotParser.cpp): reader

## Samples

- An example on the page by Paul Bourke
- John Burkardt, [TEC Files](https://people.math.sc.edu/Burkardt/data/tec/tec.html)

## Original software

- Tecplot

## Related formats

None recorded yet.

## Technical specification

A line that starts with `#` is a remark. A `\` in front of a quotation mark keeps it as part of a text.

**Head:** `TITLE="…"` and `VARIABLES="X" "Y" "Z" "Density"`, the names of the values. The first ones are usually the coordinates.

**Zones.** Each block of data begins with `ZONE` and these settings:

| Setting | Meaning |
| --- | --- |
| `T="…"` | title |
| `I=`, `J=`, `K=` | number of points in each direction, for points in order |
| `F=` | `POINT` or `BLOCK` for points in order, `FEPOINT` or `FEBLOCK` for finite elements |
| `N=`, `E=` | number of points and of elements |
| `ET=` | `TRIANGLE`, `QUADRILATERAL`, `TETRAHEDRON` or `BRICK` |
| `C=` | colour: `WHITE`, `BLACK`, `RED`, `GREEN`, `BLUE`, `CYAN`, `YELLOW`, `PURPLE`, `CUST1` to `CUST8` |
| `D=(…)` | values that are taken over from the zone before |
| `DT=(…)` | type of each value: `SINGLE`, `DOUBLE`, `LONGINT`, `SHORTINT`, `BYTE`, `BIT` |
| `NV=` | “variable for node value” in Bourke's list. meshio takes it as a count: so many values belong to the points, those after them to the elements |

Newer files write some of these in another way:

| Setting | Meaning |
| --- | --- |
| `NODES=`, `ELEMENTS=` | the same as `N=` and `E=` |
| `DATAPACKING=` | `POINT` or `BLOCK` |
| `ZONETYPE=` | `ORDERED`, or `FELINESEG`, `FETRIANGLE`, `FEQUADRILATERAL`, `FETETRAHEDRON`, `FEBRICK` |
| `VARLOCATION=([4,5]=CELLCENTERED)` | these values belong to the elements, not to the points |

**Data of a zone.** With `POINT` all values of the first point come first, then those of the second. With `BLOCK` all points for the first value come first, then all for the second. A value that belongs to the elements has one number for each element. For finite elements a list follows with the numbers of the corners of each element. The points count from 1. Bodies with fewer corners are written as `BRICK` with corners named twice.

**Labels and shapes:**

- `TEXT X=100, Y=20, C=RED, T="…"` writes a text.
- `GEOMETRY T=SQUARE, X=…, Y=…` is followed by the length of a side, `T=RECTANGLE` by width and height, `T=CIRCLE` by the radius. There are also lines and other shapes.
- `CUSTOMLABEL` sets words for the marks on an axis.

## Open questions and notes

- The part on the data of a zone comes from meshio, not from the maker's manual, which wasn't opened for this page.

## Sources

- Date: no source
- [TP - TecPlot ascii format](https://paulbourke.net/dataformats/tp/)
- [Tecplot data file types](https://tecplot.com/2016/09/16/tecplot-data-file-types-dat-plt-szplt/)
- [TEC Files](https://people.math.sc.edu/Burkardt/data/tec/tec.html)
- [`_tecplot.py`](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/tecplot/_tecplot.py)
- [`read_tecplot.py`](https://github.com/awaldm/pyTecIO/blob/9c6a3040bc6662d5d08a3d59e79ec4a44df46807/src/pytecio/read_tecplot.py)
- [`TecplotParser.cpp`](https://github.com/detorto/tecplotlib/blob/9635bacc495c1971d7ab003688eb60e835dd89c3/src/TecplotParser.cpp)
