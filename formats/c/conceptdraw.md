---
id: conceptdraw
name: "ConceptDraw"
also_known_as: ["ConceptDraw PRO", "ConceptDraw DIAGRAM"]
kinds: ["vector"]
extensions: ["cdd", "cddz", "cdx", "cdl", "cdtz", "cdsz", "cdpz"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["CS Odessa (Computer Systems Odessa)"]
first_released: "1999"
date_basis: "sourced: the program was developed in 1999, Wikipedia. The age of each file type was not found"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["documentation", "software that opens it", "second reader"]
---

# ConceptDraw

Diagrams of ConceptDraw, a program for flowcharts, plans and business graphics by CS Odessa. There are documents of several kinds and an XML form with the drawing written out as text. The XML form is described below.

## How to recognise it

- XML form: text with the root element `ConceptDrawDocument`.
- Older document (`cdd`): according to TrID the bytes `00 00` stand at byte 2 and the letters `CONCEPT` at byte 12.
- ConceptDraw Project (`cdpz`): a ZIP archive whose first file is `cdDocument.xml`, also according to TrID.

`cdd` is also used by [Cadifra](../c/cadifra-uml.md), and `cdx` by [ChemDraw](../c/chemdraw-cdx-cdxml.md).

## Versions and variants

| Ending | |
|---|---|
| `cdd` | document up to version 9 |
| `cddz` | document of later versions |
| `cdx` | the XML form |
| `cdl` | library of shapes |
| `cdtz` | template |
| `cdsz` | slide show |
| `cdpz` | document of ConceptDraw Project, another program of the maker |

## What opens it

| Program | What it does |
|---|---|
| ConceptDraw DIAGRAM | the program itself |

No other program that reads the files was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No public description was found. The section below was read from [one example of the XML form](https://github.com/ralmond/FSURGroup/blob/94bc83c01a3ec6d44d37e0fd7540e560c28a3fdb/posts/QuartoPresentations/img/Proc4a.cdx), whose version number is 201. Wikipedia has the [list of file types](https://en.wikipedia.org/wiki/ConceptDraw_PRO).

## Samples

- [Proc4a.cdx](https://github.com/ralmond/FSURGroup/blob/94bc83c01a3ec6d44d37e0fd7540e560c28a3fdb/posts/QuartoPresentations/img/Proc4a.cdx), a flowchart with four boxes and four arrows.
- About 28 `.cdd` drawings of 1999 in the folder `Samples` of the demo of ConceptDraw 1.1 below, such as `Face.cdd` and `HomeDraw.cdd`. Its folder `Libraries` has shapes (`.cdl`) and templates (`.cdt`)

## Original software

ConceptDraw DIAGRAM, earlier ConceptDraw PRO, for Windows and macOS.
- [ConceptDraw 1.1](https://archive.org/details/cdraw11_zip) (1999), demo for Windows, at the Internet Archive
- [ConceptDraw V Professional](https://archive.org/details/tucows_340009_ConceptDraw_V_Professional) (2003), trial copy for Windows
- [ConceptDraw MEDICAL](https://archive.org/details/tucows_234089_ConceptDraw_MEDICAL) (2001), for the Macintosh

None of them was opened for this page.

## Related formats

- [Visio](../v/visio.md), whose drawings ConceptDraw reads and writes

## Technical specification

This is about the XML form only. How the other documents are built was not found.

| Element in `ConceptDrawDocument` | Content |
|---|---|
| `DocumentProperties` | build numbers of the program, preview pictures, units, page size, default styles, settings for export |
| `PrintSetup` | paper and place of the pages on it |
| `Layers` | `Layer` with number, name and the marks visible, locked, printable |
| `Styles` | named styles for line, fill, shadow, paragraph, letters and text block |
| `Pages` | `Page` with `Shapes` |
| `ColorPalette` | `ColorEntry` with a number (`IX`) and `RGB(r,g,b)` |
| `Fonts` | `FontEntry` with a number and the font name |
| `Textures`, `Revisions` | empty in the example |

**Preview.** `PreviewPicture` holds 128 × 128 points with 4 bytes each, `TrueColorRow`, 512 bytes in a row. `PreviewPictureAdv` holds a PNG file. Both are written as Base64, but in separate pieces of 80 bytes, each with its own `=` at the end. A decoder that expects one long piece may stop too early or give a damaged picture.

**Shapes.** A `Shape` has a number (`ID`) and a `Type`: `Shape`, `Connector` or `SmartConnector`. Many values have an attribute `F` with the formula they come from, such as `Width*0.5`; the text of the element is the result.

| Element in `Shape` | Content |
|---|---|
| `Transform` | `Width`, `Height`, `Angle`, mirroring, the pin on the page (`GPinX`, `GPinY`) and the same pin within the shape (`LocPinX`, `LocPinY`) |
| `Protection`, `Misc` | locks and behaviour in the editor |
| `LayerInd` | layer |
| `Controls`, `Connections`, `Variables` | handles, points for connectors, values for the formulas |
| `FillFormat`, `LineProperties` | fill and shadow; line pattern, weight, colour, ends |
| `Geometries` | outlines, each a `Geom` with `Visible`, `Filled`, `Start` and then `LineTo` or `EllipseTo` |
| `Text` | place, paragraphs, letters, and the text itself in `TheText` |
| `EndPoints`, `ConnectInfo` | for connectors: the two ends and the numbers of the shapes they are joined to |

`EllipseTo` has the end point (`X`, `Y`), a further point on the curve (`A`, `B`) and two more values (`C`, `D`), 1 and 0 for the quarter circles of the example. A colour is either a number in the palette or `RGB(r,g,b)`. `CharCount` in `Paragraph` and `Character` says how many letters the entry is for.

The y axis runs downwards: the box with the smallest `GPinY` is at the top of the preview. Lengths fit tenths of a millimetre: the paper of 2159 × 2794 in the example is then US Letter.

## Open questions and notes

- One file was read. Pictures, groups, curves and tables did not occur in it

## Sources

- Date and list of endings: [Wikipedia](https://en.wikipedia.org/wiki/ConceptDraw_PRO)
- [one example of the XML form](https://github.com/ralmond/FSURGroup/blob/94bc83c01a3ec6d44d37e0fd7540e560c28a3fdb/posts/QuartoPresentations/img/Proc4a.cdx)
- [ConceptDraw 1.1 at the Internet Archive](https://archive.org/details/cdraw11_zip)
