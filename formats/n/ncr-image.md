---
id: ncr-image
name: "NCR image"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["ncr"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "documentation", "samples"]
---

# NCR image

A scanned page in black and white, packed like a fax. XnView gives it the name NCR Image. Nothing was found about the program that wrote it.

## How to recognise it

Begins with `6E 6E 0A 00` ("nn", a line feed and a zero byte), according to PNGCrushCS. The extension is `.ncr`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: Group 4 pages, the one coding it accepts; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: not stated.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CCITT Group 4](https://fileformats.archiveteam.org/wiki/CCITT_Group_4): the packing

## Technical specification

From PNGCrushCS, the only layout found. It was worked out by trying files on XnView, and not from a description. The width is at byte 66, the height at byte 70 and the kind of packing at byte 74. The picture begins at byte 94 and is packed with fax Group 4.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/NcrImage`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/NcrImage)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 289
