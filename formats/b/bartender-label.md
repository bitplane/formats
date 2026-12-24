---
id: bartender-label
name: "BarTender document"
also_known_as: ["BTW"]
kinds: ["document, catalogue or container"]
extensions: [".btw"]
mime_types: []
platforms: ["Windows"]
developers: ["Seagull Scientific"]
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
needs: ["date", "specification", "samples"]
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

- [Creating and Modifying Documents](https://help.seagullscientific.com/2019/en/Content/CreateModifyDocs_LP.htm), help of BarTender 2019
- [A reader for the start of the file](https://github.com/SaadiqDaya/label-printer/blob/80b661902dbbb9949006fa151fd55f9f377e02d5/LabelDesigner.Core/Services/BtwImportService.cs), made with an AI tool
- [TrID's list](https://mark0.net/soft-trid-deflist-b.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Only the start is known. The reader, made with an AI tool, looks in the first 8192 bytes for a piece of XML, `<Metadata>` to `</Metadata>`. It has the elements `Title`, `Printer`, `Application` and `TemplateSize`. The size is a text such as `50.4 x 25.4 mm`. The design itself is not read.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Creating and Modifying Documents](https://help.seagullscientific.com/2019/en/Content/CreateModifyDocs_LP.htm)
- [A reader for the start of the file](https://github.com/SaadiqDaya/label-printer/blob/80b661902dbbb9949006fa151fd55f9f377e02d5/LabelDesigner.Core/Services/BtwImportService.cs)
- [TrID's list](https://mark0.net/soft-trid-deflist-b.html)
