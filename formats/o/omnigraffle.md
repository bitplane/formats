---
id: omnigraffle
name: "OmniGraffle"
also_known_as: ["OmniGraffle document", "OmniGraffle stencil"]
kinds: ["vector"]
extensions: ["graffle", "gstencil"]
mime_types: ["application/x-omnigraffle"]
platforms: ["macOS", "iOS"]
developers: ["The Omni Group"]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "reverse engineering"]
---

# OmniGraffle

Diagrams and charts from OmniGraffle, a drawing program for the Mac by The Omni Group. A drawing has one or more canvases with layers. On them are shapes, texts, pictures and lines, and a line can be tied to the shapes at its ends.

A file is a property list, Apple's common form for settings. It can be plain XML, packed, or in a folder or an archive together with pictures. Stencils (`.gstencil`), which are collections of shapes for use in drawings, are built in the same way.

## How to recognise it

| Form | What it begins with |
|---|---|
| plain | `<?xml version="1.0" encoding="UTF-8"?>`, a line feed and `<!DOCTYPE plist `. The words `GraphDocumentVersion`, `GraphicsList` and `ShapedGraphic` come later |
| packed | gzip (`1F 8B`) with the same XML in it |
| archive | ZIP (`PK`) with `data.plist` in it |
| folder | a folder named `*.graffle` or `*.gstencil` with `data.plist` in it. The maker calls this a package |

## Versions and variants

`GraphDocumentVersion` gives the version of the layout. graffle2svg knows these differences:

| Version | What differs |
|---|---|
| 5 and lower | the colour of the canvas is in `CanvasColor` |
| 6 and higher | the canvas has a `BackgroundGraphic`, which is drawn first |
| 16 | written by OmniGraffle 7, in an archive with a binary property list |

A file with one canvas can have its `GraphicsList` at the top. With more of them, each is an entry in `Sheets`.

For stencils, OmniGraffle 7 offers a package (a folder), a flat file, or a choice of its own, and an option to compress the file.

## What opens it

