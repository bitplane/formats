---
id: cc-surveyor-coordinates
name: "CC-SURVeyor coordinates"
also_known_as: ["CIVILcomp COGO", "CC-COGO"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["ccc", "lay", "net", "tic"]
mime_types: []
platforms: ["DOS"]
developers: ["CIVILcomp"]
first_released: ""
date_basis: "no source; the shareware copy of version 4 is dated January 1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# CC-SURVeyor coordinates

Survey data and plans from CC-SURVeyor, a DOS program for land surveyors and road design. The file is a list of numbered points on the ground. Lines and curves only name the points they go through.

## How to recognise it

Text. Files of version 4 begin with the line `4,0,0`, and then have lines with a number and two coordinates. The files of one plan have the same name and different extensions.

## Versions and variants

Only version 4 was seen. The manual doesn't describe others.

## What opens it

CC-SURVeyor. No open reader was found. The program can also write DXF.

## Documentation

- `CC-COGO.TXT`, chapter 6, and `CC-PLOT.TXT`, in the archives below, describe all of the files

## Samples

- One plan in two states: `cad063.zip` of [CAD Tools](https://discmaster.textfiles.com/browse/6432/) and disk 926 of the [PC-SIG Library, ninth edition](https://discmaster.textfiles.com/browse/10621/), both on DiscMaster

## Original software

- CC-SURVeyor 4, shareware version, in the same archives. It allows 99 points in a file

## Related formats

- The program's `.ccx` files are lists of points for exchange with other survey programs

## Technical specification

From the manual, and checked with both samples: every point that is named exists, the two ends of all nine curves are equally far from their centre, and the plan was drawn and looks right.

Coordinates are north first and then east.

### Points and lines, `.ccc`

| Part | Lines |
|---|---|
| Start | `4,0,0` |
| Points | number, north, east |
| | `0 0 0` |
| Heights and descriptions | number, height, description of up to 12 characters without spaces. A 0 stands for no height or no description. Only points that have one are listed |
| | `0 -1 0` |
| Lines | one point number on each line. `-1` ends a line and `-999` ends the part |
| Curves | three point numbers: start, centre, end |

A curve doesn't say which way it goes round. The short way fits all nine. A byte 1A can stand at the end.

Descriptions are short codes that say what the point is, such as `PC` and `EC` for the ends of a curve and `RP` for its centre.

### Layers, `.lay`

| Lines | Contents |
|---|---|
| 1, 2 | `NET` and `CONTOUR`, each with a line type number |
| 3 to 9 | seven named layers, each with a line type number. They count from 1 |
| the rest | first point, last point, layer |

Layers belong to points. A line or curve is on the layer of its first point, and moves with it.

### Net and contours, `.net` and `.tic`

A `.net` file has two point numbers on each line, for the net between which heights are worked out.

A `.tic` file starts with points on the contours: **east, north**, height. After `-1,-1,-1` come the contour lines, as pairs of these points. The manual says that they count from 1, but in the samples they count from 0: that way all 38 pairs join two points of the same height, and the other way only 10.

## Open questions and notes

- The list of line type numbers is in the manual and wasn't copied here
- Plot settings, `.set`, weren't seen

## Sources

- `CC-COGO.TXT` and `CC-PLOT.TXT` of CC-SURVeyor 4, January 1991
