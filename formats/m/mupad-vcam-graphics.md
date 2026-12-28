---
id: mupad-vcam-graphics
name: "MuPAD graphics (XVC, XVZ)"
also_known_as: ["VCam graphics", "muplotml"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["xvc", "xvz"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["SciFace"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "documentation", "second reader"]
---

# MuPAD graphics (XVC, XVZ)

Plots of the computer algebra system MuPAD. The file keeps the formulas and settings of a plot as well as the points that were worked out, so it can be edited and calculated again. It is XML.

## How to recognise it

The first lines are an XML header, in some files `<!DOCTYPE Canvas SYSTEM "muplotml.dtd">`, and then the root element `<Canvas ...>`.

## Versions and variants

- **XVC**: plain XML
- **XVZ**: the same, normally compressed. TrID calls the plain files with this ending "ungzipped". The example files below end in `.xvz` and are not compressed

## What opens it

| Program | What it does |
|---|---|
| MuPAD | the original program; from 2008 it was part of the Symbolic Math Toolbox of MATLAB |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- No description was found. The layout below was read from example files

## Samples

- [Plots of the help files of Scientific Word](https://github.com/ScientificWord/mozilla/blob/6af514ba5960bfdd804195f45daa6924fa7b3e75/prince/helpfiles/locale/en-us/plots), more than 200 small files

## Original software

MuPAD was made at the University of Paderborn and then by SciFace, which MathWorks bought in 2008. Scientific Word uses it for its plots.
- [MuPAD Pro 3.1.1](https://archive.org/details/mupad_pro_311) for Windows and [MuPAD 3.2.0](https://archive.org/details/mupad-3.2.0-2-linux-i386) for Linux, at the Internet Archive. Neither was opened for this page

## Related formats

- [SVG](../s/scalable-vector-graphics.md)

## Technical specification

This was read from nine files that belong to the help of Scientific Word. All of them hold flat curves, points or texts; three-dimensional plots and animations were not seen.

The elements are nested like this:

| Element | Content |
|---|---|
| `Canvas` | the whole picture: `Width`, `Height`, margins, background and border, and `OutputUnits` (`MM` in these files) |
| `Scene2dStyle`, `CoordinateSystem2dStyle`, `ObjStyle` | default settings for scenes, axes and each type of object |
| `Scene2d` | one drawing area |
| `CoordinateSystem2d` | the axes: titles, origin, distance of the ticks, and the range shown as `ViewingBoxXMin`, `ViewingBoxXMax` and so on |
| `Obj2d` | one object; `Type` is for example `Curve2d` or `Polygon2d`; colours are written as `#RRGGBB` |

Settings that an object doesn't have itself come from the styles further out.

An object has two parts:

- **The definition.** For a curve these are `Expr` elements with the name of the variable (`UName`), its range (`UMin`, `UMax`) and the formulas (`XFunction`, `YFunction`). For a polygon it is a list `Points2d` of `Point2d`, each with two `IExpr`.
- **The result.** `Img2d` holds what is drawn: `Poly2d` with a row of `P2` elements, each with x and y separated by a blank, and `Filled` and `Closed` as attributes; or `Text2d` with a `Position`, a `TextRotation` and the text. The coordinates are those of the axes, not of the paper.

So a reader that only wants to show the picture can use `Img2d` and the `ViewingBox` values and needs no knowledge of the formulas.

Some files also carry `PropCat` and `PropInfo` elements, which list the settings of a type of object with a line of explanation for each, probably for the editor.

## Open questions and notes

- `muplotml.dtd` itself was not found

## Sources

- Date: no source
- Maker and history: [MuPAD](https://en.wikipedia.org/wiki/MuPAD), Wikipedia
- [MuPAD Pro 3.1.1](https://archive.org/details/mupad_pro_311)
- [MuPAD 3.2.0](https://archive.org/details/mupad-3.2.0-2-linux-i386)
