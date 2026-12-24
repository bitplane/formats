---
id: vectorworks-and-minicad-drawing
name: "Vectorworks and MiniCAD drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["vwx", "mcd", "sta"]
mime_types: []
platforms: ["Mac and Windows"]
developers: ["Graphsoft", "Vectorworks"]
first_released: "~1985"
date_basis: "estimate, with a sourced limit of >=1985"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["vectorWorksDrawing"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# Vectorworks and MiniCAD drawing

Drawings from Vectorworks, a CAD program for architects and designers, and from MiniCAD, its older name. MiniCAD was made for the Macintosh by Graphsoft, a company that Richard Diehl founded in 1985.

## How to recognise it

TrID looks for the text `VectorWorks` at byte 57 in Vectorworks files, and for `20 00 00 00 00 41` at byte 12 in MiniCAD files.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| MiniCAD | after 1985 | The first program, for the Macintosh | [Wikipedia: Vectorworks](https://en.wikipedia.org/wiki/Vectorworks) |
| MiniCAD Plus 2.0 | 1989 | Next large version | as above |
| Vectorworks | late 1990s | New name; also for Windows | as above |

## What opens it

| Program | What it does |
|---|---|
| Vectorworks | the original program |
| Vectorworks Viewer (Windows, macOS; free, closed) | the maker's own viewer; shows and prints |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MiniPascal manual](https://archive.org/details/mini-pascal-language-manual), archive.org: the program's own language, which is also its text format
- [Leaflet for MiniCad+ 3.0](https://archive.org/details/TNM_MiniCad_30_software_1990_20170827_0348) (1990), archive.org

## Samples

- At least 200 files on [DiscMaster](https://discmaster.textfiles.com/search?format=miniCAD), dated 1996 to 1999; its search stops at 200

## Original software

- Vectorworks Viewer; Windows, macOS; viewer, free; the format owner's own

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md), [PICT](../p/pict.md): MiniCad+ 3.0 imports and exports both

## Technical specification

The layout of the drawing files is not known. MiniCAD can also save a whole drawing as text, in its **Text Format**. That is a program in MiniPascal which draws everything again when it is run, and its commands are in the [manual](https://archive.org/details/mini-pascal-language-manual).

From that manual and the program's guide, a drawing can hold:

- 2D: line, rectangle, rounded rectangle, oval, polygon, arc, quarter arc, freehand line, text, point. Polygons can be smoothed as Bézier or cubic curves
- 3D: extruded and swept shapes, 3D polygon, mesh
- symbols, with their definitions in the file; groups; worksheets
- layers, with names up to 20 characters. Each layer has its own scale
- classes, which are a second way to sort objects. Dimensions go into a class of their own
- for each object, a pen and a fill with a pattern and colours, or a line style

## Open questions and notes

- The date is a limit, the year the company was founded.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (VectorWorks Drawing (generic))
- <https://app-help.vectorworks.net/2022/eng/VW2022_Guide/UsingHelp/Vectorworks_Viewer.htm>
- [Wikipedia: Vectorworks](https://en.wikipedia.org/wiki/Vectorworks)
- [MiniPascal manual](https://archive.org/details/mini-pascal-language-manual)
- Samples on [DiscMaster](https://discmaster.textfiles.com/search?format=miniCAD)
