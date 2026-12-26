---
id: ibm-printer-page-segment
name: "IBM Printer Page Segment (PSEG)"
also_known_as: []
kinds: ["raster"]
extensions: ["pse"]
mime_types: []
platforms: []
developers: ["IBM"]
first_released: "~1984"
date_basis: "estimate, with a sourced limit of >=1984"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "specification", "samples", "original software"]
---

# IBM Printer Page Segment (PSEG)

A page segment is a small part of a page, such as a logo, in IBM's system for large printers (AFP). It is kept in its own file and placed on many pages.

## How to recognise it

Extension `.pse` or `.pseg`. TrID's 6 files begin with `5A 00 16 00 00 01`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#) | decodes one kind of picture (IM1); its layout was taken from XnView's converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: Advanced Function Presentation](https://en.wikipedia.org/wiki/Advanced_Function_Presentation)

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

- [IOCA / IBM MO:DCA image](../i/ioca-ibm-mo-dca-image.md): the picture format of the same system

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Advanced_Function_Presentation>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/PrinterPageSegment`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PrinterPageSegment)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 196
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IBM Printer Page Segment)
