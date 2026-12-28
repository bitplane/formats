---
id: xionics-smp
name: "Xionics SMP"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["smp"]
mime_types: []
platforms: []
developers: ["Xionics"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "documentation"]
---

# Xionics SMP

A scanned page in black and white, from the document scanning equipment made by Xionics.

## How to recognise it

`00 00`, then the text `Xionics ` and `46 1B 7F 00` (hex). From PNGCrushCS.

## Versions and variants

| Number at 28 | Packing |
|---|---|
| 0 | none |
| 1 | fax Group 3, one direction |
| 2 | fax Group 3, two directions |
| 3 | fax Group 4 |
| 4 and higher | a method of its own |

From PNGCrushCS.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS | reads and writes kinds 0, 1 and 3; its layout comes from XnView's converter |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description of the bytes was found.

- [Guide to Comdex Fall 1999](https://archive.org/details/ComdexFall99ProgramsExhibitsGuide): Xionics of Burlington, Massachusetts, made software and chips for printing, scanning and copying
- [Document Delivery System](https://archive.org/details/DTIC_ADA307943) (1995), a report on a scanning system: PCs with a Xionics board beside Fujitsu scanners. Whether they made this format is not said

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CCITT Group 3](../c/ccitt-group-3.md)
- [CCITT Group 4](../c/ccitt-group-4.md)

## Technical specification

This layout comes only from PNGCrushCS, which worked it out from XnView's converter. Low byte first. The header has 70 bytes, with the packing at 28, the bytes in a line at 31 and the height at 33. The width is always a multiple of 8. In packed files the lowest bit of each byte comes first.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/XionicsSmp`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/XionicsSmp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 493
- [PNGCrushCS: `XionicsSmpFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/XionicsSmp/XionicsSmpFile.cs)
- [Guide to Comdex Fall 1999](https://archive.org/details/ComdexFall99ProgramsExhibitsGuide)
- [Document Delivery System](https://archive.org/details/DTIC_ADA307943)
