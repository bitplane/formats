---
id: core-idc
name: "Core IDC"
also_known_as: []
kinds: ["raster"]
extensions: ["idc"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: perhaps 1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples", "original software"]
---

# Core IDC

Pictures named "Core IDC" in the format list of XnView. Nothing was found about the program or its maker.

## How to recognise it

The signature is at the end: the letters `IDC21` start 8 bytes before the end of the file. This is by PNGCrushCS.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: uncompressed rows with a 32-byte trailer; one or three planes; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org and the repositories on GitHub were searched for the name on 28 December 2026.

## Related formats

None recorded yet.

## Technical specification

From PNGCrushCS, whose author worked it out from how XnView reads the files; there is no second source. The pixels come first, without packing. The last 32 bytes have the width, the height, the number of colour layers and the bits per pixel, high byte first, and the signature. If there are three layers, they are stored one after another, for red, green and blue. A pixel has 1, 4, 8 or 24 bits.

## Open questions and notes

- The layout has one source only.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/CoreIdc`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/CoreIdc)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 98
