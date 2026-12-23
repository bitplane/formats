---
id: ioca-ibm-mo-dca-image
name: "IOCA / IBM MO:DCA image"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["ica", "ioca", "mod", "ioc"]
mime_types: []
platforms: []
developers: ["IBM"]
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iocaCCITT"]
opened_by: "PNGCrushCS only"
status: researched
needs: ["date", "specification", "samples", "original software"]
---

# IOCA / IBM MO:DCA image

IOCA is the picture part of MO:DCA, IBM's document format for large printers and archives. A MO:DCA file can hold text, drawings and such pictures.

## How to recognise it

Extensions `.ica`, `.ioca` and `.mod`. AFP files, of which MO:DCA is a part, have `5A` as the first byte and `D3` at offset 3 (TrID).

Names other tools give it: `IOCA CCITT :ioca:`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#) | reads and writes, alone or inside MO:DCA; made from a published description, and files that it wrote were checked with XnView |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: MO:DCA](https://en.wikipedia.org/wiki/MODCA)

## Samples

- [dexvert samples: iocaCCITT](https://sembiance.com/fileFormatSamples/image/iocaCCITT/)

## Original software

None found yet.

## Related formats

- [IBM Printer Page Segment (PSEG)](../i/ibm-printer-page-segment.md) and [GOCA (IBM MO:DCA graphics object)](../g/goca-ibm-mo-dca-graphics-object.md): other parts of the same system

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Ioca`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Ioca)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 199
- [Wikipedia: MODCA](https://en.wikipedia.org/wiki/MODCA)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IBM Advanced Function Presentation / Printing format)
