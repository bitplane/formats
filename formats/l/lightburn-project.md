---
id: lightburn-project
name: "LightBurn project"
also_known_as: ["LBRN", "LBRN2", "LightBurn Art Library", "LBART"]
kinds: ["vector", "raster"]
extensions: ["lbrn", "lbrn2", "lbart"]
mime_types: []
platforms: []
developers: ["LightBurn Software"]
first_released: "<=2020"
date_basis: "sourced limit: [the maker's own list of releases](https://github.com/LightBurnSoftware/deployment/releases), whose oldest entry was put there on 7 February 2020"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# LightBurn project

Projects of LightBurn, a program for laser cutters. A project holds outlines, pictures and text, and the speed and power for each layer.

## How to recognise it

XML text with the root element `LightBurnProject`. Its attributes include `AppVersion` and `FormatVersion`.

An art library (`.lbart`) is not XML. It has two zero bytes at 4 and a PNG picture of 256 × 256 pixels from byte 8 on. This is in all 16 files from which the TrID definition was made.

## Versions and variants

- `.lbrn`: the older form. It is easier to read by eye.
- `.lbrn2`: the default now. Points and lines are packed into two strings.
- `.lbart`: a library of drawings for use in projects. The maker's manual says that the drawings are kept in a compact form, and that the name of the library is the name of the file.

## What opens it

| Program | What it does |
|---|---|
| LightBurn | makes and opens the files |
| [lbrn2-to-svg](https://github.com/jlucaso1/lbrn2-to-svg) | turns `.lbrn2` into SVG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LightBurn: file management](https://docs.lightburnsoftware.com/2.0/Reference/FileManagement/)
- [LightBurn forum: how points and lines are stored](https://forum.lightburnsoftware.com/t/lbrn-or-lbrn2-xml-file-docuumentation/42317), with answers from the maker
- [LightBurn forum: LBRN2 file documentation](https://forum.lightburnsoftware.com/t/lbrn2-file-documentation/52174), notes by a user
- [lbrn2-to-svg: the reader](https://github.com/jlucaso1/lbrn2-to-svg/blob/7cea0bf68b7caf4ad8d9b16ea03bd8a90c2c9c49/src/lbrn2Parser.ts) and [the drawing code](https://github.com/jlucaso1/lbrn2-to-svg/blob/7cea0bf68b7caf4ad8d9b16ea03bd8a90c2c9c49/src/svgConverter.ts)
- [LightBurn: art library](https://docs.lightburnsoftware.com/2.0/Reference/ArtLibrary/)
- [TrID definition for art libraries](https://mark0.net/soft-trid-deflist-l.html)

## Samples

None recorded yet.

## Original software

- [Trial from the maker](https://lightburnsoftware.com/pages/download-trial)
- [All releases since 0.6.00](https://github.com/LightBurnSoftware/deployment/releases), from the maker

None of them was opened for this page.

## Related formats

- [Scalable Vector Graphics](../s/scalable-vector-graphics.md)

## Technical specification

There is no full description by the maker. This comes from answers on LightBurn's forum and from the code of lbrn2-to-svg.

**Root.** `MirrorX` and `MirrorY` tell which corner is the origin. If only `MirrorY` is `True`, it is the bottom left corner; if only `MirrorX` is `True`, the top right. `CutSetting` elements hold the settings of each layer, with an `index`.

**Shapes.** Each `Shape` has the attributes `Type` and `CutIndex`, the number of its layer. Lengths are in millimetres.

| `Type` | Further data |
|---|---|
| `Rect` | `W`, `H`, `Cr` (corner radius); the centre is at 0, 0 |
| `Ellipse` | `Rx`, `Ry`; the centre is at 0, 0 |
| `Path` | points and lines, see below |
| `Group` | `Children` with more shapes |
| `Bitmap` | `W`, `H` (size on the material), `Data` (a picture file in Base64); the centre is at 0, 0 |
| `Text` | if `HasBackupPath` is 1, `BackupPath` holds the outlines as a path |

`XForm` holds six numbers a b c d e f: x' = a·x + c·y + e and y' = b·x + d·y + f. The matrix of a group applies after that of its members.

**Points and lines in `.lbrn`.** `V` elements have `vx` and `vy`, and for curves the control points `c0x`, `c0y`, `c1x`, `c1y`. `P` elements have `T` (`L` for a line, `B` for a cubic Bézier curve) and the point numbers `p0` and `p1`, counted from 0.

**Points and lines in `.lbrn2`.** `VertList` is one string. Every point is `V`, x, a space, y, and then its control points, such as `c0x1c1x1` or `c0x5c0y3`. `PrimList` is a string of `L` or `B`, each followed by two point numbers with a space between. `PrimList` can also be the word `LineClosed`: join all points in turn and close the outline.

A curve from point p to point q uses the `c0` control point of p and the `c1` control point of q.

`VertID` and `PrimID` number these lists. A later path with the same number and without a list of its own uses the earlier list.

## Open questions and notes

- What follows after the first picture in an art library isn't known.

## Sources

- Date: no source
- [LightBurn: file management](https://docs.lightburnsoftware.com/2.0/Reference/FileManagement/)
- [LightBurn forum: how points and lines are stored](https://forum.lightburnsoftware.com/t/lbrn-or-lbrn2-xml-file-docuumentation/42317)
- [LightBurn forum: LBRN2 file documentation](https://forum.lightburnsoftware.com/t/lbrn2-file-documentation/52174)
- [lbrn2-to-svg: the reader](https://github.com/jlucaso1/lbrn2-to-svg/blob/7cea0bf68b7caf4ad8d9b16ea03bd8a90c2c9c49/src/lbrn2Parser.ts)
- [the drawing code](https://github.com/jlucaso1/lbrn2-to-svg/blob/7cea0bf68b7caf4ad8d9b16ea03bd8a90c2c9c49/src/svgConverter.ts)
- [LightBurn: art library](https://docs.lightburnsoftware.com/2.0/Reference/ArtLibrary/)
- [TrID definition](https://mark0.net/soft-trid-deflist-l.html)
