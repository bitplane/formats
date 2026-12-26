---
id: karbon-1x
name: "Karbon 1.x"
also_known_as: ["Karbon14 drawing"]
kinds: ["vector"]
extensions: ["karbon"]
mime_types: ["application/x-karbon"]
platforms: ["Unix", "Linux"]
developers: ["KDE project"]
first_released: "<=2002"
date_basis: "sourced limit: the draft of the format is dated 11 March 2002"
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

# Karbon 1.x

Drawing file of the first versions of Karbon, the vector drawing program of KOffice. The drawing is XML in a ZIP or tar.gz package. Later versions of Karbon save as [OpenDocument Drawing](../o/opendocument-drawing.md).

## How to recognise it

- A ZIP file whose first entry is called `mimetype`, is not compressed and holds the text `application/x-karbon`. That text stands at offset 30 + 8 = 38.
- Older packages are tar archives packed with gzip (bytes `1F 8B`).
- It can also be a bare XML file.
- The root element is `DOC`, with the attribute `mime="application/x-karbon"`.

## Versions and variants

- KOffice changed its packages from tar.gz to ZIP. The XML inside is the same.
- Paths were first written as lists of `MOVE`, `LINE` and `CURVE` elements. Later the whole path is one string as in SVG. Both kinds carry the version number 0.1.

## What opens it

| Program | What it does |
|---|---|
| [Calligra](https://github.com/KDE/calligra/blob/2a72ff6dea5d8666272c98a40d0a4672cf40d5b3/filters/karbon/karbon1.x/Karbon1xImport.cpp) | open source; its import filter reads the old files. It skips clip groups |
| KOffice 1.x | open source; the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [karbon.dtd](https://github.com/KDE/calligra/blob/2a72ff6dea5d8666272c98a40d0a4672cf40d5b3/karbon/karbon.dtd), the program's own draft of the format, version 0.1.
- [Karbon1xImport.cpp](https://github.com/KDE/calligra/blob/2a72ff6dea5d8666272c98a40d0a4672cf40d5b3/filters/karbon/karbon1.x/Karbon1xImport.cpp), the reader in Calligra, by Jan Hambrecht.
- [vdocument.cc](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/karbon/core/vdocument.cc), [vpath.cc](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/karbon/core/vpath.cc), [vtext.cc](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/karbon/core/vtext.cc) and [vimage.cc](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/karbon/core/vimage.cc), the writer in KOffice 1.6.3.
- [KoStore.cpp](https://github.com/KDE/calligra/blob/2a72ff6dea5d8666272c98a40d0a4672cf40d5b3/libs/store/KoStore.cpp), how the package type is recognised.

## Samples

None recorded yet.

## Original software

Karbon, first called Karbon14, a part of KOffice for KDE.

## Related formats

- [OpenDocument Drawing](../o/opendocument-drawing.md): what Karbon writes today.
- [Kivio](../k/kivio.md): another drawing program of KOffice with the same kind of package.

## Technical specification

**Package.** The drawing is the entry `maindoc.xml`. Pictures are not inside: the drawing gives their file names.

**Root element `DOC`**

| Attribute | Meaning |
|---|---|
| `mime` | `application/x-karbon` |
| `version`, `syntaxVersion` | both `0.1` |
| `editor` | `Karbon14` |
| `width`, `height` | page size in points. If they are missing, the reader uses A4 (595.277 × 841.891) |
| `unit` | the unit that the program shows |

Coordinates are points, and y goes **up**. The page holds `LAYER` elements (`name`, `visible`), which hold shapes and `GROUP` elements. Objects can have an `ID` and a `transform` as in SVG.

**Shapes**

| Element | Attributes |
|---|---|
| `COMPOSITE`, `PATH` | `d` with the path as in SVG, or child elements (see below); `fillRule`, 0 = even-odd |
| `RECT` | `x`, `y`, `width`, `height`, corner radii `rx`, `ry` |
| `ELLIPSE` | `cx`, `cy`, `rx`, `ry`, `kind` (`full`, `section`, `cut`, `arc`), `start-angle`, `end-angle` in degrees |
| `POLYLINE`, `POLYGON` | `points` |
| `SINUS` | `x`, `y`, `width`, `height`, `periods` |
| `SPIRAL` | `cx`, `cy`, `radius`, `angle`, `fade`, `segments`, `clockwise`, `type` (0 round, 1 with corners) |
| `STAR` | `cx`, `cy`, `outerradius`, `innerradius`, `edges`, `innerangle`, `angle`, `roundness`, `type` |
| `IMAGE` | `fname`, and a matrix `m11`, `m12`, `m21`, `m22`, `dx`, `dy` |
| `TEXT` | `text`, `family`, `size`, `bold`, `italic`, `alignment`, `offset`, `position`, and shadow values |
| `CLIP` | a group whose first shape cuts the others |

The older path form has, inside `COMPOSITE`, one `PATH` for each part, with `isClosed`. Its children are `MOVE` (`x`, `y`), `LINE` (`x`, `y`) and `CURVE` (`x1 y1 x2 y2 x3 y3`: two control points and the end point).

The first child of a `TEXT` is a `PATH`: the base line that the letters follow. `position` puts the text above (0), on (1) or under (2) the line.

The `type` of a star is 0 outline of a star, 1 spokes, 2 wheel, 3 polygon, 4 star in a frame, 5 star, 6 gear.

**Colours and lines.** A shape can have a `STROKE` and a `FILL`.

- `STROKE`: `lineWidth`, `lineCap` (0 butt, 1 round, 2 square), `lineJoin` (0 mitre, 1 round, 2 bevel), `miterLimit`, and a `DASHPATTERN` with an `offset` and `DASH` children (`l` = length).
- `COLOR`: `colorSpace` 0 RGB, 1 CMYK, 2 HSB, 3 grey; the values `v1` to `v4` (grey: `v`) and `opacity`, all from 0 to 1.
- `GRADIENT`: `originX/Y`, `focalX/Y`, `vectorX/Y`, `type` (0 linear, 1 radial, 2 conic), `repeatMethod` (0 none, 1 reflect, 2 repeat). Its colours are `COLORSTOP` elements with a `ramppoint` from 0 to 1.
- `PATTERN`: `originX/Y`, `vectorX/Y` and `tilename`, the name of a picture.

## Open questions and notes

- The draft and the programs differ in small points. The draft knows only the older path form.
- Calligra adds the second angle of an ellipse to the first one. How the original program understood it was not checked.
- The day when packages changed from tar.gz to ZIP was not looked up.

## Sources

- [karbon.dtd](https://github.com/KDE/calligra/blob/2a72ff6dea5d8666272c98a40d0a4672cf40d5b3/karbon/karbon.dtd)
- [Karbon1xImport.cpp](https://github.com/KDE/calligra/blob/2a72ff6dea5d8666272c98a40d0a4672cf40d5b3/filters/karbon/karbon1.x/Karbon1xImport.cpp)
- [vdocument.cc](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/karbon/core/vdocument.cc)
- [vpath.cc](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/karbon/core/vpath.cc)
- [vtext.cc](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/karbon/core/vtext.cc)
- [vimage.cc](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/karbon/core/vimage.cc)
- [KoStore.cpp](https://github.com/KDE/calligra/blob/2a72ff6dea5d8666272c98a40d0a4672cf40d5b3/libs/store/KoStore.cpp)
