---
id: kivio
name: "Kivio"
also_known_as: ["Kivio flowchart"]
kinds: ["vector"]
extensions: ["flw", "sml"]
mime_types: ["application/x-kivio", "application/vnd.kde.kivio"]
platforms: ["Unix", "Linux"]
developers: ["Dave Marotti", "theKompany.com", "KDE project"]
first_released: "<=2000"
date_basis: "sourced limit: copyright note in the stencil files that came with the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "second reader", "software that opens it"]
---

# Kivio

Flowchart file of Kivio, the diagram program of KOffice. It is an XML file in a package. The outlines of most symbols are not in the drawing: they come from stencil files (`.sml`) that were installed with the program.

## How to recognise it

- A ZIP file whose first entry is called `mimetype`, is not compressed and holds the text `application/x-kivio`. That text stands at offset 38.
- The main XML file has the document type `kiviodoc` and a root element `kiviosheet`.
- A stencil file is plain XML with the root element `KivioShapeStencil`.

## Versions and variants

Files ending in `.sml` describe one symbol each. A set is a folder of such files with a small picture for each symbol. Kivio could also use the shape files of [Dia](../d/dia.md).

## What opens it

| Program | What it does |
|---|---|
| Kivio, in KOffice 1.x | open source; the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [kivio_doc.cpp](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/kivio_doc.cpp), [kivio_page.cpp](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/kivio_page.cpp) and [kivio_layer.cpp](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/kiviosdk/kivio_layer.cpp), which read and write the drawing in KOffice 1.6.3.
- [kivio_sml_stencil.cpp](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/kiviosdk/kivio_sml_stencil.cpp), [kivio_1d_stencil.cpp](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/kiviosdk/kivio_1d_stencil.cpp) and [kivio_shape_data.cpp](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/kiviosdk/kivio_shape_data.cpp), the symbols and connectors.
- [kivio_sml_stencil_spawner.cpp](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/kiviosdk/kivio_sml_stencil_spawner.cpp) and [kivio_shape.cpp](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/kiviosdk/kivio_shape.cpp), the reader of the stencil files.

## Samples

- [Decision.sml](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/stencils/Flowcharting/BasicFlowcharting/Decision.sml), a stencil that came with the program. The source has 118 of them. No drawing is recorded yet.

## Original software

Kivio, a part of KOffice for KDE. It began as Queesio by Dave Marotti and was then developed together with theKompany.com. Its [read-me file](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/README) tells the story. The source of KOffice is at the Internet Archive in version [1.3](https://archive.org/details/koffice-1.3.tar) and [1.3.3](https://archive.org/details/tucows_31918_KOffice) (2004). Neither was unpacked for this page.

## Related formats

- [Karbon 1.x](../k/karbon-1x.md): another program of KOffice with the same kind of package.
- [Dia](../d/dia.md): Kivio could use its shape files.

## Technical specification

Positions and sizes are numbers in points. Colours are `#rrggbb`.

**The drawing**

- `kiviosheet` has `editor="Kivio"`, `mime` and `units`.
- `KivioStencilSpawnerSet` elements name the stencil sets that the drawing needs, by `id`. The program looks for them on the disk.
- `KivioMap` holds a `KivioPage` for each page (`name`, `hide`).
- A page holds `PageLayout` (`width`, `height`, `marginLeft`, `marginTop` and so on), `GuidesLayout` with guide lines, and `KivioLayer` elements (`name`, `flags`).

**Objects in a layer**

| Element | Meaning |
|---|---|
| `KivioSMLStencil` | a symbol. `setId` names the set and `id` the symbol in it |
| `KivioGroupStencil` | a group with other objects inside |
| `KivioPluginStencil` | a connector line |

A symbol holds:

- `Position` (`x`, `y`) and `Dimension` (`w`, `h`);
- `KivioConnectorTargetList`: the points where connectors can hold on, as `KivioConnectorTarget` (`x`, `y`, `id`);
- a `KivioShape` for each part (`name`, `shapeType`), with a `KivioShapeData` inside: place, size, line style, fill style and, for a text box, the text.

The list of points of a part is **not** saved. A comment in the source asks whether it should be. So a drawing without its stencil sets shows only where the symbols stand and what text they hold.

**`shapeType`**: 0 none, 1 arc, 2 pie, 3 separate lines, 4 polyline, 5 polygon, 6 Bézier curve, 7 rectangle, 8 round rectangle, 9 ellipse, 10 open path, 11 closed path, 12 text box.

**Connectors.** `KivioConnectorList` holds `KivioConnectorPoint` elements (`x`, `y`, `connectable`). If an end holds on to a symbol, `targetId` gives the `id` of the target point. The ids are given anew each time the file is saved. A line with corners has its points in `CustomData`, as `KivioGeometryPoints` with `KivioPoint` elements. The arrows are two `KivioArrowHead` elements there (`type`, width `w`, length `l`, `cut`):

| Type | Arrow | Type | Arrow |
|---|---|---|---|
| 0 | none | 8 | pipe |
| 1 | line | 9, 10, 11 | slash, back slash, pipe in the middle of the line |
| 2, 3 | triangle, filled or hollow | 12, 13 | diamond, filled or hollow |
| 4, 5 | double triangle, filled or hollow | 14, 16 | crow's foot, without or with pipe |
| 6, 7 | slash, back slash | 15 | fork |

**Styles**

- `KivioFillStyle`: `color`, `gradientColor`, `colorStyle` (0 none, 1 one colour, 2 gradient, 3 picture), `gradientType`.
- `KivioLineStyle`: `color`, `width`, `capStyle`, `joinStyle`, `pattern`. The last three are numbers of the Qt library.
- `KivioTextStyle`: `text`, `isHtml`, `hTextAlign`, `vTextAlign`, and a `Font` element.

**Stencil file (`.sml`)**

- `KivioSMLStencilSpawnerInfo`: author, title, `Id`, version and licence.
- `Dimensions` (`w`, `h`): normal size of the symbol, 72 × 72 if missing.
- `KivioConnectorTarget` (`x`, `y`), measured in that normal size.
- `KivioShape` elements. Here the `type` is a word, for example `Polygon` or `TextBox`. Polygons and curves have `KivioPoint` children (`x`, `y`). Rectangles, ellipses and text boxes have `x`, `y`, `w`, `h`. A round rectangle has the radii `r1`, `r2` too.

When a symbol is drawn, its points are stretched from the normal size to the size in the drawing.

## Open questions and notes

- The source also has an unfinished writer for OpenDocument files, which saves the pages without the symbols.
- It was not checked whether a later program of the Calligra suite can read these files.

## Sources

- Date: [Decision.sml](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/stencils/Flowcharting/BasicFlowcharting/Decision.sml), "Copyright (C) 2000 theKompany.com & Dave Marotti".
- [kivio_doc.cpp](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/kivio_doc.cpp)
- [kivio_page.cpp](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/kivio_page.cpp)
- [kivio_layer.cpp](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/kiviosdk/kivio_layer.cpp)
- [kivio_sml_stencil.cpp](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/kiviosdk/kivio_sml_stencil.cpp)
- [kivio_1d_stencil.cpp](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/kiviosdk/kivio_1d_stencil.cpp)
- [kivio_shape_data.cpp](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/kiviosdk/kivio_shape_data.cpp)
- [kivio_sml_stencil_spawner.cpp](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/kiviosdk/kivio_sml_stencil_spawner.cpp)
- [kivio_shape.cpp](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kivio/kiviopart/kiviosdk/kivio_shape.cpp)
