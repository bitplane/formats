---
id: ibm-printer-page-segment
name: "IBM Printer Page Segment (PSEG)"
also_known_as: []
kinds: ["raster"]
extensions: ["pse"]
mime_types: []
platforms: ["OS/2", "Windows"]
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
needs: ["date", "samples"]
---

# IBM Printer Page Segment (PSEG)

A page segment is a small part of a page, such as a logo, in IBM's system for large printers (AFP). It is kept in its own file and placed on many pages.

## How to recognise it

Extension `.pse` or `.pseg`. TrID's 6 files begin with `5A 00 16 00 00 01`.

## Versions and variants

The MO:DCA Reference knows two forms: the page segment of today, and the older "AFP page segment", which it only keeps so that old files go on working.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#) | decodes one kind of picture (IM1); its layout was taken from XnView's converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: Advanced Function Presentation](https://en.wikipedia.org/wiki/Advanced_Function_Presentation)
- [MO:DCA Reference, 11th edition](https://www.afpconsortium.org/uploads/1/1/8/4/118458708/modca-reference-10.pdf) (2023): the full specification, free from the AFP Consortium. [Its list of publications](https://www.afpconsortium.org/publications.html) has a newer edition too

## Samples

None recorded yet.

## Original software

Two programs for AFP, the family that this format belongs to:

- [IBM Print Services Facility/2 1.10](https://archive.org/details/ibm-print-services-facility-2-v1.10) (1994, OS/2), images of the diskettes; one diskette of fonts is missing
- [AFP Workbench Viewer for Windows 2.08.03.00](https://archive.org/details/afpworkbench) (Ricoh, 2003), a viewer for AFP documents

None of them was opened for this page.

## Related formats

- [IOCA / IBM MO:DCA image](../i/ioca-ibm-mo-dca-image.md): the picture format of the same system

## Technical specification

From the MO:DCA Reference. Numbers are big-endian, and codes are in hex. A file is a list of fields. Each has a length of 2 bytes (which counts itself), a code of 3 bytes, a byte of flags and 2 bytes that are kept free; then come its data. Some systems put the byte `5A` before each field.

| Code | Field |
|---|---|
| `D3A85F` | the page segment begins; its name has 8 characters |
| `D3A95F` | the page segment ends |

Between the two stand pictures and drawings. Today's form can hold [IOCA](../i/ioca-ibm-mo-dca-image.md) pictures, [GOCA](../g/goca-ibm-mo-dca-graphics-object.md) drawings and bar codes. The older form can hold IOCA pictures, drawings, text and the older "IM" pictures. A page segment doesn't say where it goes: that stands in the page that uses it, in a field `D3AF5F`.

An IM picture has these fields:

| Code | Field |
|---|---|
| `D3A87B` | begin |
| `D3A77B` | place on the page, turning, and whether each dot is doubled |
| `D3A67B` | size and resolution, see below |
| `D3AC7B` | only for pictures made of cells: place and size of a cell, before its data |
| `D3EE7B` | the dots; can be repeated |
| `D3A97B` | end |

The data of `D3A67B`:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | always `0000 0960 0960 0000 0000 0000` |
| 12 | 2 | unit, 0 = 10 inches |
| 14 | 2 + 2 | dots in 10 inches, across and down |
| 18 | 2 + 2 | width and height, for a picture without cells |
| 22 | 6 | always `0000 0000 2D00` |
| 28 | 2 + 2 | usual width and height of a cell, 0 without cells |
| 32 | 2 | always 1 |
| 34 | 2 | colour, `FFFF` = the usual one |

The dots aren't packed. Each is 1 bit, 1 = printed, with the highest bit at the left. Rows run from the top down.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Advanced_Function_Presentation>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/PrinterPageSegment`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PrinterPageSegment)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 196
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IBM Printer Page Segment)
- [MO:DCA Reference, 11th edition](https://www.afpconsortium.org/uploads/1/1/8/4/118458708/modca-reference-10.pdf), from the AFP Consortium
