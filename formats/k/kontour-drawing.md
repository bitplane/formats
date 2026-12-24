---
id: kontour-drawing
name: "Kontour and KIllustrator drawing"
also_known_as: ["KIllustrator", "KIL"]
kinds: ["vector"]
extensions: ["kil", "kon"]
mime_types: []
platforms: ["Linux", "Unix"]
developers: ["KDE"]
first_released: "<=2001"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Kontour and KIllustrator drawing

Drawings of KIllustrator, the drawing program of KDE's KOffice, which was later called Kontour. The format is XML and describes pages, layers and objects such as rectangles, curves and text.

## How to recognise it

An XML file whose outer element is `<killustrator>`, with the MIME type `application/x-killustrator` in the attribute `mime`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| before 2 | An older format, which Kontour refuses | Kontour's source |
| 2 | One drawing without `page` elements | Kontour's source |
| 3 | Several pages | DTD, Kontour's source |

## What opens it

| Program | What it does |
|---|---|
| Kontour | the original, in KOffice 1.1 |
| pstoedit | writes these files from PostScript and PDF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DTD of version 1.1](https://web.archive.org/web/2004id_/http://www.koffice.org/DTD/kontour-1.1.dtd), draft of 13 June 2001, archived: every element with an explanation.
- [GDocument.cc](https://github.com/KDE/koffice/blob/3068640a92e5518d2392e1eb5a48e9d46bc58fd8/kontour/GDocument.cc) of KOffice 1.1: reads versions 2 and 3, writes version 3.
- [The file type in KOffice 1.1](https://github.com/KDE/koffice/blob/3068640a92e5518d2392e1eb5a48e9d46bc58fd8/kontour/x-killustrator.desktop): ending `.kil`.
- [pstoedit's driver](https://github.com/woglu/pstoedit/blob/4cb0cce04b451b59ecdaefee3301cda4584b42ec/src/drvkillu.cpp): a second program that writes the format.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Scalable Vector Graphics](../s/scalable-vector-graphics.md)

## Technical specification

`<killustrator>` has the attributes `editor`, `mime` and `version`. Inside:

- `head` with the current page, the grid (`dx`, `dy`, `align`, `show`, `color`) and help lines (`hl`, `vl`).
- `page` elements. Each has a `layout` and one or more `layer` elements.

**Layout** has the paper (`a3`, `a4`, `a5`, `usletter`, `uslegal` or `custom`), its direction, width, height and four margins. The `flags` of a **layer** are added up: 1 visible, 2 editable, 4 printed.

**Objects:**

| Element | Holds |
| --- | --- |
| `rectangle` | `x`, `y`, `width`, `height`, `rounding` |
| `ellipse` | centre `x`, `y`; radii `rx`, `ry`; `angle1`, `angle2`; kind `full`, `arc` or `pie` |
| `polyline` | points; arrows at the ends |
| `polygon` | points |
| `bezier` | points: every third one lies on the curve, the two between steer it |
| `curve` | segments `seg`: kind 0 line with 2 points, kind 1 curve with 4 |
| `text` | place, alignment (0 left, 1 right, 2 centre), font |
| `group` | other objects |
| `pixmap`, `clipart` | name of a picture file; clip art is WMF |
| `object` | a document of another program |

**Look.** Every object has a `gobject` element:

| Attribute | Values |
| --- | --- |
| `strokecolor`, `fillcolor` | `#rrggbb` |
| `strokestyle` | 0 none, 1 solid, 2 dashes, 3 dots, 4 dash and dot, 5 dash and two dots |
| `linewidth` | in points |
| `fillstyle` | 0 none, 1 solid, 2 pattern, 3 gradient (the DTD also allows 4, without saying what it is) |
| `fillpattern` | 0 to 15 |
| `gradstyle` | 0 linear, 1 radial, 2 rectangular, with `gradcolor1` and `gradcolor2` |

Its `matrix` has `m11`, `m12`, `m21`, `m22`, `dx` and `dy`, which move, turn and stretch the object.

## Open questions and notes

- The ending `.kon` comes from old lists of formats. KOffice 1.1 itself uses `.kil` for both names of the program.
- pstoedit writes the matrix as nine numbers in one text, which isn't what the DTD says.

## Sources

- Date: the date of the DTD.
- [DTD of version 1.1](https://web.archive.org/web/2004id_/http://www.koffice.org/DTD/kontour-1.1.dtd)
- [GDocument.cc](https://github.com/KDE/koffice/blob/3068640a92e5518d2392e1eb5a48e9d46bc58fd8/kontour/GDocument.cc)
- [The file type in KOffice 1.1](https://github.com/KDE/koffice/blob/3068640a92e5518d2392e1eb5a48e9d46bc58fd8/kontour/x-killustrator.desktop)
- [pstoedit's driver](https://github.com/woglu/pstoedit/blob/4cb0cce04b451b59ecdaefee3301cda4584b42ec/src/drvkillu.cpp)
