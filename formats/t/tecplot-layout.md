---
id: tecplot-layout
name: "Tecplot layout"
also_known_as: []
kinds: ["scientific or geospatial", "vector"]
extensions: ["lay", "lpk"]
mime_types: []
platforms: []
developers: ["Tecplot (first Amtec Engineering)"]
first_released: "<=2003"
date_basis: "sourced limit: reference manual of version 10. The manual gives 1988 as the first year of its copyright"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# Tecplot layout

Holds the look of a page of scientific plots made with Tecplot: which data to load, where the frames stand, and how axes, contours and colours look. It is written in the macro language of the program.

## How to recognise it

- **LAY:** text whose first line is `#!MC` with a number, such as `#!MC 1120`. An old file has `#!MC` alone. Macros of Tecplot (`.mcr`) begin in the same way
- Commands begin with `$!`, for example `$!FRAMELAYOUT`
- **LPK:** TrID gives `#!PK8000`, CR, LF, 1A hex as the start

## Versions and variants

- **LAY**, a linked layout, has the names of the data files
- An old layout of `#!MC` without a number is a short list of commands. It names a color map (`.map`), two style sheets (`.s01`, `.s02`) and the data, each in a file of its own
- **LPK**, a packaged layout, holds the layout commands and after them copies of the data as binary data
- **STY**, a style sheet, holds the look of a single frame

## What opens it

| Program | What it does |
|---|---|
| Tecplot 360 | the original program, for sale |
| [CAPE](https://nasa.github.io/cape-doc/2.0/api/cape/filecntl/tecfile.html) | Python library of NASA; changes layout files, but leaves the drawing to Tecplot. The repository has files for AI tools (`AGENTS.md`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [File types and an example macro](https://tecplot.com/2013/09/24/tecplot-tip-file-types-and-an-example-macro/), by Tecplot
- [STY, LAY, LPK: differences and uses](https://tecplot.com/2016/06/28/saving-your-plot-stylesheets-and-layouts/), by Tecplot
- [Tecplot Reference Manual, version 10](https://archive.org/details/manualzilla-id-5674962) (2003): the commands of the macro language, which the layout files use too
- [Tecplot 360 User's Manual, 2009](https://archive.org/details/manualzilla-id-5673186)

## Samples

- NASA, CFL3D: [cp_vs_x.lay](https://github.com/nasa/CFL3D/blob/776d5169f34d26ae65701c87038e63b125b7d86a/docs/Cfl3dv6/2DTestcases/RAE_Sensitivity/cp_vs_x.lay) (426 bytes, the old kind) and [cf.lay](https://github.com/nasa/CFL3D/blob/776d5169f34d26ae65701c87038e63b125b7d86a/docs/Cfl3dv6/2DTestcases/Backstep/cf.lay) (2,967 bytes, `#!MC 900`), with more in the folders of the other test cases
- [cylinder.lay](https://github.com/cwrowley/ibpm/blob/0af66f4195e4de80e1b9d0c33d9a242937a76616/doc/examples/cylinder.lay) (`#!MC 1120`)
- [corner.lay](https://github.com/nasa/refine/blob/1563f71f224d59c8712e2181369ff93440957b0f/acceptance/2d/crh/corner.lay) (`#!MC 1410`)

## Original software

- Tecplot 360

## Related formats

- [Tecplot text file](../t/tecplot-ascii.md) is the format of the data

## Technical specification

The layout was read from two files of the versions 1120 and 1410, not from a description.

**LAY** is text, one command per `$!` line:

```
#!MC 1120
# Created by Tecplot 360 build 11.2-0-563
$!VarSet |LFDSFN1| = '"cyl010.plt"'
$!VarSet |LFDSVL1| = '"x" "y" "u" "v" "Vorticity"'
$!READDATASET  '|LFDSFN1|'
  INITIALPLOTTYPE = CARTESIAN2D
$!FRAMELAYOUT
  XYPOS
    {
    X = 1.0455
    Y = 3.1591
    }
  WIDTH = 7.5322
  HEIGHT = 3.8977
```

- `#` begins a comment. `|name|` stands for the value of a variable
- Under a command there are lines `NAME = value`. A group of values stands between `{` and `}` on lines of their own
- The variables at the start hold the names of the data files and of the values wanted from them

| Command | Meaning |
|---|---|
| `$!GLOBALCOLORMAP` | the colour tables: control points with a fraction from 0 to 1 and the colours before and after it as `R`, `G`, `B` from 0 to 255 |
| `$!PAGE`, `$!GLOBALPAPER` | the sheet |
| `$!FRAMELAYOUT` | place and size of a frame |
| `$!READDATASET` | loads the data into the frame |
| `$!PLOTTYPE`, `$!TWODAXIS`, `$!THREEDAXIS`, `$!VIEW` | kind of plot, axes and view |
| `$!FIELDMAP` | how a zone of the data is drawn: mesh, contour, vector, scatter, shade, edge |
| `$!GLOBALCONTOUR`, `$!CONTOURLEVELS` | which value is shown as colour, and its steps |
| `$!FRAMECONTROL` | which frame is active |

## Open questions and notes

- The unit of `XYPOS`, `WIDTH` and `HEIGHT` isn't named in the files
- For LPK only the start and the order "commands, then data" are known. How the data is packed was not found

## Sources

- Date: no source
- Old layout read: [cp_vs_x.lay](https://github.com/nasa/CFL3D/blob/776d5169f34d26ae65701c87038e63b125b7d86a/docs/Cfl3dv6/2DTestcases/RAE_Sensitivity/cp_vs_x.lay)
- Files read: [cylinder.lay](https://github.com/cwrowley/ibpm/blob/0af66f4195e4de80e1b9d0c33d9a242937a76616/doc/examples/cylinder.lay), [corner.lay](https://github.com/nasa/refine/blob/1563f71f224d59c8712e2181369ff93440957b0f/acceptance/2d/crh/corner.lay)
- The start of LPK files: [TrID](https://mark0.net/soft-trid-deflist-l.html)
- Developer: [Wikipedia](https://en.wikipedia.org/wiki/Tecplot)
- [File types and an example macro](https://tecplot.com/2013/09/24/tecplot-tip-file-types-and-an-example-macro/)
- [STY, LAY, LPK: differences and uses](https://tecplot.com/2016/06/28/saving-your-plot-stylesheets-and-layouts/)
- [Tecplot Reference Manual, version 10](https://archive.org/details/manualzilla-id-5674962)
- [Tecplot 360 User's Manual, 2009](https://archive.org/details/manualzilla-id-5673186)