| Program | What it does |
|---|---|
| OmniGraffle (macOS, iOS, closed) | the owner's own program |
| [graffle2svg](https://github.com/axilleas/graffle2svg/blob/fea2657401c4087df88113cea5866af524cbb3e2/README.md) (Python 2, open) | turns plain and gzipped files into SVG. Texts look different, and files with pictures in them don't work |
| [omnigraffle-generator](https://github.com/openanvil/omnigraffle-generator/tree/17ee023931f4f502cca141411e64dd62e3acd0c8) (Python, open) | writes drawings in the form of OmniGraffle 7 |
| [omnigraffle-stencil](https://github.com/m-radzikowski/omnigraffle-stencil/blob/68de060a2aa245d0618729515bc796d1347eb017/omnigraffle_stencil/converter.py) (Python, open) | writes stencils from SVG pictures |

No files have been opened to test them.

## Documentation

None found from the maker about the build of the file.

- [Using and creating stencils](https://support.omnigroup.com/documentation/omnigraffle/mac/7.3/en/using-and-creating-stencils/) in the maker's manual for version 7.3: how a stencil is exported, and its three forms.
- [OmniGraffle `.graffle` format](https://github.com/openanvil/omnigraffle-generator/blob/17ee023931f4f502cca141411e64dd62e3acd0c8/docs/FORMAT.md): notes made from two files of OmniGraffle 7, by the people who wrote omnigraffle-generator.
- [main.py](https://github.com/axilleas/graffle2svg/blob/fea2657401c4087df88113cea5866af524cbb3e2/graffle2svg/main.py) and [filepack.py](https://github.com/axilleas/graffle2svg/blob/fea2657401c4087df88113cea5866af524cbb3e2/graffle2svg/filepack.py) of graffle2svg: a reader for older files.
- [converter.py](https://github.com/m-radzikowski/omnigraffle-stencil/blob/68de060a2aa245d0618729515bc796d1347eb017/omnigraffle_stencil/converter.py) of omnigraffle-stencil: how a stencil is written.
- [TrID definition](https://mark0.net/soft-trid-deflist-g.html), made from 31 plain files.

## Samples

- [og-stencils](https://github.com/clim/og-stencils/tree/8bdef255fb9563a2c869e6013389e681410428f1) and [omnigraffle-aws-icons](https://github.com/dacut/omnigraffle-aws-icons/tree/594064dcda11436d91f44dcf8fbc9e98719c1ce9): stencils. They were not opened for this page.

## Original software

- OmniGraffle 7; macOS; two-week trial of all features, then a free viewer

## Related formats

- [Microsoft Visio](../v/visio.md): the drawings of the program it is most often compared with. The Pro version of OmniGraffle reads and writes Visio files.

## Technical specification

This comes from the reader and the two writers named above, and from notes made from two files. There is no description by the maker.

**Outside.** The archive of version 7 has `data.plist`, a binary property list, and `preview.jpeg`, a picture of 2,048 × 1,366 pixels in the files that were looked at. A stencil folder has `data.plist` in binary or XML form, or gzipped, and its pictures as `image1.pdf`, `image2.pdf` and so on. `ImageList` gives their names.

**At the top.**

| Key | Meaning |
|---|---|
| `GraphDocumentVersion` | version of the layout |
| `ApplicationVersion` | the program and its build number |
| `Creator`, `CreationDate`, `ModificationDate` | who and when |
| `FileType`, `graffleDocumentFormatKey` | `zipped` and 3 in the files of version 7 |
| `ColorProfiles` | ICC profiles |
| `PrintInfo` | paper and margins. A value is a pair of kind and value, such as `size` and `{12, 32}` |
| `ImageList`, `ImageCounter` | names and number of the pictures |
| `Sheets` | the canvases |

**A canvas** has `SheetTitle`, `Layers`, `GraphicsList`, `BackgroundGraphic`, `CanvasOrigin`, `DisplayScale`, `HPages` and `VPages` (number of printed pages across and down), `GridInfo` and `LayoutInfo`. A layer has `Name` and the three switches `Lock`, `Print` and `View`.

**Units.** Places are in points of 1/72 inch. The origin is at the top left, and y grows downwards. Points and boxes are written as text: `{x, y}` and <code>&#123;&#123;x, y}, {width, height}}</code>.

**Objects.** Each entry of `GraphicsList` has a `Class`:

| Class | What it is |
|---|---|
| `ShapedGraphic` | a shape, a text or a picture, with `Shape`, `Bounds`, `ID`, `Layer`, `Rotation`, `HFlip`, `VFlip`, `Magnets`, `Style` and `Text` |
| `LineGraphic` | a line, with `Points`, `Head` and `Tail` |
| `Group`, `TableGroup` | more objects in `Graphics` |
| `SolidGraphic` | the background |

`Shape` can be `Rectangle`, `RoundRect`, `Circle` (also ellipses), `Diamond`, `HorizontalTriangle`, `VerticalTriangle`, `RightTriangle`, `AdjustableArrow`, `Subprocess`, `Cloud` or `Bezier`. A `Bezier` shape has its points in `ShapeData`, `UnitPoints`. graffle2svg counts them from the middle of the box, with half its width and half its height as 1, and draws straight lines between them. A shape with an `ImageID` shows a picture. graffle2svg takes the number as a place in `ImageList`, counted from 0, while omnigraffle-stencil begins with 1.

`Magnets` are the points where lines can dock. They are counted from the middle of the shape, from −1 to 1 on each axis.

`Head` and `Tail` of a line have the `ID` of the shape there, and in `Info` the number of the magnet, or −1 for any. Newer files also have `LogicalPath`, a list of `MOVETO` and `LINETO` with a point each. Curved lines have `Bezier` set and `ControlPoints`.

**Style** has the parts `fill`, `stroke` and `shadow`. `Draws` with the value `NO` turns a part off. `Color` has `r`, `g` and `b` from 0 to 1, though files hold values a little outside of this. A stroke can have `Width`, `Pattern` (kinds of dashes), `CornerRadius`, `HeadArrow` and `TailArrow`, for example `FilledArrow`, `Bar`, `CrowBall` or `0` for none.

**Text** is RTF in `Text`, inside of the object's own `Text`, with `Pad` and `VerticalPad` as the space around it.

## Open questions and notes

- Looked at The Omni Group's support site and at Wikipedia, and found no description of the file.
- How curves are stored in a `Bezier` shape isn't clear, as graffle2svg draws only straight lines.
- The list of all shapes and arrows isn't known.

## Sources

- Date: <https://en.wikipedia.org/wiki/OmniGraffle>
- <https://code.google.com/archive/p/graffle2svg>
- [graffle2svg: read me](https://github.com/axilleas/graffle2svg/blob/fea2657401c4087df88113cea5866af524cbb3e2/README.md)
- [graffle2svg: main.py](https://github.com/axilleas/graffle2svg/blob/fea2657401c4087df88113cea5866af524cbb3e2/graffle2svg/main.py)
- [graffle2svg: filepack.py](https://github.com/axilleas/graffle2svg/blob/fea2657401c4087df88113cea5866af524cbb3e2/graffle2svg/filepack.py)
- MIME type: [mime-type.xml](https://github.com/axilleas/graffle2svg/blob/fea2657401c4087df88113cea5866af524cbb3e2/mime-type.xml)
- [Notes on the format](https://github.com/openanvil/omnigraffle-generator/blob/17ee023931f4f502cca141411e64dd62e3acd0c8/docs/FORMAT.md)
- [omnigraffle-stencil: converter.py](https://github.com/m-radzikowski/omnigraffle-stencil/blob/68de060a2aa245d0618729515bc796d1347eb017/omnigraffle_stencil/converter.py)
- [Using and creating stencils](https://support.omnigroup.com/documentation/omnigraffle/mac/7.3/en/using-and-creating-stencils/)
- [omnigraffle-aws-icons](https://github.com/dacut/omnigraffle-aws-icons/tree/594064dcda11436d91f44dcf8fbc9e98719c1ce9)
- [og-stencils](https://github.com/clim/og-stencils/tree/8bdef255fb9563a2c869e6013389e681410428f1)
- [TrID definition](https://mark0.net/soft-trid-deflist-g.html)
- <https://apps.apple.com/us/app/omnigraffle-7/id1142578753?mt=12>
