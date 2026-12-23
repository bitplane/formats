---
id: dwf
name: "DWF"
also_known_as: ["Drawing Web Format"]
kinds: ["vector"]
extensions: ["dwf", "dwfx"]
mime_types: []
platforms: ["Windows"]
developers: ["Autodesk"]
first_released: "~1995"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["designWebFormat"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# DWF

DWF (Design Web Format) is Autodesk's format for publishing drawings, so that they can be viewed and printed without the CAD program that made them. It first came out in 1995 with a plug-in for web browsers called WHIP!.

## How to recognise it

Extension `.dwf`: files begin with `(DWF V`, a version number and `)`. Extension `.dwfx`: a ZIP file (`PK`) with a part named `DWFDocumentSequence`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| before 6 | 1995 on | one drawing | [Wikipedia: Design Web Format](https://en.wikipedia.org/wiki/Design_Web_Format) |
| 6.0 on | not found | a ZIP file after the `(DWF V` header, holding many sheets and other files | [Wikipedia: Design Web Format](https://en.wikipedia.org/wiki/Design_Web_Format) |
| DWFx | not found | based on Microsoft's XPS | TrID, [Wikipedia: Design Web Format](https://en.wikipedia.org/wiki/Design_Web_Format) |

## What opens it

| Program | What it does |
|---|---|
| DWF Toolkit | Autodesk's own library, with source code; Windows, Linux and macOS; reads and writes |
| dwf-viewer (JavaScript) | draws W2D and XPS sheets and 3D content in the browser; young project with one maintainer; its README says it also takes DWF V00.34 |
| dwg2bmp | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: Design Web Format](https://en.wikipedia.org/wiki/Design_Web_Format), with links to Autodesk's DWF Toolkit

## Samples

- [dexvert samples: designWebFormat](https://sembiance.com/fileFormatSamples/image/designWebFormat/)

## Original software

- AutoCAD and other Autodesk programs, commercial

## Related formats

- [DWG (AutoCAD Drawing)](../d/dwg-autocad-drawing.md): the drawings it is made from

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Design_Web_Format>
- <https://github.com/flyfish-dev/dwf-viewer>
- [dexvert: `src/format/image/designWebFormat.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/designWebFormat.js)
- [Wikipedia: Design Web Format](https://en.wikipedia.org/wiki/Design_Web_Format)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Autodesk Design Web Format)
