---
id: bartender-label
name: "BarTender document"
also_known_as: ["BTW"]
kinds: ["document, catalogue or container"]
extensions: ["btw"]
mime_types: []
platforms: ["Windows"]
developers: ["Seagull Scientific"]
first_released: ">=1987"
date_basis: "sourced limit: the maker launched the program in 1987, and a version for Windows in 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "samples"]
---

# BarTender document

Labels with bar codes, text and pictures. A document can have several designs of the same size, and forms for typing in the data.

## How to recognise it

The file begins with a line end, the text `Bar Tender Format File`, a line end, and `(c) `.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| BarTender | makes and opens the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BarTender label printing software](https://archive.org/details/manualzilla-id-5831876), a brochure from the time of Windows 2000: what the program can do, and when it began. It does not describe the file
- [Creating and Modifying Documents](https://help.seagullscientific.com/2019/en/Content/CreateModifyDocs_LP.htm), help of BarTender 2019
- [A reader for the start of the file](https://github.com/SaadiqDaya/label-printer/blob/80b661902dbbb9949006fa151fd55f9f377e02d5/LabelDesigner.Core/Services/BtwImportService.cs), made with an AI tool
- [TrID's list](https://mark0.net/soft-trid-deflist-b.html)

## Samples

None recorded yet.

## Original software

- [BarTender UltraLite 2016](https://archive.org/details/bartender_ultralite) for Windows: installers of the free editions that came with label printers of several makers

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Only the start is known. The reader, made with an AI tool, looks in the first 8192 bytes for a piece of XML, `<Metadata>` to `</Metadata>`. It has the elements `Title`, `Printer`, `Application` and `TemplateSize`. The size is a text such as `50.4 x 25.4 mm`. The design itself is not read.

## Open questions and notes

None recorded yet.

## Sources

- Date: [an old brochure of Seagull Scientific](https://archive.org/details/manualzilla-id-5831876)
- [Creating and Modifying Documents](https://help.seagullscientific.com/2019/en/Content/CreateModifyDocs_LP.htm)
- [A reader for the start of the file](https://github.com/SaadiqDaya/label-printer/blob/80b661902dbbb9949006fa151fd55f9f377e02d5/LabelDesigner.Core/Services/BtwImportService.cs)
- [TrID's list](https://mark0.net/soft-trid-deflist-b.html)
