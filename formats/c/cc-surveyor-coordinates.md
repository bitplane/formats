---
id: cc-surveyor-coordinates
name: "CC-SURVeyor coordinates"
also_known_as: ["CIVILcomp COGO", "CC-COGO"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["ccc", "ccx", "lay", "net", "set", "tic"]
mime_types: []
platforms: ["DOS"]
developers: ["CIVILcomp"]
first_released: "<=1989"
date_basis: "sourced limit: a magazine lists version 1.008W"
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

# CC-SURVeyor coordinates

Survey data and plans from CC-SURVeyor, a DOS program for land surveyors and road design. The file is a list of numbered points on the ground. Lines and curves only name the points they go through.

## How to recognise it

Text. Files of version 4 begin with the line `4,0,0`, and then have lines with a number and two coordinates. The files of one plan have the same name and different extensions.

## Versions and variants

Only version 4 was seen. The manual doesn't describe others. Lists of the PC-SIG disks name 1.008W (1989) and 2.5.

## What opens it

CC-SURVeyor. No open reader was found. The program can also write DXF.

## Documentation

- `CC-COGO.TXT`, chapter 6, and `CC-PLOT.TXT`, in the archives below, describe all of the files

## Samples

- One plan in two states: `cad063.zip` of [CAD Tools](https://discmaster.textfiles.com/browse/6432/) and disk 926 of the [PC-SIG Library, ninth edition](https://discmaster.textfiles.com/browse/10621/), both on DiscMaster

## Original software

- CC-SURVeyor 4, shareware version, in the same archives. It allows 99 points in a file, the full version 4000

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md), which the program writes

## Technical specification

From the manual, and checked with both samples and with 18 surveys that were made in the program for this page, with known contents. For those the program's own DXF files and plots were compared too: all 223 points, 64 lines and 25 curves agree, apart from a point on a layer that was switched off and a curve of exactly 180 degrees that the program itself draws in two ways (see below for both).

Coordinates are **north first and then east**, except in `.tic` files. Bearings are only typed and printed, and no file holds one.

### Points and lines, `.ccc`

| Part | Lines |
|---|---|
| Start | `4,0,0` |
| Points | number, north, east |
| | `0 0 0` |
| Heights and descriptions | number, height, description of up to 12 characters without spaces. A 0 stands for no height or no description. Only points that have at least one of them are listed |
| | `0 -1 0` |
| Lines | one point number on each line. `-1` ends a line and `-999` ends the part. All lines seen have two points, also when several were drawn in one go |
| Curves | three point numbers: start, centre, end |

**A height of 0 can't be told from no height.** The program writes `0.000` for both, and takes both as no height: its DXF has no height text for such a point. A reader should do the same.

**A curve doesn't say which way it goes round.** The program and its manual take the short way, and a reader should too. That is right for curves below 180 degrees, and the program's own command for a turning circle makes two curves of what would be more. But a longer curve can be typed, and then the points are right and the curve is on the wrong side: one of 200 degrees comes back as 160 on the other side, on the screen, in the plot and in the DXF. At exactly 180 degrees both sides are equally long. There the DXF had the side that was typed, and the screen and the plot had the other.

So a reader should give a warning for a curve of 180 degrees, within a small tolerance. A longer one can't be recognised from the curve alone. A hint is a line that touches the curve at its end: if the curve turns sharply back there, the long way was probably meant. In all the files seen, 22 curves have such a line, and none turns back.

A byte 1A can stand at the end. Of the files seen, only the sample in the newer archive has it.

Descriptions are short codes that say what the point is, such as `PC` and `EC` for the ends of a curve and `RP` for its centre.

### Layers, `.lay`

| Lines | Contents |
|---|---|
| 1, 2 | `NET` and `CONTOUR`, each with a line type number |
| 3 to 9 | seven named layers, each with a line type number. They count from 1 |
| the rest | first point, last point, layer. Gaps in the numbers begin a new range |

Line types are 1 continuous, 2 dashed, 3 hidden, 4 center, 5 phantom and 6 dot.

Layers belong to points. A line or curve is on the layer of its first point, and moves with it.

### Net and contours, `.net` and `.tic`

A `.net` file has two point numbers on each line, for the net between which heights are worked out.

A `.tic` file starts with points on the contours: **east, north**, height. In the samples all 45 lie on a line of the net, at the height that belongs there. Read the other way round, none do.

After `-1,-1,-1` come the contour lines, as pairs of these points. The manual says that they count from 1, but **they count from 0**: that way all 38 pairs in the samples join two points of the same height, and the other way only 10. The program reads them so too. It was given a small file written by hand with pairs from 0, and its DXF joins the right points. The part of the program that writes these files isn't in the shareware version.

### Plot settings, `.set`

Written when a plan is plotted. One setting on each line, with commas:

| Lines | Contents |
|---|---|
| `CROSS`, `PTNO`, `ELEV`, `DESC`, `LINE` | what is plotted: marks, numbers, heights, descriptions, lines. Then `-1` for on, and 0 |
| the seven layers by name, then `NET`, `CONTIC`, `CONTOUR` | `-1` for on or `0` for off, and the number of the pen |
| `PenOption` | 2 in all files, for a plotter with several pens |
| `Scale` | feet on the ground for an inch on paper |
| `PenTextHt` | height of the text, in inches |
| `PlotSize` | 1 for an A sheet |
| `PrTextHt` | height of the text on a printer, `-1` in all files |

**What is on a layer that is off is missing from the plots and from the DXF**, so a DXF can have less in it than the survey. The switches belong to CC-PLOT, the plotting half of the program. CC-COGO, the half for calculating and drawing, has its own, still shows such a layer, and exports its points to `.ccx`. The `.lay` file has no mark for either. In a survey where only the centre of a curve was on a layer that was off, the curve was still drawn, since it goes by the layer of its first point.

### Points for exchange, `.ccx`

One point on each line: number, north, east, height, description, with commas. -999999 stands for no height. Lines and curves aren't in it.

## Open questions and notes

- Whether the parts of a plot, such as `CROSS`, are marked with `0` too when they are off. It was seen for a layer only
- Other values of `PenOption`, `PlotSize` and `PrTextHt`
- Files with more than 99 points weren't seen

## Sources

- `CC-COGO.TXT` and `CC-PLOT.TXT` of CC-SURVeyor 4, January 1991
- Surveys made in the shareware version for this page, December 2026
- Date, as a limit: [PC News, no. 16](https://archive.org/details/pcnews-16), of 1989, lists version 1.008W on PC-SIG disk 926
- [MUG Copenhagen, 1991, no. 4](https://archive.org/details/mug-copenhagen-1991-4), which lists version 2.5
