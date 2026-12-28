---
id: avs-ucd
name: "AVS UCD (unstructured cell data)"
also_known_as: ["Unstructured Cell Data", "AVS UCD mesh"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["inp", "ucd", "avs"]
mime_types: []
platforms: ["Windows"]
developers: ["Advanced Visual Systems"]
first_released: ""
date_basis: ""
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

# AVS UCD (unstructured cell data)

A mesh file of the visualisation program AVS. It holds points in space, the cells between them (lines, triangles, tetrahedra, boxes and so on) and measured or calculated values for points and cells. There is a text form and a binary form.

## How to recognise it

- Text form: after optional comment lines with `#`, a line with five whole numbers, then a line for each point with its number and x, y, z. There is no signature.
- Binary form: the first byte is 7. The length of the file must also fit the counts in the header (see below).

## Versions and variants

Text and binary. The ending `.inp` is also used by many other programs for input files that have nothing to do with AVS.

## What opens it

| Program | What it does |
|---|---|
| meshio | reads and writes the text form |
| LaGriT | reads and writes the text form |
| VTK | reads both forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Los Alamos National Laboratory: [the text form, in the manual of LaGriT](https://lanl.github.io/LaGriT/pages/docs/read_avs.html)
- John Burkardt: [the text form with examples](http://web.archive.org/web/2019id_/https://people.sc.fsu.edu/~jburkardt/data/ucd/ucd.html) (archive copy)
- VTK: [reader for both forms](https://github.com/Kitware/VTK/blob/4008e8f6c3d9257c953479ec0c75bf230eeb8750/IO/Geometry/vtkAVSucdReader.cxx) (free, open source)
- meshio: [reader and writer for the text form](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/avsucd/_avsucd.py) (free, open source)

## Samples

None recorded yet.

## Original software

- [AVS/Express 7.1.1, demo](https://web.archive.org/web/20111130035940/http://download.avs.com/AVSExpress/xprsdemo/xp711_pc.exe), for Windows, 98 MB, saved in 2011
- [AVS/Express 7.1.1, 64-bit](https://web.archive.org/web/20070802043619/http://download.avs.com/AVSExpress/xp711_download/xp711_pc_64.exe), for Windows, 74 MB, saved in 2007

None of them was opened for this page.

## Related formats

- [AVS X image](../a/avs-x-image.md): the pictures of the same program

## Technical specification

**Text form**

1. Comment lines that start with `#`, only at the top.
2. A line with the number of points, of cells, of values per point, of values per cell, and of values for the whole model. The last is 0 in the descriptions used here.
3. For each point: its number, x, y, z.
4. For each cell: its number, a material number, its kind, and the numbers of its points.
5. If there are values for points: a line with the number of components and the size of each; a line `label, unit` for each component; then for each point its number and its values.
6. The same for the cells.

| Word | Number in the binary form | Kind of cell |
|---|---|---|
| `pt` | 0 | point |
| `line` | 1 | line |
| `tri` | 2 | triangle |
| `quad` | 3 | four corners, flat |
| `tet` | 4 | tetrahedron |
| `pyr` | 5 | pyramid |
| `prism` | 6 | wedge |
| `hex` | 7 | box with eight corners |

The order of the points in a cell isn't the usual one everywhere. In a pyramid the tip comes first, and in a wedge or box the top face comes before the bottom face. meshio and LaGriT also exchange points of a tetrahedron, because their own order differs.

**Binary form**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 7 |
| 1 | 4 | number of points |
| 5 | 4 | number of cells |
| 9 | 4 | number of values per point |
| 13 | 4 | number of values per cell |
| 17 | 4 | number of values for the model |
| 21 | 4 | number of point references of all cells together |
| 25 | 16 for each cell | number, material, count of points, kind; four 32-bit whole numbers |
|  | 4 for each reference | the point numbers of all cells, one cell after another, from 1 |
|  | 4 for each point | all x as 32-bit floats |
|  | 4 for each point | all y |
|  | 4 for each point | all z |

If there are values for points, a block follows: 1024 bytes of labels with a full stop between them, 1024 bytes of units, the number of components, the size of each component (4 bytes per value, unused ones filled up), the smallest and the largest value of each, all values as 32-bit floats, one component after another, and 4 more bytes per value. A block of the same kind follows for the cells. If there are values for the whole model, VTK expects one more block of 2052 bytes and 20 bytes per value.

Both byte orders occur. VTK works out the length of the file from the counts in either order, and takes the order that gives the real length.

## Open questions and notes

- LaGriT also reads the word `pri` for a wedge, because some other programs write it.
- VTK's comments don't name the use of the last 4 bytes per value.
- The year of the first AVS release with this format wasn't looked up in an opened source.

## Sources

- [the text form, in the manual of LaGriT](https://lanl.github.io/LaGriT/pages/docs/read_avs.html)
- [the text form with examples](http://web.archive.org/web/2019id_/https://people.sc.fsu.edu/~jburkardt/data/ucd/ucd.html)
- [reader for both forms](https://github.com/Kitware/VTK/blob/4008e8f6c3d9257c953479ec0c75bf230eeb8750/IO/Geometry/vtkAVSucdReader.cxx)
- [reader and writer for the text form](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/avsucd/_avsucd.py)
